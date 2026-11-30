import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getStorefrontData, getStorefrontDataCached } from "@/lib/storefront";
import { ServiceDetailsClient } from "@/components/services/ServiceDetailsClient";

export async function generateStaticParams() {
  const storefront = await getStorefrontDataCached();
  const params = storefront.services.map((srv) => ({ slug: srv.slug }));
  return params.length > 0 ? params : [{ slug: "_default" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const storefront = await getStorefrontDataCached();
  const service = storefront.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found | WAJIAH MOTORS" };
  return {
    title: `${service.name} | WAJIAH MOTORS Auto Care`,
    description: service.shortDescription,
  };
}

async function ServiceDetailsLoader({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const storefront = await getStorefrontData();
  const service = storefront.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = storefront.services.filter((s) => s.id !== service.id).slice(0, 3);

  return <ServiceDetailsClient service={service} otherServices={otherServices} />;
}

export default function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          সার্ভিসের তথ্য লোড হচ্ছে...
        </div>
      }
    >
      <ServiceDetailsLoader params={params} />
    </Suspense>
  );
}
