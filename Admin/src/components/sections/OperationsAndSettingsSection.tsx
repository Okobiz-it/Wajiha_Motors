"use client";

import { useState } from "react";
import type { AdminDatabase } from "@/types/admin";

interface OperationsSectionProps {
  db: AdminDatabase;
  persistDb: (next: AdminDatabase, message: string) => void;
}

type InquiryFilter = "ALL" | "CAR" | "SERVICE" | "CONTACT";

export function InquiriesSection({ db, persistDb }: OperationsSectionProps) {
  const [filter, setFilter] = useState<InquiryFilter>("ALL");

  const filtered = db.inquiries.filter((inq) => {
    if (filter === "ALL") return true;
    const t = inq.type.toLowerCase();
    if (filter === "CAR") return t.includes("car") || t.includes("vehicle") || t.includes("test") || t.includes("trade");
    if (filter === "SERVICE") return t.includes("service");
    return t.includes("contact");
  });

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Bookings &amp; Contact Messages
          </h2>
          <p className="text-xs text-slate-500">
            All vehicle inquiries, test-drive bookings, car service bookings, and /contact form messages.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "ALL" as const, label: "All" },
            { id: "CAR" as const, label: "Car Bookings" },
            { id: "SERVICE" as const, label: "Service Bookings" },
            { id: "CONTACT" as const, label: "Contact Messages" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-[4px] text-xs font-bold cursor-pointer transition-colors ${
                filter === tab.id
                  ? "bg-[#0054A6] text-white"
                  : "bg-[#F5F7FA] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500 py-8 text-center">No entries found for this filter.</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((inq) => (
            <div
              key={inq.id}
              className="p-4 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#0054A6]">{inq.id}</span>
                  <span className="font-bold text-sm text-[#062A53]">{inq.customerName}</span>
                  <span className="text-xs text-slate-500">
                    • {inq.phone}
                    {inq.email ? ` • ${inq.email}` : ""}
                  </span>
                  <span className="text-[11px] text-slate-400">({inq.createdAt})</span>
                </div>
                <p className="text-xs font-bold uppercase text-[#D91E2A]">
                  {inq.type}: {inq.subject}
                </p>
                {(inq.carModel || inq.carRegNo || inq.address || inq.preferredDate) && (
                  <p className="text-xs text-[#062A53] font-medium">
                    {inq.carModel ? `Model: ${inq.carModel} • ` : ""}
                    {inq.carRegNo ? `Reg: ${inq.carRegNo} • ` : ""}
                    {inq.preferredDate ? `Date: ${inq.preferredDate} ${inq.preferredTime || ""} • ` : ""}
                    {inq.address ? `Address: ${inq.address}` : ""}
                  </p>
                )}
                <p className="text-sm text-slate-700">{inq.message}</p>
              </div>

              <select
                aria-label={`Update status for ${inq.id}`}
                value={inq.status}
                onChange={(e) =>
                  persistDb(
                    {
                      ...db,
                      inquiries: db.inquiries.map((x) =>
                        x.id === inq.id
                          ? { ...x, status: e.target.value as typeof inq.status }
                          : x
                      ),
                    },
                    `Inquiry ${inq.id} updated.`
                  )
                }
                className="h-9 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-bold text-[#062A53] shrink-0"
              >
                <option value="NEW">NEW</option>
                <option value="IN_PROGRESS">IN PROGRESS</option>
                <option value="RESOLVED">RESOLVED</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function OrdersSection({ db, persistDb }: OperationsSectionProps) {
  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4">
      <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
        Parts &amp; Accessories Orders
      </h2>
      <div className="overflow-x-auto border border-[#DCE3EC] rounded-[4px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 px-4">Order ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Location</th>
              <th className="py-3 px-4">Payment / TrxID</th>
              <th className="py-3 px-4">Total</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {db.orders.map((ord) => (
              <tr key={ord.id}>
                <td className="py-3 px-4 font-mono font-bold text-[#0054A6]">{ord.id}</td>
                <td className="py-3 px-4">
                  <p className="font-bold text-[#062A53]">{ord.customerName}</p>
                  <p className="text-xs text-slate-500">{ord.phone}</p>
                </td>
                <td className="py-3 px-4 text-xs">
                  <span className="font-semibold">{ord.zone}</span> ({ord.area})
                </td>
                <td className="py-3 px-4 text-xs">
                  <span className="font-bold uppercase text-[#D91E2A]">{ord.paymentMethod}</span>
                  <span className="block font-mono text-slate-600">{ord.trxId}</span>
                </td>
                <td className="py-3 px-4 font-bold text-[#062A53] tabular-nums">
                  ৳{ord.total.toFixed(2)}
                </td>
                <td className="py-3 px-4">
                  <select
                    aria-label={`Order status for ${ord.id}`}
                    value={ord.status}
                    onChange={(e) =>
                      persistDb(
                        {
                          ...db,
                          orders: db.orders.map((x) =>
                            x.id === ord.id
                              ? { ...x, status: e.target.value as typeof ord.status }
                              : x
                          ),
                        },
                        `Order ${ord.id} status updated.`
                      )
                    }
                    className="h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-bold"
                  >
                    <option value="PENDING_VERIFICATION">Pending Verification</option>
                    <option value="DISPATCHED">Dispatched</option>
                    <option value="DELIVERED">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SettingsSection({
  db,
  setDb,
  persistDb,
}: OperationsSectionProps & {
  setDb: (next: AdminDatabase) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        persistDb(db, "Site settings saved to shared database.");
      }}
      className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 max-w-2xl space-y-4 text-sm"
    >
      <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
        Global Site &amp; Payment Settings
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Hotline Number
          </label>
          <input
            value={db.siteSettings.hotline}
            onChange={(e) =>
              setDb({ ...db, siteSettings: { ...db.siteSettings, hotline: e.target.value } })
            }
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Support Email
          </label>
          <input
            value={db.siteSettings.email}
            onChange={(e) =>
              setDb({ ...db, siteSettings: { ...db.siteSettings, email: e.target.value } })
            }
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            bKash Merchant Number
          </label>
          <input
            value={db.siteSettings.bkashMerchant}
            onChange={(e) =>
              setDb({
                ...db,
                siteSettings: { ...db.siteSettings, bkashMerchant: e.target.value },
              })
            }
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Nagad Merchant Number
          </label>
          <input
            value={db.siteSettings.nagadMerchant}
            onChange={(e) =>
              setDb({
                ...db,
                siteSettings: { ...db.siteSettings, nagadMerchant: e.target.value },
              })
            }
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Inside Dhaka Delivery (৳)
          </label>
          <input
            type="number"
            value={db.siteSettings.insideDhakaFee}
            onChange={(e) =>
              setDb({
                ...db,
                siteSettings: {
                  ...db.siteSettings,
                  insideDhakaFee: Number(e.target.value),
                },
              })
            }
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Outside Dhaka Delivery (৳)
          </label>
          <input
            type="number"
            value={db.siteSettings.outsideDhakaFee}
            onChange={(e) =>
              setDb({
                ...db,
                siteSettings: {
                  ...db.siteSettings,
                  outsideDhakaFee: Number(e.target.value),
                },
              })
            }
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
          Dhaka Showroom Address
        </label>
        <input
          value={db.siteSettings.address}
          onChange={(e) =>
            setDb({ ...db, siteSettings: { ...db.siteSettings, address: e.target.value } })
          }
          className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
        />
      </div>
      <button
        type="submit"
        className="px-6 py-2.5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
      >
        Save Settings
      </button>
    </form>
  );
}
