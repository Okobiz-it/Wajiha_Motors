import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Car,
  CheckCircle2,
  Cog,
  DollarSign,
  ShieldCheck,
  Smile,
  Star,
  Users,
  Wrench,
} from "lucide-react";
import { CAR_PARTS } from "@/data/parts";
import { AUTO_SERVICES } from "@/data/services";
import { TESTIMONIALS } from "@/data/testimonials";
import { HomeSearchWidget } from "@/components/home/HomeSearchWidget";
import { FeaturedCarsSection } from "@/components/home/FeaturedCarsSection";
import { PartCard } from "@/components/cards/PartCard";
import { ServiceCard } from "@/components/cards/ServiceCard";

export default function HomePage() {
  const trendingParts = CAR_PARTS.filter((p) => p.trending).slice(0, 6);

  const homePricingServices = [
    AUTO_SERVICES.find((s) => s.slug === "standard-car-wash")!,
    AUTO_SERVICES.find((s) => s.slug === "major-mechanical-service")!,
    AUTO_SERVICES.find((s) => s.slug === "ultimate-wash-and-service-combo")!,
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative bg-[#0B192C] text-white overflow-hidden">
        {/* Angled red & navy geometric backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-full lg:w-[56%] bg-[#142640] lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0%_100%)]"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 right-[42%] w-24 h-full bg-[#D91E2A] -skew-x-12 opacity-90"
        />

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.03]">
                Your One-Stop{" "}
                <span className="text-[#D91E2A]">Auto</span> Destination
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                Buy New &amp; Refurbished Cars, shop genuine OEM &amp; performance parts, and book
                professional auto services under one trusted roof.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/cars"
                  className="px-6 py-3.5 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 shadow-lg transition-colors"
                >
                  <span>Browse Cars</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/parts"
                  className="px-6 py-3.5 rounded-lg border-2 border-white/80 hover:border-white hover:bg-white hover:text-[#0B192C] text-white font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <span>Shop Parts</span>
                </Link>
              </div>
            </div>

            {/* Right Sleek Sports Car Image (LCP candidate: priority + fetchPriority="high") */}
            <div className="lg:col-span-6">
              <div className="relative aspect-16/10 rounded-2xl overflow-hidden border-4 border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80"
                  alt="Red performance sports coupe featured at FixTurbo"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overlapping Tabbed Search Widget */}
      <HomeSearchWidget />

      {/* 3. Our Core Departments */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
              Three Verticals • One Standard
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C]">
              Our Core Departments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                num: "01",
                title: "Sell Cars",
                subtitle: "New & Refurbished",
                cta: "View Cars",
                href: "/cars",
                Icon: Car,
                image:
                  "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
                desc: "Factory-new rides & 180-point certified refurbished vehicles with transparent inspection history.",
                bullets: ["180-Point Certified Inspection", "Direct Showroom Inquiry"],
              },
              {
                num: "02",
                title: "Car Parts",
                subtitle: "Genuine Parts",
                cta: "Shop Parts",
                href: "/parts",
                Icon: Cog,
                image:
                  "https://plus.unsplash.com/premium_photo-1683141586561-778441f982d0?auto=format&fit=crop&w=1200&q=80",
                desc: "OEM brake rotors, forged alloy wheels, LED headlights, and synthetic lubricants with verified fitment.",
                bullets: ["100% Genuine OEM & Motorsport", "Dhaka & Nationwide Delivery"],
              },
              {
                num: "03",
                title: "Auto Services",
                subtitle: "Repair & Care",
                cta: "Explore Services",
                href: "/services",
                Icon: Wrench,
                image:
                  "https://plus.unsplash.com/premium_photo-1661575449486-48a42993f78a?auto=format&fit=crop&w=1200&q=80",
                desc: "Express washes, mechanical diagnostics, and high-value Wash + Service combos by certified engineers.",
                bullets: ["ASE Master Technicians", "Value Wash & Service Combos"],
              },
            ].map((dept) => (
              <article
                key={dept.title}
                className="group rounded-[4px] border border-[#E2E8F0] hover:border-[#0B192C]/30 border-t-4 border-t-[#D91E2A] overflow-hidden bg-white shadow-[0_1px_3px_rgba(11,25,44,0.05)] hover:shadow-[0_16px_32px_-12px_rgba(11,25,44,0.16)] hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <Link href={dept.href} className="relative h-56 bg-[#0B192C] block overflow-hidden">
                  <Image
                    src={dept.image}
                    alt={dept.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/35 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#0B192C]/90 backdrop-blur-xs text-white text-xs font-heading font-bold tracking-wider">
                      <dept.Icon className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                      <span>{dept.num}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#D91E2A] text-white text-[11px] font-bold uppercase tracking-wider shadow-xs">
                      {dept.subtitle}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-5 right-5">
                    <h3 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-white leading-none">
                      {dept.title}
                    </h3>
                  </div>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600 leading-relaxed">{dept.desc}</p>
                    <ul className="space-y-2 pt-3 border-t border-[#E2E8F0]">
                      {dept.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-xs font-semibold text-[#0B192C]">
                          <CheckCircle2 className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={dept.href}
                    className="h-11 px-4 rounded-[4px] bg-[#0B192C] group-hover:bg-[#D91E2A] text-white font-heading font-bold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-between transition-colors"
                  >
                    <span>{dept.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section id="why-choose-us" className="py-16 lg:py-20 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
                  The FixTurbo Advantage
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C]">
                  Why Drivers Choose FixTurbo
                </h2>
                <p className="text-slate-600 mt-3 text-sm sm:text-base">
                  Whether purchasing your next daily driver, upgrading brakes, or booking an oil
                  service combo, every bay and showroom follows strict master-certified standards.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "Experienced Engineers",
                    desc: "ASE Master Certified technicians & EV specialists.",
                    Icon: Users,
                  },
                  {
                    title: "100% Genuine Parts",
                    desc: "Factory OEM and verified motorsport components only.",
                    Icon: ShieldCheck,
                  },
                  {
                    title: "Transparent Pricing",
                    desc: "Upfront itemized quotes with zero surprise add-ons.",
                    Icon: DollarSign,
                  },
                  {
                    title: "Customer Satisfaction",
                    desc: "4.9★ rating across 12,000+ cars, parts & services.",
                    Icon: Smile,
                  },
                ].map(({ title, desc, Icon }) => (
                  <div
                    key={title}
                    className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F4F6F9] hover:bg-white hover:shadow-sm transition-all"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#D91E2A] text-white flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-base font-bold uppercase text-[#0B192C]">
                      {title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Highlight Box */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#0B192C] text-white overflow-hidden shadow-xl border border-[#142640]">
                <div className="relative h-60 sm:h-72">
                  <Image
                    src="https://plus.unsplash.com/premium_photo-1663039886835-72e12078815b?auto=format&fit=crop&w=1200&q=80"
                    alt="FixTurbo certified engineer performing wheel and brake inspection"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/30 to-transparent" />
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <h3 className="font-heading text-2xl font-bold uppercase">
                    24+ Years of Quality Auto Services
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Every refurbished car passes a 180-point inspection, every replacement part
                    carries a manufacturer warranty, and every service includes a digital health
                    scorecard.
                  </p>

                  <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
                    {[
                      { label: "ASE Certified", value: "Master Techs" },
                      { label: "ISO 9001", value: "OEM Quality" },
                      { label: "Warranty", value: "24-Mo Coverage" },
                    ].map((badge) => (
                      <div key={badge.label} className="bg-[#142640] rounded-lg p-3 text-center">
                        <Award className="w-4 h-4 text-[#D91E2A] mx-auto mb-1" aria-hidden="true" />
                        <p className="text-xs font-bold text-white">{badge.label}</p>
                        <p className="text-[11px] text-slate-400">{badge.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Cars for Sale */}
      <FeaturedCarsSection />

      {/* 6. Trending Car Parts */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
                OEM &amp; Performance Upgrades
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C]">
                Trending Car Parts
              </h2>
            </div>
            <Link
              href="/parts"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B192C] hover:text-[#D91E2A] transition-colors"
            >
              <span>Shop All Parts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingParts.map((part) => (
              <PartCard key={part.id} part={part} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Car Care & Combos */}
      <section className="py-16 lg:py-20 bg-[#F4F6F9] border-y border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
                Transparent Fixed-Price Bays
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C]">
                Car Care &amp; Combos
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                Bundle mechanical servicing with deep exterior &amp; interior care to save up to 25%.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B192C] hover:text-[#D91E2A] transition-colors shrink-0"
            >
              <span>View All Combos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {homePricingServices.map((srv) => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Customer Reviews (Infinite Left-to-Right Marquee) */}
      <section className="py-16 lg:py-20 bg-white overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
            Verified Drivers
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C]">
            Customer Reviews
          </h2>
        </div>

        <div className="ft-marquee-wrapper relative w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="ft-marquee-ltr">
            {[0, 1].map((loopIdx) => (
              <div key={loopIdx} className="flex gap-6 pr-6" aria-hidden={loopIdx === 1}>
                {TESTIMONIALS.map((t) => (
                  <article
                    key={`${loopIdx}-${t.id}`}
                    className="w-[330px] sm:w-[380px] shrink-0 p-6 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] flex flex-col justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {Array.from({ length: t.rating }).map((_, idx) => (
                            <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-[4px] bg-white text-[#0B192C] border border-[#E2E8F0]">
                          {t.serviceType}
                        </span>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed italic">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-3 border-t border-[#E2E8F0]">
                      <div className="w-10 h-10 rounded-[4px] bg-[#0B192C] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {t.avatar}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-[#0B192C] truncate">{t.name}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {t.role} • {t.vehicle}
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
