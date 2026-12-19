import { describe, expect, it } from "vitest";
import { validateBooking, validateListing } from "@/lib/validation";
import { SAMPLE_LISTINGS, sortAndFilter } from "@/lib/data";

const base = { startDate: "2026-11-10", duration: "2", unit: "days" as const, delivery: "deliver" as const, name: "Ravi", phone: "9876543210", note: "" };
const today = new Date(2026, 10, 4);

describe("booking rules", () => {
  it("accepts a valid request", () => expect(validateBooking(base, today)).toEqual({}));
  it("rejects past dates", () => expect(validateBooking({ ...base, startDate: "2026-11-01" }, today).startDate).toBe("errDate"));
  it("rejects invalid phone", () => expect(validateBooking({ ...base, phone: "12345" }, today).phone).toBe("errPhone"));
  it("requires name", () => expect(validateBooking({ ...base, name: " " }, today).name).toBe("errRequired"));
});

describe("listing rules", () => {
  it("rejects price under ₹100", () =>
    expect(validateListing({ name: "x", category: "Tractors", price: "50", location: "y", phone: "9876543210" }).price).toBe("errPrice"));
});

describe("browse filtering", () => {
  it("sorts by price low to high", () => {
    const r = sortAndFilter(SAMPLE_LISTINGS, { q: "", category: "All", sort: "low", onlyAvailable: false });
    expect(r[0]?.pricePerDay).toBe(400);
  });
  it("filters by location", () => {
    const r = sortAndFilter(SAMPLE_LISTINGS, { q: "mandya", category: "All", sort: "rel", onlyAvailable: false });
    expect(r.map((l) => l.id)).toEqual(["kb-3", "kb-13"]);
  });
  it("searches the new equipment by its Kannada name", () => {
    const r = sortAndFilter(SAMPLE_LISTINGS, { q: "ಡಿಸ್ಕ್ ಹ್ಯಾರೋ", category: "All", sort: "rel", onlyAvailable: false });
    expect(r.map((l) => l.id)).toEqual(["kb-22"]);
  });
});

describe("plantation-to-harvest equipment", () => {
  const additions = SAMPLE_LISTINGS.filter((listing) => Number(listing.id.replace("kb-", "")) >= 22);

  it("includes all nine requested machines with Kannada names and dedicated photos", () => {
    expect(additions.map((listing) => listing.name)).toEqual([
      "Tractor Disc Harrow (16 Disc)",
      "Heavy Subsoiler (Deep Ripper)",
      "Tractor Ridger & Furrower (3-Row)",
      "Fertilizer & Seed Broadcaster",
      "Sprinkler Irrigation Set & Pipes",
      "Backpack / Side-Pack Brush Cutter",
      "Motorized Chaff Cutter",
      "Tractor Round Hay Baler",
      "Motorized Winnowing Fan & Cleaner",
    ]);
    expect(additions.every((listing) => listing.nameKn.length > 0 && listing.image.length > 0)).toBe(true);
    expect(new Set(additions.map((listing) => listing.image)).size).toBe(9);
  });

  it("retains the demo rental prices from the agreed Karnataka examples", () => {
    expect(additions.map(({ pricePerHour, pricePerDay }) => [pricePerHour, pricePerDay])).toEqual([
      [550, 3800],
      [650, 4500],
      [400, 2800],
      [350, 2000],
      [null, 600],
      [150, 900],
      [null, 400],
      [1800, 12000],
      [null, 350],
    ]);
  });
});

import { whatsappLink } from "@/lib/validation";
describe("owner WhatsApp link", () => {
  it("builds wa.me link with +91 from listing phone", () => expect(whatsappLink("98450 12345")).toBe("https://wa.me/919845012345"));
  it("handles +91 prefix", () => expect(whatsappLink("+91-9845012345")).toBe("https://wa.me/919845012345"));
  it("returns null without a valid phone", () => expect(whatsappLink(undefined)).toBeNull());
});
