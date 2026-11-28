"use client";

import { FormEvent, useRef, useState } from "react";
import { AlertCircle, Calendar, CheckCircle2, Clock, Car as CarIcon, Wrench, X } from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";
import { AUTO_SERVICES } from "@/data/services";
import { useAfterInteractionValidation, useModalDialog } from "@/components/ui/useFieldValidation";

export function BookingModal() {
  const { bookingModal, closeBookingModal, showToast } = useFixTurbo();
  const { isOpen, mode, car, service } = bookingModal;

  const dialogRef = useModalDialog(isOpen, closeBookingModal);
  const formRef = useRef<HTMLFormElement>(null);
  useAfterInteractionValidation(formRef, isOpen);

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [manualServiceSlug, setManualServiceSlug] = useState<string | null>(null);
  const activeServiceSlug = manualServiceSlug ?? service?.slug ?? AUTO_SERVICES[2].slug;

  const handleClose = () => {
    setSubmittedRef(null);
    setManualServiceSlug(null);
    formRef.current?.reset();
    closeBookingModal();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current?.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }
    const code = `INQ-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(code);
    showToast(`Inquiry sent! Reference ${code} — our advisor will call you shortly.`);
  };

  const titles: Record<typeof mode, string> = {
    appointment: "Service Inquiry & Booking Form",
    "test-drive": "Vehicle Test Drive Inquiry",
    "buy-car": "Vehicle Purchase Inquiry Form",
    "trade-in": "Trade-In & Vehicle Sourcing Inquiry",
  };

  const subtitles: Record<typeof mode, string> = {
    appointment: "Send an inquiry or reserve a certified FixTurbo service bay with upfront pricing.",
    "test-drive": car
      ? `Submit a test drive inquiry for the ${car.year} ${car.name}.`
      : "Send us your preferred date and time to test drive a vehicle.",
    "buy-car": car
      ? `Submit a purchase inquiry for the ${car.year} ${car.name}.`
      : "Send an inquiry directly to our vehicle sales specialists.",
    "trade-in": "Send your vehicle details for an instant valuation or custom sourcing inquiry.",
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="booking-modal-title"
      className="m-auto w-[min(35rem,calc(100vw-2rem))] rounded-[4px] border border-[#E2E8F0] bg-white p-0 text-[#0B192C] shadow-2xl"
    >
      <div className="bg-[#0B192C] px-6 py-5 text-white flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D91E2A] mb-1">
            {mode === "appointment" ? (
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <CarIcon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>FixTurbo Customer Inquiry</span>
          </span>
          <h1 id="booking-modal-title" className="font-heading text-xl sm:text-2xl font-bold uppercase">
            {titles[mode]}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">{subtitles[mode]}</p>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="p-1.5 rounded-[4px] text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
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
            <h2 className="font-heading text-2xl font-bold uppercase text-[#0B192C]">
              Inquiry Received
            </h2>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              Your inquiry reference is{" "}
              <span className="font-bold text-[#0B192C]">{submittedRef}</span>. A FixTurbo specialist
              will reach out via phone or email within 15 minutes.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
            {car && (
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Selected Vehicle</p>
                  <p className="font-bold text-sm text-[#0B192C]">
                    {car.year} {car.name}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-[4px] bg-[#0B192C] text-white font-heading font-bold text-xs uppercase tracking-wider">
                  {car.condition} • {car.mileage.toLocaleString()} mi
                </span>
              </div>
            )}

            {mode === "appointment" && (
              <div className="ft-field">
                <label htmlFor="booking-service" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Service Package
                </label>
                <select
                  id="booking-service"
                  value={activeServiceSlug}
                  onChange={(e) => setManualServiceSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] bg-white text-sm font-medium focus:outline-none focus:border-[#0B192C]"
                >
                  {AUTO_SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.slug}>
                      {srv.name} (৳{srv.basePrice.toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="ft-field">
                <label htmlFor="booking-name" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  placeholder="Tariq Rahman"
                  data-error="booking-name-err"
                  className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                />
                <div id="booking-name-err" className="ft-error-msg">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter your full name.</span>
                </div>
              </div>

              <div className="ft-field">
                <label htmlFor="booking-phone" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Mobile Number *
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="01711-000000"
                  data-error="booking-phone-err"
                  className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                />
                <div id="booking-phone-err" className="ft-error-msg">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter a valid mobile number.</span>
                </div>
              </div>
            </div>

            <div className="ft-field">
              <label htmlFor="booking-email" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Email Address *
              </label>
              <input
                id="booking-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                data-error="booking-email-err"
                className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
              />
              <div id="booking-email-err" className="ft-error-msg">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Enter an email like you@example.com.</span>
              </div>
            </div>

            {(mode === "appointment" || mode === "test-drive") && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="ft-field">
                  <label htmlFor="booking-date" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                      Preferred Date *
                    </span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    defaultValue="2026-11-30"
                    data-error="booking-date-err"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                  <div id="booking-date-err" className="ft-error-msg">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Please pick a date.</span>
                  </div>
                </div>

                <div className="ft-field">
                  <label htmlFor="booking-time" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                      Preferred Slot *
                    </span>
                  </label>
                  <select
                    id="booking-time"
                    required
                    defaultValue="10:00 AM"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#0B192C]"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="12:30 PM">12:30 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                </div>
              </div>
            )}

            <div className="ft-field">
              <label htmlFor="booking-notes" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Inquiry Message / Vehicle Details *
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                required={mode === "trade-in" || mode === "buy-car"}
                placeholder={
                  mode === "trade-in"
                    ? "Enter your current vehicle Year, Make, Model & Mileage..."
                    : mode === "buy-car"
                      ? "Questions about financing, inspection report, or delivery..."
                      : "Tell us your vehicle model or any service questions..."
                }
                data-error="booking-notes-err"
                className="w-full px-3.5 py-2 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
              />
              <div id="booking-notes-err" className="ft-error-msg">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Please enter your inquiry message.</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm font-semibold text-slate-700 hover:bg-[#F4F6F9] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-sm cursor-pointer"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
