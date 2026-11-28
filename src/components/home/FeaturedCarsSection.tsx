import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CARS } from "@/data/cars";
import { CarCard } from "@/components/cards/CarCard";

export function FeaturedCarsSection() {
  const featuredCars = CARS.filter((c) => c.featured).slice(0, 6);

  return (
    <section className="py-16 lg:py-20 bg-[#F4F6F9]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-2">
              Handpicked Showroom Inventory
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C]">
              Featured Cars for Sale
            </h2>
          </div>

          <Link
            href="/cars"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B192C] hover:text-[#D91E2A] transition-colors"
          >
            <span>View All Cars</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} showBuyNow={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
