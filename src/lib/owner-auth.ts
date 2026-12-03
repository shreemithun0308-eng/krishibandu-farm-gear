import type { TKey } from "./i18n";
import { validatePhone } from "./validation";

export type OwnerProfile = {
  id: string;
  name: string;
  phone: string;
  village: string;
  createdAt: string;
};

export type StoredOwnerAccount = OwnerProfile & {
  salt: string;
  passwordHash: string;
};

export type OwnerRegisterInput = {
  name: string;
  phone: string;
  village: string;
  password: string;
};

export type OwnerRegisterErrors = Partial<Record<keyof OwnerRegisterInput, TKey>>;
export type OwnerLoginErrors = Partial<Record<"phone" | "password", TKey>>;

export const MIN_PASSWORD_LEN = 6;

export function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, "").slice(-10);
}

export function toOwnerProfile(acc: StoredOwnerAccount): OwnerProfile {
  return { id: acc.id, name: acc.name, phone: acc.phone, village: acc.village, createdAt: acc.createdAt };
}

export function validateOwnerRegister(input: OwnerRegisterInput): OwnerRegisterErrors {
  const e: OwnerRegisterErrors = {};
  if (!input.name.trim()) e.name = "errRequired";
  if (!input.phone.trim()) e.phone = "errRequired";
  else if (!validatePhone(input.phone)) e.phone = "errPhone";
  if (!input.village.trim()) e.village = "errRequired";
  if (!input.password) e.password = "errRequired";
  else if (input.password.length < MIN_PASSWORD_LEN) e.password = "errPasswordShort";
  return e;
}

export function validateOwnerLogin(phone: string, password: string): OwnerLoginErrors {
  const e: OwnerLoginErrors = {};
  if (!phone.trim()) e.phone = "errRequired";
  else if (!validatePhone(phone)) e.phone = "errPhone";
  if (!password) e.password = "errRequired";
  return e;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function makeSalt(): string {
  const bytes = new Uint8Array(16);
  if (typeof globalThis.crypto?.getRandomValues === "function") {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return bytesToHex(bytes);
}

function fallbackHash(input: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `fb:${(h2 >>> 0).toString(16).padStart(8, "0")}${(h1 >>> 0).toString(16).padStart(8, "0")}`;
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return fallbackHash(`${salt}:${password}`);
  const enc = new TextEncoder();
  const keyMaterial = await subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await subtle.deriveBits(
    { name: "PBKDF2", salt: enc.encode(salt), iterations: 60000, hash: "SHA-256" },
    keyMaterial,
    256,
  );
  return `pbkdf2:${bytesToHex(new Uint8Array(bits))}`;
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function registerAccount(
  accounts: StoredOwnerAccount[],
  input: OwnerRegisterInput,
): Promise<{ ok: true; owner: OwnerProfile; accounts: StoredOwnerAccount[] } | { ok: false; error: TKey }> {
  const phone = normalizePhone(input.phone);
  if (accounts.some((a) => normalizePhone(a.phone) === phone)) {
    return { ok: false, error: "errPhoneTaken" };
  }
  const salt = makeSalt();
  const passwordHash = await hashPassword(input.password, salt);
  const account: StoredOwnerAccount = {
    id: `owner-${Date.now()}-${makeSalt().slice(0, 6)}`,
    name: input.name.trim().slice(0, 60),
    phone,
    village: input.village.trim().slice(0, 60),
    createdAt: new Date().toISOString(),
    salt,
    passwordHash,
  };
  return { ok: true, owner: toOwnerProfile(account), accounts: [account, ...accounts] };
}

export async function authenticateAccount(
  accounts: StoredOwnerAccount[],
  phoneRaw: string,
  password: string,
): Promise<{ ok: true; owner: OwnerProfile } | { ok: false; error: TKey }> {
  const phone = normalizePhone(phoneRaw);
  const acc = accounts.find((a) => normalizePhone(a.phone) === phone);
  if (!acc) return { ok: false, error: "errInvalidLogin" };
  const candidate = await hashPassword(password, acc.salt);
  if (!safeEqual(candidate, acc.passwordHash)) return { ok: false, error: "errInvalidLogin" };
  return { ok: true, owner: toOwnerProfile(acc) };
}