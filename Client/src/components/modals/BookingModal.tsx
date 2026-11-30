"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AlertCircle, Calendar, CheckCircle2, Clock, X } from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";
import { AUTO_SERVICES } from "@/data/services";
import type { AutoService } from "@/data/types";
import { useAfterInteractionValidation, useModalDialog } from "@/components/ui/useFieldValidation";
import { CustomSelect } from "@/components/ui/CustomSelect";

function fallbackInquiryCode() {
  return `INQ-${String(Date.now()).slice(-5)}`;
}

export function BookingModal() {
  const { bookingModal, closeBookingModal, showToast } = useFixTurbo();
  const { isOpen, mode, car, service } = bookingModal;

  const dialogRef = useModalDialog(isOpen, closeBookingModal);
  const formRef = useRef<HTMLFormElement>(null);
  useAfterInteractionValidation(formRef, isOpen);

  const [servicesList, setServicesList] = useState<AutoService[]>(AUTO_SERVICES);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [manualServiceSlug, setManualServiceSlug] = useState<string | null>(null);
  const [bookingTime, setBookingTime] = useState("10:00 AM");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    fetch("/api/storefront")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.services && Array.isArray(data.services) && data.services.length > 0) {
          setServicesList(data.services);
        }
      })
      .catch(() => {});
  }, [isOpen]);

  const activeServiceSlug =
    manualServiceSlug ?? service?.slug ?? servicesList[2]?.slug ?? servicesList[0]?.slug ?? "";

  const handleClose = () => {
    setSubmittedRef(null);
    setManualServiceSlug(null);
    formRef.current?.reset();
    closeBookingModal();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current?.checkValidity() || submitting) {
      formRef.current?.reportValidity();
      return;
    }

    setSubmitting(true);
    const fd = new FormData(formRef.current);
    let code = fallbackInquiryCode();
    const selectedSrv =
      servicesList.find((s) => s.slug === activeServiceSlug) || service || servicesList[0];

    const typeMap: Record<typeof mode, string> = {
      appointment: "Service Booking",
      "test-drive": "Test Drive",
      "buy-car": "Car Booking",
      "trade-in": "Trade-In & Sourcing",
    };

    const subject =
      mode === "appointment"
        ? selectedSrv?.name || "Service Package"
        : car
          ? `${car.year} ${car.name}`
          : titles[mode];

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: String(fd.get("customerName") || "").trim(),
          phone: String(fd.get("phone") || "").trim(),
          email: String(fd.get("email") || "").trim(),
          address: fd.get("address") ? String(fd.get("address")).trim() : undefined,
          carModel: fd.get("carModel") ? String(fd.get("carModel")).trim() : undefined,
          carRegNo: fd.get("carRegNo") ? String(fd.get("carRegNo")).trim() : undefined,
          preferredDate: fd.get("preferredDate") ? String(fd.get("preferredDate")).trim() : undefined,
          preferredTime:
            mode === "appointment" || mode === "test-drive" ? bookingTime : undefined,
          type: typeMap[mode],
          subject,
          message: String(fd.get("notes") || "").trim() || subject,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { id?: string };
        if (data?.id) code = data.id;
      }
    } catch {
      // Keep user confirmation responsive even if offline
    } finally {
      setSubmitting(false);
    }

    setSubmittedRef(code);
    showToast(`অনুসন্ধান পাঠানো হয়েছে! রেফারেন্স ${code} — শীঘ্রই আমাদের প্রতিনিধি যোগাযোগ করবেন।`);
  };

  const titles: Record<typeof mode, string> = {
    appointment: "সার্ভিস বুকিং ও অনুসন্ধান ফর্ম",
    "test-drive": "গাড়ি টেস্ট ড্রাইভের আবেদন",
    "buy-car": "গাড়ি ক্রয়ের অনুসন্ধান ফর্ম",
    "trade-in": "গাড়ি এক্সচেঞ্জ ও সোর্সিং অনুসন্ধান",
  };

  const subtitles: Record<typeof mode, string> = {
    appointment: "ওয়াজিহা মোটরস-এর সার্টিফাইড সার্ভিস বে-তে নির্ধারিত মূল্যে বুকিং দিন।",
    "test-drive": car
      ? `${car.year} ${car.name} টেস্ট ড্রাইভের জন্য আপনার সুবিধাজনক সময় জানান।`
      : "গাড়ি টেস্ট ড্রাইভের জন্য আপনার পছন্দের তারিখ ও সময় নির্বাচন করুন।",
    "buy-car": car
      ? `${car.year} ${car.name} গাড়িটি ক্রয় করতে আপনার তথ্য দিয়ে অনুসন্ধান পাঠান।`
      : "আমাদের বিক্রয় বিশেষজ্ঞদের সাথে সরাসরি যোগাযোগ করুন।",
    "trade-in": "আপনার গাড়ির এক্সচেঞ্জ মূল্য জানতে বা বিশেষ মডেল খুঁজতে তথ্য পাঠান।",
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="booking-modal-title"
      className="m-auto w-[min(35rem,calc(100vw-2rem))] rounded-[4px] border border-[#E2E8F0] bg-white p-0 text-[#0B192C] shadow-2xl"
    >
      <div className="bg-gradient-to-r from-[#0054A6] to-[#053A7A] px-6 py-5 text-white flex items-start justify-between gap-4">
        <div>
          <h1 id="booking-modal-title" className="font-heading text-xl sm:text-2xl font-bold">
            {titles[mode]}
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 mt-1">{subtitles[mode]}</p>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="ফর্ম বন্ধ করুন"
          className="p-1.5 rounded-[4px] text-blue-100 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="p-6">
        {submittedRef ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-[4px] bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#0B192C]">
              আপনার অনুরোধ গৃহীত হয়েছে
            </h2>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              আপনার রেফারেন্স নম্বর{" "}
              <span className="font-bold text-[#0B192C]">{submittedRef}</span>। ওয়াজিহা মোটরস-এর
              একজন প্রতিনিধি ১৫ মিনিটের মধ্যে আপনার সাথে যোগাযোগ করবেন।
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide cursor-pointer"
            >
              সম্পন্ন
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
            {car && (
              <div className="px-4 py-3 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0]">
                <p className="text-xs font-semibold text-slate-500">নির্বাচিত গাড়ি</p>
                <p className="font-bold text-sm text-[#0B192C]">
                  {car.year} {car.name}
                </p>
              </div>
            )}

            {mode === "appointment" && (
              <div className="ft-field">
                <label htmlFor="booking-service" className="block text-xs font-bold text-slate-600 mb-1">
                  সার্ভিস প্যাকেজ
                </label>
                <CustomSelect
                  id="booking-service"
                  value={activeServiceSlug}
                  onChange={(e) => setManualServiceSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] bg-white text-sm font-medium focus:outline-none focus:border-[#0B192C]"
                >
                  {servicesList.map((srv) => (
                    <option key={srv.id} value={srv.slug}>
                      {srv.name} (৳{srv.basePrice.toLocaleString()})
                    </option>
                  ))}
                </CustomSelect>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="ft-field">
                <label htmlFor="booking-name" className="block text-xs font-bold text-slate-600 mb-1">
                  পূর্ণ নাম *
                </label>
                <input
                  id="booking-name"
                  name="customerName"
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  placeholder="তারেক রহমান"
                  data-error="booking-name-err"
                  className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                />
                <div id="booking-name-err" className="ft-error-msg">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>অনুগ্রহ করে আপনার নাম লিখুন।</span>
                </div>
              </div>

              <div className="ft-field">
                <label htmlFor="booking-phone" className="block text-xs font-bold text-slate-600 mb-1">
                  মোবাইল নম্বর *
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="01715-796781"
                  data-error="booking-phone-err"
                  className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                />
                <div id="booking-phone-err" className="ft-error-msg">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>অনুগ্রহ করে সঠিক মোবাইল নম্বর দিন।</span>
                </div>
              </div>
            </div>

            {mode === "appointment" && (
              <div className="ft-field">
                <label htmlFor="booking-address" className="block text-xs font-bold text-slate-600 mb-1">
                  ঠিকানা *
                </label>
                <input
                  id="booking-address"
                  name="address"
                  type="text"
                  required
                  autoComplete="street-address"
                  placeholder="বাসা নং, রোড নং, এলাকা, ঢাকা"
                  data-error="booking-address-err"
                  className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                />
                <div id="booking-address-err" className="ft-error-msg">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>অনুগ্রহ করে আপনার ঠিকানা লিখুন।</span>
                </div>
              </div>
            )}

            <div className="ft-field">
              <label htmlFor="booking-email" className="block text-xs font-bold text-slate-600 mb-1">
                {mode === "appointment" ? "ইমেইল ঠিকানা" : "ইমেইল ঠিকানা *"}
              </label>
              <input
                id="booking-email"
                name="email"
                type="email"
                required={mode !== "appointment"}
                autoComplete="email"
                placeholder="you@example.com"
                data-error="booking-email-err"
                className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
              />
              <div id="booking-email-err" className="ft-error-msg">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>সঠিক ইমেইল ঠিকানা লিখুন।</span>
              </div>
            </div>

            {mode === "appointment" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="ft-field">
                  <label htmlFor="booking-car-model" className="block text-xs font-bold text-slate-600 mb-1">
                    গাড়ির মডেল *
                  </label>
                  <input
                    id="booking-car-model"
                    name="carModel"
                    type="text"
                    required
                    placeholder="যেমন: Toyota Premio 2018"
                    data-error="booking-car-model-err"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                  <div id="booking-car-model-err" className="ft-error-msg">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>গাড়ির মডেল লিখুন।</span>
                  </div>
                </div>

                <div className="ft-field">
                  <label htmlFor="booking-car-reg" className="block text-xs font-bold text-slate-600 mb-1">
                    গাড়ির রেজিস্ট্রেশন নম্বর *
                  </label>
                  <input
                    id="booking-car-reg"
                    name="carRegNo"
                    type="text"
                    required
                    placeholder="যেমন: ঢাকা মেট্রো-গ ১২-৩৪৫৬"
                    data-error="booking-car-reg-err"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                  <div id="booking-car-reg-err" className="ft-error-msg">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>গাড়ির রেজিস্ট্রেশন নম্বর লিখুন।</span>
                  </div>
                </div>
              </div>
            )}

            {(mode === "appointment" || mode === "test-drive") && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="ft-field">
                  <label htmlFor="booking-date" className="block text-xs font-bold text-slate-600 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                      পছন্দের তারিখ *
                    </span>
                  </label>
                  <input
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    required
                    defaultValue="2026-11-30"
                    data-error="booking-date-err"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                  <div id="booking-date-err" className="ft-error-msg">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>অনুগ্রহ করে তারিখ নির্বাচন করুন।</span>
                  </div>
                </div>

                <div className="ft-field">
                  <label htmlFor="booking-time" className="block text-xs font-bold text-slate-600 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                      পছন্দের সময় *
                    </span>
                  </label>
                  <CustomSelect
                    id="booking-time"
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#0B192C]"
                  >
                    <option value="09:00 AM">সকাল ৯:০০</option>
                    <option value="10:00 AM">সকাল ১০:০০</option>
                    <option value="12:30 PM">দুপুর ১২:৩০</option>
                    <option value="03:00 PM">বিকেল ৩:০০</option>
                    <option value="05:00 PM">বিকেল ৫:০০</option>
                  </CustomSelect>
                </div>
              </div>
            )}

            <div className="ft-field">
              <label htmlFor="booking-notes" className="block text-xs font-bold text-slate-600 mb-1">
                বিস্তারিত বার্তা / গাড়ির তথ্য *
              </label>
              <textarea
                id="booking-notes"
                name="notes"
                rows={3}
                required={mode === "trade-in" || mode === "buy-car"}
                placeholder={
                  mode === "trade-in"
                    ? "আপনার বর্তমান গাড়ির বছর, ব্র্যান্ড, মডেল ও মাইলেজ লিখুন..."
                    : mode === "buy-car"
                      ? "লোন, ডেলিভারি অথবা গাড়ি সংক্রান্ত আপনার প্রশ্ন লিখুন..."
                      : "আপনার গাড়ির মডেল অথবা সার্ভিস সংক্রান্ত কোনো তথ্য থাকলে লিখুন..."
                }
                data-error="booking-notes-err"
                className="w-full px-3.5 py-2 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
              />
              <div id="booking-notes-err" className="ft-error-msg">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>অনুগ্রহ করে আপনার বার্তা লিখুন।</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm font-semibold text-slate-700 hover:bg-[#F4F6F9] cursor-pointer"
              >
                বাতিল
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide shadow-sm cursor-pointer"
              >
                অনুরোধ পাঠান
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
