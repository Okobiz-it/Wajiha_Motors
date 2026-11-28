"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Wrench,
  AlertCircle,
} from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";
import { useAfterInteractionValidation } from "@/components/ui/useFieldValidation";

export function Footer() {
  const { showToast } = useFixTurbo();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useAfterInteractionValidation(formRef, true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current?.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }
    setSubscribed(true);
    setEmail("");
    formRef.current?.reset();
    showToast("Subscribed to FixTurbo exclusive deals & maintenance alerts!");
  };

  return (
    <footer id="footer" className="bg-[#0B192C] text-slate-300 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Summary */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#142640] border border-white/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute -right-2 -bottom-2 w-5 h-5 bg-[#D91E2A] rotate-45" />
                <Wrench className="w-4 h-4 text-white relative z-10" aria-hidden="true" />
              </div>
              <span className="font-heading text-2xl font-extrabold uppercase tracking-tight">
                <span className="text-[#D91E2A]">Fix</span>
                <span className="text-white">Turbo</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Your all-in-one automotive destination for new &amp; 180-point certified refurbished
              vehicles, genuine OEM &amp; performance parts, and ASE-certified auto care.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                {
                  label: "Facebook",
                  path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
                },
                {
                  label: "Instagram",
                  path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z",
                },
                {
                  label: "Twitter",
                  path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
                },
                {
                  label: "YouTube",
                  path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z M9.75 15.02V8.48l5.75 3.27-5.75 3.27z",
                },
              ].map(({ label, path }) => (
                <a
                  key={label}
                  href="#footer"
                  aria-label={label}
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(`Follow FixTurbo on ${label}`, "info");
                  }}
                  className="w-9 h-9 rounded-lg bg-[#142640] hover:bg-[#D91E2A] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div>
            <h3 className="font-heading text-base font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D91E2A]" />
              Useful Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About FixTurbo", href: "/about" },
                { label: "Buy New & Refurbished Cars", href: "/cars" },
                { label: "Shop Genuine Auto Parts", href: "/parts" },
                { label: "Car Care & Service Combos", href: "/services" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all"
                  >
                    <span className="text-[#D91E2A]">›</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h3 className="font-heading text-base font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D91E2A]" />
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>4820 Apex Motorsport Blvd, Suite 100, Detroit, MI 48201</span>
              </li>
              <li>
                <a href="tel:+11234567890" className="flex items-center gap-2.5 hover:text-white">
                  <Phone className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>+1 123-456-7890</span>
                </a>
              </li>
              <li>
                <a href="mailto:support@fixturbo.com" className="flex items-center gap-2.5 hover:text-white">
                  <Mail className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>support@fixturbo.com</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Mon–Sat: 8:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="font-heading text-base font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D91E2A]" />
              Newsletter
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Get seasonal combo discounts, new arrival alerts, and OEM parts flash deals.
            </p>
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="ft-field space-y-2">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <div className="flex">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  data-error="footer-newsletter-error"
                  className="w-full px-3.5 py-2.5 rounded-l-lg bg-[#142640] border border-white/15 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#D91E2A]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-4 py-2.5 rounded-r-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div id="footer-newsletter-error" className="ft-error-msg text-red-300!">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Enter a valid email like driver@example.com.</span>
              </div>
              {subscribed && (
                <p className="text-xs text-emerald-400 font-medium">
                  You&apos;re subscribed! Watch your inbox for 10% off your first combo.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#07111F]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© 2026 FixTurbo Automotive Group. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/cars" className="hover:text-white transition-colors">
              Vehicle Inventory
            </Link>
            <Link href="/parts" className="hover:text-white transition-colors">
              OEM Parts Catalog
            </Link>
            <Link href="/services" className="hover:text-white transition-colors">
              Service Guarantee
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
