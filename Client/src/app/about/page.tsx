import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Cog,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { OilBottleIcon } from "@/components/icons/OilBottleIcon";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { getStorefrontData } from "@/lib/storefront";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে | ওয়াজিহা মোটরস",
  description:
    "বাংলাদেশে ২৪+ বছরের অভিজ্ঞতা নিয়ে ওয়াজিহা মোটরস—পরীক্ষিত গাড়ি বিক্রয়, জেনুইন অটো পার্টস, অ্যাক্সেসরিজ ও মাস্টার-সার্টিফাইড গাড়ি সার্ভিসিং।",
};

const PILLARS = [
  {
    step: "০১",
    title: "নতুন ও রিকন্ডিশন্ড গাড়ি",
    desc: "নতুন ও রিকন্ডিশন্ড গাড়ির আকর্ষণীয় কালেকশন থেকে আপনার পছন্দ ও বাজেট অনুযায়ী খুঁজে নিন কাঙ্ক্ষিত গাড়ি।",
    href: "/cars",
    cta: "গাড়ি দেখুন",
    Icon: Car,
  },
  {
    step: "০২",
    title: "জেনুইন অটো পার্টস",
    desc: "আপনার গাড়ির পারফরম্যান্স, নিরাপত্তা ও স্থায়িত্ব নিশ্চিত করতে সংগ্রহ করুন মানসম্মত ও নির্ভরযোগ্য অটো পার্টস। রয়েছে সহজ অর্ডার ও সারাদেশে ডেলিভারির সুবিধা।",
    href: "/parts",
    cta: "পার্টস কিনুন",
    Icon: Cog,
  },
  {
    step: "০৩",
    title: "প্রিমিয়াম কার অ্যাক্সেসরিজ",
    desc: "গাড়ির সৌন্দর্য, আরাম ও ব্যবহারিক সুবিধা বাড়াতে খুঁজে নিন আপনার পছন্দের কার অ্যাক্সেসরিজ। আপনার প্রতিদিনের ড্রাইভিং অভিজ্ঞতাকে আরও উপভোগ্য করে তুলুন।",
    href: "/accessories",
    cta: "অ্যাক্সেসরিজ কিনুন",
    Icon: OilBottleIcon,
  },
  {
    step: "০৪",
    title: "পিকআপ ও ট্রাক সার্ভিস",
    desc: "অভিজ্ঞ টেকনিশিয়ানদের মাধ্যমে নিন পিকআপ ও ট্রাকের নির্ভরযোগ্য মেকানিক্যাল সার্ভিস ও রক্ষণাবেক্ষণ। আপনার যানবাহনের যত্নে রয়েছে বিভিন্ন সার্ভিস প্যাকেজ ও সাশ্রয়ী কম্বো।",
    href: "/services",
    cta: "সার্ভিস বুক করুন",
    Icon: Truck,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero Banner */}
      <PageHeroBanner
        breadcrumb="আমাদের সম্পর্কে"
        eyebrow="২৪+ বছরের আস্থা ও দক্ষতা"
        title="ওয়াজিহা মোটরস সম্পর্কে"
        description="গাড়ি কেনা, মানসম্মত পার্টস, প্রয়োজনীয় অ্যাক্সেসরিজ থেকে পেশাদার সার্ভিসিং—অটোমোবাইল সংক্রান্ত সব সেবায় আমরা দিচ্ছি নির্ভরযোগ্য সমাধান, একই ছাদের নিচে।"
      />

      {/* 2. Our Story & Mission */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B192C] leading-tight">
              Wajiha Motors – আপনার বিশ্বস্ত অটোমোবাইল সঙ্গী
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Wajiha Motors একটি গ্রাহককেন্দ্রিক অটোমোবাইল প্রতিষ্ঠান, যেখানে যানবাহন বিক্রয়,
              সার্ভিস এবং স্পেয়ার পার্টসের মাধ্যমে গ্রাহকদের নির্ভরযোগ্য সমাধান দেওয়ার লক্ষ্য নিয়ে
              কাজ করা হয়।
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              আমরা বিশ্বাস করি, একটি গাড়ি কেনা শুধু একটি পণ্য কেনা নয়; এটি একটি দীর্ঘমেয়াদি সম্পর্ক
              ও দায়িত্বের শুরু। তাই গ্রাহকের প্রয়োজন, বাজেট ও ব্যবহার বিবেচনা করে সঠিক যানবাহন
              নির্বাচন এবং বিক্রয়-পরবর্তী সহযোগিতা নিশ্চিত করাই আমাদের অঙ্গীকার।
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              পেশাদার অভিজ্ঞতা, আন্তরিক সেবা ও বিশ্বাসের ভিত্তিতে Wajiha Motors গ্রাহকদের জন্য একটি
              নির্ভরযোগ্য অটোমোবাইল সেবা প্রতিষ্ঠান হিসেবে গড়ে উঠতে চায়।
            </p>

            <div className="pt-2">
              <h3 className="font-heading text-lg font-extrabold text-[#0054A6] mb-3">
                আমাদের সেবা
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  "১। ভেহিকেল সার্ভিস",
                  "২। গাড়ি বিক্রি",
                  "৩।সকল ব্যান্ডের স্পেয়ার পার্টস বিক্রি",
                  "৪। কার/ পিকআপ ওয়াশ",
                  "৫। ডেইন্ট, পেইন্ট",
                  "৫। BRTA রেজিস্ট্রেশন, লইসেন্স সহায়তা প্রধান",
                  "৬। আধুনিক স্ক্যানার দিয়ে গাড়ি ডায়গনিসিস করা",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2 text-sm font-semibold text-[#0B192C]">
                    <CheckCircle2 className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-2 bg-white rounded-[4px] border border-[#DCE3EC] ring-1 ring-[#0054A6]/15 shadow-md">
              <div className="rounded-[4px] overflow-hidden bg-[#F5F7FA]">
                <Image
                  src="/images/wajiha-store.jpg"
                  alt="ওয়াজিহা মোটরস শোরুম ও সার্ভিস সেন্টার"
                  width={1200}
                  height={750}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. Founder / Incharge Section */}
      <section className="py-14 bg-[#F5F7FA] border-t border-[#DCE3EC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="max-w-md mx-auto p-2 bg-white rounded-[4px] border border-[#DCE3EC] ring-1 ring-[#0054A6]/15 shadow-md">
                <div className="relative aspect-[4/4.2] rounded-[4px] overflow-hidden bg-white">
                  <Image
                    src="/images/founder-rafayet.jpg"
                    alt="মোঃ রাফায়েত হোসেন — Incharge | Wajiha Motors"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#062A53]">
                  মোঃ রেফায়েত হোসেন
                </h2>
                <p className="text-sm font-bold text-[#D91E2A] mt-1">
                  ফাউন্ডার | ওয়াজিহা মটরস্
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                মোঃ রেফায়েত হোসেন একজন দক্ষ ও অভিজ্ঞ অটোমোবাইল পেশাজীবী, যিনি ১৫ বছরেরও বেশি সময়
                ধরে বাংলাদেশের অটোমোবাইল শিল্পে সেলস, মার্কেটিং ও ব্যবসায়িক কার্যক্রমের সঙ্গে যুক্ত
                রয়েছেন। Nitol Motors Ltd., Ifad Autos Ltd. এবং Rang Motors Ltd.-এর মতো প্রতিষ্ঠানে
                তাঁর কর্মজীবনের অভিজ্ঞতা তাঁকে যানবাহন বিক্রয়, গ্রাহকসেবা, বাজার উন্নয়ন এবং
                অটোমোবাইল ব্যবসা পরিচালনায় সুদৃঢ় দক্ষতা অর্জনে সহায়তা করেছে।
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                কমার্শিয়াল ও প্যাসেঞ্জার ভেহিকেল সেক্টরে তাঁর বাস্তব অভিজ্ঞতা এবং গ্রাহকের চাহিদা
                বোঝার দক্ষতা Wajiha Motors-এর সেবা কার্যক্রমকে আরও নির্ভরযোগ্য ও গ্রাহকবান্ধব করে
                তুলতে গুরুত্বপূর্ণ ভূমিকা রাখছে।
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Wajiha Motors-এর মাধ্যমে তিনি গ্রাহকদের জন্য নির্ভরযোগ্য যানবাহন বিক্রয়, দক্ষ
                সার্ভিস সাপোর্ট এবং জেনুইন স্পেয়ার পার্টস নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ। তাঁর লক্ষ্য
                হচ্ছে সততা, পেশাদারিত্ব ও গ্রাহকের আস্থার ভিত্তিতে Wajiha Motors-কে একটি বিশ্বস্ত
                অটোমোবাইল প্রতিষ্ঠান হিসেবে প্রতিষ্ঠিত করা।
              </p>

              <blockquote className="pt-2 pl-4 border-l-4 border-[#0054A6] font-heading text-base font-bold text-[#062A53]">
                আমাদের অঙ্গীকার: আপনার আস্থা, আমাদের দায়িত্ব।
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Core Verticals */}
      <section className="py-14 bg-[#F4F6F9] border-y border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-bold tracking-widest text-[#D91E2A] mb-2">
              আমাদের সেবার পরিধি
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B192C]">
              আমাদের মূল চারটি স্তম্ভ
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map(({ step, title, desc, href, cta, Icon }) => (
              <article
                key={step}
                className="bg-white rounded-[4px] border border-[#E2E8F0] border-t-4 border-t-[#D91E2A] p-6 flex flex-col justify-between gap-5 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-[4px] bg-[#0054A6] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-2xl font-extrabold text-slate-200">
                      {step}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-extrabold text-[#0B192C]">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                </div>

                <Link
                  href={href}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-[4px] bg-[#F4F6F9] hover:bg-[#D91E2A] text-[#0B192C] hover:text-white font-heading font-bold text-xs tracking-wide transition-colors"
                >
                  <span>{cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engineering & Leadership Team */}
      <section className="py-14 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block text-xs font-bold tracking-widest text-[#D91E2A] mb-2">
                অভিজ্ঞ বিশেষজ্ঞ দল
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B192C]">
                আমাদের প্রধান টেকনিশিয়ানগণ
              </h2>
            </div>
          </div>
          <Suspense
            fallback={
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="h-36 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] animate-pulse"
                  />
                ))}
              </div>
            }
          >
            <EngineersGrid />
          </Suspense>
        </div>
      </section>

      {/* 5. Bottom CTA Strip */}
      <section className="bg-[#F4F6F9] border-t border-[#E2E8F0] py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-[4px] bg-[#D91E2A] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#0B192C]">
                আজই অভিজ্ঞতা নিন ওয়াজিহা মোটরস-এর সেরা সেবার
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                আমাদের শোরুমের গাড়ি দেখুন, আসল পার্টস অর্ডার করুন অথবা কার কেয়ার কম্বো বুক করুন।
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/cars"
              className="px-5 py-3 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs tracking-wide transition-colors"
            >
              গাড়ি দেখুন
            </Link>
            <Link
              href="/parts"
              className="px-5 py-3 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs tracking-wide transition-colors"
            >
              পার্টস কিনুন
            </Link>
            <Link
              href="/accessories"
              className="px-5 py-3 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs tracking-wide transition-colors"
            >
              অ্যাক্সেসরিজ
            </Link>
            <Link
              href="/services"
              className="px-5 py-3 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs tracking-wide transition-colors"
            >
              অটো সার্ভিস
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

async function EngineersGrid() {
  await connection();
  const { engineers } = await getStorefrontData();
  const activeEngineers = engineers.filter((eng) => eng.active !== false);

  if (activeEngineers.length === 0) {
    return (
      <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] p-8 text-center text-sm text-slate-600">
        প্রকৌশলী দলের তথ্য শীঘ্রই হালনাগাদ করা হবে।
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {activeEngineers.map((eng) => (
        <article
          key={eng.id}
          className="rounded-[4px] border border-[#DCE3EC] hover:border-[#0054A6] bg-white p-6 space-y-4 shadow-2xs transition-colors"
        >
          {eng.image ? (
            <div className="relative w-24 h-24 rounded-[4px] overflow-hidden border border-[#DCE3EC] bg-[#F5F7FA]">
              <Image
                src={eng.image}
                alt={eng.name}
                fill
                sizes="96px"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="w-24 h-24 rounded-[4px] bg-[#0054A6] text-white flex items-center justify-center p-3">
              <Image
                src="/images/engineer-icon.png"
                alt=""
                width={68}
                height={68}
                className="w-16 h-16 object-contain"
              />
            </div>
          )}
          <div>
            <h3 className="font-heading text-xl font-extrabold text-[#0B192C] leading-snug">
              {eng.name}
            </h3>
            <p className="text-sm font-bold tracking-wide text-[#D91E2A] mt-1">
              {eng.designation}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
