import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getStorefrontData, getStorefrontDataCached } from "@/lib/storefront";
import { CarDetailsClient } from "@/components/cars/CarDetailsClient";

export async function generateStaticParams() {
  const storefront = await getStorefrontDataCached();
  const params = storefront.cars.map((car) => ({ slug: car.slug }));
  return params.length > 0 ? params : [{ slug: "_default" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const storefront = await getStorefrontDataCached();
  const car = storefront.cars.find((c) => c.slug === slug);
  if (!car) return { title: "Vehicle Not Found | WAJIAH MOTORS" };
  return {
    title: `${car.name} (${car.condition === "New" ? "নতুন" : "রিকন্ডিশনড"}) | ওয়াজিহা মোটরস`,
    description: car.description,
  };
}

async function CarDetailsLoader({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const storefront = await getStorefrontData();
  const car = storefront.cars.find((c) => c.slug === slug);
  if (!car) notFound();

  const relatedCars = storefront.cars
    .filter((c) => c.id !== car.id)
    .sort((a, b) => Number(b.vehicleType === car.vehicleType) - Number(a.vehicleType === car.vehicleType))
    .slice(0, 3);

  return <CarDetailsClient car={car} relatedCars={relatedCars} />;
}

export default function CarDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          গাড়ির তথ্য লোড হচ্ছে...
        </div>
      }
    >
      <CarDetailsLoader params={params} />
    </Suspense>
  );
}
