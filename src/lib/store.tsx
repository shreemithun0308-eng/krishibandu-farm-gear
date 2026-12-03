import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SAMPLE_LISTINGS, type Listing } from "./data";
import { decideBooking, ownerListings, type BookingStatus } from "./owner-bookings";
import {
  authenticateAccount,
  registerAccount,
  toOwnerProfile,
  type OwnerProfile,
  type OwnerRegisterInput,
  type StoredOwnerAccount,
} from "./owner-auth";
import type { TKey } from "./i18n";

export type Booking = {
  id: string;
  listingId: string;
  listingName: string;
  listingNameKn: string;
  image: string;
  startDate: string;
  duration: number;
  unit: "hours" | "days";
  delivery: "deliver" | "pickup";
  name: string;
  phone: string;
  note: string;
  estimate: number;
  createdAt: string;
  status?: BookingStatus;
};

type Ctx = {
  listings: Listing[];
  userListings: Listing[];
  ownerEquipment: Listing[];
  currentOwner: OwnerProfile | null;
  ownerAccountCount: number;
  registerOwner: (input: OwnerRegisterInput) => Promise<{ ok: true; owner: OwnerProfile } | { ok: false; error: TKey }>;
  loginOwner: (phone: string, password: string) => Promise<{ ok: true; owner: OwnerProfile } | { ok: false; error: TKey }>;
  logoutOwner: () => void;
  addListing: (l: Listing) => void;
  removeListing: (id: string) => void;
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  removeBooking: (id: string) => void;
  decideRequest: (id: string, status: "confirmed" | "declined") => void;
  location: string;
  setLocation: (s: string) => void;
  selectedId: string | null;
  openListing: (id: string | null) => void;
};

const StoreContext = createContext<Ctx | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [userListings, setUserListings] = useState<Listing[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [accounts, setAccounts] = useState<StoredOwnerAccount[]>([]);
  const [sessionOwnerId, setSessionOwnerId] = useState<string | null>(null);
  const [location, setLocationState] = useState("Bengaluru, Karnataka");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUserListings(load("kb-listings", []));
    setBookings(load("kb-bookings", []));
    setAccounts(load("kb-owners", []));
    setSessionOwnerId(load<string | null>("kb-owner-session", null));
    setLocationState(load("kb-location", "Bengaluru, Karnataka"));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("kb-listings", JSON.stringify(userListings)); }, [userListings, ready]);
  useEffect(() => { if (ready) localStorage.setItem("kb-bookings", JSON.stringify(bookings)); }, [bookings, ready]);
  useEffect(() => { if (ready) localStorage.setItem("kb-owners", JSON.stringify(accounts)); }, [accounts, ready]);
  useEffect(() => {
    if (!ready) return;
    if (sessionOwnerId) localStorage.setItem("kb-owner-session", JSON.stringify(sessionOwnerId));
    else localStorage.removeItem("kb-owner-session");
  }, [sessionOwnerId, ready]);
  useEffect(() => { if (ready) localStorage.setItem("kb-location", JSON.stringify(location)); }, [location, ready]);

  const listings = useMemo(() => [...userListings, ...SAMPLE_LISTINGS], [userListings]);
  const currentOwner = useMemo(() => {
    if (!sessionOwnerId) return null;
    const found = accounts.find((a) => a.id === sessionOwnerId);
    return found ? toOwnerProfile(found) : null;
  }, [accounts, sessionOwnerId]);
  const ownerEquipment = useMemo(() => ownerListings(userListings, currentOwner?.id ?? null), [userListings, currentOwner]);

  const registerOwner = async (input: OwnerRegisterInput) => {
    const res = await registerAccount(accounts, input);
    if (!res.ok) return res;
    setAccounts(res.accounts);
    setSessionOwnerId(res.owner.id);
    return { ok: true as const, owner: res.owner };
  };

  const loginOwner = async (phone: string, password: string) => {
    const res = await authenticateAccount(accounts, phone, password);
    if (!res.ok) return res;
    setSessionOwnerId(res.owner.id);
    return res;
  };

  const logoutOwner = () => setSessionOwnerId(null);

  return (
    <StoreContext.Provider
      value={{
        listings,
        userListings,
        ownerEquipment,
        currentOwner,
        ownerAccountCount: accounts.length,
        registerOwner,
        loginOwner,
        logoutOwner,
        addListing: (l) => setUserListings((p) => [currentOwner ? { ...l, ownerId: l.ownerId ?? currentOwner.id } : l, ...p]),
        removeListing: (id) => setUserListings((p) => p.filter((x) => !(x.id === id && currentOwner && x.ownerId === currentOwner.id))),
        bookings,
        addBooking: (b) => setBookings((p) => [b, ...p]),
        removeBooking: (id) => setBookings((p) => p.filter((x) => x.id !== id)),
        decideRequest: (id, status) => setBookings((p) => decideBooking(p, ownerEquipment, id, status)),
        location,
        setLocation: setLocationState,
        selectedId,
        openListing: setSelectedId,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const c = useContext(StoreContext);
  if (!c) throw new Error("useStore outside provider");
  return c;
}
