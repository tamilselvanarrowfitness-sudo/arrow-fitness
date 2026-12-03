import { COOKIE_NAME } from "@shared/const";
import { and, desc, eq } from "drizzle-orm";
import { nanoid } from "nanoid";
import { z } from "zod";
import { gymRecords, users } from "../drizzle/schema";
import { getDb } from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { Buffer } from "node:buffer";
import { storagePutPublic } from "./storage";

const recordInput = z.record(z.string(), z.unknown());
const emailInput = z.string().trim().email().max(320).optional().or(z.literal(""));
const publicProductSchema = z.object({ id: z.string().max(64), name: z.string().max(150), category: z.enum(["Supplements", "Accessories"]), price: z.number().finite().nonnegative(), tag: z.string().max(40), detail: z.string().max(800), icon: z.string().max(20), stock: z.number().int().nonnegative(), image: z.string().max(2000).optional() });
const publicPlanSchema = z.object({ id: z.string().max(64), name: z.string().max(100), tamil: z.string().max(100).optional(), months: z.number().int().positive(), price: z.number().finite().nonnegative() });
const publicGallerySchema = z.object({ id: z.string().max(64), image: z.string().max(2000), label: z.string().max(100), category: z.string().max(40) });
const publicTrainerSchema = z.object({ id: z.string().max(64), name: z.string().max(100), specialty: z.string().max(120), schedule: z.string().max(120), assigned: z.number().int().nonnegative(), photo: z.string().max(2000).optional(), years: z.string().max(40).optional(), certification: z.string().max(160).optional() });
const publicSiteContentSchema = z.object({ heroTitleEn: z.string().max(180), heroTitleTa: z.string().max(180), heroBodyEn: z.string().max(600), heroBodyTa: z.string().max(600), aboutCopyEn: z.string().max(1200), aboutCopyTa: z.string().max(1200), offerTextEn: z.string().max(500), offerTextTa: z.string().max(500) });
function parsePublicRows<T extends z.ZodTypeAny>(schema: T, value: unknown): z.infer<T>[] | null {
  const parsed = z.array(schema).safeParse(value);
  return parsed.success ? parsed.data : null;
}
async function requireDb() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database is not available" });
  return db;
}

