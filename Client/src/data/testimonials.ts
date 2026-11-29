import { BlogArticle, Testimonial } from "./types";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "মাহমুদুল হাসান",
    role: "গাড়ির ক্রেতা",
    vehicle: "2022 BMW 330i M Sport",
    rating: 5,
    quote:
      "ওয়াজিহা মোটরস থেকে আমার রিকন্ডিশনড গাড়িটি কিনেছি। ১৮০-পয়েন্ট রিপোর্ট সম্পূর্ণ স্বচ্ছ ছিল এবং কোনো লুকানো চার্জ ছাড়া দ্রুত ডেলিভারি পেয়েছি।",
    serviceType: "গাড়ি বিক্রয়",
    avatar: "MH",
  },
  {
    id: "test-2",
    name: "ফারহানা রহমান",
    role: "পার্টস ও সার্ভিস গ্রাহক",
    vehicle: "2024 Toyota RAV4 Hybrid",
    rating: 5,
    quote:
      "গাড়ির মডেল অনুযায়ী OSRAM এলইডি হেডলাইট অর্ডার করেছিলাম। ২ দিনের মধ্যেই পেয়েছি এবং তাঁদের সার্ভিস বে-তে সুন্দরভাবে ফিট করে দিয়েছে।",
    serviceType: "পার্টস + সার্ভিস",
    avatar: "FR",
  },
  {
    id: "test-3",
    name: "আরিফুর রহমান",
    role: "ফ্লিট ও কম্বো গ্রাহক",
    vehicle: "2024 Ford F-150 Lariat",
    rating: 5,
    quote:
      "আল্টিমেট ওয়াশ ও সার্ভিস কম্বো প্যাকেজটি অসাধারণ। সিনথেটিক অয়েল পরিবর্তন, ব্রেক চেক এবং সম্পূর্ণ ডিটেইলিং একদিনেই সুন্দরভাবে শেষ হয়েছে।",
    serviceType: "সার্ভিস কম্বো",
    avatar: "AR",
  },
  {
    id: "test-4",
    name: "নাফিসা করিম",
    role: "ঢাকা ডেলিভারি গ্রাহক",
    vehicle: "2022 Honda CR-V Hybrid",
    rating: 5,
    quote:
      "চেকআউটে বিকাশ দিয়ে পেমেন্ট করে অরিজিনাল Brembo রোটার ও ব্রেক প্যাড অর্ডার করেছিলাম। পরদিন সকালেই সিলড প্যাকেটে হাতে পেয়েছি।",
    serviceType: "জেনুইন পার্টস",
    avatar: "NK",
  },
  {
    id: "test-5",
    name: "তানভীর আহমেদ",
    role: "ডিটেইলিং গ্রাহক",
    vehicle: "2023 Nissan Z Performance",
    rating: 5,
    quote:
      "এলিট কম্বো ওয়াশ ও ওয়াক্স করার পর গাড়ির রঙ আবার নতুনের মতো উজ্জ্বল হয়ে উঠেছে। ভেতরের কেবিন স্টিম ক্লিনিংও দারুণ হয়েছে।",
    serviceType: "ডিটেইলিং ও ওয়াক্স",
    avatar: "TA",
  },
  {
    id: "test-6",
    name: "দেলোয়ার হোসেন",
    role: "সার্ভিস বে গ্রাহক",
    vehicle: "2022 Mercedes-Benz E 350",
    rating: 5,
    quote:
      "তাঁদের মাস্টার ইঞ্জিনিয়ার কাজ শুরুর আগেই আমাকে OBD-II স্ক্যান ও ব্রেকের অবস্থা বুঝিয়ে বলেছেন। সত্যিই প্রশংসনীয় ও নির্ভরযোগ্য সেবা।",
    serviceType: "মেজর সার্ভিস",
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
      "From engine compression tests to paint-thickness gauges, see what every pre-owned vehicle must pass before earning the WAJIAH MOTORS Certified seal.",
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
