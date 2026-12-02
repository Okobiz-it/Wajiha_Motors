import { VerticalCategoryManager } from "@/components/pages/VerticalCategoryManager";

export default function PartsCategoriesPage() {
  return (
    <VerticalCategoryManager
      vertical="Parts"
      title="Car Parts Categories"
      subtitle="Manage spare parts categories synced with Car Parts Create/Edit and Client /parts filters."
      backHref="/parts"
      backLabel="Back to Car Parts"
    />
  );
}
