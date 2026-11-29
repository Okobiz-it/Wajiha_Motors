import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AUTO_SERVICES } from "@/data/services";
import { ServiceDetailsClient } from "@/components/services/ServiceDetailsClient";

export function generateStaticParams() {
  return AUTO_SERVICES.map((srv) => ({ slug: srv.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = AUTO_SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found | WAJIAH MOTORS" };
  return {
    title: `${service.name} | WAJIAH MOTORS Auto Care`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = AUTO_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return <ServiceDetailsClient service={service} />;
}
