"use client";

import { createPortal } from "react-dom";
import { CheckCircle2, Printer, ShieldCheck, X } from "lucide-react";
import type { AdminOrder, OrderItem, SiteSettings } from "@/types/admin";

interface OrderReceiptPrintModalProps {
  order: AdminOrder;
  settings: SiteSettings;
  onClose: () => void;
}

function parseFallbackItems(order: AdminOrder): OrderItem[] {
  if (order.items && order.items.length > 0) return order.items;
  const parts = order.itemsSummary
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return [
      {
        name: "Auto Parts / Accessories Order",
        quantity: 1,
        unitPrice: order.subtotal ?? order.total,
        total: order.subtotal ?? order.total,
      },
    ];
  }

  const approxSubtotal =
    order.subtotal ??
    Math.max(0, order.total - (order.deliveryFee ?? (order.zone === "Inside Dhaka" ? 60 : 120)));

  return parts.map((raw, idx) => {
    const match = raw.match(/^(.*?)\s*\(x(\d+)\)$/i);
    const name = match ? match[1].trim() : raw;
    const qty = match ? Math.max(1, Number(match[2])) : 1;
    const lineTotal = parts.length === 1 ? approxSubtotal : idx === 0 ? approxSubtotal : 0;
    return {
      name,
      quantity: qty,
      unitPrice: qty > 0 ? lineTotal / qty : lineTotal,
      total: lineTotal,
    };
  });
}

