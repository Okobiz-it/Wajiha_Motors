import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CARS } from "@/data/cars";
import type { Car } from "@/data/types";
import { CarCard } from "@/components/cards/CarCard";

export function FeaturedCarsSection({ cars = CARS }: { cars?: Car[] }) {
  const featured = cars.filter((c) => c.featured);
  const featuredCars = (featured.length > 0 ? featured : cars).slice(0, 6);

  return (
    <section className="py-14 lg:py-[72px] bg-[#F4F6F9]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block text-xs font-bold tracking-wider text-[#D91E2A] mb-2">
              বাছাইকৃত শোরুম কালেকশন
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0054A6]">
              এক নজরে আমাদের গাড়িগুলো
            </h2>
          </div>

          <Link
            href="/cars"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0054A6] hover:text-[#D91E2A] transition-colors"
          >
            <span>সকল গাড়ি দেখুন</span>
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
