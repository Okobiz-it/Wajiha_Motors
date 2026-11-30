"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";

interface AdminLoginClientProps {
  demoEmail: string;
  demoPassword: string;
}

export function AdminLoginClient({ demoEmail, demoPassword }: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid email or password.");
        setLoading(false);
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] relative overflow-hidden flex items-center justify-center p-4 sm:p-6">
      {/* Subtle architectural vector background grid */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.35]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="wm-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#DCE3EC" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wm-grid)" />
      </svg>

      {/* Main Split Architectural Card */}
      <div className="relative z-10 w-full max-w-[900px] bg-white rounded-[6px] border border-[#DCE3EC] shadow-[0_20px_50px_-15px_rgba(6,42,83,0.16)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Minimalist Vector Brand Panel */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#062A53] via-[#053A7A] to-[#0054A6] text-white p-8 flex flex-col justify-between relative overflow-hidden">
          {/* Clean Top Red Accent Bar */}
          <div className="absolute top-0 inset-x-0 h-1 bg-[#D91E2A]" />

          {/* Subtle Vector Circle Halo */}
          <svg
            viewBox="0 0 240 240"
            className="pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 text-white/10"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="1" />
          </svg>

          <div className="space-y-2 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-widest text-blue-100">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              JWT Protected Access
            </span>
            <h1 className="font-heading text-2xl font-extrabold uppercase tracking-wide leading-tight pt-2">
              WAJIAH MOTORS
              <span className="block text-blue-200 text-sm font-semibold mt-1 tracking-wider">
                CMS &amp; Operations Desk
              </span>
            </h1>
          </div>

          {/* Crisp Automotive Vector Illustration */}
          <div className="my-8 relative z-10 flex items-center justify-center">
            <svg viewBox="0 0 280 150" className="w-full max-w-[230px] h-auto" fill="none" aria-hidden="true">
              {/* Precision Floor Grid Line */}
              <line x1="16" y1="126" x2="264" y2="126" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="1.5" />
              {/* Automotive Vector Silhouette */}
              <path
                d="M36 96c0-6 4-13 11-16l22-9 26-26c6-6 14-10 23-10h54c9 0 18 4 24 11l19 25 23 6c7 2 11 7 11 14v11c0 4-3 7-7 7h-14a20 20 0 0 1-39 0H93a20 20 0 0 1-39 0H43c-4 0-7-3-7-7V96z"
                fill="#FFFFFF"
                fillOpacity="0.1"
                stroke="#FFFFFF"
                strokeOpacity="0.85"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Windshield & Cabin Line */}
              <path
                d="M95 45h42v25H74l21-25zm50 0h28c6 0 12 3 16 8l13 17h-57V45z"
                fill="#60A5FA"
                fillOpacity="0.18"
                stroke="#93C5FD"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Front & Rear Wheels */}
              <circle cx="73.5" cy="113" r="15" fill="#062A53" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="73.5" cy="113" r="5.5" fill="#D91E2A" />
              <circle cx="206.5" cy="113" r="15" fill="#062A53" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="206.5" cy="113" r="5.5" fill="#D91E2A" />
              {/* Diagnostic Telemetry Arcs */}
              <path
                d="M208 26a22 22 0 0 1 22 22"
                stroke="#34D399"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M208 18a30 30 0 0 1 30 30"
                stroke="#34D399"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="3 4"
              />
            </svg>
          </div>

          <p className="text-[11px] text-blue-100/80 leading-relaxed relative z-10">
            Manage vehicles, genuine auto parts, accessories, auto care combos, and verified bKash/Nagad receipts in real time.
          </p>
        </div>

        {/* Right Clean Minimal Login Form */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center bg-white">
          <div className="max-w-sm w-full mx-auto space-y-6">
            {/* Wajiah Motors Official Logo */}
            <div className="space-y-3">
              <Image
                src="/images/wm-logo.png"
                alt="WAJIAH MOTORS"
                width={190}
                height={52}
                priority
                className="h-11 w-auto object-contain"
              />
              <div>
                <h2 className="font-heading text-2xl font-extrabold uppercase text-[#062A53]">
                  Admin Sign In
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Enter your administrator credentials to access the dashboard.
                </p>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="px-3.5 py-2.5 rounded-[4px] bg-red-50 border border-red-200 text-xs font-semibold text-[#D91E2A]"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-login-email"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-login-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@wajiahmotors.com"
                    className="w-full h-11 pl-10 pr-3.5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA]/60 text-sm text-[#062A53] focus:bg-white focus:outline-none focus:border-[#0054A6] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-login-password"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••"
                    className="w-full h-11 pl-10 pr-10 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA]/60 text-sm text-[#062A53] focus:bg-white focus:outline-none focus:border-[#0054A6] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#062A53] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] disabled:opacity-60 text-white font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{loading ? "Verifying Session..." : "Sign In"}</span>
                {!loading && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>
            </form>

            {/* Minimal Single-Line Demo Account Helper */}
            <div className="pt-4 border-t border-[#DCE3EC] flex items-center justify-between gap-3 text-[11px] text-slate-500">
              <div className="truncate">
                <span className="font-bold text-[#062A53]">Demo:</span>{" "}
                <span className="font-mono">{demoEmail}</span>{" "}
                <span className="text-slate-300">/</span>{" "}
                <span className="font-mono">{demoPassword}</span>
              </div>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="px-2.5 py-1 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:border-[#0054A6] text-[#0054A6] font-bold shrink-0 cursor-pointer transition-colors"
              >
                Fill
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
