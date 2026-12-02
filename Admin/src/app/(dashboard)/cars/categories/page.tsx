import { VerticalCategoryManager } from "@/components/pages/VerticalCategoryManager";

export default function CarCategoriesPage() {
  return (
    <VerticalCategoryManager
      vertical="Cars"
      title="Vehicle (Car) Categories"
      subtitle="Manage vehicle usage categories (e.g. Passenger, Commercial) synced with Car Create/Edit and Client filters."
      backHref="/cars"
      backLabel="Back to Vehicles (Cars)"
    />
  );
}
