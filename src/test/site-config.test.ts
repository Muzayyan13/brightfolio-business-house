import { describe, expect, it } from "vitest";

import { buildMailtoUrl, buildServiceWhatsAppUrl, buildWhatsAppUrl } from "@/lib/site-config";

describe("contact links", () => {
  it("opens WhatsApp with the general enquiry message pre-filled", () => {
    expect(buildWhatsAppUrl()).toMatch(
      /^https:\/\/wa\.me\/\d+\?text=Hello%2C%20I%20would%20like%20to%20discuss%20a%20project\.$/,
    );
  });

  it("includes the selected service name in a service enquiry", () => {
    const url = new URL(buildServiceWhatsAppUrl("Signage Design"));
    expect(url.searchParams.get("text")).toContain("Signage Design");
  });

  it("opens an email with the Project Enquiry subject", () => {
    expect(buildMailtoUrl()).toMatch(/^mailto:[^?]+@[^?]+\?subject=Project%20Enquiry$/);
  });
});
