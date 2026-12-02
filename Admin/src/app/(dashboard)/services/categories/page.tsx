import { VerticalCategoryManager } from "@/components/pages/VerticalCategoryManager";

export default function ServicesCategoriesPage() {
  return (
    <VerticalCategoryManager
      vertical="Services"
      title="Auto Service Categories"
      subtitle="Manage auto service categories synced with Service Create/Edit and Client /services tabs."
      backHref="/services"
      backLabel="Back to Auto Services"
    />
  );
}
