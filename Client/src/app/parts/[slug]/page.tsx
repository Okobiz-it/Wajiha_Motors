import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getStorefrontData, getStorefrontDataCached } from "@/lib/storefront";
import { PartDetailsClient } from "@/components/parts/PartDetailsClient";

export async function generateStaticParams() {
  const storefront = await getStorefrontDataCached();
  const params = storefront.parts.map((part) => ({ slug: part.slug }));
  return params.length > 0 ? params : [{ slug: "_default" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const storefront = await getStorefrontDataCached();
  const part = storefront.parts.find((p) => p.slug === slug);
  if (!part) return { title: "Part Not Found | WAJIAH MOTORS" };
  return {
    title: `${part.name} | WAJIAH MOTORS Parts Store`,
    description: part.shortDescription,
  };
}

async function PartDetailsLoader({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const storefront = await getStorefrontData();
  const part = storefront.parts.find((p) => p.slug === slug);
  if (!part) notFound();

  const relatedParts = storefront.parts
    .filter((p) => p.id !== part.id)
    .sort((a, b) => Number(b.category === part.category) - Number(a.category === part.category))
    .slice(0, 4);

  return <PartDetailsClient part={part} relatedParts={relatedParts} />;
}

export default function PartDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          পার্টসের তথ্য লোড হচ্ছে...
        </div>
      }
    >
      <PartDetailsLoader params={params} />
    </Suspense>
  );
}
