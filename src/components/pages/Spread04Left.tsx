import React from "react";
import Image from "next/image";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";

export const Spread04Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge & Compact Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 04 · CHAPTER 4
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            TRÁI TIM MÔ HÌNH OLS
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            Kiểm Tra Tuyến Tính &amp; Đấu Trường Stepwise
          </h3>
          <span className="text-[9px] font-mono text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
            Ngưỡng lọc: p &lt; 0.05
          </span>
        </div>

        {/* Compact Result Pills */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-mono">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">
            <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate">
              <b>3 CHỌN:</b> Lag1 · London · Dầu Brent (p &lt; 0.001)
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300">
            <XCircle className="w-3 h-3 text-rose-400 shrink-0" />
            <span className="truncate">
              <b>3 LOẠI:</b> Mùa Vụ · Sản Lượng · Tỷ Giá (VIF&gt;10)
            </span>
          </div>
        </div>
      </div>

      {/* 4 Large Subplot Scatter Charts in 2x2 Grid with Explicit Card Heights */}
      <div className="grid grid-cols-2 gap-2.5 w-full">
        {/* Subplot 1: Lag 1 */}
        <div className="relative w-full h-[210px] rounded-xl overflow-hidden border border-emerald-500/40 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-emerald-600/90 text-white font-mono text-[8.5px] font-bold shadow-sm backdrop-blur-sm flex items-center gap-1 pointer-events-none">
            <CheckCircle2 className="w-2.5 h-2.5" />
            LAG 1 (r = +0.977 · CHỌN)
          </div>
          <Image
            src="/images/fig04_sub01_vn_coffee_price_lag1.png"
            alt="Đồ thị phân tán kiểm tra tuyến tính: VN Coffee Price Lag1 vs Giá Tây Nguyên"
            fill
            className="object-contain p-1.5 pt-5"
            priority
          />
        </div>

        {/* Subplot 2: London */}
        <div className="relative w-full h-[210px] rounded-xl overflow-hidden border border-emerald-500/40 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-emerald-600/90 text-white font-mono text-[8.5px] font-bold shadow-sm backdrop-blur-sm flex items-center gap-1 pointer-events-none">
            <CheckCircle2 className="w-2.5 h-2.5" />
            LONDON (r = +0.897 · CHỌN)
          </div>
          <Image
            src="/images/fig04_sub02_london_robusta_price.png"
            alt="Đồ thị phân tán kiểm tra tuyến tính: Sàn London vs Giá Tây Nguyên"
            fill
            className="object-contain p-1.5 pt-5"
            priority
          />
        </div>

        {/* Subplot 3: Crude Oil */}
        <div className="relative w-full h-[210px] rounded-xl overflow-hidden border border-emerald-500/40 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-emerald-600/90 text-white font-mono text-[8.5px] font-bold shadow-sm backdrop-blur-sm flex items-center gap-1 pointer-events-none">
            <CheckCircle2 className="w-2.5 h-2.5" />
            DẦU BRENT (r = +0.394 · CHỌN)
          </div>
          <Image
            src="/images/fig04_sub04_crude_oil_price.png"
            alt="Đồ thị phân tán kiểm tra tuyến tính: Giá Dầu thô Brent vs Giá Tây Nguyên"
            fill
            className="object-contain p-1.5 pt-5"
            priority
          />
        </div>

        {/* Subplot 4: Harvest Season (Eliminated - Flat horizontal line) */}
        <div className="relative w-full h-[210px] rounded-xl overflow-hidden border border-rose-500/40 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-rose-600/90 text-white font-mono text-[8.5px] font-bold shadow-sm backdrop-blur-sm flex items-center gap-1 pointer-events-none">
            <XCircle className="w-2.5 h-2.5" />
            MÙA VỤ (p = 0.428 · LOẠI)
          </div>
          <Image
            src="/images/fig04_sub05_harvest_season_in_harvest.png"
            alt="Đồ thị phân tán: Chu kỳ mùa vụ vs Giá Tây Nguyên (Đường nằm ngang phẳng lì, bị loại)"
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
          Quy tắc quyết định:
        </span>
        <span className="text-amber-300 font-bold">
          3 BIẾN ĐẠT ĐỘ DỐC TUYẾN TÍNH MẠNH · ĐƯỜNG NGANG PHẲNG LÌ BỊ STEPWISE LOẠI BỎ
        </span>
      </div>
    </div>
  );
};

export default Spread04Left;
