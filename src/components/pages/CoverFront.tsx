import React from "react";
import Image from "next/image";
import { PROJECT_INFO } from "@/constants/spreadsData";

export const CoverFront: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 rounded-lg bg-gradient-to-br from-[#26160d] via-[#1a0f09] to-[#0f0805] text-[#fff8f5] border-2 border-amber-400/30 shadow-[0_28px_70px_rgba(24,14,8,0.5)]">
      {/* Gold Ornamental Corner Accents */}
      <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-amber-400/60 rounded-tl-sm pointer-events-none" />
      <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-amber-400/60 rounded-tr-sm pointer-events-none" />
      <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-amber-400/60 rounded-bl-sm pointer-events-none" />
      <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-amber-400/60 rounded-br-sm pointer-events-none" />

      {/* Outer & Inner Embossed Margin Lines */}
      <div className="absolute inset-4 rounded-xl border border-amber-400/20 pointer-events-none" />
      <div className="absolute inset-5 rounded-lg border border-amber-400/10 pointer-events-none" />

      {/* Cover Header */}
      <div className="relative z-10 space-y-2 text-center pt-3">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-amber-400/15 text-amber-300 border border-amber-400/30 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          {PROJECT_INFO.lab} · {PROJECT_INFO.faculty}
        </span>
        <p className="text-[11px] font-mono text-[#d3c5ac]">
          CHUYÊN KHẢO KHÁM PHÁ TRI THỨC KDD 2026
        </p>
      </div>

      {/* Cover Center Content */}
      <div className="relative z-10 my-auto text-center space-y-4">
        {/* Coffee Bean Matrix Hologram Art */}
        <div className="w-24 h-24 mx-auto rounded-2xl bg-[#332219]/70 border border-amber-400/35 p-2 flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.2)]">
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
          <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 tracking-tight leading-none drop-shadow">
            DATA DIARY
          </h1>
          <h2 className="font-sans font-bold text-lg sm:text-xl text-[#f3ded4] tracking-wide">
            GIẢI MÃ CƠN SỐT GIÁ CÀ PHÊ
          </h2>
          <p className="font-mono text-xs text-[#4cd7f6] tracking-widest font-semibold uppercase">
            TÂY NGUYÊN (2014 — 2026)
          </p>
        </div>

        {/* 3 Key Metrics Pills */}
        <div className="grid grid-cols-3 gap-2 pt-2 max-w-sm mx-auto">
          <div className="p-2 rounded-xl bg-black/45 border border-white/10">
            <span className="block font-mono font-bold text-amber-400 text-sm">
              {PROJECT_INFO.totalMonths}
            </span>
            <span className="text-[9px] font-mono text-[#d3c5ac] uppercase">
              Tháng Data
            </span>
          </div>
          <div className="p-2 rounded-xl bg-black/45 border border-white/10">
            <span className="block font-mono font-bold text-[#71fdbf] text-sm">
              {PROJECT_INFO.olsR2}
            </span>
            <span className="text-[9px] font-mono text-[#d3c5ac] uppercase">
              OLS R²
            </span>
          </div>
          <div className="p-2 rounded-xl bg-black/45 border border-white/10">
            <span className="block font-mono font-bold text-[#4cd7f6] text-sm">
              {PROJECT_INFO.testMape}
            </span>
            <span className="text-[9px] font-mono text-[#d3c5ac] uppercase">
              Test MAPE
            </span>
          </div>
        </div>
      </div>

      {/* Cover Footer & Authors */}
      <div className="relative z-10 pt-3 border-t border-white/10 text-center space-y-1.5">
        <div className="flex items-center justify-center gap-4 text-[11px] font-mono text-[#d3c5ac]">
          <span>GVHD: {PROJECT_INFO.mentor}</span>
          <span className="text-white/20">•</span>
          <span>SVTH: {PROJECT_INFO.authors}</span>
        </div>
        <p className="font-mono text-[10px] text-amber-400/80 font-medium">
          NHẤP GÓC TRANG HOẶC DÙNG THANH ĐIỀU KHIỂN ĐỂ MỞ SÁCH ▶
        </p>
      </div>
    </div>
  );
};

export default CoverFront;
