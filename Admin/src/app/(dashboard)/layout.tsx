import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getServerAdminSession } from "@/lib/auth";
import { AdminDbProvider } from "@/context/AdminDbContext";
import { AdminDashboardLayout } from "@/components/layout/AdminDashboardLayout";

async function DashboardAuthGate({ children }: { children: React.ReactNode }) {
  await connection();
  const session = await getServerAdminSession();
  if (!session) {
    redirect("/login");
  }
  return (
    <AdminDbProvider>
      <AdminDashboardLayout session={session}>{children}</AdminDashboardLayout>
    </AdminDbProvider>
  );
}

export default function DashboardRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center text-sm font-semibold text-[#062A53]">
          Loading WAJIAH MOTORS Admin...
        </div>
      }
    >
      <DashboardAuthGate>{children}</DashboardAuthGate>
    </Suspense>
  );
}
