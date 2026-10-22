import React from "react";
import Image from "next/image";
import { Zap } from "lucide-react";

export const Spread08Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 08 · CHAPTER 8
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            HỒ SƠ THỊ TRƯỜNG 12 NĂM
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            The 3 Market Regimes: Nhận Diện 3 Thời Kỳ Lịch Sử
          </h3>
          <span className="text-[9px] font-mono text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
            153 Tháng Chuỗi Thời Gian
          </span>
        </div>
      </div>

      {/* 3 Market Regimes Cards - Distinct Colors */}
      <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-mono">
        {/* Regime 1 */}
        <div className="p-1.5 rounded-xl bg-blue-950/40 border border-blue-500/40 space-y-0.5">
          <span className="text-[8px] text-blue-300 font-bold block uppercase">
            Cụm 1: Trầm Lắng
          </span>
          <span className="font-bold text-blue-200 text-xs block">65.200 đ/kg</span>
          <span className="text-[8px] text-[#d3c5ac] block">79 Tháng (2014-2020)</span>
        </div>

        {/* Regime 2 */}
        <div className="p-1.5 rounded-xl bg-amber-950/40 border border-amber-400/40 space-y-0.5">
          <span className="text-[8px] text-amber-300 font-bold block uppercase">
            Cụm 2: Bình Ổn
          </span>
          <span className="font-bold text-amber-200 text-xs block">99.500 đ/kg</span>
          <span className="text-[8px] text-[#d3c5ac] block">44 Tháng (2020-2024)</span>
        </div>

        {/* Regime 3 */}
        <div className="p-1.5 rounded-xl bg-rose-950/40 border border-rose-500/40 space-y-0.5">
          <span className="text-[8px] text-rose-300 font-bold block uppercase">
            Cụm 3: Siêu Chu Kỳ
          </span>
          <span className="font-bold text-rose-200 text-xs block">165.800 đ/kg</span>
          <span className="text-[8px] text-[#d3c5ac] block">30 Tháng (2024-2026)</span>
        </div>
      </div>

      {/* 3 Subplot Figures: 2 Scatter at Top + 1 Timeline at Bottom */}
      <div className="flex flex-col gap-2 w-full flex-1 justify-center">
        {/* Top Row: Dual Scatter Plots */}
        <div className="grid grid-cols-2 gap-2 w-full">
          {/* Subplot 1: London Robusta Scatter */}
          <div className="relative w-full h-[185px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
            <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-black/75 text-amber-300 font-mono text-[8px] font-bold shadow-sm backdrop-blur-sm border border-amber-400/30 pointer-events-none">
              Cụm 1, 2, 3: Giá vs Sàn London
            </div>
            <Image
              src="/images/fig11_sub01_london_robusta.png"
              alt="Phân cụm Giá Tây Nguyên vs Giá London"
              fill
              className="object-contain p-1 pt-4"
              priority
            />
          </div>

          {/* Subplot 2: Oil Brent Scatter */}
          <div className="relative w-full h-[185px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
            <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-black/75 text-[#71fdbf] font-mono text-[8px] font-bold shadow-sm backdrop-blur-sm border border-[#71fdbf]/30 pointer-events-none">
              Cụm 1, 2, 3: Giá vs Dầu Brent
            </div>
            <Image
              src="/images/fig11_sub02_oil_brent.png"
              alt="Phân cụm Giá Tây Nguyên vs Giá Dầu Brent"
              fill
              className="object-contain p-1 pt-4"
              priority
            />
          </div>
        </div>

        {/* Bottom Row: Wide Timeline */}
        <div className="relative w-full h-[195px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-black/75 text-rose-300 font-mono text-[8px] font-bold shadow-sm backdrop-blur-sm border border-rose-500/30 pointer-events-none">
            Diễn Biến Chu Kỳ Thị Trường 153 Tháng (2014 – 2026)
          </div>
          <Image
            src="/images/fig11_sub03_market_demand_trends.png"
            alt="Diễn biến chu kỳ thị trường cà phê qua 3 cụm thời gian"
            fill
            className="object-contain p-1 pt-4"
            priority
          />
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          Phát hiện chu kỳ:
        </span>
        <span className="text-amber-300 font-bold truncate">
          GIAI ĐOẠN 2024–2026 LÀ CÚ DỊCH CHUYỂN CẤU TRÚC LỊCH SỬ (STRUCTURAL BREAK)
        </span>
      </div>
    </div>
  );
};

export default Spread08Right;
