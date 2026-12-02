"use client";

import { Mail, Phone, ShieldCheck, User, LogOut } from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";

export function TopUtilityBar() {
  const { openSignInModal, signedInUser, signOut } = useFixTurbo();

  return (
    <div className="bg-[#0B192C] text-slate-200 border-b border-white/10 text-xs sm:text-sm">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-5 overflow-hidden">
          <a
            href="tel:+8801974796781"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span>01974796781</span>
          </a>
          <a
            href="tel:+8801715796781"
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
          >
            <span>/ 01715796781</span>
          </a>
          <a
            href="mailto:hossenrafaet@gmail.com"
            className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
          >
            <Mail className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span>hossenrafaet@gmail.com</span>
          </a>
          <a
            href="mailto:m.rafaeth@yahoo.com"
            className="hidden lg:inline-flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
          >
            <span>m.rafaeth@yahoo.com</span>
          </a>
          <span className="hidden xl:inline-flex items-center gap-1.5 text-slate-400 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            <span>দিনাজপুরে ২৪+ বছরের নির্ভরযোগ্য অটো সেবা</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          {signedInUser ? (
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-white font-medium">
                <User className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                <span>Hi, {signedInUser}</span>
              </span>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={openSignInModal}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#D91E2A] transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
