import { Suspense } from "react";
import { CarFormView } from "@/components/forms/CarFormView";

async function EditCarLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CarFormView carId={id} />;
}

export default function AdminEditCarPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading vehicle editor...</div>}>
      <EditCarLoader params={params} />
    </Suspense>
  );
}
