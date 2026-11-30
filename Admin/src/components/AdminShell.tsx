"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
  Settings,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import type { AdminSessionUser } from "@/lib/auth";
import type {
  AdminCar,
  AdminDatabase,
  AdminPart,
  AdminService,
  HeroSlide,
} from "@/types/admin";
import { CarFormModal } from "@/components/modals/CarFormModal";
import { ProductFormModal } from "@/components/modals/ProductFormModal";
import {
  ServiceFormModal,
  SlideFormModal,
} from "@/components/modals/ServiceAndSlideModals";
import {
  OverviewSection,
  SlidesSection,
} from "@/components/sections/OverviewAndSlidesSection";
import {
  BodyTypesSection,
  BrandsSection,
  CategoriesSection,
} from "@/components/sections/CategoriesAndBrandsSection";
import {
  CarsTableSection,
  PartsTableSection,
  ServicesGridSection,
} from "@/components/sections/CatalogTablesSection";
import {
  InquiriesSection,
  OrdersSection,
  SettingsSection,
} from "@/components/sections/OperationsAndSettingsSection";

type SectionId =
  | "overview"
  | "slides"
  | "brands"
  | "bodyTypes"
  | "categories"
  | "cars"
  | "parts"
  | "accessories"
  | "services"
  | "inquiries"
  | "orders"
  | "settings";

const NAV_ITEMS: { id: SectionId; label: string; Icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", Icon: LayoutDashboard },
  { id: "slides", label: "Hero Slides", Icon: Images },
  { id: "brands", label: "Brands", Icon: Award },
  { id: "bodyTypes", label: "Body Types", Icon: Layers },
  { id: "categories", label: "Categories", Icon: FolderTree },
  { id: "cars", label: "Vehicles (Cars)", Icon: Car },
  { id: "parts", label: "Car Parts", Icon: Cog },
  { id: "accessories", label: "Car Accessories", Icon: Package },
  { id: "services", label: "Auto Services", Icon: Wrench },
  { id: "inquiries", label: "Bookings & Messages", Icon: MessageSquare },
  { id: "orders", label: "Orders", Icon: ShoppingBag },
  { id: "settings", label: "Site Settings", Icon: Settings },
];

