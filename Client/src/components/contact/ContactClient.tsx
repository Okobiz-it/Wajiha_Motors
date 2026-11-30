"use client";

import { FormEvent, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";
import { useAfterInteractionValidation } from "@/components/ui/useFieldValidation";
import { CustomSelect } from "@/components/ui/CustomSelect";

export function ContactClient() {
  const { showToast } = useFixTurbo();
  const formRef = useRef<HTMLFormElement>(null);

  const [department, setDepartment] = useState("গাড়ি বিক্রয় অনুসন্ধান");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  useAfterInteractionValidation(formRef, !submitted);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current?.checkValidity() || submitting) {
      formRef.current?.reportValidity();
      return;
    }
    setSubmitting(true);
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          phone,
          email,
          type: "Contact Message",
          subject: subject ? `[${department}] ${subject}` : department,
          message,
        }),
      });
    } catch {
      // ignore offline error
    } finally {
      setSubmitting(false);
    }
    setSubmitted(true);
    showToast("আপনার বার্তা ওয়াজিহা মোটরস টিমের কাছে পৌঁছেছে!");
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-8 sm:p-10 text-center space-y-4 shadow-xs">
        <div className="w-14 h-14 rounded-[4px] bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h2 className="font-heading text-2xl font-extrabold text-[#062A53]">
          আপনার বার্তা গৃহীত হয়েছে
        </h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          ধন্যবাদ, <strong className="text-[#062A53]">{name}</strong>। আমাদের{" "}
          <strong className="text-[#0054A6]">{department}</strong> বিভাগ শীঘ্রই{" "}
          <strong className="text-[#062A53]">{phone}</strong> নম্বরে আপনার সাথে যোগাযোগ করবে।
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setSubject("");
            setMessage("");
          }}
          className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#D91E2A] text-white font-heading font-bold text-xs tracking-wide transition-colors cursor-pointer"
        >
          আরেকটি বার্তা পাঠান
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 sm:p-8 space-y-5 shadow-xs"
    >
      <div className="border-b border-[#DCE3EC] pb-4">
        <span className="text-[11px] font-bold tracking-widest text-[#D91E2A]">
          সরাসরি অনুসন্ধান ফর্ম
        </span>
        <h2 className="font-heading text-2xl font-extrabold text-[#062A53] mt-0.5">
          আমাদের বার্তা পাঠান
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="ft-field">
          <label htmlFor="ct-name" className="block text-xs font-bold text-slate-600 mb-1">
            আপনার পূর্ণ নাম *
          </label>
          <input
            id="ct-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="মাহমুদুল হাসান"
            className="w-full h-11 px-3.5 rounded-[4px] border border-[#DCE3EC] text-sm focus:outline-none focus:border-[#0054A6]"
          />
          <div className="ft-error-msg">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>অনুগ্রহ করে আপনার নাম লিখুন।</span>
          </div>
        </div>

        <div className="ft-field">
          <label htmlFor="ct-phone" className="block text-xs font-bold text-slate-600 mb-1">
            মোবাইল নম্বর *
          </label>
          <input
            id="ct-phone"
            type="tel"
            required
            pattern="01[3-9]\d{8}"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01712345678"
            className="w-full h-11 px-3.5 rounded-[4px] border border-[#DCE3EC] text-sm focus:outline-none focus:border-[#0054A6]"
          />
          <div className="ft-error-msg">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01712345678)।</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="ft-field">
          <label htmlFor="ct-email" className="block text-xs font-bold text-slate-600 mb-1">
            ইমেইল ঠিকানা *
          </label>
          <input
            id="ct-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="driver@example.com"
            className="w-full h-11 px-3.5 rounded-[4px] border border-[#DCE3EC] text-sm focus:outline-none focus:border-[#0054A6]"
          />
          <div className="ft-error-msg">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>অনুগ্রহ করে সঠিক ইমেইল ঠিকানা লিখুন।</span>
          </div>
        </div>

        <div>
          <label htmlFor="ct-dept" className="block text-xs font-bold text-slate-600 mb-1">
            সংশ্লিষ্ট বিভাগ *
          </label>
          <CustomSelect
            id="ct-dept"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full h-11 px-3.5 rounded-[4px] border border-[#DCE3EC] bg-white text-sm focus:outline-none focus:border-[#0054A6]"
          >
            <option value="গাড়ি বিক্রয় অনুসন্ধান">গাড়ি বিক্রয় অনুসন্ধান</option>
            <option value="জেনুইন স্পেয়ার পার্টস">জেনুইন স্পেয়ার পার্টস</option>
            <option value="কার অ্যাক্সেসরিজ">কার অ্যাক্সেসরিজ</option>
            <option value="অটো সার্ভিস ও কম্বো">অটো সার্ভিস ও কম্বো</option>
            <option value="কর্পোরেট ফ্লিট সাপোর্ট">কর্পোরেট ফ্লিট সাপোর্ট</option>
          </CustomSelect>
        </div>
      </div>

      <div className="ft-field">
        <label htmlFor="ct-subject" className="block text-xs font-bold text-slate-600 mb-1">
          বিষয় *
        </label>
        <input
          id="ct-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="যেমন: Toyota RAV4 Hybrid বা ব্রেক প্যাড ফিটমেন্ট সম্পর্কে জানতে চাই"
          className="w-full h-11 px-3.5 rounded-[4px] border border-[#DCE3EC] text-sm focus:outline-none focus:border-[#0054A6]"
        />
        <div className="ft-error-msg">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>অনুগ্রহ করে সংক্ষেপে বিষয়টি লিখুন।</span>
        </div>
      </div>

      <div className="ft-field">
        <label htmlFor="ct-msg" className="block text-xs font-bold text-slate-600 mb-1">
          বিস্তারিত বার্তা *
        </label>
        <textarea
          id="ct-msg"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="আপনার গাড়ির মডেল, কাঙ্ক্ষিত তারিখ অথবা প্রয়োজনীয় পার্টসের বিবরণ লিখুন..."
          className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#DCE3EC] text-sm focus:outline-none focus:border-[#0054A6]"
        />
        <div className="ft-error-msg">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>অনুগ্রহ করে আপনার বার্তাটি লিখুন।</span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto h-11 px-7 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs sm:text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>বার্তা পাঠান</span>
      </button>
    </form>
  );
}
