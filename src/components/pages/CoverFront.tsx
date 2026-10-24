import React from "react";
import Image from "next/image";
import { PROJECT_INFO } from "@/constants/spreadsData";

export const CoverFront: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 rounded-lg bg-ivory-base text-teal-slate border-2 border-slate-border shadow-book-dual">
      {/* Editorial Academic Corner Accents */}
      <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-primary-slate/40 rounded-tl-xs pointer-events-none" />
      <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-primary-slate/40 rounded-tr-xs pointer-events-none" />
      <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-primary-slate/40 rounded-bl-xs pointer-events-none" />
      <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-primary-slate/40 rounded-br-xs pointer-events-none" />

      {/* Embossed Margin Hairline Borders */}
      <div className="absolute inset-4 rounded-xl border border-[#606B70]/20 pointer-events-none" />
      <div className="absolute inset-5 rounded-lg border border-[#606B70]/10 pointer-events-none" />

      {/* Cover Header */}
      <div className="relative z-10 space-y-2 text-center pt-3">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-sage-light text-deep-forest border border-sage-accent/30 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-sage-accent" />
          {PROJECT_INFO.lab} · {PROJECT_INFO.faculty}
        </span>
        <p className="font-serif italic text-xs text-primary-slate tracking-wide">
          CHUYÊN KHẢO KHÁM PHÁ TRI THỨC KDD 2026
        </p>
      </div>

      {/* Cover Center Content */}
      <div className="relative z-10 my-auto text-center space-y-4">
        {/* Coffee Bean Matrix Artwork Frame */}
        <div className="w-24 h-24 mx-auto rounded-2xl bg-white border border-slate-border p-2 flex items-center justify-center shadow-card-subtle">
          <Image
            src="/images/cover_front_template.png"
            alt="Cover Front Template"
            width={86}
            height={86}
            className="object-contain rounded-xl"
            priority
          />
        </div>

        <div className="space-y-1.5">
          <h1 className="font-serif font-black text-3xl sm:text-4xl text-deep-forest tracking-tight leading-none">
            DATA DIARY
          </h1>
          <h2 className="font-serif font-bold text-lg sm:text-xl text-teal-slate tracking-wide">
            GIẢI MÃ CƠN SỐT GIÁ CÀ PHÊ
          </h2>
          <p className="font-sans text-xs text-primary-slate tracking-widest font-semibold uppercase">
            TÂY NGUYÊN (2014 — 2026)
          </p>
        </div>

        {/* 3 Key Metrics Pills - Ivory Slate Academic Cards */}
        <div className="grid grid-cols-3 gap-2.5 pt-2 max-w-sm mx-auto">
          <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle">
            <span className="block font-mono font-bold text-deep-forest text-base tabular-nums">
              {PROJECT_INFO.totalMonths}
            </span>
            <span className="text-[10px] font-sans text-primary-slate uppercase font-medium">
              Tháng Data
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle">
            <span className="block font-mono font-bold text-sage-accent text-base tabular-nums">
              {PROJECT_INFO.olsR2}
            </span>
            <span className="text-[10px] font-sans text-primary-slate uppercase font-medium">
              OLS R²
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle">
            <span className="block font-mono font-bold text-teal-slate text-base tabular-nums">
              {PROJECT_INFO.testMape}
            </span>
            <span className="text-[10px] font-sans text-primary-slate uppercase font-medium">
              Test MAPE
            </span>
          </div>
        </div>
      </div>

      {/* Cover Footer & Authors */}
      <div className="relative z-10 pt-3 border-t border-[#606B70]/15 text-center space-y-1.5">
        <div className="flex items-center justify-center gap-4 text-xs font-sans text-teal-slate font-medium">
          <span>GVHD: {PROJECT_INFO.mentor}</span>
          <span className="text-primary-slate/40">•</span>
          <span>SVTH: {PROJECT_INFO.authors}</span>
        </div>
        <p className="font-sans text-[10px] text-primary-slate uppercase tracking-wider font-medium">
          NHẤP GÓC TRANG HOẶC DÙNG THANH ĐIỀU KHIỂN ĐỂ MỞ SÁCH ▶
        </p>
      </div>
    </div>
  );
};

export default CoverFront;
