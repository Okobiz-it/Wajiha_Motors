import { BlogArticle, Testimonial } from "./types";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Marcus Vance",
    role: "Verified Car Buyer",
    vehicle: "2022 BMW 330i M Sport",
    rating: 5,
    quote:
      "Bought my refurbished 330i through FixTurbo and the 180-point inspection report was completely transparent. Brand-new Michelin tires and zero hidden dealer fees.",
    serviceType: "Car Sales",
    avatar: "MV",
  },
  {
    id: "test-2",
    name: "Hannah Lin",
    role: "Parts & Service Customer",
    vehicle: "2024 Toyota RAV4 Hybrid",
    rating: 5,
    quote:
      "Ordered OSRAM LED headlights using the vehicle compatibility bar — arrived in 2 days and their garage installed and aimed them while I grabbed coffee.",
    serviceType: "Parts + Auto Service",
    avatar: "HL",
  },
  {
    id: "test-3",
    name: "Alex Mercer",
    role: "Fleet & Combo Member",
    vehicle: "2024 Ford F-150 Lariat",
    rating: 5,
    quote:
      "The Ultimate Wash & Service Combo is unbeatable value. Synthetic oil, brake check, and full detailing knocked out in one Saturday morning.",
    serviceType: "Ultimate Combo",
    avatar: "AM",
  },
  {
    id: "test-4",
    name: "Nafisa Karim",
    role: "Dhaka Delivery Customer",
    vehicle: "2022 Honda CR-V Hybrid",
    rating: 5,
    quote:
      "Paid via bKash at checkout for Brembo rotors and Bosch ceramic pads — arrived inside Dhaka the very next morning with genuine sealed packaging.",
    serviceType: "Genuine Parts",
    avatar: "NK",
  },
  {
    id: "test-5",
    name: "Tanvir Ahmed",
    role: "Detailing Member",
    vehicle: "2023 Nissan Z Performance",
    rating: 5,
    quote:
      "Elite Combo Wash & Wax brought back deep wet-look gloss on my Passion Red paint. Zero swirl marks and super clean leather conditioning.",
    serviceType: "Detailing & Wax",
    avatar: "TA",
  },
  {
    id: "test-6",
    name: "Daniel Hossain",
    role: "Service Bay Customer",
    vehicle: "2022 Mercedes-Benz E 350",
    rating: 5,
    quote:
      "Their ASE master technician walked me through the OBD-II scan and brake pad measurements before touching a single bolt. Total peace of mind.",
    serviceType: "Major Service",
    avatar: "DH",
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "blog-1",
    slug: "how-180-point-inspection-guarantees-refurbished-cars",
    title: "Inside Our 180-Point Certification for Refurbished Vehicles",
    category: "Car Buying Guide",
    date: "Nov 18, 2026",
    readTime: "4 min read",
    excerpt:
      "From engine compression tests to paint-thickness gauges, see what every pre-owned vehicle must pass before earning the FixTurbo Certified seal.",
    image:
      "https://plus.unsplash.com/premium_photo-1661575449486-48a42993f78a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-2",
    slug: "oem-vs-aftermarket-brake-rotors-explained",
    title: "OEM vs. Drilled Performance Rotors: What Fits Your Drive?",
    category: "Parts & Tech",
    date: "Nov 12, 2026",
    readTime: "5 min read",
    excerpt:
      "Comparing thermal dissipation, dust levels, and rotor longevity between factory ceramic kits and cross-drilled Brembo upgrades.",
    image:
      "https://plus.unsplash.com/premium_photo-1683141586561-778441f982d0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "blog-3",
    slug: "why-preventive-combo-care-saves-thousands",
    title: "5 Preventive Maintenance Habits That Add 100k Miles to Your Engine",
    category: "Auto Care",
    date: "Nov 03, 2026",
    readTime: "3 min read",
    excerpt:
      "Why pairing timely synthetic oil changes with undercarriage salt-wash protection dramatically extends powertrain and chassis life.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80",
  },
];
