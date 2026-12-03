"use client";

import { useState } from "react";
import { Calendar, Eye, Mail, MapPin, Phone } from "lucide-react";
import type { AdminInquiry } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ModalWrapper } from "../modals/ModalWrapper";
import { PaginationControls } from "../ui/PaginationControls";

const PAGE_SIZE = 12;

type InquiryFilter = "ALL" | "CAR" | "SERVICE" | "CONTACT";

function StatusBadge({ status }: { status: AdminInquiry["status"] }) {
  const styles =
    status === "RESOLVED"
      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
      : status === "IN_PROGRESS"
        ? "bg-amber-50 border-amber-200 text-amber-700"
        : "bg-blue-50 border-blue-200 text-[#0054A6]";
  return (
    <span className={`inline-block px-2 py-0.5 rounded-[4px] border text-[11px] font-bold uppercase ${styles}`}>
      {status.replace("_", " ")}
    </span>
  );
}

export function InquiriesView() {
  const { db, persistDb } = useAdminDb();
  const [filter, setFilter] = useState<InquiryFilter>("ALL");
  const [page, setPage] = useState(1);
  const [selectedInquiry, setSelectedInquiry] = useState<AdminInquiry | null>(null);

  if (!db) return null;

  const filtered = db.inquiries.filter((inq) => {
    if (filter === "ALL") return true;
    const t = inq.type.toLowerCase();
    if (filter === "CAR") return t.includes("car") || t.includes("vehicle") || t.includes("test") || t.includes("trade");
    if (filter === "SERVICE") return t.includes("service");
    return t.includes("contact");
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedInquiries = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const updateInquiryStatus = async (inq: AdminInquiry, nextStatus: AdminInquiry["status"]) => {
    const updated = { ...inq, status: nextStatus };
    const ok = await persistDb(
      { ...db, inquiries: db.inquiries.map((x) => (x.id === inq.id ? updated : x)) },
      `Inquiry ${inq.id} updated.`
    );
    if (ok && selectedInquiry?.id === inq.id) {
      setSelectedInquiry(updated);
    }
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Bookings &amp; Contact Messages
          </h2>
          <p className="text-xs text-slate-500">
            Click any inquiry or booking row to inspect full customer details and update status.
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
              onClick={() => {
                setFilter(tab.id);
                setPage(1);
              }}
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
          {paginatedInquiries.map((inq) => (
            <div
              key={inq.id}
              onClick={() => setSelectedInquiry(inq)}
              className="p-4 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] hover:border-[#0054A6] flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#0054A6]">{inq.id}</span>
                  <span className="font-bold text-sm text-[#062A53]">{inq.customerName}</span>
                  <span className="text-xs text-slate-500">• {inq.phone}</span>
                  <StatusBadge status={inq.status} />
                  <span className="text-[11px] text-slate-400">({inq.createdAt})</span>
                </div>
                <p className="text-xs font-bold uppercase text-[#D91E2A]">
                  {inq.type}: {inq.subject}
                </p>
                <p className="text-xs text-slate-600 line-clamp-1">{inq.message}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => setSelectedInquiry(inq)}
                  className="h-9 px-3 rounded-[4px] border border-[#DCE3EC] bg-white hover:border-[#0054A6] text-xs font-bold text-[#062A53] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0054A6]" /> View
                </button>
                <select
                  aria-label={`Update status for ${inq.id}`}
                  value={inq.status}
                  onChange={(e) => updateInquiryStatus(inq, e.target.value as AdminInquiry["status"])}
                  className="h-9 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-bold text-[#062A53]"
                >
                  <option value="NEW">NEW</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="RESOLVED">RESOLVED</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      <PaginationControls
        page={safePage}
        totalItems={filtered.length}
        pageSize={PAGE_SIZE}
        onPageChange={(next) => {
          setPage(next);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {selectedInquiry && (
        <ModalWrapper title={`Inquiry Details — ${selectedInquiry.id}`} maxWidth="max-w-3xl" onClose={() => setSelectedInquiry(null)}>
          <div className="space-y-5 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCE3EC]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#D91E2A]">
                  {selectedInquiry.type}
                </p>
                <h4 className="font-heading text-lg font-extrabold text-[#062A53]">
                  {selectedInquiry.subject}
                </h4>
              </div>
              <StatusBadge status={selectedInquiry.status} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#F5F7FA] p-4 rounded-[4px] border border-[#DCE3EC]">
              <div>
                <span className="text-slate-400 font-bold uppercase block">Customer Name</span>
                <span className="font-bold text-sm text-[#062A53]">{selectedInquiry.customerName}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block">Phone Number</span>
                <a href={`tel:${selectedInquiry.phone}`} className="font-bold text-sm text-[#0054A6] inline-flex items-center gap-1 hover:underline">
                  <Phone className="w-3.5 h-3.5" /> {selectedInquiry.phone}
                </a>
              </div>
              {selectedInquiry.email && (
                <div>
                  <span className="text-slate-400 font-bold uppercase block">Email</span>
                  <span className="font-medium text-[#062A53] inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" /> {selectedInquiry.email}
                  </span>
                </div>
              )}
              <div>
                <span className="text-slate-400 font-bold uppercase block">Submitted At</span>
                <span className="font-medium text-[#062A53]">{selectedInquiry.createdAt}</span>
              </div>
              {selectedInquiry.carModel && (
                <div>
                  <span className="text-slate-400 font-bold uppercase block">Vehicle Model</span>
                  <span className="font-bold text-[#062A53]">{selectedInquiry.carModel}</span>
                </div>
              )}
              {selectedInquiry.carRegNo && (
                <div>
                  <span className="text-slate-400 font-bold uppercase block">Registration No</span>
                  <span className="font-mono font-bold text-[#062A53]">{selectedInquiry.carRegNo}</span>
                </div>
              )}
              {selectedInquiry.preferredDate && (
                <div>
                  <span className="text-slate-400 font-bold uppercase block">Preferred Schedule</span>
                  <span className="font-bold text-[#062A53] inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#0054A6]" />
                    {selectedInquiry.preferredDate} {selectedInquiry.preferredTime || ""}
                  </span>
                </div>
              )}
              {selectedInquiry.address && (
                <div className="sm:col-span-2">
                  <span className="text-slate-400 font-bold uppercase block">Customer Address</span>
                  <span className="font-medium text-[#062A53] inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" /> {selectedInquiry.address}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase text-slate-500 block">Customer Message</span>
              <div className="p-4 rounded-[4px] border border-[#DCE3EC] bg-white text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {selectedInquiry.message || "No additional message."}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#DCE3EC]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase">Status:</span>
                <select
                  value={selectedInquiry.status}
                  onChange={(e) =>
                    updateInquiryStatus(selectedInquiry, e.target.value as AdminInquiry["status"])
                  }
                  className="h-9 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-bold text-[#062A53]"
                >
                  <option value="NEW">NEW</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="RESOLVED">RESOLVED</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="h-9 px-4 rounded-[4px] bg-[#0054A6] text-white text-xs font-bold uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
}
