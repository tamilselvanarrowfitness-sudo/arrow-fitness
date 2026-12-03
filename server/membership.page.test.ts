import React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Router } from "wouter";
import { ArrowProvider } from "../client/src/contexts/ArrowContext";
import { DASHBOARD_SEED, inr, PLANS, type DashboardState } from "../client/src/data/site";
import { MembershipPage } from "../client/src/pages/PublicPages";

afterEach(() => vi.unstubAllGlobals());

function renderMembership(options: { language?: "en" | "ta"; prices?: Record<string, number>; plans?: DashboardState["plans"] } = {}) {
  const dashboard = {
    ...DASHBOARD_SEED,
    plans: options.plans ?? DASHBOARD_SEED.plans.map(plan => ({ ...plan, price: options.prices?.[plan.id] ?? plan.price })),
  };
  vi.stubGlobal("localStorage", {
    getItem(key: string) {
      if (key === "arrow-language") return JSON.stringify(options.language ?? "en");
      if (key === "arrow-admin-v1") return JSON.stringify(dashboard);
      return null;
    },
  });

  const hook = (): [string, (path: string) => void] => ["/membership", () => undefined];
  const tree = createElement(
    Router,
    { hook, children: createElement(ArrowProvider, null, createElement(MembershipPage)) },
  );
  return renderToStaticMarkup(tree);
}

describe("membership page integration", () => {
  it("renders all four membership terms, fees, and join links", () => {
    const html = renderMembership();

    for (const plan of PLANS) {
      expect(html).toContain(plan.name);
      expect(html).toContain(inr(plan.price));
    }
    expect((html.match(/href="\/contact"/g) ?? []).length).toBeGreaterThanOrEqual(4);
  });

  it("shows owner-edited fees from the shared dashboard state", () => {
    const html = renderMembership({ prices: { monthly: 1234, quarterly: 3456 } });

    expect(html).toContain(inr(1234));
    expect(html).toContain(inr(3456));
    expect(html).not.toContain(inr(999));
    expect(html).not.toContain(inr(2699));
  });

  it("shows admin-added plans and fees and omits plans removed from the dashboard", () => {
    const plans = [
      ...DASHBOARD_SEED.plans.filter(plan => plan.id !== "monthly"),
      { id: "student-pass", name: "Student Pass", tamil: "மாணவர் திட்டம்", months: 2, price: 1499 },
    ];
    const html = renderMembership({ plans });
    expect(html).toContain("Student Pass");
    expect(html).toContain(inr(1499));
    expect(html).not.toContain("<h3>Monthly</h3>");
    expect(html).not.toContain(inr(999));
    expect(renderMembership({ language: "ta", plans })).toContain("மாணவர் திட்டம்");
  });
  it("renders the Tamil membership heading and localized plan names when Tamil is selected", () => {
    const html = renderMembership({ language: "ta" });

    expect(html).toContain("உங்கள் பயிற்சிக்கான திட்டம்.");
    for (const plan of PLANS) expect(html).toContain(plan.tamil);
    expect(html).toContain("பிரபலமானது");
  });

  it("includes the personal-training offer and a contact path", () => {
    const html = renderMembership();

    expect(html).toContain("PERSONAL TRAINING ADD-ON");
    expect(html).toContain("NEW MEMBER OFFER");
    expect(html).toContain("href=\"/contact\"");
  });
});
