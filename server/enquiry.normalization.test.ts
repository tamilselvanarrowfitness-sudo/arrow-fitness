import { describe, expect, it } from "vitest";
import { normalizeEnquiry } from "../client/src/data/site";

describe("normalizeEnquiry", () => {
  it("preserves contact details and derives the date from the stored timestamp", () => {
    expect(normalizeEnquiry({
      id: "LEAD-123",
      name: "Ravi",
      phone: "+919876543210",
      email: "ravi@example.com",
      interest: "Monthly membership",
      createdAt: "2026-12-02T08:30:00.000Z",
      status: "Contacted",
    })).toEqual({
      id: "LEAD-123",
      name: "Ravi",
      phone: "+919876543210",
      email: "ravi@example.com",
      interest: "Monthly membership",
      date: "2026-12-02",
      status: "Contacted",
      persisted: true,
    });
  });

  it("normalizes legacy enquiries with message/date fields and default status", () => {
    expect(normalizeEnquiry({ id: "LEAD-122", name: "Mala", message: "Please call", date: "2026-11-30" }, "2026-12-02")).toMatchObject({
      interest: "Please call",
      date: "2026-11-30",
      status: "New",
      persisted: true,
    });
  });

  it("uses the provided fallback date when older records have no timestamp or date", () => {
    expect(normalizeEnquiry({ id: "LEAD-121", name: "Kumar" }, "2026-12-02")).toMatchObject({
      interest: "No message provided",
      date: "2026-12-02",
      status: "New",
      persisted: true,
    });
  });
});