function isValidImageBytes(buffer: Buffer, contentType: "image/jpeg" | "image/png" | "image/webp") {
  if (contentType === "image/jpeg") return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (contentType === "image/png") return buffer.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"));
  return buffer.length >= 12 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  gym: router({
    publicContent: publicProcedure.query(async () => {
      const db = await requireDb();
      const [snapshot] = await db.select().from(gymRecords).where(and(eq(gymRecords.collection, "snapshot"), eq(gymRecords.recordId, "main"))).limit(1);
      const content = snapshot?.payload as Record<string, unknown> | undefined;
      const siteContent = publicSiteContentSchema.safeParse(content?.siteContent);
      return {
        products: parsePublicRows(publicProductSchema, content?.products),
        plans: parsePublicRows(publicPlanSchema, content?.plans),
        gallery: parsePublicRows(publicGallerySchema, content?.gallery),
        trainers: parsePublicRows(publicTrainerSchema, content?.trainers),
        siteContent: siteContent.success ? siteContent.data : null,
      };
    }),
    submitLead: publicProcedure.input(z.object({
      name: z.string().trim().min(2).max(100),
      phone: z.string().trim().min(7).max(24),
      email: emailInput,
      message: z.string().trim().min(2).max(1200),
    })).mutation(async ({ input }) => {
      const db = await requireDb();
      const id = `LEAD-${nanoid(8).toUpperCase()}`;
      const payload = { id, name: input.name, phone: input.phone, email: input.email || "", interest: input.message, status: "New", createdAt: new Date().toISOString() };
      await db.insert(gymRecords).values({ collection: "enquiry", recordId: id, payload });
      return { ok: true, id };
    }),
    submitOrder: publicProcedure.input(z.object({
      name: z.string().trim().min(2).max(100),
      phone: z.string().trim().min(7).max(24),
      note: z.string().max(500),
      items: z.array(z.object({ productId: z.string().max(64), name: z.string().max(150), quantity: z.number().int().min(1).max(30), unitPrice: z.number().int().min(0).max(1_000_000) })).min(1).max(30),
      total: z.number().int().nonnegative().max(10_000_000),
    })).mutation(async ({ input }) => {
      const db = await requireDb();
      const computedTotal = input.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
      const id = `ORD-${nanoid(8).toUpperCase()}`;
      const payload = { id, name: input.name, phone: input.phone, note: input.note, items: input.items, total: computedTotal, status: "Payment link requested", paymentStatus: "not-collected", createdAt: new Date().toISOString() };
      await db.insert(gymRecords).values({ collection: "order", recordId: id, payload });
      return { ok: true, id, total: computedTotal };
    }),
    admin: router({
      getState: adminProcedure.query(async () => {
        const db = await requireDb();
        const [snapshot] = await db.select().from(gymRecords).where(and(eq(gymRecords.collection, "snapshot"), eq(gymRecords.recordId, "main"))).limit(1);
        const enquiries = await db.select().from(gymRecords).where(eq(gymRecords.collection, "enquiry")).orderBy(desc(gymRecords.createdAt)).limit(100);
        const orders = await db.select().from(gymRecords).where(eq(gymRecords.collection, "order")).orderBy(desc(gymRecords.createdAt)).limit(100);
        return {
          snapshot: snapshot?.payload ?? null,
          leads: enquiries.map(item => {
            const payload = item.payload as Record<string, unknown>;
            return { ...payload, createdAt: typeof payload.createdAt === "string" ? payload.createdAt : item.createdAt.toISOString() };
          }),
          orders: orders.map(item => item.payload),
        };
      }),
      saveState: adminProcedure.input(z.object({ snapshot: recordInput })).mutation(async ({ input }) => {
        const db = await requireDb();
        await db.insert(gymRecords).values({ collection: "snapshot", recordId: "main", payload: input.snapshot }).onDuplicateKeyUpdate({ set: { payload: input.snapshot } });
        return { ok: true };
      }),
      uploadImage: adminProcedure.input(z.object({
        contentType: z.enum(["image/jpeg", "image/png", "image/webp"]),
        base64: z.string().min(16).max(7_000_000),
      })).mutation(async ({ input }) => {
        if (!/^[A-Za-z0-9+/]+={0,2}$/.test(input.base64) || input.base64.length % 4 !== 0) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "The image file could not be read. Choose a JPEG, PNG, or WebP image." });
        }
        const buffer = Buffer.from(input.base64, "base64");
        if (!buffer.length || buffer.length > 5 * 1024 * 1024 || buffer.toString("base64") !== input.base64 || !isValidImageBytes(buffer, input.contentType)) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Choose a valid JPEG, PNG, or WebP image no larger than 5 MB." });
        }
        const extension = input.contentType === "image/jpeg" ? "jpg" : input.contentType === "image/png" ? "png" : "webp";
        const { url } = await storagePutPublic(`arrowfit/media/${nanoid(16)}.${extension}`, buffer, input.contentType);
        return { url };
      }),
      listUsers: adminProcedure.query(async () => {
        const db = await requireDb();
        return db.select({ id: users.id, name: users.name, email: users.email, role: users.role, gymRole: users.gymRole }).from(users).orderBy(desc(users.createdAt)).limit(200);
      }),
      updateGymRole: adminProcedure.input(z.object({ userId: z.number().int().positive(), gymRole: z.enum(["member", "coach"]) })).mutation(async ({ input }) => {
        const db = await requireDb();
        await db.update(users).set({ gymRole: input.gymRole }).where(eq(users.id, input.userId));
        return { ok: true };
      }),
      updateEnquiryStatus: adminProcedure.input(z.object({ id: z.string().trim().min(1).max(80), status: z.enum(["New", "Contacted", "Joined"]) })).mutation(async ({ input }) => {
        const db = await requireDb();
        const [record] = await db.select().from(gymRecords).where(and(eq(gymRecords.collection, "enquiry"), eq(gymRecords.recordId, input.id))).limit(1);
        if (!record) throw new TRPCError({ code: "NOT_FOUND", message: "Enquiry not found" });
        await db.update(gymRecords).set({ payload: { ...record.payload, status: input.status } }).where(eq(gymRecords.id, record.id));
        return { ok: true };
      }),
    }),
  }),
});

export type AppRouter = typeof appRouter;
