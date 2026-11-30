import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getServerAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/AdminShell";

async function AuthenticatedDashboard() {
  await connection();
  const session = await getServerAdminSession();
  if (!session) {
    redirect("/login");
  }
  return <AdminShell session={session} />;
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center text-sm font-semibold text-[#062A53]">
          Verifying Admin Session...
        </div>
      }
    >
      <AuthenticatedDashboard />
    </Suspense>
  );
}
