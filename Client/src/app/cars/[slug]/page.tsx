import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CARS } from "@/data/cars";
import { CarDetailsClient } from "@/components/cars/CarDetailsClient";

export function generateStaticParams() {
  return CARS.map((car) => ({ slug: car.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = CARS.find((c) => c.slug === slug);
  if (!car) return { title: "Vehicle Not Found | WAJIAH MOTORS" };
  return {
    title: `${car.year} ${car.name} (${car.condition}) | WAJIAH MOTORS`,
    description: car.description,
  };
}

export default async function CarDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = CARS.find((c) => c.slug === slug);
  if (!car) notFound();

  const relatedCars = CARS.filter((c) => c.id !== car.id)
    .sort((a, b) => Number(b.vehicleType === car.vehicleType) - Number(a.vehicleType === car.vehicleType))
    .slice(0, 4);

  return <CarDetailsClient car={car} relatedCars={relatedCars} />;
}
