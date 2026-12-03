"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export function Footer() {
  return (
    <footer id="footer" className="bg-[#062A53] text-slate-200 border-t-4 border-[#0054A6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Corporate Brand Summary */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center bg-white px-3 py-1.5 rounded-[4px] mb-4 shadow-xs"
            >
              <Image
                src="/images/wm-logo.png?v=3"
                alt="ওয়াজিহা মোটরস লোগো"
                width={175}
                height={48}
                unoptimized
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              বাংলাদেশের অন্যতম নির্ভরযোগ্য অটোমোবাইল প্রতিষ্ঠান—নতুন ও রিকন্ডিশনড গাড়ি বিক্রয়,
              শতভাগ আসল অটো পার্টস এবং দক্ষ টেকনিশিয়ান দ্বারা আধুনিক সার্ভিসিং সেবা।
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.facebook.com/share/1KGChD6dNy/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ওয়াজিহা মোটরস Facebook পেজ"
                className="w-9 h-9 rounded-[4px] bg-[#1877F2] hover:bg-[#166FE5] text-white flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-base font-bold tracking-wide text-white mb-4 border-b border-white/15 pb-2">
              প্রয়োজনীয় লিংক
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "হোম পেজ", href: "/" },
                { label: "ওয়াজিহা মোটরস সম্পর্কে", href: "/about" },
                { label: "নতুন ও রিকন্ডিশনড গাড়ি", href: "/cars" },
                { label: "জেনুইন অটো পার্টস কিনুন", href: "/parts" },
                { label: "কার অ্যাক্সেসরিজ কিনুন", href: "/accessories" },
                { label: "অটো সার্ভিস ও কম্বো প্যাকেজ", href: "/services" },
                { label: "গ্যালারি", href: "/gallery" },
                { label: "যোগাযোগ করুন", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-200"
                  >
                    <span className="text-[#D91E2A] font-bold">›</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Showroom & Hotline */}
          <div>
            <h3 className="font-heading text-base font-bold tracking-wide text-white mb-4 border-b border-white/15 pb-2">
              শোরুম ও হটলাইন
            </h3>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুর</span>
              </li>
              <li>
                <a href="tel:+8801974796781" className="flex items-center gap-2.5 hover:text-white">
                  <Phone className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>ওয়াজিহা মোটরস: 01974796781</span>
                </a>
              </li>
              <li>
                <a href="tel:+8801715796781" className="flex items-center gap-2.5 hover:text-white">
                  <Phone className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>ব্যক্তিগত: 01715796781</span>
                </a>
              </li>
              <li>
                <a href="mailto:hossenrafaet@gmail.com" className="flex items-center gap-2.5 hover:text-white">
                  <Mail className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>hossenrafaet@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="mailto:m.rafaeth@yahoo.com" className="flex items-center gap-2.5 hover:text-white">
                  <Mail className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>m.rafaeth@yahoo.com</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>শনি–বৃহস্পতি: সকাল ৯টা – রাত ৮টা</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Google Map */}
          <div>
            <h3 className="font-heading text-base font-bold tracking-wide text-white mb-4 border-b border-white/15 pb-2">
              লোকেশন ম্যাপ
            </h3>
            <div className="rounded-[4px] overflow-hidden border border-white/20 bg-[#0B3B75] shadow-xs">
              <div className="relative">
                <iframe
                  title="ওয়াজিহা মোটরস লোকেশন ম্যাপ — মির্জাপুর, দিনাজপুর"
                  src="https://maps.google.com/maps?q=Government+College+Mor,+Terminal+Road,+Mirzapur,+Dinajpur&z=15&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-40 border-0 pointer-events-none"
                  allowFullScreen
                />
                <a
                  href="https://maps.app.goo.gl/Zv8yZNYNpN17maYCA"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="গুগল ম্যাপে লোকেশন দেখুন"
                  className="absolute inset-0 z-10"
                />
              </div>
              <a
                href="https://maps.app.goo.gl/Zv8yZNYNpN17maYCA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2 px-3 bg-[#0B3B75] hover:bg-[#0054A6] text-xs font-bold text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                <span>গুগল ম্যাপে ডিরেকশন দেখুন</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#041B38]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <p>© ২০২৬ ওয়াজিহা মোটরস বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত।</p>
          <p>
            Developed by{" "}
            <a
              href="https://www.okobiz.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white hover:text-[#D91E2A] transition-colors"
            >
              Okobiz
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
