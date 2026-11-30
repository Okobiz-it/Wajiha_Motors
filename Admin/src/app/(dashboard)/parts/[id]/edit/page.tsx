import { Suspense } from "react";
import { ProductFormView } from "@/components/forms/ProductFormView";

async function EditPartLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductFormView mode="parts" itemId={id} />;
}

export default function AdminEditPartPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading car part editor...</div>}>
      <EditPartLoader params={params} />
    </Suspense>
  );
}
