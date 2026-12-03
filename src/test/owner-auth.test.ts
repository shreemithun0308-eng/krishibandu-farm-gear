import { describe, expect, it } from "vitest";
import { authenticateAccount, registerAccount, validateOwnerLogin, validateOwnerRegister } from "@/lib/owner-auth";

describe("offline owner authentication", () => {
  it("validates registration details including name, phone, village and password length", () => {
    expect(validateOwnerRegister({ name: "", phone: "123", village: "", password: "123" })).toEqual({
      name: "errRequired",
      phone: "errPhone",
      village: "errRequired",
      password: "errPasswordShort",
    });
    expect(validateOwnerRegister({ name: "Ramesh", phone: "9845011111", village: "Mandya", password: "secret1" })).toEqual({});
  });

  it("hashes password and authenticates offline with normalized phone", async () => {
    const reg = await registerAccount([], { name: "Ramesh Gowda", phone: "+91 98450 11111", village: "Mandya", password: "tractor99" });
    expect(reg.ok).toBe(true);
    if (!reg.ok) return;
    expect(reg.owner.phone).toBe("9845011111");
    expect(reg.owner.village).toBe("Mandya");
    expect(reg.accounts[0]?.passwordHash).not.toContain("tractor99");

    const okLogin = await authenticateAccount(reg.accounts, "9845011111", "tractor99");
    expect(okLogin.ok).toBe(true);
    if (okLogin.ok) expect(okLogin.owner.name).toBe("Ramesh Gowda");

    const badPw = await authenticateAccount(reg.accounts, "9845011111", "wrongpass");
    expect(badPw).toEqual({ ok: false, error: "errInvalidLogin" });

    const unknownPhone = await authenticateAccount(reg.accounts, "9845099999", "tractor99");
    expect(unknownPhone).toEqual({ ok: false, error: "errInvalidLogin" });
  });

  it("rejects duplicate phone numbers across formats", async () => {
    const first = await registerAccount([], { name: "Ramesh", phone: "9845011111", village: "Mandya", password: "secret1" });
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    const dup = await registerAccount(first.accounts, { name: "Other", phone: "+91-9845011111", village: "Hassan", password: "secret2" });
    expect(dup).toEqual({ ok: false, error: "errPhoneTaken" });
  });

  it("validates login inputs", () => {
    expect(validateOwnerLogin("", "")).toEqual({ phone: "errRequired", password: "errRequired" });
    expect(validateOwnerLogin("9845011111", "secret1")).toEqual({});
  });
});