"use client";

import { useState } from "react";
import { Check, Clock, Printer, RotateCcw, X } from "lucide-react";
import type { AdminDatabase, AdminOrder, OrderStatus } from "@/types/admin";
import { OrderReceiptPrintModal } from "../modals/OrderReceiptPrintModal";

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
  const [receiptOrder, setReceiptOrder] = useState<AdminOrder | null>(null);
  const [statusFilter, setStatusFilter] = useState<"ALL" | OrderStatus>("ALL");

  const filteredOrders = db.orders.filter((ord) =>
    statusFilter === "ALL" ? true : ord.status === statusFilter
  );

  const setOrderStatus = (ord: AdminOrder, nextStatus: OrderStatus) => {
    persistDb(
      {
        ...db,
        orders: db.orders.map((x) =>
          x.id === ord.id
            ? {
                ...x,
                status: nextStatus,
                verifiedAt: nextStatus === "OK" ? new Date().toISOString() : undefined,
              }
            : x
        ),
      },
      `Order ${ord.id} marked as ${nextStatus}.`
    );
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Parts &amp; Accessories Orders
          </h2>
          <p className="text-xs text-slate-500">
            Verify bKash / Nagad TrxID payments (Pending &rarr; OK / Declined). Verified OK orders unlock printable payment receipts.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "PENDING", "OK", "DECLINED"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-[4px] text-xs font-bold cursor-pointer transition-colors ${
                statusFilter === tab
                  ? "bg-[#0054A6] text-white"
                  : "bg-[#F5F7FA] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6]"
              }`}
            >
              {tab === "ALL" ? `All (${db.orders.length})` : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border border-[#DCE3EC] rounded-[4px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 px-4">Order / Items</th>
              <th className="py-3 px-4">Customer &amp; Delivery</th>
              <th className="py-3 px-4">bKash / Nagad Details</th>
              <th className="py-3 px-4">Total</th>
              <th className="py-3 px-4">Verification Stage</th>
              <th className="py-3 px-4 text-right">Actions &amp; Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sm text-slate-500">
                  No orders in this verification stage.
                </td>
              </tr>
            ) : (
              filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#F5F7FA]/60">
                  <td className="py-3.5 px-4 max-w-xs">
                    <p className="font-mono font-bold text-[#0054A6]">{ord.id}</p>
                    <p className="text-xs text-slate-700 font-medium line-clamp-2 mt-0.5">
                      {ord.itemsSummary || "Parts Order"}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{ord.createdAt}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs">
                    <p className="font-bold text-sm text-[#062A53]">{ord.customerName}</p>
                    <p className="text-slate-600">{ord.phone}</p>
                    <p className="text-slate-500 mt-0.5">
                      <span className="font-semibold text-[#062A53]">{ord.zone}</span> &bull; {ord.area}
                      {ord.address ? ` (${ord.address})` : ""}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-xs">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-[4px] font-bold uppercase text-[11px] ${
                        ord.paymentMethod === "bKash"
                          ? "bg-[#E2136E]/10 text-[#E2136E]"
                          : "bg-[#F15A22]/10 text-[#F15A22]"
                      }`}
                    >
                      {ord.paymentMethod}
                    </span>
                    <p className="font-mono font-bold text-[#062A53] mt-1">TrxID: {ord.trxId}</p>
                    {ord.walletNumber && (
                      <p className="text-slate-500">From: {ord.walletNumber}</p>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#062A53] tabular-nums">
                    ৳{ord.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-3.5 px-4">
                    {ord.status === "OK" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold uppercase">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        OK
                      </span>
                    ) : ord.status === "DECLINED" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-red-50 border border-red-200 text-[#D91E2A] text-xs font-extrabold uppercase">
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                        Declined
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-amber-50 border border-amber-200 text-amber-700 text-xs font-extrabold uppercase">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-1.5 flex-wrap">
                      {ord.status !== "OK" && (
                        <button
                          type="button"
                          onClick={() => setOrderStatus(ord, "OK")}
                          title="Verify Payment (Mark OK)"
                          className="h-8 px-2.5 rounded-[4px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>OK</span>
                        </button>
                      )}
                      {ord.status !== "DECLINED" && (
                        <button
                          type="button"
                          onClick={() => setOrderStatus(ord, "DECLINED")}
                          title="Decline Payment"
                          className="h-8 px-2.5 rounded-[4px] bg-white border border-red-200 text-[#D91E2A] hover:bg-red-50 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Decline</span>
                        </button>
                      )}
                      {ord.status !== "PENDING" && (
                        <button
                          type="button"
                          onClick={() => setOrderStatus(ord, "PENDING")}
                          title="Reset to Pending"
                          className="h-8 px-2 rounded-[4px] bg-white border border-[#DCE3EC] text-slate-600 hover:border-[#0054A6] text-xs font-bold inline-flex items-center cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                      {ord.status === "OK" && (
                        <button
                          type="button"
                          onClick={() => setReceiptOrder(ord)}
                          className="h-8 px-3 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Receipt</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {receiptOrder && (
        <OrderReceiptPrintModal
          order={receiptOrder}
          settings={db.siteSettings}
          onClose={() => setReceiptOrder(null)}
        />
      )}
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
