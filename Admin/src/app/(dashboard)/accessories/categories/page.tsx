import { VerticalCategoryManager } from "@/components/pages/VerticalCategoryManager";

export default function AccessoriesCategoriesPage() {
  return (
    <VerticalCategoryManager
      vertical="Accessories"
      title="Car Accessories Categories"
      subtitle="Manage car accessories categories synced with Accessories Create/Edit and Client /accessories filters."
      backHref="/accessories"
      backLabel="Back to Car Accessories"
    />
  );
}
