"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Clock, Eye, MapPin, Package, Printer, RotateCcw, ShoppingBag, X } from "lucide-react";
import type { AdminOrder, OrderItem, OrderStatus } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ModalWrapper } from "../modals/ModalWrapper";
import { OrderReceiptPrintModal } from "../modals/OrderReceiptPrintModal";
import { PaginationControls } from "../ui/PaginationControls";

const PAGE_SIZE = 12;

export function OrdersView() {
  const { db, persistDb } = useAdminDb();
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [receiptOrder, setReceiptOrder] = useState<AdminOrder | null>(null);
  const [statusFilter, setStatusFilter] = useState<"ALL" | OrderStatus>("ALL");
  const [page, setPage] = useState(1);

  if (!db) return null;

  const filteredOrders = db.orders.filter((ord) =>
    statusFilter === "ALL" ? true : ord.status === statusFilter
  );

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedOrders = filteredOrders.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resolveItemImage = (item?: Partial<OrderItem>): string | undefined => {
    if (!item) return undefined;
    if (item.image) return item.image;
    const pool = [...db.parts, ...db.accessories];
    const found = pool.find(
      (p) =>
        (item.id && p.id === item.id) ||
        (item.sku && p.sku === item.sku) ||
        (item.name && p.name.toLowerCase() === item.name.toLowerCase())
    );
    if (found) return found.thumbnail || found.images?.[0] || found.image;
    const car = db.cars.find(
      (c) =>
        (item.id && c.id === item.id) ||
        (item.name && c.name.toLowerCase() === item.name.toLowerCase())
    );
    return car?.thumbnail || car?.images?.[0] || car?.image;
  };

  const resolveOrderThumbnail = (ord: AdminOrder): string | undefined => {
    if (ord.items && ord.items.length > 0) {
      const img = resolveItemImage(ord.items[0]);
      if (img) return img;
    }
    const summary = (ord.itemsSummary || "").toLowerCase();
    if (!summary) return undefined;
    const pool = [...db.parts, ...db.accessories];
    const found = pool.find((p) => summary.includes(p.name.toLowerCase()));
    if (found) return found.thumbnail || found.images?.[0] || found.image;
    const car = db.cars.find((c) => summary.includes(c.name.toLowerCase()));
    return car?.thumbnail || car?.images?.[0] || car?.image;
  };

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
              onClick={() => {
                setStatusFilter(tab);
                setPage(1);
              }}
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
            {paginatedOrders.map((ord) => {
              const rowThumb = resolveOrderThumbnail(ord);
              return (
              <tr
                key={ord.id}
                onClick={() => setSelectedOrder(ord)}
                className="hover:bg-[#F5F7FA]/90 cursor-pointer transition-colors"
              >
                <td className="py-3.5 px-4 max-w-xs">
                  <div className="flex items-start gap-3">
                    <div className="relative w-11 h-11 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] overflow-hidden shrink-0 flex items-center justify-center">
                      {rowThumb ? (
                        <Image src={rowThumb} alt={ord.itemsSummary || ord.id} fill sizes="44px" className="object-cover" />
                      ) : (
                        <Package className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono font-bold text-[#0054A6]">{ord.id}</p>
                      <p className="text-xs text-slate-700 font-medium line-clamp-2 mt-0.5">
                        {ord.itemsSummary || "Parts Order"}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{ord.createdAt}</p>
                    </div>
                  </div>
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
              );
            })}
          </tbody>
        </table>
      </div>

      <PaginationControls
        page={safePage}
        totalItems={filteredOrders.length}
        pageSize={PAGE_SIZE}
        onPageChange={(next) => {
          setPage(next);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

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
                {selectedOrder.createdAt && <p className="text-slate-500 mt-0.5">Placed: {selectedOrder.createdAt}</p>}
                {selectedOrder.verifiedAt && (
                  <p className="text-emerald-700 mt-0.5">Verified: {selectedOrder.verifiedAt.slice(0, 10)}</p>
                )}
              </div>
              <div className="sm:col-span-2 lg:col-span-3 pt-2 border-t border-[#DCE3EC]">
                <span className="text-slate-400 font-bold uppercase block mb-1">Delivery Address Breakdown</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-slate-400 block">Delivery Zone</span>
                    <span className="font-bold text-[#062A53] inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#D91E2A]" /> {selectedOrder.zone}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Division / Area</span>
                    <span className="font-bold text-[#062A53]">
                      {selectedOrder.division ? `${selectedOrder.division}, ` : ""}{selectedOrder.area}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Street / Detailed Address</span>
                    <span className="font-medium text-[#062A53]">
                      {selectedOrder.address || "Not provided"}
                    </span>
                  </div>
                </div>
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
                        <th className="py-2 px-3 text-right">Unit Price</th>
                        <th className="py-2 px-3 text-center">Qty</th>
                        <th className="py-2 px-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE3EC]">
                      {selectedOrder.items.map((item, i) => {
                        const imgUrl = resolveItemImage(item);
                        return (
                          <tr key={i}>
                            <td className="py-2.5 px-3 font-medium text-[#062A53]">
                              <div className="flex items-center gap-2.5">
                                <div className="relative w-11 h-11 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] overflow-hidden shrink-0 flex items-center justify-center">
                                  {imgUrl ? (
                                    <Image src={imgUrl} alt={item.name} fill sizes="44px" className="object-cover" />
                                  ) : (
                                    <Package className="w-4 h-4 text-slate-400" />
                                  )}
                                </div>
                                <div>
                                  <span className="font-bold text-[#062A53] block">{item.name}</span>
                                  {item.sku && <span className="block text-[10px] font-mono text-slate-400">SKU: {item.sku}</span>}
                                  {item.category && <span className="block text-[10px] text-slate-500">{item.category}</span>}
                                </div>
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums text-slate-600">
                              ৳{(item.unitPrice || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                            <td className="py-2.5 px-3 text-center font-bold">{item.quantity}</td>
                            <td className="py-2.5 px-3 text-right font-bold tabular-nums text-[#062A53]">
                              ৳{item.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-3 rounded-[4px] border border-[#DCE3EC] bg-white flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] overflow-hidden shrink-0 flex items-center justify-center">
                    {resolveOrderThumbnail(selectedOrder) ? (
                      <Image
                        src={resolveOrderThumbnail(selectedOrder)!}
                        alt={selectedOrder.itemsSummary}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    ) : (
                      <Package className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                  <p className="text-xs font-medium text-slate-700">{selectedOrder.itemsSummary}</p>
                </div>
              )}
            </div>

            {(() => {
              const itemsSubtotal =
                selectedOrder.subtotal ??
                (selectedOrder.items?.reduce((sum, it) => sum + it.total, 0) ?? selectedOrder.total);
              const discount = selectedOrder.discountAmount ?? 0;
              const delivery =
                selectedOrder.deliveryFee ??
                (selectedOrder.zone === "Inside Dhaka" ? 60 : selectedOrder.zone === "Outside Dhaka" ? 120 : 0);
              return (
                <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] p-4 space-y-2 text-xs">
                  <p className="font-bold uppercase text-slate-500 mb-1">Cost Breakdown</p>
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-bold tabular-nums text-[#062A53]">
                      ৳{itemsSubtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount</span>
                      <span className="font-bold tabular-nums">
                        -৳{discount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery Charge ({selectedOrder.zone})</span>
                    <span className="font-bold tabular-nums text-[#062A53]">
                      ৳{delivery.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#DCE3EC] text-sm font-extrabold text-[#D91E2A]">
                    <span>Total Paid Amount</span>
                    <span className="tabular-nums">
                      ৳{selectedOrder.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              );
            })()}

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
