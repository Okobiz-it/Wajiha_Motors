"use client";

import { FormEvent, useRef, useState } from "react";
import { AlertCircle, Lock, ShieldCheck, X } from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";
import { useAfterInteractionValidation, useModalDialog } from "@/components/ui/useFieldValidation";

export function SignInModal() {
  const { isSignInOpen, closeSignInModal, signIn } = useFixTurbo();
  const dialogRef = useModalDialog(isSignInOpen, closeSignInModal);
  const formRef = useRef<HTMLFormElement>(null);
  useAfterInteractionValidation(formRef, isSignInOpen);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current?.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }
    signIn(email);
    setEmail("");
    setPassword("");
    formRef.current?.reset();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="signin-modal-title"
      className="m-auto w-[min(27rem,calc(100vw-2rem))] rounded-2xl border border-[#E2E8F0] bg-white p-0 text-[#0B192C] shadow-2xl"
    >
      <div className="bg-[#0B192C] px-6 py-5 text-white flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D91E2A] mb-1">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WAJIAH MOTORS Member Portal</span>
          </span>
          <h1 id="signin-modal-title" className="font-heading text-2xl font-bold uppercase">
            Sign In
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Track part orders, saved vehicles, and service history.
          </p>
        </div>
        <button
          type="button"
          onClick={closeSignInModal}
          aria-label="Close sign in dialog"
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
        <div className="ft-field">
          <label htmlFor="signin-email" className="block text-xs font-bold uppercase text-slate-600 mb-1">
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            required
            autoFocus
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="driver@wajiahmotors.com"
            data-error="signin-email-err"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
          />
          <div id="signin-email-err" className="ft-error-msg">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Enter a valid email address.</span>
          </div>
        </div>

        <div className="ft-field">
          <label htmlFor="signin-password" className="block text-xs font-bold uppercase text-slate-600 mb-1">
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            required
            minLength={6}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            data-error="signin-pw-err"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
          />
          <div id="signin-pw-err" className="ft-error-msg">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Password must be at least 6 characters.</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 bg-[#F4F6F9] px-3 py-2 rounded-lg">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span>Demo sign-in: enter any valid email &amp; 6+ char password.</span>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider cursor-pointer transition-colors"
        >
          Sign In to WAJIAH MOTORS
        </button>
      </form>
    </dialog>
  );
}
