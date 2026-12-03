import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Lock, UserPlus, LogIn, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DemoBadge } from "@/components/Layout";
import { useLang, type TKey } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { validateOwnerLogin, validateOwnerRegister, type OwnerRegisterInput } from "@/lib/owner-auth";

const emptyReg: OwnerRegisterInput = { name: "", phone: "", village: "", password: "" };

export function OwnerAuthCard() {
  const { t } = useLang();
  const { registerOwner, loginOwner, ownerAccountCount } = useStore();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const touchedMode = useRef(false);
  const [reg, setReg] = useState<OwnerRegisterInput>(emptyReg);
  const [loginPhone, setLoginPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof OwnerRegisterInput, TKey>>>({});
  const [formError, setFormError] = useState<TKey | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!touchedMode.current) setMode(ownerAccountCount > 0 ? "signin" : "signup");
  }, [ownerAccountCount]);

  const switchMode = (next: "signin" | "signup") => {
    touchedMode.current = true;
    setMode(next);
    setErrors({});
    setFormError(null);
  };

  const submitSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateOwnerRegister(reg);
    setErrors(errs);
    setFormError(null);
    if (Object.keys(errs).length) return;
    setBusy(true);
    const res = await registerOwner(reg);
    setBusy(false);
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    setReg(emptyReg);
    toast.success(t("accountCreated"));
  };

  const submitSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateOwnerLogin(loginPhone, loginPassword);
    setErrors(errs);
    setFormError(null);
    if (Object.keys(errs).length) return;
    setBusy(true);
    const res = await loginOwner(loginPhone, loginPassword);
    setBusy(false);
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    setLoginPassword("");
    toast.success(t("welcomeOwner"));
  };

  const Err = ({ k }: { k: keyof OwnerRegisterInput }) =>
    errors[k] ? <p role="alert" className="mt-1 text-sm text-destructive">{t(errors[k]!)}</p> : null;

  return (
    <div className="mx-auto mt-8 max-w-md rounded-3xl border bg-card p-6 shadow-card">
      <div className="grid grid-cols-2 rounded-full border bg-muted/50 p-1 text-sm font-medium" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "signin"}
          onClick={() => switchMode("signin")}
          className={`flex items-center justify-center gap-1.5 rounded-full py-2 transition ${mode === "signin" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          <LogIn className="h-4 w-4" />{t("signIn")}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "signup"}
          onClick={() => switchMode("signup")}
          className={`flex items-center justify-center gap-1.5 rounded-full py-2 transition ${mode === "signup" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          <UserPlus className="h-4 w-4" />{t("createAccount")}
        </button>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-2xl bg-secondary/70 p-3 text-xs text-muted-foreground">
        <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <div className="flex-1">
          <span>{t("offlineAuthNote")}</span> <DemoBadge className="ml-1 align-middle" />
        </div>
      </div>

      {formError && (
        <p role="alert" className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {t(formError)}
        </p>
      )}

      {mode === "signup" ? (
        <form onSubmit={submitSignUp} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="oa-name" className="mb-1 block text-sm font-medium">{t("ownerName")} *</label>
            <input id="oa-name" maxLength={60} autoComplete="name" className="input-field" value={reg.name} onChange={(e) => setReg((p) => ({ ...p, name: e.target.value }))} aria-invalid={!!errors.name} />
            <Err k="name" />
          </div>
          <div>
            <label htmlFor="oa-phone" className="mb-1 block text-sm font-medium">{t("phone")} *</label>
            <input id="oa-phone" type="tel" inputMode="numeric" maxLength={14} placeholder="98XXXXXXXX" autoComplete="tel" className="input-field" value={reg.phone} onChange={(e) => setReg((p) => ({ ...p, phone: e.target.value }))} aria-invalid={!!errors.phone} />
            <Err k="phone" />
          </div>
          <div>
            <label htmlFor="oa-village" className="mb-1 block text-sm font-medium">{t("village")} *</label>
            <input id="oa-village" maxLength={60} placeholder="Mandya, Karnataka" className="input-field" value={reg.village} onChange={(e) => setReg((p) => ({ ...p, village: e.target.value }))} aria-invalid={!!errors.village} />
            <Err k="village" />
          </div>
          <div>
            <label htmlFor="oa-pw" className="mb-1 block text-sm font-medium">{t("password")} *</label>
            <div className="relative">
              <input id="oa-pw" type={showPw ? "text" : "password"} autoComplete="new-password" placeholder={t("passwordHint")} className="input-field pr-11" value={reg.password} onChange={(e) => setReg((p) => ({ ...p, password: e.target.value }))} aria-invalid={!!errors.password} />
              <button type="button" onClick={() => setShowPw((s) => !s)} aria-label={t(showPw ? "hidePassword" : "showPassword")} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground hover:text-foreground">
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <Err k="password" />
          </div>
          <Button type="submit" disabled={busy} className="w-full rounded-full py-5 text-base font-semibold">
            <Lock className="h-4 w-4" />{t("ownerSignUp")}
          </Button>
        </form>
      ) : (
        <form onSubmit={submitSignIn} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="ol-phone" className="mb-1 block text-sm font-medium">{t("phone")} *</label>
            <input id="ol-phone" type="tel" inputMode="numeric" maxLength={14} placeholder="98XXXXXXXX" autoComplete="username" className="input-field" value={loginPhone} onChange={(e) => setLoginPhone(e.target.value)} aria-invalid={!!errors.phone} />
            <Err k="phone" />
          </div>
          <div>
            <label htmlFor="ol-pw" className="mb-1 block text-sm font-medium">{t("password")} *</label>
            <div className="relative">
              <input id="ol-pw" type={showPw ? "text" : "password"} autoComplete="current-password" className="input-field pr-11" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} aria-invalid={!!errors.password} />
              <button type="button" onClick={() => setShowPw((s) => !s)} aria-label={t(showPw ? "hidePassword" : "showPassword")} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground hover:text-foreground">
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <Err k="password" />
          </div>
          <Button type="submit" disabled={busy} className="w-full rounded-full py-5 text-base font-semibold">
            <LogIn className="h-4 w-4" />{t("ownerSignIn")}
          </Button>
        </form>
      )}
    </div>
  );
}