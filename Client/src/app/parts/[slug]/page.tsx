import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CAR_PARTS } from "@/data/parts";
import { PartDetailsClient } from "@/components/parts/PartDetailsClient";

export function generateStaticParams() {
  return CAR_PARTS.map((part) => ({ slug: part.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const part = CAR_PARTS.find((p) => p.slug === slug);
  if (!part) return { title: "Part Not Found | WAJIAH MOTORS" };
  return {
    title: `${part.name} | WAJIAH MOTORS Parts Store`,
    description: part.shortDescription,
  };
}

export default async function PartDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const part = CAR_PARTS.find((p) => p.slug === slug);
  if (!part) notFound();

  const relatedParts = CAR_PARTS.filter((p) => p.id !== part.id)
    .sort((a, b) => Number(b.category === part.category) - Number(a.category === part.category))
    .slice(0, 4);

  return <PartDetailsClient part={part} relatedParts={relatedParts} />;
}
