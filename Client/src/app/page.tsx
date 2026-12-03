import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  ArrowRight,
  FileCheck2,
  ShieldCheck,
  Star,
  Truck,
  User,
  Users,
} from "lucide-react";
import { getStorefrontData } from "@/lib/storefront";
import { HomeSearchWidget } from "@/components/home/HomeSearchWidget";
import { HeroBannerSlider } from "@/components/home/HeroBannerSlider";
import { BrandsMarqueeSection } from "@/components/home/BrandsMarqueeSection";
import { FeaturedCarsSection } from "@/components/home/FeaturedCarsSection";
import { PartCard } from "@/components/cards/PartCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-slate-500">
          ওয়াজিহা মোটরস লোড হচ্ছে...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  await connection();
  const storefront = await getStorefrontData();

  const heroSlides = storefront.heroSlides.map((s) => ({
    id: s.id,
    title: s.title || "ওয়াজিহা মোটরস - সার্ভিস, জেনুইন পার্টস ও এক্সপার্ট কেয়ার",
    image: s.image,
  }));

  const featuredPartsPool = storefront.parts.filter((p) => p.trending);
  const trendingParts = (
    featuredPartsPool.length > 0 ? featuredPartsPool : storefront.parts
  ).slice(0, 6);

  const featuredAccPool = storefront.accessories.filter((a) => a.trending);
  const trendingAccessories = (
    featuredAccPool.length > 0 ? featuredAccPool : storefront.accessories
  ).slice(0, 6);

  const featuredServicesPool = storefront.services.filter((s) => s.featured || s.highlighted);
  const homePricingServices = (
    featuredServicesPool.length > 0 ? featuredServicesPool : storefront.services
  ).slice(0, 3);

  const visibleTestimonials = storefront.testimonials.filter((t) => t.active !== false);

  return (
    <div className="bg-white">
      {/* 1. Sliding Static Image Banners */}
      <HeroBannerSlider slides={heroSlides} />

      {/* 2. Search Widget */}
      <HomeSearchWidget
        cars={storefront.cars}
        parts={storefront.parts}
        accessories={storefront.accessories}
        services={storefront.services}
        brands={storefront.brands}
        categories={storefront.categories}
      />

      {/* 3. Our Core Departments */}
      <section className="py-12 lg:py-14 bg-[#F3F4F6] border-b border-[#E5E7EB]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[2px] flex-1 bg-[#D91E2A]/30" />
            <div className="text-center px-2">
              <span className="block text-[11px] font-bold tracking-wider text-[#D91E2A] mb-1">
                আপনার গাড়ির সম্পূর্ণ সমাধান
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0054A6]">
                আমাদের মূল বিভাগসমূহ
              </h2>
            </div>
            <div className="h-[2px] flex-1 bg-[#D91E2A]/30" />
          </div>

          <StaggerGrid className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "গাড়ি বিক্রয়",
                href: "/cars",
                icon: (
                  <svg
                    viewBox="0 0 180 100"
                    className="w-36 h-22 text-[#9CA3AF] group-hover:text-[#0054A6] transition-colors duration-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18 62c0-4 2.5-8.5 7-10.5L39 46l17-19c4-4.5 9.5-7 15.5-7h42c6.5 0 12.5 3 16.5 8l13 17 16 4c4.5 1.2 7.5 5 7.5 9.5V67c0 3-2.5 5.5-5.5 5.5h-11a14 14 0 0 1-27.5 0H60.5a14 14 0 0 1-27.5 0H23.5c-3 0-5.5-2.5-5.5-5.5V62z" />
                    <path
                      d="M59 27h28v17H45l14-17zm33 0h19c4 0 8 2 10.5 5.2L131 44H92V27z"
                      fill="#F3F4F6"
                    />
                    <path d="M156 54l8 2v4l-10-1z" fill="#F3F4F6" />
                    <path d="M22 55l7-1v4l-7 1z" fill="#F3F4F6" />
                    <circle cx="46.5" cy="71" r="14.5" fill="#F3F4F6" />
                    <circle cx="46.5" cy="71" r="11" />
                    <circle cx="46.5" cy="71" r="4.8" fill="#F3F4F6" />
                    <circle cx="136.5" cy="71" r="14.5" fill="#F3F4F6" />
                    <circle cx="136.5" cy="71" r="11" />
                    <circle cx="136.5" cy="71" r="4.8" fill="#F3F4F6" />
                  </svg>
                ),
              },
              {
                title: "জেনুইন অটো পার্টস",
                href: "/parts",
                icon: (
                  <svg
                    viewBox="0 0 180 100"
                    className="w-36 h-22 text-[#9CA3AF] group-hover:text-[#0054A6] transition-colors duration-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <circle cx="84" cy="50" r="35" />
                    <circle cx="84" cy="50" r="27" fill="#F3F4F6" />
                    <circle cx="84" cy="50" r="24" />
                    <circle cx="84" cy="50" r="9.5" fill="#F3F4F6" />
                    <circle cx="84" cy="50" r="5" />
                    <circle cx="84" cy="34" r="2.2" fill="#F3F4F6" />
                    <circle cx="84" cy="66" r="2.2" fill="#F3F4F6" />
                    <circle cx="68" cy="50" r="2.2" fill="#F3F4F6" />
                    <circle cx="100" cy="50" r="2.2" fill="#F3F4F6" />
                    <circle cx="72.5" cy="38.5" r="2.2" fill="#F3F4F6" />
                    <circle cx="95.5" cy="61.5" r="2.2" fill="#F3F4F6" />
                    <circle cx="95.5" cy="38.5" r="2.2" fill="#F3F4F6" />
                    <circle cx="72.5" cy="61.5" r="2.2" fill="#F3F4F6" />
                    <path
                      d="M106 16c16 8 25 26 21 44-1 4-5 6-9 5l-9-3c3-13-2-27-13-35l5-9c1.5-2.5 3.5-3 5-2z"
                      stroke="#F3F4F6"
                      strokeWidth="3"
                    />
                  </svg>
                ),
              },
              {
                title: "অ্যাক্সেসরিজ",
                href: "/accessories",
                icon: (
                  <svg
                    viewBox="0 0 180 100"
                    className="w-36 h-22 text-[#9CA3AF] group-hover:text-[#0054A6] transition-colors duration-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    {/* Engine Oil Bottle Silhouette */}
                    <rect x="74" y="12" width="22" height="8" rx="2" />
                    <path d="M77 20h16l4 10 18 10c4 2.2 6.5 6.4 6.5 11v30a7 7 0 0 1-7 7H65.5a7 7 0 0 1-7-7V41a7 7 0 0 1 3.8-6.2L74 28l3-8z" />
                    <path
                      d="M101 36l11 6.5c2 1.2 3 3.2 3 5.5v16a3 3 0 0 1-3 3h-5V44l-6-3.5V36z"
                      fill="#F3F4F6"
                    />
                    <path
                      d="M84 52c0-4.5 6-11.5 6-11.5s6 7 6 11.5a6 6 0 0 1-12 0z"
                      fill="#F3F4F6"
                    />
                  </svg>
                ),
              },
              {
                title: "অটো সার্ভিসিং",
                href: "/services",
                icon: (
                  <svg
                    viewBox="0 0 180 100"
                    className="w-36 h-22 text-[#9CA3AF] group-hover:text-[#0054A6] transition-colors duration-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M108 32l5-7 7 3-2 8c3 2 5 4 7 7l8-2 3 7-7 5c.5 3 .5 6 0 9l7 5-3 7-8-2c-2 3-4 5-7 7l2 8-7 3-5-7c-3 .5-6 .5-9 0l-5 7-7-3 2-8c-3-2-5-4-7-7l-8 2-3-7 7-5c-.5-3-.5-6 0-9l-7-5 3-7 8 2c2-3 4-5 7-7l-2-8 7-3 5 7c3-.5 6-.5 9 0z" />
                    <circle cx="103.5" cy="58" r="11" fill="#F3F4F6" />
                    <circle cx="103.5" cy="58" r="5" />
                    <path
                      d="M44 26a15 15 0 0 1 19 18l30 30a6.5 6.5 0 0 1-9.2 9.2l-30-30a15 15 0 0 1-18-19l9 9 6.5-6.5-7.3-10.7z"
                      stroke="#F3F4F6"
                      strokeWidth="3.5"
                    />
                  </svg>
                ),
              },
            ].map((dept) => (
              <StaggerItem key={dept.title} className="flex justify-center">
                <Link
                  href={dept.href}
                  className="group flex flex-col items-center justify-center text-center gap-3 py-2 w-full"
                >
                  <div className="flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-300">
                    {dept.icon}
                  </div>
                  <h3 className="font-heading text-lg font-bold tracking-wide text-slate-600 group-hover:text-[#0054A6] transition-colors">
                    {dept.title}
                  </h3>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Popular Brands */}
      <BrandsMarqueeSection brands={storefront.brands} />

      {/* 6. Modern Bangladeshi UI: Why Drivers Choose Wajiah Motors */}
      <section id="why-choose-us" className="py-14 lg:py-[72px] bg-[#F5F7FA] border-y border-[#DCE3EC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#062A53] leading-tight">
                  কেন ড্রাইভাররা বেছে নেন{" "}
                  <span className="text-[#0054A6]">ওয়াজিহা মোটরস</span>
                </h2>
                <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
                  সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুরে অবস্থিত আমাদের আধুনিক শোরুম ও সার্ভিস কমপ্লেক্সে গাড়ি ক্রয়,
                  শতভাগ আসল পার্টস এবং নির্ভুল সার্ভিসিং—সবকিছু পাবেন এক ছাদের নিচে।
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "সার্টিফাইড ইঞ্জিনিয়ার",
                    desc: "হাইব্রিড, এসইউভি ও আধুনিক গাড়ির জন্য অভিজ্ঞ ও প্রশিক্ষিত টেকনিশিয়ান।",
                    Icon: Users,
                  },
                  {
                    title: "১০০% জেনুইন পার্টস",
                    desc: "প্রতিটি স্পেয়ার পার্টস সরাসরি অনুমোদিত ডিস্ট্রিবিউটর থেকে সংগৃহীত ও ওয়ারেন্টিযুক্ত।",
                    Icon: ShieldCheck,
                  },
                  {
                    title: "বিআরটিএ ও কাগজপত্র সহায়তা",
                    desc: "রজিস্ট্রেশন, মালিকানা পরিবর্তন ও ব্যাংক লোনের সম্পূর্ণ ডকুমেন্টেশন সাপোর্ট।",
                    Icon: FileCheck2,
                  },
                  {
                    title: "৬৪ জেলায় ডেলিভারি",
                    desc: "ঢাকার ভেতরে ও বাইরে বিকাশ ও নগদে পেমেন্ট সুবিধাসহ নির্ভরযোগ্য কুরিয়ার ডেলিভারি।",
                    Icon: Truck,
                  },
                ].map(({ title, desc, Icon }) => (
                  <div
                    key={title}
                    className="p-5 rounded-[4px] border border-[#DCE3EC] border-l-4 border-l-[#0054A6] bg-white hover:border-l-[#D91E2A] shadow-2xs hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-[4px] bg-[#0054A6]/10 text-[#0054A6] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-heading text-base font-bold text-[#062A53]">{title}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[4px] bg-white overflow-hidden shadow-xl border border-[#DCE3EC]">
                <div className="relative aspect-[5/4] w-full">
                  <Image
                    src="/images/why-us-mechanic.jpg"
                    alt="ওয়াজিহা মোটরস সার্ভিস বে-তে দক্ষ মেকানিক কাজ করছেন"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Featured Cars for Sale */}
      <FeaturedCarsSection cars={storefront.cars} />

      {/* 8. Trending Car Parts (Fixed full-width cards + Subheading added) */}
      <section className="pt-14 pb-8 lg:pt-[72px] lg:pb-10 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="inline-block text-xs font-bold tracking-wider text-[#D91E2A] mb-2">
              অরিজিনাল ও পারফরম্যান্স আপগ্রেড
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#062A53]">
              জনপ্রিয় কার পার্টস
            </h2>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingParts.map((part) => (
              <StaggerItem key={part.id} className="flex">
                <PartCard part={part} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-9 flex justify-center">
            <Link
              href="/parts"
              className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-[4px] bg-[#0054A6] hover:bg-[#D91E2A] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-colors"
            >
              <span>সকল পার্টস দেখুন</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8B. Trending Car Accessories */}
      <section className="pt-14 pb-8 lg:pt-[72px] lg:pb-10 bg-[#F5F7FA] border-y border-[#DCE3EC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="inline-block text-xs font-bold tracking-wider text-[#D91E2A] mb-2">
              প্রিমিয়াম ইন্টেরিয়র ও গ্যাজেটস
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0054A6]">
              জনপ্রিয় কার অ্যাক্সেসরিজ
            </h2>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingAccessories.map((acc) => (
              <StaggerItem key={acc.id} className="flex">
                <PartCard part={acc} basePath="/accessories" />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-9 flex justify-center">
            <Link
              href="/accessories"
              className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-[4px] bg-[#0054A6] hover:bg-[#D91E2A] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-colors"
            >
              <span>সকল অ্যাক্সেসরিজ দেখুন</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Car Care & Combos */}
      <section className="pt-14 pb-8 lg:pt-[72px] lg:pb-10 bg-white border-b border-[#DCE3EC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="inline-block text-xs font-bold tracking-wider text-[#D91E2A] mb-2">
              স্বচ্ছ নির্ধারিত মূল্যের সার্ভিস বে
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#062A53]">
              কার কেয়ার ও সার্ভিস কম্বো
            </h2>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {homePricingServices.map((srv) => (
              <StaggerItem key={srv.id} className="flex">
                <ServiceCard service={srv} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-9 flex justify-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-[4px] bg-[#0054A6] hover:bg-[#D91E2A] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-colors"
            >
              <span>সকল কম্বো দেখুন</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Customer Reviews (Wave Marquee) */}
      <section className="py-14 lg:py-[72px] bg-white overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <span className="inline-block text-xs font-bold tracking-wider text-[#D91E2A] mb-2">
            যাচাইকৃত গ্রাহকদের অভিজ্ঞতা
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0054A6]">
            গ্রাহক রিভিউ
          </h2>
        </div>

        <div className="ft-marquee-wrapper relative w-full overflow-hidden py-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-20 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-20 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="ft-marquee-ltr">
            {[0, 1].map((loopIdx) => (
              <div key={loopIdx} className="flex gap-4 sm:gap-6 pr-4 sm:pr-6" aria-hidden={loopIdx === 1}>
                {visibleTestimonials.map((t, idx) => (
                  <article
                    key={`${loopIdx}-${t.id}`}
                    className={`ft-wave-card ${
                      idx % 2 === 1 ? "ft-wave-card-alt" : ""
                    } w-[260px] sm:w-[360px] shrink-0 p-4 sm:p-6 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] flex flex-col justify-between gap-3 sm:gap-4 shadow-xs cursor-pointer relative`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {Array.from({ length: Math.max(1, Math.min(5, t.rating || 5)) }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-[4px] bg-white text-[#0054A6] border border-[#DCE3EC]">
                          {t.serviceType}
                        </span>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-3 border-t border-[#DCE3EC]">
                      <div className="w-10 h-10 rounded-[4px] bg-[#0054A6] text-white flex items-center justify-center shrink-0">
                        <User className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-[#062A53] truncate">{t.name}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {t.role}
                          {t.vehicle ? ` • ${t.vehicle}` : ""}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
