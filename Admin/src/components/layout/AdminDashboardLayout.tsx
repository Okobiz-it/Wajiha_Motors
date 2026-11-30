"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Award,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronsRight,
  Cog,
  ExternalLink,
  FolderTree,
  Images,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Quote,
  Settings,
  ShoppingBag,
  Users,
  Wrench,
} from "lucide-react";
import type { AdminSessionUser } from "@/lib/auth";
import { useAdminDb } from "@/context/AdminDbContext";

const NAV_ITEMS = [
  { href: "/", label: "Overview", Icon: LayoutDashboard },
  { href: "/hero-slides", label: "Hero Slides", Icon: Images },
  { href: "/brands", label: "Brands", Icon: Award },
  { href: "/body-types", label: "Body Types", Icon: Layers },
  { href: "/categories", label: "Categories", Icon: FolderTree },
  { href: "/cars", label: "Vehicles (Cars)", Icon: Car },
  { href: "/parts", label: "Car Parts", Icon: Cog },
  { href: "/accessories", label: "Car Accessories", Icon: Package },
  { href: "/services", label: "Auto Services", Icon: Wrench },
  { href: "/testimonials", label: "Customer Reviews", Icon: Quote },
  { href: "/engineers", label: "Lead Engineers", Icon: Users },
  { href: "/inquiries", label: "Bookings & Messages", Icon: MessageSquare },
  { href: "/orders", label: "Orders", Icon: ShoppingBag },
  { href: "/settings", label: "Site Settings", Icon: Settings },
] as const;

export function AdminDashboardLayout({
  session,
  children,
}: {
  session?: AdminSessionUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { db, loading, toast } = useAdminDb();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const activeLabel =
    NAV_ITEMS.find((item) => isActive(item.href))?.label || "Control Desk";

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const renderSidebar = (isMobile: boolean) => {
    const isCollapsed = !isMobile && collapsed;

    return (
      <div className="relative h-full flex flex-col bg-white border-r border-[#DCE3EC] select-none">
        {!isMobile && (
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:flex items-center justify-center w-6 h-6 rounded-full bg-white border border-[#DCE3EC] text-[#062A53] hover:text-[#0054A6] hover:border-[#0054A6] shadow-xs absolute -right-3 top-5 z-40 cursor-pointer transition-colors"
          >
            {isCollapsed ? (
              <ChevronsRight className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        )}

        {/* Top Logo Header */}
        <div
          className={`h-16 border-b border-[#DCE3EC] flex items-center shrink-0 ${
            isCollapsed ? "justify-center px-2" : "px-4"
          }`}
        >
          {isCollapsed ? (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              title="Expand sidebar"
              aria-label="Expand sidebar"
              className="group relative w-10 h-10 rounded-[4px] flex items-center justify-center hover:bg-[#F5F7FA] cursor-pointer transition-colors"
            >
              <Image
                src="/images/wm-icon.png"
                alt="WAJIAH MOTORS"
                width={32}
                height={32}
                className="w-7 h-7 object-contain group-hover:opacity-0 transition-opacity duration-150"
              />
              <ChevronsRight
                className="w-5 h-5 text-[#0054A6] absolute opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                aria-hidden="true"
              />
            </button>
          ) : (
            <Link href="/" className="w-full flex items-center">
              <Image
                src="/images/wm-logo.png"
                alt="WAJIAH MOTORS Admin"
                width={175}
                height={46}
                className="h-10 w-auto object-contain"
              />
            </Link>
          )}
        </div>

        {/* Single MANAGEMENT Navigation Group */}
        <nav className="p-3 space-y-2 overflow-y-auto flex-1">
          {!isCollapsed && (
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              MANAGEMENT
            </p>
          )}
          <div className="space-y-0.5">
            {NAV_ITEMS.map(({ href, label, Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  title={isCollapsed ? label : undefined}
                  onClick={() => setMobileNavOpen(false)}
                  className={`w-full flex items-center ${
                    isCollapsed ? "justify-center px-2" : "gap-2.5 px-3"
                  } py-2.5 rounded-[4px] text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0054A6] text-white"
                      : "text-slate-600 hover:bg-[#F5F7FA] hover:text-[#062A53]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {!isCollapsed && <span className="truncate">{label}</span>}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer Admin Badge + Sign Out */}
        <div className="p-3 border-t border-[#DCE3EC] bg-[#F5F7FA]">
          <div className={`flex items-center ${isCollapsed ? "flex-col gap-2" : "justify-between gap-2"}`}>
            <div className={`flex items-center min-w-0 ${isCollapsed ? "justify-center" : "gap-2.5"}`}>
              <div className="w-8 h-8 rounded-[4px] bg-[#062A53] text-white font-bold text-xs flex items-center justify-center shrink-0">
                {(session?.name || "SA")
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              {!isCollapsed && (
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#062A53] truncate">
                    {session?.name || "Super Admin"}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {session?.email || "Tejgaon HQ"}
                  </p>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              aria-label="Sign Out"
              className="p-1.5 rounded-[4px] border border-[#DCE3EC] bg-white text-slate-600 hover:text-[#D91E2A] hover:border-red-200 transition-colors shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FA]">
      <aside
        className={`hidden lg:block shrink-0 sticky top-0 h-screen transition-all duration-200 ${
          collapsed ? "w-[74px]" : "w-64"
        }`}
      >
        {renderSidebar(false)}
      </aside>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full">{renderSidebar(true)}</div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileNavOpen(false)} />
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#DCE3EC] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-[4px] border border-[#DCE3EC] text-[#062A53]"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
              {activeLabel}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Live DB Synced
            </span>
            <a
              href="http://localhost:3000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[#DCE3EC] bg-white hover:border-[#0054A6] text-xs font-bold text-[#062A53]"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        <main className="p-4 sm:p-8 flex-1 space-y-6">
          {loading || !db ? (
            <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-12 text-center text-sm font-semibold text-[#062A53]">
              Loading WAJIAH MOTORS Control Desk...
            </div>
          ) : (
            children
          )}
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-[4px] bg-[#062A53] text-white text-xs font-bold shadow-xl border-l-4 border-l-emerald-400">
          {toast}
        </div>
      )}
    </div>
  );
}
