"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { AdminDatabase } from "@/types/admin";

interface AdminDbContextValue {
  db: AdminDatabase | null;
  loading: boolean;
  toast: string | null;
  setDb: (next: AdminDatabase) => void;
  persistDb: (next: AdminDatabase, message: string) => Promise<void>;
  notify: (message: string) => void;
}

const AdminDbContext = createContext<AdminDbContextValue | null>(null);

export function AdminDbProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [db, setDb] = useState<AdminDatabase | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    fetch("/api/db")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((data: AdminDatabase | null) => {
        if (data && "cars" in data) {
          setDb(data);
        } else if (data) {
          notify("Could not load database");
        }
      })
      .catch(() => notify("Could not load database"))
      .finally(() => setLoading(false));
  }, [notify, router]);

  const persistDb = useCallback(
    async (next: AdminDatabase, message: string) => {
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
        if (!res.ok) {
          notify("Failed to save changes.");
          return;
        }
        notify(message);
      } catch {
        notify("Network error while saving changes.");
      }
    },
    [notify, router]
  );

  return (
    <AdminDbContext.Provider value={{ db, loading, toast, setDb, persistDb, notify }}>
      {children}
    </AdminDbContext.Provider>
  );
}

export function useAdminDb() {
  const ctx = useContext(AdminDbContext);
  if (!ctx) throw new Error("useAdminDb must be used inside AdminDbProvider");
  return ctx;
}
