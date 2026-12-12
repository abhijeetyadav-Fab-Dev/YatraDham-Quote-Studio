import { describe, it, expect } from "vitest";
import { computeTotal, renderShare } from "@/lib/render-share";

describe("share snapshot", () => {
  it("adds GST on net, then TCS on net+GST", () => {
    // 2 pax x 10000 + 1000 service - 500 discount = 20500; GST 5% = 1025; TCS 5% of 21525 = 1076
    expect(computeTotal({ pp: 10000, pax: 2, svc: [{ a: 1000 }], disc: 500, gst: 5, tcs: 5 })).toBe(22601);
  });

  it("never renders customer contacts, bank details, or internal remarks", () => {
    const html = renderShare({
      pkg: "Char Dham",
      email: "secret@example.test",
      phone: "9999999999",
      bank: { account: "private-bank-account" },
      rem: "internal note that must not be shared",
    });
    expect(html).not.toContain("secret@example.test");
    expect(html).not.toContain("9999999999");
    expect(html).not.toContain("private-bank-account");
    expect(html).not.toContain("internal note that must not be shared");
  });

  it("escapes user-provided text in the shared page", () => {
    const html = renderShare({ pkg: "<img src=x onerror=alert(1)>", cust: "<script>bad()</script>" });
    expect(html).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(html).not.toContain("<script>bad()</script>");
  });
});
