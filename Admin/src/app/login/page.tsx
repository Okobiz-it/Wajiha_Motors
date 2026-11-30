import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getDemoAdminConfig, getServerAdminSession } from "@/lib/auth";
import { AdminLoginClient } from "@/components/auth/AdminLoginClient";

async function LoginGate() {
  await connection();
  const session = await getServerAdminSession();
  if (session) {
    redirect("/");
  }
  const demo = getDemoAdminConfig();
  return <AdminLoginClient demoEmail={demo.email} demoPassword={demo.password} />;
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center text-sm font-semibold text-slate-500">
          Loading Admin Portal...
        </div>
      }
    >
      <LoginGate />
    </Suspense>
  );
}
