import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { CAR_ACCESSORIES } from "@/data/accessories";
import { getStorefrontData } from "@/lib/storefront";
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
  const storefront = await getStorefrontData();
  const item = storefront.accessories.find((p) => p.slug === slug);
  if (!item) return { title: "অ্যাক্সেসরিজ পাওয়া যায়নি" };
  return {
    title: `${item.name} | ওয়াজিহা মোটরস`,
    description: item.shortDescription,
  };
}

async function AccessoryDetailsLoader({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const storefront = await getStorefrontData();
  const item = storefront.accessories.find((p) => p.slug === slug);
  if (!item) notFound();

  const related = storefront.accessories.filter((p) => p.id !== item.id).slice(0, 3);

  return (
    <PartDetailsClient
      part={item}
      relatedParts={related}
      basePath="/accessories"
      sectionLabel="অ্যাক্সেসরিজ"
    />
  );
}

export default function AccessoryDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          অ্যাক্সেসরিজের তথ্য লোড হচ্ছে...
        </div>
      }
    >
      <AccessoryDetailsLoader params={params} />
    </Suspense>
  );
}
