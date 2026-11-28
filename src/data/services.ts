import { AutoService } from "./types";

export const AUTO_SERVICES: AutoService[] = [
  {
    id: "srv-1",
    slug: "standard-car-wash",
    name: "Standard Express Car Wash",
    category: "Car Wash",
    badge: "Quick Clean",
    basePrice: 1200,
    duration: "30 Mins",
    warranty: "Spot-Free Guarantee",
    recommendedInterval: "Every 1–2 Weeks",
    rating: 4.8,
    reviewCount: 312,
    image:
      "https://plus.unsplash.com/premium_photo-1661501041641-3e731115e687?auto=format&fit=crop&w=1200&q=80",
    shortDescription:
      "pH-neutral snow-foam exterior wash, spotless RO rinse, tire satin shine, and rapid interior vacuum for an everyday showroom refresh.",
    includedItems: [
      "pH-Neutral Snow Foam Pre-Soak",
      "Spot-Free Reverse Osmosis Rinse",
      "Microfiber Hand Dry & Door Jamb Wipe",
      "Wheel Face & Tire Satin Dressing",
      "Interior Floor Vacuum & Glass Polish",
    ],
    workflowSteps: [
      {
        title: "Snow Foam & Bug Pre-Treatment",
        detail: "Loosens heavy road dust and grime safely without touching clear coat.",
      },
      {
        title: "Two-Bucket Microfiber Wash",
        detail: "Scratch-free plush wash mitts clean every panel, badge, and wheel barrel.",
      },
      {
        title: "RO Rinse & Cabin Vacuum",
        detail: "Spotless air-blower dry plus thorough interior vacuum and crystal glass finish.",
      },
    ],
    benefits: [
      "100% touch-safe microfiber wash — zero abrasive brushes",
      "Protects existing ceramic coatings and paint sealants",
      "Comfortable air-conditioned customer lounge with Wi-Fi",
    ],
    addons: [
      {
        id: "addon-interior",
        name: "Interior Deep Clean & Sanitize",
        price: 950,
        description: "Steam disinfection for AC vents, console, and upholstery.",
      },
      {
        id: "addon-engine",
        name: "Engine Bay Degrease & Dress",
        price: 750,
        description: "Safe low-pressure degreasing and satin plastics dressing.",
      },
    ],
    reviews: [
      {
        id: "sr-1",
        author: "Maya Rahman",
        avatar: "MR",
        vehicle: "2024 Toyota RAV4 Hybrid",
        rating: 5,
        date: "Nov 10, 2026",
        comment: "In and out in 25 minutes and my black trim didn't have a single water spot.",
      },
      {
        id: "sr-1b",
        author: "Tanvir Ahmed",
        avatar: "TA",
        vehicle: "2022 Toyota Camry",
        rating: 5,
        date: "Nov 02, 2026",
        comment: "Clean microfiber process — zero swirl marks on black paint.",
      },
    ],
  },
  {
    id: "srv-2",
    slug: "major-mechanical-service",
    name: "Major Preventive Service",
    category: "Mechanical Service",
    badge: "OEM Certified",
    basePrice: 4500,
    duration: "90 Mins",
    warranty: "12-Mo / 15,000 km",
    recommendedInterval: "Every 10,000 km",
    rating: 4.9,
    reviewCount: 248,
    image:
      "https://plus.unsplash.com/premium_photo-1661575449486-48a42993f78a?auto=format&fit=crop&w=1200&q=80",
    shortDescription:
      "Complete full-synthetic oil & OEM filter change, 45-point safety inspection, brake measurement, fluid top-off, and OBD-II ECU scan.",
    includedItems: [
      "Full Synthetic Motor Oil + Genuine OEM Filter",
      "45-Point Underbody & Suspension Inspection",
      "Brake Pad, Rotor & Tire Tread Measurement",
      "Battery Load Test & Charging System Check",
      "OBD-II ECU Diagnostic Health Scan",
    ],
    workflowSteps: [
      {
        title: "Full ECU Scan & Lift Inspection",
        detail: "ASE-certified technician scans modules and inspects suspension, bushings, and leaks.",
      },
      {
        title: "Synthetic Oil & Filter Service",
        detail: "OEM-spec Mobil 1 synthetic oil with new crush washer and factory torque spec.",
      },
      {
        title: "Fluid Top-Off & Digital Report",
        detail: "Coolant, brake, and washer fluids topped off; digital health scorecard delivered.",
      },
    ],
    benefits: [
      "Preserves manufacturer factory powertrain warranty",
      "Only genuine OEM filters and API-SP synthetic oils used",
      "12-Month / 15,000-km service workmanship guarantee",
    ],
    addons: [
      {
        id: "addon-alignment",
        name: "4-Wheel Laser Alignment",
        price: 1800,
        description: "Precision camber, caster, and toe calibration.",
      },
      {
        id: "addon-cabin-filter",
        name: "HEPA Cabin Air Filter Replacement",
        price: 1100,
        description: "Activated charcoal HEPA cabin filtration.",
      },
    ],
    reviews: [
      {
        id: "sr-2",
        author: "Daniel Hossain",
        avatar: "DH",
        vehicle: "2022 BMW 330i M Sport",
        rating: 5,
        date: "Nov 04, 2026",
        comment: "Transparent digital report with photos of my brake pads. Way better than dealer pricing.",
      },
      {
        id: "sr-2b",
        author: "Nafisa Karim",
        avatar: "NK",
        vehicle: "2022 Honda CR-V",
        rating: 5,
        date: "Oct 21, 2026",
        comment: "They showed me the old filter and completed the OBD scan right on time.",
      },
    ],
  },
  {
    id: "srv-3",
    slug: "ultimate-wash-and-service-combo",
    name: "Ultimate Wash & Service Combo",
    category: "Value Combos",
    badge: "Best Value",
    savingsLabel: "Save ৳1,500",
    highlighted: true,
    basePrice: 6500,
    duration: "2.5 Hours",
    warranty: "12-Mo / 15,000 km",
    recommendedInterval: "Every 6 Months",
    rating: 5.0,
    reviewCount: 418,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80",
    shortDescription:
      "Our flagship all-in-one bundle combining full-synthetic Major Mechanical Service with Deluxe Interior/Exterior Wash & SiO2 Sealant.",
    includedItems: [
      "Full Synthetic Oil Change & Genuine OEM Filter",
      "45-Point Mechanical & Brake Inspection",
      "Tire Rotation & Nitrogen Pressure Calibration",
      "Foam Wash, Clay Decontamination & Spray Wax",
      "Interior Deep Vacuum, Leather Care & Dash UV",
    ],
    workflowSteps: [
      {
        title: "Mechanical Service Bay",
        detail: "Complete synthetic oil service, tire rotation, brake check, and OBD-II diagnostics.",
      },
      {
        title: "Exterior Foam & Decontamination",
        detail: "Iron fallout remover, snow foam bath, and hydrophobic SiO2 spray sealant.",
      },
      {
        title: "Interior Reconditioning & QC",
        detail: "Deep steam wipe-down, leather conditioning, and senior engineer final sign-off.",
      },
    ],
    benefits: [
      "Save ৳1,500 compared to booking wash and service separately",
      "One appointment covers mechanical reliability & showroom shine",
      "Includes complimentary 6-month roadside battery jump support",
    ],
    addons: [
      {
        id: "addon-interior",
        name: "Interior Deep Clean & Shampoo",
        price: 1200,
        description: "Hot-water extraction for carpets, seats, and floor mats.",
      },
      {
        id: "addon-engine",
        name: "Engine Bay Wash & Dress",
        price: 800,
        description: "Degreasing & matte OEM hose protection.",
      },
    ],
    reviews: [
      {
        id: "sr-3",
        author: "Alex Mahmud",
        avatar: "AM",
        vehicle: "2024 Ford F-150 Lariat",
        rating: 5,
        date: "Nov 15, 2026",
        comment: "Booked the Ultimate Combo before a highway trip — truck runs like silk and looks brand new.",
      },
      {
        id: "sr-4",
        author: "Priya Chowdhury",
        avatar: "PC",
        vehicle: "2022 Mercedes-Benz E 350",
        rating: 5,
        date: "Oct 28, 2026",
        comment: "Zero upsell pressure. Everything listed was completed cleanly and on schedule.",
      },
    ],
  },
  {
    id: "srv-4",
    slug: "detox-interior-exterior-combo",
    name: "Detox Wash & Cabin Combo",
    category: "Value Combos",
    badge: "Popular Combo",
    savingsLabel: "Save ৳700",
    basePrice: 2800,
    duration: "75 Mins",
    warranty: "60-Day Shine",
    recommendedInterval: "Every 1–2 Months",
    rating: 4.9,
    reviewCount: 194,
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=80",
    shortDescription:
      "Deep exterior foam wash, iron fallout wheel detox, steam cabin sanitization, and matte UV interior trim restoration.",
    includedItems: [
      "Snow Foam Wash & Iron Wheel Detox",
      "60-Day Hydrophobic Spray Sealant",
      "Steam Sanitized Vents, Console & Seats",
      "Carpet & Trunk Deep Vacuuming",
      "Crystal Clear Interior & Exterior Glass",
    ],
    workflowSteps: [
      {
        title: "Wheel & Paint Detox",
        detail: "Dissolves baked-on brake dust and road tar from rims and lower rockers.",
      },
      {
        title: "Steam Cabin Reset",
        detail: "290°F dry steam eliminates odors, coffee spills, and airborne bacteria.",
      },
      {
        title: "UV Trim Protection",
        detail: "Non-greasy OEM satin dressing protects leather and dash plastics.",
      },
    ],
    benefits: [
      "Eliminates pet odors, dust, and stale AC smells",
      "Zero sticky silicone shine — crisp factory satin finish",
      "Safe for perforated leather and Alcantara interiors",
    ],
    addons: [
      {
        id: "addon-headlight",
        name: "Headlight Clarity Restoration",
        price: 1400,
        description: "Wet-sand and UV-seal hazy headlight lenses.",
      },
      {
        id: "addon-engine",
        name: "Engine Bay Wash",
        price: 750,
        description: "Clean and dress under-hood plastics.",
      },
    ],
    reviews: [
      {
        id: "sr-5",
        author: "Liam Farhan",
        avatar: "LF",
        vehicle: "2022 Honda CR-V",
        rating: 5,
        date: "Nov 01, 2026",
        comment: "Got rid of months of dust and kid snack crumbs in just over an hour.",
      },
    ],
  },
  {
    id: "srv-5",
    slug: "elite-combo-wash-and-wax",
    name: "Elite Combo Wash & Wax",
    category: "Detailing & Wax",
    badge: "Showroom Shine",
    savingsLabel: "6-Mo Protection",
    basePrice: 5500,
    duration: "2 Hours",
    warranty: "6-Month Gloss",
    recommendedInterval: "Every 4–6 Months",
    rating: 4.9,
    reviewCount: 165,
    image:
      "https://plus.unsplash.com/premium_photo-1663013309657-8b3a2a00849e?auto=format&fit=crop&w=1200&q=80",
    shortDescription:
      "Full clay-bar decontamination, single-stage machine gloss polish, Brazilian Carnauba & SiO2 hybrid wax, and full leather conditioning.",
    includedItems: [
      "2-Bucket Wash + Clay Bar Surface Prep",
      "Single-Stage Orbital Gloss Enhancement",
      "6-Month Carnauba-Ceramic Hybrid Wax",
      "Deep Leather Clean & Conditioning",
      "Engine Bay Wipe & Trim Restorer",
    ],
    workflowSteps: [
      {
        title: "Clay Bar Decontamination",
        detail: "Removes bonded tree sap and industrial fallout for glass-smooth paint.",
      },
      {
        title: "Orbital Gloss Polish",
        detail: "Removes light wash swirls and restores deep metallic reflection.",
      },
      {
        title: "Hybrid Wax & Leather Care",
        detail: "Seals paint for 6 months while nourishing seats with pH-balanced conditioner.",
      },
    ],
    benefits: [
      "Restores wet-look depth on dark and metallic finishes",
      "6-month UV and acid-rain hydrophobic paint barrier",
      "Protects dashboard & leather against Dhaka sun heat",
    ],
    addons: [
      {
        id: "addon-interior",
        name: "Carpet Stain Extraction",
        price: 1100,
        description: "Hot-water extractor treatment on all floor carpets.",
      },
      {
        id: "addon-wheel-coat",
        name: "High-Temp Wheel Ceramic Coat",
        price: 1600,
        description: "Repels brake dust for easier washing.",
      },
    ],
    reviews: [
      {
        id: "sr-6",
        author: "Sophia Islam",
        avatar: "SI",
        vehicle: "2023 Nissan Z",
        rating: 5,
        date: "Oct 19, 2026",
        comment: "The Passion Red paint looks deeper than the day it left the showroom.",
      },
    ],
  },
  {
    id: "srv-6",
    slug: "brake-suspension-overhaul",
    name: "Brake & Suspension Diagnostics",
    category: "Mechanical Service",
    badge: "Safety First",
    basePrice: 4800,
    duration: "90 Mins",
    warranty: "12-Mo Workmanship",
    recommendedInterval: "Every 15,000 km",
    rating: 4.8,
    reviewCount: 138,
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=1200&q=80",
    shortDescription:
      "Precision DOT 4 brake fluid flush, caliper slide lubrication, rotor runout dial-gauge check, and shock/bushing safety inspection.",
    includedItems: [
      "DOT 4 Synthetic Brake Fluid Pressure Flush",
      "Caliper Slide Pin Clean & High-Temp Lube",
      "Dial-Indicator Rotor Runout Measurement",
      "Shock, Strut & Control Arm Bushing Check",
      "Road Test & Stopping Distance Verification",
    ],
    workflowSteps: [
      {
        title: "Precision Dial-Gauge Inspection",
        detail: "Measures rotor thickness variation and pad wear down to 0.1mm.",
      },
      {
        title: "ABS Pressure Bleed",
        detail: "Replaces moisture-laden brake fluid across all 4 calipers.",
      },
      {
        title: "Suspension & Torque Check",
        detail: "Checks tie rods, ball joints, and torques lug nuts to factory spec.",
      },
    ],
    benefits: [
      "Eliminates spongy brake pedal and steering wheel vibration",
      "Full credit toward any Brembo/Bosch part upgrade installed same day",
      "Detailed stopping & suspension bushing safety report",
    ],
    addons: [
      {
        id: "addon-alignment",
        name: "4-Wheel Laser Alignment",
        price: 1800,
        description: "Precision toe and camber calibration.",
      },
      {
        id: "addon-engine",
        name: "Engine Bay Clean",
        price: 750,
        description: "Under-hood degreasing and trim dressing.",
      },
    ],
    reviews: [
      {
        id: "sr-7",
        author: "Ethan Chowdhury",
        avatar: "EC",
        vehicle: "2023 Honda Civic Type R",
        rating: 5,
        date: "Nov 08, 2026",
        comment: "Fixed my highway brake shudder and bled the Brembos rock solid.",
      },
    ],
  },
];
