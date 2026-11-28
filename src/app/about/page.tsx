import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Car,
  CheckCircle2,
  ChevronRight,
  Cog,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | FixTurbo Automotive",
  description:
    "Learn about FixTurbo's 24+ years of automotive excellence uniting certified vehicle sales, genuine OEM parts, and master-certified car care.",
};

const METRICS = [
  { value: "24+ Years", label: "Automotive Heritage" },
  { value: "180-Point", label: "Inspection Standard" },
  { value: "12,000+", label: "Cars, Parts & Services" },
  { value: "4.9 / 5.0", label: "Verified Driver Rating" },
];

const PILLARS = [
  {
    step: "01",
    title: "New & Certified Cars",
    desc: "Every refurbished vehicle undergoes a 180-point mechanical, electrical, and chassis certification before reaching our showroom.",
    href: "/cars",
    cta: "Explore Cars",
    Icon: Car,
  },
  {
    step: "02",
    title: "100% Genuine OEM Parts",
    desc: "Direct-sourced Brembo, OSRAM, Mobil 1, Bosch, and BBS components with guaranteed fitment and fast Inside & Outside Dhaka delivery.",
    href: "/parts",
    cta: "Shop Parts",
    Icon: Cog,
  },
  {
    step: "03",
    title: "Master Auto Care Bays",
    desc: "ASE-certified technicians handling everything from 30-minute RO foam washes to full-synthetic mechanical overhauls and combos.",
    href: "/services",
    cta: "View Services",
    Icon: Wrench,
  },
];

const TEAM = [
  {
    name: "Engr. Tariqul Islam",
    role: "Chief Diagnostic Engineer",
    cert: "ASE Master Technician • 18 Yrs",
    specialty: "Hybrid Powertrains & ECU Telemetry",
  },
  {
    name: "Farhana Karim",
    role: "Head of Vehicle Certification",
    cert: "180-Point Lead Inspector • 12 Yrs",
    specialty: "Chassis Integrity & Quality Assurance",
  },
  {
    name: "Rashedul Alam",
    role: "OEM Parts & Fitment Director",
    cert: "Motorsport Supply Specialist • 14 Yrs",
    specialty: "Braking Systems, Suspension & Lighting",
  },
  {
    name: "Nabil Chowdhury",
    role: "Detailing & Paint Care Lead",
    cert: "IDA Certified Detailer • 10 Yrs",
    specialty: "Ceramic Coatings & Interior Steam Care",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#0B192C] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-1/2 bg-[#142640] [clip-path:polygon(25%_0,100%_0,100%_100%,0%_100%)]"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-0 right-[46%] w-16 h-full bg-[#D91E2A] -skew-x-12"
        />
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-white font-semibold">About Us</span>
          </nav>
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
            24+ Years of Trust &amp; Engineering
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
            About FixTurbo
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl leading-relaxed">
            Built by automotive engineers for drivers who demand transparency — uniting certified
            car buying, genuine OEM parts, and precision car care under one roof.
          </p>
        </div>
      </section>

      {/* 2. Our Story & Mission */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A]">
              Our Story &amp; Philosophy
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C] leading-tight">
              One Trusted Destination for Every Mile Ahead
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              FixTurbo started with a single diagnostic bay and a clear promise: eliminate guesswork
              from car ownership. Drivers shouldn&apos;t have to visit one dealer for a vehicle, an
              unverified shop for spare parts, and a separate garage for maintenance.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Today, our integrated facility combines a 180-point certified showroom, an OEM-verified
              parts warehouse with nationwide delivery, and specialized wash, detailing, and
              mechanical service bays.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "180-Point Certified Refurbished Vehicles",
                "100% Genuine OEM & Motorsport Parts",
                "ASE Master Certified Bay Technicians",
                "Transparent Digital Inspection Reports",
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5 text-sm font-medium text-[#0B192C]">
                  <CheckCircle2 className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-[4px] overflow-hidden border border-[#E2E8F0] shadow-lg">
              <Image
                src="https://plus.unsplash.com/premium_photo-1661575449486-48a42993f78a?auto=format&fit=crop&w=1200&q=80"
                alt="FixTurbo certified technicians inspecting a vehicle in the service bay"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Metrics Strip */}
      <section className="bg-[#0B192C] text-white py-12 border-y border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="p-5 rounded-[4px] bg-[#142640] border border-white/10 text-center"
            >
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-[#D91E2A] tabular-nums">
                {m.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-200 mt-1">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Three Core Verticals */}
      <section className="py-16 bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
              How We Serve Drivers
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C]">
              Our Three Core Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map(({ step, title, desc, href, cta, Icon }) => (
              <article
                key={step}
                className="bg-white rounded-[4px] border border-[#E2E8F0] border-t-4 border-t-[#D91E2A] p-6 flex flex-col justify-between gap-5 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-[4px] bg-[#0B192C] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-2xl font-extrabold text-slate-200">
                      {step}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-extrabold uppercase text-[#0B192C]">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                </div>

                <Link
                  href={href}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-[4px] bg-[#F4F6F9] hover:bg-[#D91E2A] text-[#0B192C] hover:text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>{cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Engineering & Leadership Team */}
      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
                Certified Specialists
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C]">
                Meet Our Lead Engineers
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Award className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
              <span>ISO 9001 &amp; ASE Certified Facility</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] p-6 space-y-3"
              >
                <div className="w-12 h-12 rounded-[4px] bg-[#0B192C] text-white flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#D91E2A]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-extrabold uppercase text-[#0B192C]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D91E2A] mt-0.5">
                    {member.role}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#0B192C] pt-2 border-t border-[#E2E8F0]">
                  {member.cert}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{member.specialty}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Strip */}
      <section className="bg-[#F4F6F9] border-t border-[#E2E8F0] py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-[4px] bg-[#D91E2A] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-extrabold uppercase text-[#0B192C]">
                Experience the FixTurbo Standard Today
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Browse our certified inventory, order genuine OEM parts, or inquire about a car care combo.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/cars"
              className="px-5 py-3 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Browse Cars
            </Link>
            <Link
              href="/parts"
              className="px-5 py-3 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Shop Parts
            </Link>
            <Link
              href="/services"
              className="px-5 py-3 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Auto Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
