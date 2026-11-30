import { Suspense } from "react";
import { ServiceFormView } from "@/components/forms/ServiceFormView";

async function EditServiceLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ServiceFormView serviceId={id} />;
}

export default function AdminEditServicePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading service editor...</div>}>
      <EditServiceLoader params={params} />
    </Suspense>
  );
}
