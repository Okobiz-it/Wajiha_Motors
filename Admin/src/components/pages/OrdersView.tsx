"use client";

import { useState } from "react";
import { Check, Clock, Eye, Printer, RotateCcw, ShoppingBag, X } from "lucide-react";
import type { AdminOrder, OrderStatus } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ModalWrapper } from "../modals/ModalWrapper";
import { OrderReceiptPrintModal } from "../modals/OrderReceiptPrintModal";

export function OrdersView() {
  const { db, persistDb } = useAdminDb();
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [receiptOrder, setReceiptOrder] = useState<AdminOrder | null>(null);
  const [statusFilter, setStatusFilter] = useState<"ALL" | OrderStatus>("ALL");

  if (!db) return null;

  const filteredOrders = db.orders.filter((ord) =>
    statusFilter === "ALL" ? true : ord.status === statusFilter
  );

  const setOrderStatus = async (ord: AdminOrder, nextStatus: OrderStatus) => {
    const nextOrder: AdminOrder = {
      ...ord,
      status: nextStatus,
      verifiedAt: nextStatus === "OK" ? new Date().toISOString() : undefined,
    };
    const ok = await persistDb(
      { ...db, orders: db.orders.map((x) => (x.id === ord.id ? nextOrder : x)) },
      `Order ${ord.id} marked as ${nextStatus}.`
    );
    if (ok && selectedOrder?.id === ord.id) {
      setSelectedOrder(nextOrder);
    }
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Parts &amp; Accessories Orders
          </h2>
          <p className="text-xs text-slate-500">
            Click any order row to view itemized breakdown &amp; payment details, verify status (OK / Declined), or print receipt.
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
            {filteredOrders.map((ord) => (
              <tr
                key={ord.id}
                onClick={() => setSelectedOrder(ord)}
                className="hover:bg-[#F5F7FA]/90 cursor-pointer transition-colors"
              >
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
                    <span className="font-semibold text-[#062A53]">{ord.zone}</span> • {ord.area}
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
                </td>
                <td className="py-3.5 px-4 font-bold text-[#062A53] tabular-nums">
                  ৳{ord.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="py-3.5 px-4">
                  {ord.status === "OK" ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold uppercase">
                      <Check className="w-3.5 h-3.5" /> OK
                    </span>
                  ) : ord.status === "DECLINED" ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-red-50 border border-red-200 text-[#D91E2A] text-xs font-extrabold uppercase">
                      <X className="w-3.5 h-3.5" /> Declined
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-amber-50 border border-amber-200 text-amber-700 text-xs font-extrabold uppercase">
                      <Clock className="w-3.5 h-3.5" /> Pending
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(ord)}
                      className="h-8 px-2.5 rounded-[4px] bg-white border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                    {ord.status !== "OK" && (
                      <button
                        type="button"
                        onClick={() => setOrderStatus(ord, "OK")}
                        className="h-8 px-2.5 rounded-[4px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" /> OK
                      </button>
                    )}
                    {ord.status !== "DECLINED" && (
                      <button
                        type="button"
                        onClick={() => setOrderStatus(ord, "DECLINED")}
                        className="h-8 px-2.5 rounded-[4px] bg-white border border-red-200 text-[#D91E2A] hover:bg-red-50 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> Decline
                      </button>
                    )}
                    {ord.status !== "PENDING" && (
                      <button
                        type="button"
                        onClick={() => setOrderStatus(ord, "PENDING")}
                        title="Reset to Pending"
                        className="h-8 px-2 rounded-[4px] bg-white border border-[#DCE3EC] text-slate-600 hover:border-[#0054A6] inline-flex items-center cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {ord.status === "OK" && (
                      <button
                        type="button"
                        onClick={() => setReceiptOrder(ord)}
                        className="h-8 px-3 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" /> Receipt
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <ModalWrapper title={`Order Details — ${selectedOrder.id}`} maxWidth="max-w-3xl" onClose={() => setSelectedOrder(null)}>
          <div className="space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs bg-[#F5F7FA] p-4 rounded-[4px] border border-[#DCE3EC]">
              <div>
                <span className="text-slate-400 font-bold uppercase block">Customer</span>
                <span className="font-bold text-sm text-[#062A53]">{selectedOrder.customerName}</span>
                <p className="text-slate-600 mt-0.5">{selectedOrder.phone}</p>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Payment Info</span>
                <span className="font-bold text-[#062A53]">{selectedOrder.paymentMethod}</span>
                <p className="font-mono font-bold text-[#0054A6]">TrxID: {selectedOrder.trxId}</p>
                {selectedOrder.walletNumber && <p className="text-slate-500">Wallet: {selectedOrder.walletNumber}</p>}
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Order Status &amp; Date</span>
                <span className="font-bold text-[#062A53]">{selectedOrder.status}</span>
                {selectedOrder.createdAt && <p className="text-slate-500 mt-0.5">{selectedOrder.createdAt}</p>}
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <span className="text-slate-400 font-bold uppercase block">Delivery Address</span>
                <span className="font-medium text-[#062A53]">
                  {selectedOrder.zone} • {selectedOrder.division ? `${selectedOrder.division}, ` : ""}{selectedOrder.area}
                  {selectedOrder.address ? ` — ${selectedOrder.address}` : ""}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-[#0054A6]" /> Ordered Items
              </p>
              {selectedOrder.items && selectedOrder.items.length > 0 ? (
                <div className="border border-[#DCE3EC] rounded-[4px] overflow-hidden">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#F5F7FA] text-[#062A53] border-b border-[#DCE3EC]">
                      <tr>
                        <th className="py-2 px-3">Product</th>
                        <th className="py-2 px-3 text-center">Qty</th>
                        <th className="py-2 px-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE3EC]">
                      {selectedOrder.items.map((item, i) => (
                        <tr key={i}>
                          <td className="py-2 px-3 font-medium text-[#062A53]">
                            {item.name}
                            {item.sku && <span className="block text-[10px] font-mono text-slate-400">{item.sku}</span>}
                          </td>
                          <td className="py-2 px-3 text-center font-bold">{item.quantity}</td>
                          <td className="py-2 px-3 text-right font-bold tabular-nums">৳{item.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="p-3 rounded-[4px] border border-[#DCE3EC] bg-white text-xs text-slate-700">
                  {selectedOrder.itemsSummary}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#DCE3EC]">
              <div>
                <span className="text-xs text-slate-500 block">Total Paid Amount</span>
                <span className="font-heading text-xl font-extrabold text-[#D91E2A] tabular-nums">
                  ৳{selectedOrder.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {selectedOrder.status !== "OK" && (
                  <button
                    type="button"
                    onClick={() => setOrderStatus(selectedOrder, "OK")}
                    className="h-9 px-3 rounded-[4px] bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Approve (OK)
                  </button>
                )}
                {selectedOrder.status !== "DECLINED" && (
                  <button
                    type="button"
                    onClick={() => setOrderStatus(selectedOrder, "DECLINED")}
                    className="h-9 px-3 rounded-[4px] border border-red-200 text-[#D91E2A] text-xs font-bold cursor-pointer"
                  >
                    Decline
                  </button>
                )}
                {selectedOrder.status === "OK" && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOrder(null);
                      setReceiptOrder(selectedOrder);
                    }}
                    className="h-9 px-4 rounded-[4px] bg-[#0054A6] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print Receipt
                  </button>
                )}
              </div>
            </div>
          </div>
        </ModalWrapper>
      )}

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
