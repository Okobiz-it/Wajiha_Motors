import { Suspense } from "react";
import { ProductFormView } from "@/components/forms/ProductFormView";

async function EditAccessoryLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductFormView mode="accessories" itemId={id} />;
}

export default function AdminEditAccessoryPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading accessory editor...</div>}>
      <EditAccessoryLoader params={params} />
    </Suspense>
  );
}
