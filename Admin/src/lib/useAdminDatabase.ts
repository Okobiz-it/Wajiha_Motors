"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { AdminDatabase } from "@/types/admin";

export function useAdminDatabase() {
  const router = useRouter();
  const [db, setDb] = useState<AdminDatabase | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/db")
      .then((r) => {
        if (r.status === 401) {
          router.push("/login");
          return null;
        }
        return r.json();
      })
      .then((data: AdminDatabase | null) => {
        if (!active) return;
        if (data && "cars" in data) {
          setDb(data);
        } else if (data) {
          notify("Could not load database");
        }
      })
      .catch(() => {
        if (active) notify("Could not load database");
      });
    return () => {
      active = false;
    };
  }, [router, notify]);

  const persistDb = useCallback(
    async (next: AdminDatabase, message: string): Promise<boolean> => {
      setDb(next);
      setSaving(true);
      try {
        const res = await fetch("/api/db", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(next),
        });
        if (res.status === 401) {
          router.push("/login");
          return false;
        }
        if (!res.ok) {
          notify("Database error while saving");
          return false;
        }
        notify(message);
        return true;
      } catch {
        notify("Failed to save to database");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [router, notify]
  );

  return { db, setDb, persistDb, saving, toast, notify };
}
