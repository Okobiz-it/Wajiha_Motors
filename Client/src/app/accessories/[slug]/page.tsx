import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CAR_ACCESSORIES } from "@/data/accessories";
import { PartDetailsClient } from "@/components/parts/PartDetailsClient";

export function generateStaticParams() {
  return CAR_ACCESSORIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = CAR_ACCESSORIES.find((p) => p.slug === slug);
  if (!item) return { title: "অ্যাক্সেসরিজ পাওয়া যায়নি" };
  return {
    title: `${item.name} | ওয়াজিহা মোটরস`,
    description: item.shortDescription,
  };
}

export default async function AccessoryDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = CAR_ACCESSORIES.find((p) => p.slug === slug);
  if (!item) notFound();

  const related = CAR_ACCESSORIES.filter((p) => p.id !== item.id).slice(0, 3);

  return (
    <PartDetailsClient
      part={item}
      relatedParts={related}
      basePath="/accessories"
      sectionLabel="অ্যাক্সেসরিজ"
    />
  );
}
