import React from "react";
import Image from "next/image";
import { TrendingUp, Activity, Sparkles } from "lucide-react";

export const Spread06Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 06 · CHAPTER 6
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            MỞ RỘNG PHI TUYẾN ĐA THỨC
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            Non-linear &amp; Bivariate Polynomial Regression
          </h3>
          <span className="text-[9px] font-mono text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
            Khám phá phi tuyến bậc 2
          </span>
        </div>

        {/* 2 Core Insights Pills */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-mono">
          <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">
              <b>SÀN LONDON:</b> Tuyến tính tuyệt đối (R² = 88.6%)
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-amber-950/40 border border-amber-400/30 text-amber-300 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">
              <b>DẦU BRENT:</b> Parabol bão hòa X* = 108.12$
            </span>
          </div>
        </div>
      </div>

      {/* 2 Subplot Figures in Vertical Stack with Explicit Heights */}
      <div className="grid grid-cols-1 gap-2 flex-1 min-h-0 w-full">
        {/* Figure 1: London Poly Fit */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-black/75 text-amber-300 font-mono text-[8.5px] font-bold shadow-sm backdrop-blur-sm border border-amber-400/30">
            Sàn London: Tuyến tính chủ đạo (R² = 88.6%)
          </div>
          <Image
            src="/images/fig15_london_poly_fit.png"
            alt="Mô hình hồi quy đa thức Bivariate giữa sàn London và Giá cà phê Tây Nguyên"
            fill
            className="object-contain p-1.5 pt-5"
            priority
          />
        </div>

        {/* Figure 2: Oil Poly Fit */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-black/75 text-[#71fdbf] font-mono text-[8.5px] font-bold shadow-sm backdrop-blur-sm border border-[#71fdbf]/30">
            Dầu Brent: Parabol bậc 2 (Đỉnh X* = 108.12 USD/thùng)
          </div>
          <Image
            src="/images/fig16_oil_poly_fit.png"
            alt="Mô hình hồi quy đa thức Bivariate giữa Dầu Brent và Giá Tây Nguyên"
            fill
            className="object-contain p-1.5 pt-5"
            priority
          />
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-400" />
          Ý nghĩa kinh tế:
        </span>
        <span className="text-amber-300 font-bold truncate">
          DẦU &gt; 108$ $\to$ LẠM PHÁT SUY GIẢM CẦU TOÀN CẦU (DEMAND DESTRUCTION)
        </span>
      </div>
    </div>
  );
};

export default Spread06Left;
