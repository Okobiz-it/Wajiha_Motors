import { redirect } from "next/navigation";
import { connection } from "next/server";
import { AdminSessionUser, getServerAdminSession } from "./auth";

/**
 * Server Component guard for all protected Admin routes.
 */
export async function requireAdminSession(): Promise<AdminSessionUser> {
  await connection();
  const session = await getServerAdminSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}