export function AdminShell({ session }: { session?: AdminSessionUser }) {
  const router = useRouter();
  const [db, setDb] = useState<AdminDatabase | null>(null);
  const [activeTab, setActiveTab] = useState<SectionId>("overview");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [carModal, setCarModal] = useState<{ open: boolean; item?: AdminCar | null }>({ open: false });
  const [partModal, setPartModal] = useState<{ open: boolean; item?: AdminPart | null }>({ open: false });
  const [accessoryModal, setAccessoryModal] = useState<{ open: boolean; item?: AdminPart | null }>({
    open: false,
  });
  const [serviceModal, setServiceModal] = useState<{ open: boolean; item?: AdminService | null }>({
    open: false,
  });
  const [slideModal, setSlideModal] = useState<{ open: boolean; item?: HeroSlide | null }>({
    open: false,
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    fetch("/api/db")
      .then((r) => {
        if (r.status === 401) {
          router.push("/login");
          return null;
        }
        return r.json();
      })
      .then((data: AdminDatabase | null) => {
        if (data && "cars" in data) {
          setDb(data);
        } else if (data) {
          notify("Could not load database");
        }
      })
      .catch(() => notify("Could not load database"));
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const persistDb = async (next: AdminDatabase, message: string) => {
    setDb(next);
    try {
      const res = await fetch("/api/db", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      notify(message);
    } catch {
      notify("Saved locally (disk sync failed)");
    }
  };

  if (!db) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA] text-[#062A53] font-semibold">
        Loading WAJIAH MOTORS Admin Control Center...
      </div>
    );
  }

  const handleSaveCar = (car: AdminCar) => {
    const exists = db.cars.some((c) => c.id === car.id);
    const cars = exists ? db.cars.map((c) => (c.id === car.id ? car : c)) : [car, ...db.cars];
    persistDb({ ...db, cars }, exists ? "Vehicle updated." : "New vehicle added.");
    setCarModal({ open: false });
  };

  const handleSavePart = (part: AdminPart) => {
    const exists = db.parts.some((p) => p.id === part.id);
    const parts = exists ? db.parts.map((p) => (p.id === part.id ? part : p)) : [part, ...db.parts];
    persistDb({ ...db, parts }, exists ? "Auto part updated." : "New auto part added.");
    setPartModal({ open: false });
  };

  const handleSaveAccessory = (acc: AdminPart) => {
    const exists = db.accessories.some((a) => a.id === acc.id);
    const accessories = exists
      ? db.accessories.map((a) => (a.id === acc.id ? acc : a))
      : [acc, ...db.accessories];
    persistDb({ ...db, accessories }, exists ? "Accessory updated." : "New accessory added.");
    setAccessoryModal({ open: false });
  };

  const handleSaveService = (srv: AdminService) => {
    const exists = db.services.some((s) => s.id === srv.id);
    const services = exists
      ? db.services.map((s) => (s.id === srv.id ? srv : s))
      : [srv, ...db.services];
    persistDb({ ...db, services }, exists ? "Service updated." : "New service package added.");
    setServiceModal({ open: false });
  };

  const handleSaveSlide = (slide: HeroSlide) => {
    const exists = db.heroSlides.some((s) => s.id === slide.id);
    const heroSlides = exists
      ? db.heroSlides.map((s) => (s.id === slide.id ? slide : s))
      : [...db.heroSlides, slide];
    persistDb({ ...db, heroSlides }, exists ? "Hero banner updated." : "New hero banner added.");
    setSlideModal({ open: false });
  };

  const currentNavLabel = NAV_ITEMS.find((i) => i.id === activeTab)?.label || "Dashboard";

  const renderSidebar = (isMobile = false) => {
    const isCollapsed = !isMobile && collapsed;
    return (
      <div className="relative h-full flex flex-col justify-between bg-white border-r border-[#DCE3EC]">
        {/* Collapse toggle button on the right edge of desktop sidebar */}
        {!isMobile && !isCollapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            className="hidden lg:flex items-center justify-center w-6 h-6 rounded-[4px] bg-white border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] hover:text-[#0054A6] shadow-xs absolute -right-3 top-5 z-40 cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        )}

        <div className="flex flex-col min-h-0 flex-1">
          {/* Sidebar Header Logo */}
          <div className="h-16 px-4 border-b border-[#DCE3EC] flex items-center justify-center shrink-0">
            {isCollapsed ? (
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                title="Expand sidebar"
                aria-label="Expand sidebar"
                className="group relative w-10 h-10 rounded-[4px] flex items-center justify-center bg-[#F5F7FA] border border-[#DCE3EC] hover:border-[#0054A6] cursor-pointer overflow-hidden"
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
              <div className="w-full flex items-center">
                <Image
                  src="/images/wm-logo.png"
                  alt="WAJIAH MOTORS Admin"
                  width={175}
                  height={46}
                  className="h-10 w-auto object-contain"
                />
              </div>
            )}
          </div>

          {/* Single MANAGEMENT Group */}
          <nav className="p-3 space-y-2 overflow-y-auto flex-1">
            {!isCollapsed && (
              <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                MANAGEMENT
              </p>
            )}
            <div className="space-y-0.5">
              {NAV_ITEMS.map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    title={isCollapsed ? label : undefined}
                    onClick={() => {
                      setActiveTab(id);
                      setMobileNavOpen(false);
                      setSearchTerm("");
                    }}
                    className={`w-full flex items-center ${
                      isCollapsed ? "justify-center px-2" : "gap-2.5 px-3"
                    } py-2.5 rounded-[4px] text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0054A6] text-white"
                        : "text-slate-600 hover:bg-[#F5F7FA] hover:text-[#062A53]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {!isCollapsed && <span className="truncate">{label}</span>}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Footer Admin Badge + Sign Out */}
        <div className="p-3 border-t border-[#DCE3EC] bg-[#F5F7FA]">
          <div className={`flex items-center ${isCollapsed ? "flex-col gap-2" : "justify-between gap-2"}`}>
            <div className={`flex items-center min-w-0 ${isCollapsed ? "justify-center" : "gap-2.5"}`}>
              <div className="w-8 h-8 rounded-[4px] bg-[#062A53] text-white font-bold text-xs flex items-center justify-center shrink-0">
                {(session?.name || "Super Admin")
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
                    {session?.email || "Tejgaon HQ • Dhaka"}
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
              {currentNavLabel}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Live DB Synced
            </span>
            <a
              href="http://localhost:3000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] border border-[#DCE3EC] hover:border-[#0054A6] text-xs font-bold text-[#062A53] transition-colors"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#0054A6]" aria-hidden="true" />
            </a>
          </div>
        </header>

        <main className="p-4 sm:p-8 space-y-6 flex-1">
          {activeTab === "overview" && (
            <OverviewSection
              db={db}
              onNavigate={(tab) => setActiveTab(tab)}
              onOpenCarModal={() => setCarModal({ open: true, item: null })}
              onOpenPartModal={() => setPartModal({ open: true, item: null })}
            />
          )}
          {activeTab === "slides" && (
            <SlidesSection
              db={db}
              persistDb={persistDb}
              onEditSlide={(item) => setSlideModal({ open: true, item })}
            />
          )}
          {activeTab === "brands" && <BrandsSection db={db} persistDb={persistDb} />}
          {activeTab === "bodyTypes" && <BodyTypesSection db={db} persistDb={persistDb} />}
          {activeTab === "categories" && <CategoriesSection db={db} persistDb={persistDb} />}
          {activeTab === "cars" && (
            <CarsTableSection
              db={db}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              persistDb={persistDb}
              onEditCar={(item) => setCarModal({ open: true, item })}
            />
          )}
          {activeTab === "parts" && (
            <PartsTableSection
              mode="parts"
              db={db}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              persistDb={persistDb}
              onEditItem={(item) => setPartModal({ open: true, item })}
            />
          )}
          {activeTab === "accessories" && (
            <PartsTableSection
              mode="accessories"
              db={db}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              persistDb={persistDb}
              onEditItem={(item) => setAccessoryModal({ open: true, item })}
            />
          )}
          {activeTab === "services" && (
            <ServicesGridSection
              db={db}
              persistDb={persistDb}
              onEditService={(item) => setServiceModal({ open: true, item })}
            />
          )}
          {activeTab === "inquiries" && <InquiriesSection db={db} persistDb={persistDb} />}
          {activeTab === "orders" && <OrdersSection db={db} persistDb={persistDb} />}
          {activeTab === "settings" && (
            <SettingsSection db={db} setDb={setDb} persistDb={persistDb} />
          )}
        </main>
      </div>

      {carModal.open && (
        <CarFormModal
          initial={carModal.item}
          brands={db.brands}
          bodyTypes={db.bodyTypes}
          featuredCount={db.cars.filter((c) => c.featured && c.id !== carModal.item?.id).length}
          onSave={handleSaveCar}
          onClose={() => setCarModal({ open: false })}
        />
      )}
      {partModal.open && (
        <ProductFormModal
          mode="parts"
          initial={partModal.item}
          categories={db.categories}
          brands={db.brands}
          featuredCount={db.parts.filter((p) => p.featured && p.id !== partModal.item?.id).length}
          onSave={handleSavePart}
          onClose={() => setPartModal({ open: false })}
        />
      )}
      {accessoryModal.open && (
        <ProductFormModal
          mode="accessories"
          initial={accessoryModal.item}
          categories={db.categories}
          brands={db.brands}
          featuredCount={
            db.accessories.filter((a) => a.featured && a.id !== accessoryModal.item?.id).length
          }
          onSave={handleSaveAccessory}
          onClose={() => setAccessoryModal({ open: false })}
        />
      )}
      {serviceModal.open && (
        <ServiceFormModal
          initial={serviceModal.item}
          featuredCount={
            db.services.filter((s) => s.featured && s.id !== serviceModal.item?.id).length
          }
          onSave={handleSaveService}
          onClose={() => setServiceModal({ open: false })}
        />
      )}
      {slideModal.open && (
        <SlideFormModal
          initial={slideModal.item}
          nextOrder={db.heroSlides.length + 1}
          onSave={handleSaveSlide}
          onClose={() => setSlideModal({ open: false })}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-[4px] bg-[#062A53] text-white text-sm font-medium shadow-xl flex items-center gap-2 border border-white/15"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
