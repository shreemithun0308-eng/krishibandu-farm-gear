import { describe, expect, it } from "vitest";
import { decideBooking, ownerListings, ownerRequests } from "@/lib/owner-bookings";
import { SAMPLE_LISTINGS } from "@/lib/data";
import type { Booking } from "@/lib/store";

const ownerAEquipment = SAMPLE_LISTINGS.slice(0, 1).map((l) => ({ ...l, id: "owner-a-tractor", ownerId: "owner-a", userAdded: true }));
const ownerBEquipment = SAMPLE_LISTINGS.slice(1, 2).map((l) => ({ ...l, id: "owner-b-rotavator", ownerId: "owner-b", userAdded: true }));
const allUserListings = [...ownerAEquipment, ...ownerBEquipment];
const request: Booking = { id: "KB-1", listingId: "owner-a-tractor", listingName: "Tractor", listingNameKn: "ಟ್ರ್ಯಾಕ್ಟರ್", image: "", startDate: "2026-11-10", duration: 2, unit: "days", delivery: "pickup", name: "Ravi", phone: "9876543210", note: "", estimate: 4000, createdAt: "2026-11-09" };
const requestB: Booking = { ...request, id: "KB-2", listingId: "owner-b-rotavator" };

describe("owner decisions", () => {
  it("isolates listings and incoming requests per owner account", () => {
    const aList = ownerListings(allUserListings, "owner-a");
    const bList = ownerListings(allUserListings, "owner-b");
    expect(aList.map((l) => l.id)).toEqual(["owner-a-tractor"]);
    expect(bList.map((l) => l.id)).toEqual(["owner-b-rotavator"]);
    expect(ownerRequests([request, requestB, { ...request, id: "KB-3", listingId: "sample" }], aList).map((b) => b.id)).toEqual(["KB-1"]);
    expect(ownerRequests([request, requestB], bList).map((b) => b.id)).toEqual(["KB-2"]);
  });
  it("prevents Owner B from confirming or declining Owner A's booking", () => {
    const bList = ownerListings(allUserListings, "owner-b");
    expect(decideBooking([request], bList, "KB-1", "confirmed")[0]?.status).toBeUndefined();
    expect(decideBooking([request], bList, "KB-1", "declined")[0]?.status).toBeUndefined();
  });
  it("returns no listings when signed out", () => expect(ownerListings(allUserListings, null)).toEqual([]));
  it("accepts a pending request", () => expect(decideBooking([request], ownerAEquipment, "KB-1", "confirmed")[0]?.status).toBe("confirmed"));
  it("declines a pending request", () => expect(decideBooking([request], ownerAEquipment, "KB-1", "declined")[0]?.status).toBe("declined"));
  it("does not decide bookings for other equipment", () => expect(decideBooking([request], [], "KB-1", "confirmed")[0]?.status).toBeUndefined());
  it("does not change an already confirmed booking", () => expect(decideBooking([{ ...request, status: "confirmed" }], ownerAEquipment, "KB-1", "declined")[0]?.status).toBe("confirmed"));
});