function formatBDT(amount: number) {
  return `৳${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Senior graphic designer printable payment receipt for verified (OK) orders.
 */
export function OrderReceiptPrintModal({
  order,
  settings,
  onClose,
}: OrderReceiptPrintModalProps) {
  const lineItems = parseFallbackItems(order);
  const deliveryFee =
    order.deliveryFee ?? (order.zone === "Inside Dhaka" ? settings.insideDhakaFee : settings.outsideDhakaFee);
  const discount = order.discountAmount ?? 0;
  const subtotal =
    order.subtotal ?? Math.max(0, order.total + discount - deliveryFee);

  const isBkash = order.paymentMethod === "bKash";

  const content = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Payment Receipt ${order.id}`}
      className="wm-receipt-dialog fixed inset-0 z-50 bg-[#062A53]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print:bg-white print:p-0"
    >
      <div className="wm-receipt-card w-full max-w-3xl bg-white rounded-[4px] border border-[#DCE3EC] shadow-2xl overflow-hidden my-auto">
        {/* Top Modal Bar (hidden in print) */}
        <div className="bg-[#062A53] text-white px-5 py-3.5 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <span className="font-heading text-sm font-bold uppercase tracking-wider">
              Verified Payment Receipt Preview — {order.id}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="h-9 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wide inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print Receipt</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close receipt preview"
              className="p-1.5 rounded-[4px] hover:bg-white/15 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div id="wm-printable-receipt" className="bg-white text-[#062A53]">
          <table className="w-full border-collapse text-left">
            {/* Single-table thead guarantees banner repeats cleanly at the top of EVERY printed page */}
            <thead>
              <tr>
                <th colSpan={7} className="p-0 font-normal">
                  <div className="w-full border-b-2 border-[#062A53]/15 bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={settings.receiptBanner || "/images/receipt-banner.jpg"}
                      alt="ওয়াজিহা মোটরস"
                      className="w-full h-auto block object-contain"
                    />
                  </div>
                </th>
              </tr>
            </thead>

            {/* Reserves bottom footer space on EVERY printed page */}
            <tfoot className="hidden print:table-footer-group">
              <tr>
                <td colSpan={7} className="p-0">
                  <div className="h-[56px]" aria-hidden="true" />
                </td>
              </tr>
            </tfoot>

            <tbody>
              {/* Row 1: Receipt Metadata + Customer & Payment Cards */}
              <tr className="wm-avoid-break">
                <td colSpan={7} className="px-6 sm:px-8 print:px-7 pt-6 sm:pt-7 print:pt-5 pb-5 align-top">
                  <div className="space-y-5">
                    {/* Receipt Metadata Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCE3EC]">
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] bg-emerald-50 border border-emerald-300 text-emerald-700 text-[11px] font-extrabold uppercase tracking-widest mb-1.5">
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Payment Verified &bull; OK</span>
                        </div>
                        <h1 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-[#062A53]">
                          Official Payment Receipt
                        </h1>
                      </div>

                      <div className="sm:text-right text-xs text-slate-600 space-y-0.5 tabular-nums">
                        <p>
                          Receipt No:{" "}
                          <span className="font-mono font-bold text-[#0054A6]">
                            RCP-{order.id.replace(/^[A-Z]+-/, "")}
                          </span>
                        </p>
                        <p>
                          Order ID:{" "}
                          <span className="font-mono font-bold text-[#062A53]">{order.id}</span>
                        </p>
                        <p>Order Date: {order.createdAt}</p>
                        {order.verifiedAt && (
                          <p>Verified Date: {order.verifiedAt.slice(0, 10)}</p>
                        )}
                      </div>
                    </div>

                    {/* Customer & Payment Verification Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA]/80 p-4 space-y-1.5">
                        <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#0054A6]">
                          Billed &amp; Shipped To
                        </p>
                        <p className="font-heading text-base font-extrabold text-[#062A53]">
                          {order.customerName}
                        </p>
                        <p className="text-xs font-semibold text-slate-700 tabular-nums">
                          Mobile: {order.phone}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {order.address ? `${order.address}, ` : ""}
                          {order.area}
                          {order.division ? `, ${order.division}` : ""}
                        </p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-[4px] bg-white border border-[#DCE3EC] text-[10px] font-bold uppercase text-slate-600">
                          Delivery Zone: {order.zone}
                        </span>
                      </div>

                      <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA]/80 p-4 space-y-2">
                        <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#0054A6]">
                          Mobile Banking Verification
                        </p>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs text-slate-600">Method:</span>
                          <span
                            className={`px-2.5 py-0.5 rounded-[4px] text-xs font-extrabold uppercase tracking-wide ${
                              isBkash
                                ? "bg-[#E2136E]/10 text-[#E2136E] border border-[#E2136E]/30"
                                : "bg-[#F15A22]/10 text-[#F15A22] border border-[#F15A22]/30"
                            }`}
                          >
                            {order.paymentMethod}
                          </span>
                        </div>
                        {order.walletNumber && (
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="text-slate-600">Sender Wallet:</span>
                            <span className="font-mono font-bold text-[#062A53]">{order.walletNumber}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-600">Transaction ID:</span>
                          <span className="font-mono font-extrabold text-[#0054A6] bg-white px-2 py-0.5 rounded-[4px] border border-[#DCE3EC]">
                            {order.trxId}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-600">Merchant Account:</span>
                          <span className="font-mono text-slate-700">
                            {isBkash ? settings.bkashMerchant : settings.nagadMerchant}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>

              {/* Row 2: Line-Items Table Header Bar */}
              <tr className="wm-item-row text-[10px] uppercase tracking-wider text-white">
                <td className="w-6 sm:w-8 print:w-7 p-0" />
                <td className="py-2.5 px-3 w-10 text-center font-bold bg-[#062A53] border-l border-[#062A53]">#</td>
                <td className="py-2.5 px-3 font-bold bg-[#062A53]">Item Description</td>
                <td className="py-2.5 px-3 w-16 text-center font-bold bg-[#062A53]">Qty</td>
                <td className="py-2.5 px-3 text-right font-bold bg-[#062A53]">Unit Price</td>
                <td className="py-2.5 px-3 text-right font-bold bg-[#062A53] border-r border-[#062A53]">Amount</td>
                <td className="w-6 sm:w-8 print:w-7 p-0" />
              </tr>

              {/* Rows 3..N: Individual Line Items (each row breaks cleanly across pages!) */}
              {lineItems.map((item, idx) => {
                const rowBg = idx % 2 === 0 ? "bg-white" : "bg-[#F5F7FA]/60";
                return (
                  <tr key={`${item.name}-${idx}`} className="wm-item-row text-xs">
                    <td className="w-6 sm:w-8 print:w-7 p-0" />
                    <td className={`py-3 px-3 text-center text-slate-500 font-mono border-b border-l border-[#DCE3EC] ${rowBg}`}>
                      {idx + 1}
                    </td>
                    <td className={`py-3 px-3 border-b border-[#DCE3EC] ${rowBg}`}>
                      <p className="font-bold text-[#062A53]">{item.name}</p>
                      {(item.sku || item.category) && (
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          {item.sku ? `SKU: ${item.sku}` : ""}
                          {item.sku && item.category ? " • " : ""}
                          {item.category || ""}
                        </p>
                      )}
                    </td>
                    <td className={`py-3 px-3 text-center font-bold tabular-nums border-b border-[#DCE3EC] ${rowBg}`}>
                      {item.quantity}
                    </td>
                    <td className={`py-3 px-3 text-right tabular-nums text-slate-700 border-b border-[#DCE3EC] ${rowBg}`}>
                      {item.unitPrice > 0 ? formatBDT(item.unitPrice) : "Included"}
                    </td>
                    <td className={`py-3 px-3 text-right font-bold tabular-nums text-[#062A53] border-b border-r border-[#DCE3EC] ${rowBg}`}>
                      {item.total > 0 ? formatBDT(item.total) : "—"}
                    </td>
                    <td className="w-6 sm:w-8 print:w-7 p-0" />
                  </tr>
                );
              })}

              {/* Last Row: Bottom Summary & Authorization */}
              <tr className="wm-avoid-break">
                <td colSpan={7} className="px-6 sm:px-8 print:px-7 pt-6 pb-6 sm:pb-8 align-top">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
                    {/* Left Warranty + Seal */}
                    <div className="sm:col-span-7 space-y-4">
                      <div className="flex items-center gap-4">
                        {/* Designer SVG Paid Seal */}
                        <svg
                          viewBox="0 0 96 96"
                          className="w-20 h-20 shrink-0 -rotate-12 select-none"
                          aria-hidden="true"
                        >
                          <circle
                            cx="48"
                            cy="48"
                            r="43"
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="2.5"
                            strokeDasharray="4 2"
                          />
                          <circle cx="48" cy="48" r="36" fill="none" stroke="#10B981" strokeWidth="1.5" />
                          <text
                            x="48"
                            y="43"
                            textAnchor="middle"
                            fill="#047857"
                            fontSize="12"
                            fontWeight="900"
                            letterSpacing="1.5"
                          >
                            PAID
                          </text>
                          <text
                            x="48"
                            y="57"
                            textAnchor="middle"
                            fill="#047857"
                            fontSize="8.5"
                            fontWeight="800"
                            letterSpacing="0.8"
                          >
                            VERIFIED OK
                          </text>
                        </svg>

                        <div className="text-[11px] text-slate-500 leading-relaxed space-y-1">
                          <p className="font-bold text-[#062A53]">100% Genuine OEM Assurance</p>
                          <p>
                            Thank you for shopping with WAJIAH MOTORS. Please retain this verified digital
                            receipt for courier handover and OEM warranty claims.
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-dashed border-[#DCE3EC] text-[11px] italic text-slate-500 max-w-xs">
                        *System generated receipt. No need to signature.
                      </div>
                    </div>

                    {/* Right Totals Breakdown */}
                    <div className="sm:col-span-5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] p-4 space-y-2 text-xs tabular-nums">
                      <div className="flex justify-between text-slate-600">
                        <span>Items Subtotal</span>
                        <span className="font-semibold text-[#062A53]">{formatBDT(subtotal)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-emerald-700">
                          <span>Discount Savings</span>
                          <span className="font-semibold">-{formatBDT(discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-slate-600">
                        <span>Delivery Charge ({order.zone})</span>
                        <span className="font-semibold text-[#062A53]">{formatBDT(deliveryFee)}</span>
                      </div>
                      <div className="pt-2.5 mt-1 border-t-2 border-[#062A53]/20 flex justify-between items-baseline">
                        <span className="font-heading text-sm font-extrabold uppercase text-[#062A53]">
                          Total Paid
                        </span>
                        <span className="font-heading text-xl font-extrabold text-[#D91E2A]">
                          {formatBDT(order.total)}
                        </span>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Designed Bottom Footer (fixed to very bottom of every printed PDF page) */}
          <footer
            id="wm-receipt-footer"
            className="border-t-2 border-[#0054A6] bg-[#F5F7FA] px-7 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#062A53]"
          >
            <div className="flex items-center gap-2 font-bold">
              <span className="inline-block w-2 h-2 rounded-full bg-[#D91E2A]" aria-hidden="true" />
              <span>WAJIAH MOTORS</span>
              <span className="text-slate-400 font-normal">&bull;</span>
              <span className="font-semibold text-slate-600">Official Verified Payment Receipt</span>
            </div>
            <div className="text-slate-600 font-medium tabular-nums">
              সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুর &bull; Hotline: 01974796781, 01715796781
            </div>
          </footer>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(content, document.body);
}
