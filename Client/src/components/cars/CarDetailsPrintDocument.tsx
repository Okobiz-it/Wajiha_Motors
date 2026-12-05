"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Car } from "@/data/types";

interface CarDetailsPrintDocumentProps {
  car: Car;
  conditionLabel: string;
  specEntries: [string, string][];
}

interface PrintPagePlan {
  specs: [string, string][];
  showHeader: boolean;
  showTerms: boolean;
}

function VehicleHeroBlock({
  car,
  conditionLabel,
  onImageLoad,
}: {
  car: Car;
  conditionLabel: string;
  onImageLoad?: () => void;
}) {
  const coverPhoto = car.thumbnail || car.images[0] || "";

  return (
    <div className="space-y-3.5">
      {coverPhoto && (
        <div className="relative w-full aspect-[21/9] rounded-[4px] overflow-hidden border border-[#DCE3EC] bg-[#F5F7FA]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverPhoto}
            alt={car.name}
            onLoad={onImageLoad}
            className="w-full h-full object-cover"
          />
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-[4px] text-[11px] font-bold tracking-wide ${
              car.condition === "New"
                ? "bg-[#D91E2A] text-white"
                : "bg-[#0054A6] text-white"
            }`}
          >
            {conditionLabel}
          </span>
        </div>
      )}

      <div className="border-b border-[#DCE3EC] pb-3">
        <h1 className="font-heading text-2xl font-extrabold text-[#062A53]">{car.name}</h1>
        {car.description && (
          <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{car.description}</p>
        )}
      </div>
    </div>
  );
}

function SpecsTableBlock({ specs }: { specs: [string, string][] }) {
  return (
    <div className="space-y-2">
      <h2 className="font-heading text-sm font-extrabold text-[#0054A6] uppercase tracking-wide">
        বিস্তারিত স্পেসিফিকেশন
      </h2>
      <div className="border border-[#DCE3EC] rounded-[4px] overflow-hidden">
        <table className="w-full text-xs text-left border-collapse">
          <tbody>
            {specs.map(([key, val], idx) => (
              <tr key={key} className={idx % 2 === 0 ? "bg-[#F5F7FA]" : "bg-white"}>
                <th className="py-2 px-3.5 font-bold text-[#062A53] w-2/5 border-b border-[#DCE3EC]">
                  {key}
                </th>
                <td className="py-2 px-3.5 text-slate-700 border-b border-[#DCE3EC]">{val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TermsBlock({ richContent }: { richContent?: string }) {
  return (
    <div className="pt-3 border-t border-[#DCE3EC]">
      {richContent && richContent.trim().length > 0 ? (
        <div
          className="text-xs text-slate-700 leading-relaxed space-y-1.5 [&_h3]:text-xs [&_h3]:font-bold [&_h3]:text-[#062A53] [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-1 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-1"
          dangerouslySetInnerHTML={{ __html: richContent }}
        />
      ) : (
        <div className="space-y-1.5 text-xs text-slate-600">
          <h3 className="font-bold text-xs text-[#062A53]">শর্তাবলি ও তথ্যাবলি:</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>
              সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুর শোরুমে সরাসরি গাড়ি পরিদর্শন ও টেস্ট ড্রাইভের সুবিধা রয়েছে।
            </li>
            <li>
              সকল গাড়ির কাগজপত্র, বিআরটিএ রেজিস্ট্রেশন ও মালিকানা সংক্রান্ত ডকুমেন্ট যাচাইকৃত।
            </li>
            <li>আবেদন সাপেক্ষে ব্যাংক লোন ও কর্পোরেট ফ্লিট সুবিধা পাওয়া যাবে।</li>
          </ol>
        </div>
      )}
    </div>
  );
}

export function CarDetailsPrintDocument({
  car,
  conditionLabel,
  specEntries,
}: CarDetailsPrintDocumentProps) {
  const [mounted, setMounted] = useState(false);

  const pageBoxRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const specHeadingRef = useRef<HTMLHeadingElement>(null);
  const specRowsRef = useRef<HTMLTableSectionElement>(null);
  const termsRef = useRef<HTMLDivElement>(null);

  const [printPages, setPrintPages] = useState<PrintPagePlan[]>(() => [
    { specs: specEntries, showHeader: true, showTerms: true },
  ]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const computePrintPages = useCallback(() => {
    const pageH = pageBoxRef.current?.getBoundingClientRect().height || 1120;
    const headerH = headerRef.current?.getBoundingClientRect().height || 330;
    const headingH = specHeadingRef.current?.getBoundingClientRect().height || 24;
    const termsH = termsRef.current?.getBoundingClientRect().height || 110;
    const rowNodes = specRowsRef.current
      ? Array.from(specRowsRef.current.querySelectorAll("tr"))
      : [];
    const rowHeights = rowNodes.map((n) => n.getBoundingClientRect().height || 33);

    // 64px top/bottom page padding (py-8)
    const baseBudget = Math.max(400, pageH - 64);
    const pages: PrintPagePlan[] = [];

    let idx = 0;
    let pageNum = 0;
    while (idx < specEntries.length || pageNum === 0) {
      const isFirst = pageNum === 0;
      let remaining = baseBudget - (isFirst ? headerH + 18 : 0);
      const pageSpecs: [string, string][] = [];

      if (idx < specEntries.length) {
        remaining -= headingH + 10;
        while (idx < specEntries.length) {
          const rh = rowHeights[idx] ?? 33;
          if (pageSpecs.length > 0 && remaining - rh < 0) {
            break;
          }
          pageSpecs.push(specEntries[idx]);
          remaining -= rh;
          idx++;
        }
      }

      const allSpecsDone = idx >= specEntries.length;
      const termsFit = allSpecsDone && remaining >= termsH + 16;

      pages.push({
        specs: pageSpecs,
        showHeader: isFirst,
        showTerms: termsFit,
      });

      if (allSpecsDone && !termsFit) {
        pages.push({
          specs: [],
          showHeader: false,
          showTerms: true,
        });
      }

      pageNum++;
      if (allSpecsDone) break;
    }

    setPrintPages(pages);
  }, [specEntries]);

  useEffect(() => {
    if (!mounted) return;
    const raf = requestAnimationFrame(computePrintPages);
    const t = setTimeout(computePrintPages, 150);
    document.fonts?.ready?.then(() => computePrintPages()).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [mounted, computePrintPages]);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <>
      {/* Offscreen 210mm A4 Measurement Container */}
      <div
        aria-hidden="true"
        className="print:hidden fixed -left-[9999px] top-0 w-[210mm] bg-white pointer-events-none opacity-0"
      >
        <div ref={pageBoxRef} className="h-[296.5mm]" />
        <div className="px-8 py-8 space-y-4">
          <div ref={headerRef}>
            <VehicleHeroBlock
              car={car}
              conditionLabel={conditionLabel}
              onImageLoad={computePrintPages}
            />
          </div>
          <div className="space-y-2">
            <h2
              ref={specHeadingRef}
              className="font-heading text-sm font-extrabold uppercase tracking-wide"
            >
              বিস্তারিত স্পেসিফিকেশন
            </h2>
            <div className="border border-[#DCE3EC] rounded-[4px] overflow-hidden">
              <table className="w-full text-xs text-left border-collapse">
                <tbody ref={specRowsRef}>
                  {specEntries.map(([key, val]) => (
                    <tr key={`${key}-m`}>
                      <th className="py-2 px-3.5 w-2/5 border-b border-[#DCE3EC]">{key}</th>
                      <td className="py-2 px-3.5 border-b border-[#DCE3EC]">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div ref={termsRef}>
            <TermsBlock richContent={car.richContent} />
          </div>
        </div>
      </div>

      {/* Paginated A4 Sheets for Print / PDF (Raw Content Only) */}
      <div
        aria-hidden="true"
        className="wm-car-print-root hidden print:block bg-white text-[#0B192C]"
      >
        {printPages.map((pg, pageIdx) => (
          <section
            key={`car-pdf-page-${pageIdx}`}
            className={`wm-print-page ${pageIdx < printPages.length - 1 ? "wm-page-break" : ""}`}
          >
            <div className="px-8 py-8 space-y-4">
              {pg.showHeader && <VehicleHeroBlock car={car} conditionLabel={conditionLabel} />}
              {pg.specs.length > 0 && <SpecsTableBlock specs={pg.specs} />}
              {pg.showTerms && <TermsBlock richContent={car.richContent} />}
            </div>
          </section>
        ))}
      </div>
    </>,
    document.body
  );
}
