import React from "react";
import Image from "next/image";
import { TrendingUp, Activity, Sparkles } from "lucide-react";

export const Spread06Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 06 · CHAPTER 6
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            MỞ RỘNG PHI TUYẾN ĐA THỨC
          </span>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <h3 className="font-serif font-bold text-lg text-deep-forest leading-tight">
            Non-linear &amp; Bivariate Polynomial Regression
          </h3>
          <span className="text-[9px] font-mono text-primary-slate bg-slate-light px-2 py-0.5 rounded border border-[#606B70]/15 font-medium">
            Khám phá phi tuyến bậc 2
          </span>
        </div>

        {/* 2 Core Insights Pills */}
        <div className="grid grid-cols-2 gap-2 mt-1.5 text-[10px] font-sans">
          <div className="p-2 rounded-lg bg-sage-light border border-sage-accent/30 text-deep-forest flex items-center gap-1.5 font-medium">
            <TrendingUp className="w-3.5 h-3.5 text-sage-accent shrink-0" />
            <span className="leading-tight">
              <b>SÀN LONDON:</b> Tuyến tính (R² = 88.6%)
            </span>
          </div>
          <div className="p-2 rounded-lg bg-white border border-slate-border text-teal-slate flex items-center gap-1.5 font-medium shadow-card-subtle">
            <Activity className="w-3.5 h-3.5 text-primary-slate shrink-0" />
            <span className="leading-tight">
              <b>DẦU BRENT:</b> Parabol X* = 108.12$
            </span>
          </div>
        </div>
      </div>

      {/* 2 Subplot Figures in Vertical Stack */}
      <div className="grid grid-cols-1 gap-2 flex-1 min-h-0 w-full my-auto">
        {/* Figure 1: London Poly Fit */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono text-[9px] font-bold border border-sage-accent/30">
            Sàn London: Tuyến tính chủ đạo (R² = 88.6%)
          </div>
          <Image
            src="/images/fig15_london_poly_fit.png"
            alt="Mô hình hồi quy đa thức Bivariate giữa sàn London và Giá cà phê Tây Nguyên"
            fill
            className="object-contain p-2 pt-6"
            priority
          />
        </div>

        {/* Figure 2: Oil Poly Fit */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-white text-teal-slate font-mono text-[9px] font-bold border border-slate-border shadow-xs">
            Dầu Brent: Parabol bậc 2 (Đỉnh X* = 108.12 USD/thùng)
          </div>
          <Image
            src="/images/fig16_oil_poly_fit.png"
            alt="Mô hình hồi quy đa thức Bivariate giữa Dầu Brent và Giá Tây Nguyên"
            fill
            className="object-contain p-2 pt-6"
            priority
          />
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-ivory-surface border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate flex items-center gap-1.5 font-medium shrink-0 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-sage-accent shrink-0" />
          Ý nghĩa kinh tế:
        </span>
        <span className="text-deep-forest font-serif font-bold uppercase tracking-wide leading-snug flex-1">
          DẦU &gt; 108$ → LẠM PHÁT SUY GIẢM CẦU TOÀN CẦU (DEMAND DESTRUCTION)
        </span>
      </div>
    </div>
  );
};

export default Spread06Left;
