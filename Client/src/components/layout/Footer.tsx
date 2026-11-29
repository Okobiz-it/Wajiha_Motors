"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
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
    showToast("ওয়াজিহা মোটরস-এর বিশেষ অফার ও আপডেটের জন্য সাবস্ক্রিপশন সম্পন্ন হয়েছে!");
  };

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
                src="/images/wm-logo.png"
                alt="ওয়াজিহা মোটরস লোগো"
                width={175}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              বাংলাদেশের অন্যতম নির্ভরযোগ্য অটোমোবাইল প্রতিষ্ঠান—নতুন ও রিকন্ডিশনড গাড়ি বিক্রয়,
              শতভাগ আসল অটো পার্টস এবং দক্ষ ইঞ্জিনিয়ার দ্বারা আধুনিক সার্ভিসিং সেবা।
            </p>
            <div className="flex items-center gap-2.5">
              {[
                {
                  label: "Facebook",
                  hoverClass: "hover:bg-[#1877F2]",
                  path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
                },
                {
                  label: "Instagram",
                  hoverClass: "hover:bg-[#E4405F]",
                  path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z",
                },
                {
                  label: "Twitter",
                  hoverClass: "hover:bg-[#1DA1F2]",
                  path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
                },
                {
                  label: "YouTube",
                  hoverClass: "hover:bg-[#FF0000]",
                  path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z M9.75 15.02V8.48l5.75 3.27-5.75 3.27z",
                },
              ].map(({ label, hoverClass, path }) => (
                <a
                  key={label}
                  href="#footer"
                  aria-label={label}
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(`ওয়াজিহা মোটরস-এর ${label} পেজে যুক্ত থাকুন`, "info");
                  }}
                  className={`w-9 h-9 rounded-[4px] bg-[#0B3B75] ${hoverClass} text-white flex items-center justify-center transition-colors`}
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

          {/* Column 3: Dhaka Showroom & Hotline */}
          <div>
            <h3 className="font-heading text-base font-bold tracking-wide text-white mb-4 border-b border-white/15 pb-2">
              ঢাকা শোরুম ও হটলাইন
            </h3>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>ওয়াজিহা মোটরস সেন্টার, ৯৭ শহীদ তাজউদ্দীন আহমদ সরণি, তেজগাঁও শিল্প এলাকা, ঢাকা ১২০৮</span>
              </li>
              <li>
                <a href="tel:+8801715796781" className="flex items-center gap-2.5 hover:text-white">
                  <Phone className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>হটলাইন: ০১৭১৫-৭৯৬৭৮১</span>
                </a>
              </li>
              <li>
                <a href="mailto:support@wajiahmotors.com" className="flex items-center gap-2.5 hover:text-white">
                  <Mail className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>support@wajiahmotors.com</span>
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
              <iframe
                title="ওয়াজিহা মোটরস লোকেশন ম্যাপ"
                src="https://maps.google.com/maps?q=23.7928448,90.3643136&z=14&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-44 border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#041B38]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <p>© ২০২৬ ওয়াজিহা মোটরস বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex items-center gap-4">
            <Link href="/cars" className="hover:text-white transition-colors">
              গাড়ির সংগ্রহ
            </Link>
            <Link href="/parts" className="hover:text-white transition-colors">
              অটো পার্টস ক্যাটালগ
            </Link>
            <Link href="/accessories" className="hover:text-white transition-colors">
              কার অ্যাক্সেসরিজ
            </Link>
            <Link href="/services" className="hover:text-white transition-colors">
              সার্ভিস সেন্টার
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
