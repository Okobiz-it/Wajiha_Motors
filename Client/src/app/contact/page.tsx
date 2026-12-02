import type { Metadata } from "next";
import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { ContactClient } from "@/components/contact/ContactClient";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "যোগাযোগ করুন | ওয়াজিহা মোটরস",
  description:
    "সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুরে ওয়াজিহা মোটরস শোরুম ও সার্ভিস সেন্টারে যোগাযোগ করুন—গাড়ি ক্রয়, জেনুইন স্পেয়ার পার্টস এবং অটো সার্ভিসিংয়ের জন্য।",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen">
      {/* Corporate Header */}
      <PageHeroBanner
        breadcrumb="যোগাযোগ করুন"
        eyebrow="২৪/৭ গ্রাহক সহায়তা"
        title="ওয়াজিহা মোটরস-এর সাথে যোগাযোগ করুন"
        description="দিনাজপুরের সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুরে অবস্থিত আমাদের শোরুম ও সার্ভিস কমপ্লেক্স পরিদর্শন করুন, হটলাইনে কল করুন অথবা সরাসরি আমাদের বিক্রয় ও ইঞ্জিনিয়ারিং টিমকে বার্তা পাঠান।"
      />

      {/* Main Content */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Columns: Showroom & Hotline Details */}
          <RevealSection className="lg:col-span-5">
            <div className="bg-white rounded-[4px] border border-[#DCE3EC] border-t-4 border-t-[#0054A6] p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="pb-4 border-b border-[#DCE3EC]">
                <span className="text-[11px] font-bold tracking-widest text-[#D91E2A]">
                  প্রধান কার্যালয় ও সার্ভিস কমপ্লেক্স
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#062A53] mt-0.5">
                  দিনাজপুর শোরুম
                </h2>
              </div>

              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-3.5 p-3.5 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC]">
                  <div className="w-10 h-10 rounded-[4px] bg-[#0054A6] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-bold text-[#062A53]">ঠিকানা</p>
                    <p className="leading-relaxed mt-0.5">
                      সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুর
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC]">
                  <div className="w-10 h-10 rounded-[4px] bg-[#D91E2A] text-white flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-[#062A53]">মোবাইল ও হটলাইন</p>
                    <div>
                      <a
                        href="tel:+8801974796781"
                        className="inline-block text-[#0054A6] hover:text-[#D91E2A] font-bold"
                      >
                        ওয়াজিহা মোটরস: 01974796781
                      </a>
                    </div>
                    <div>
                      <a
                        href="tel:+8801715796781"
                        className="inline-block text-[#0054A6] hover:text-[#D91E2A] font-bold"
                      >
                        ব্যক্তিগত: 01715796781
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC]">
                  <div className="w-10 h-10 rounded-[4px] bg-[#062A53] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-[#062A53]">ইমেইল সাপোর্ট</p>
                    <div>
                      <a
                        href="mailto:hossenrafaet@gmail.com"
                        className="inline-block text-[#0054A6] hover:text-[#D91E2A] font-medium"
                      >
                        hossenrafaet@gmail.com
                      </a>
                    </div>
                    <div>
                      <a
                        href="mailto:m.rafaeth@yahoo.com"
                        className="inline-block text-[#0054A6] hover:text-[#D91E2A] font-medium"
                      >
                        m.rafaeth@yahoo.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC]">
                  <div className="w-10 h-10 rounded-[4px] bg-white border border-[#DCE3EC] text-[#0054A6] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-bold text-[#062A53]">শোরুম ও সার্ভিস সময়সূচি</p>
                    <p className="mt-0.5">শনিবার – বৃহস্পতিবার: সকাল ৯:০০ – রাত ৮:০০</p>
                    <p className="text-xs text-slate-500 mt-0.5">শুক্রবার: দুপুর ২:৩০ – রাত ৮:০০</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href="tel:+8801974796781"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs tracking-wide transition-colors"
                >
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>কল করুন</span>
                </a>
                <a
                  href="https://maps.app.goo.gl/Zv8yZNYNpN17maYCA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[4px] border border-[#0054A6] text-[#0054A6] hover:bg-[#0054A6] hover:text-white font-heading font-bold text-xs tracking-wide transition-colors"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>ম্যাপে দেখুন</span>
                </a>
              </div>
            </div>
          </RevealSection>

          {/* Right 7 Columns: Interactive Contact Form */}
          <RevealSection delay={0.08} className="lg:col-span-7">
            <ContactClient />
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
