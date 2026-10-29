import React from "react";
import Image from "next/image";
import { Zap } from "lucide-react";

export const Spread08Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 08 · CHAPTER 8
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            HỒ SƠ THỊ TRƯỜNG 12 NĂM
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            The 3 Market Regimes: Nhận Diện 3 Thời Kỳ Lịch Sử
          </h3>
          <span className="text-[9px] font-mono text-primary-slate bg-slate-light px-2 py-0.5 rounded-md border border-slate-border font-medium">
            153 Tháng Chuỗi Thời Gian
          </span>
        </div>
      </div>

      {/* 3 Market Regimes Cards - Clean Academic Cards */}
      <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-sans">
        {/* Regime 1 */}
        <div className="p-2 rounded-xl bg-white border border-slate-border space-y-0.5 shadow-card-subtle">
          <span className="text-[8.5px] text-primary-slate font-bold block uppercase">
            Cụm 1: Trầm Lắng
          </span>
          <span className="font-serif font-bold text-deep-forest text-xs block">65.200 đ/kg</span>
          <span className="text-[8px] text-primary-slate block">79 Tháng (2014-2020)</span>
        </div>

        {/* Regime 2 */}
        <div className="p-2 rounded-xl bg-white border border-slate-border space-y-0.5 shadow-card-subtle">
          <span className="text-[8.5px] text-teal-slate font-bold block uppercase">
            Cụm 2: Bình Ổn
          </span>
          <span className="font-serif font-bold text-deep-forest text-xs block">99.500 đ/kg</span>
          <span className="text-[8px] text-primary-slate block">44 Tháng (2020-2024)</span>
        </div>

        {/* Regime 3 */}
        <div className="p-2 rounded-xl bg-white border border-slate-border space-y-0.5 shadow-card-subtle">
          <span className="text-[8.5px] text-deep-forest font-bold block uppercase">
            Cụm 3: Siêu Chu Kỳ
          </span>
          <span className="font-serif font-bold text-deep-forest text-xs block">165.800 đ/kg</span>
          <span className="text-[8px] text-primary-slate block">30 Tháng (2024-2026)</span>
        </div>
      </div>

      {/* 3 Subplot Figures: 2 Scatter at Top + 1 Timeline at Bottom */}
      <div className="flex flex-col gap-2 w-full flex-1 justify-center">
        {/* Top Row: Dual Scatter Plots */}
        <div className="grid grid-cols-2 gap-2 w-full">
          {/* Subplot 1: London Robusta Scatter */}
          <div className="relative w-full h-[185px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
            <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-white/95 text-deep-forest font-serif text-[8.5px] font-bold shadow-xs border border-slate-border pointer-events-none">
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
          <div className="relative w-full h-[185px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
            <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-white/95 text-deep-forest font-serif text-[8.5px] font-bold shadow-xs border border-slate-border pointer-events-none">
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
        <div className="relative w-full h-[195px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-white/95 text-deep-forest font-serif text-[8.5px] font-bold shadow-xs border border-slate-border pointer-events-none">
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
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <Zap className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Phát hiện chu kỳ:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          GIAI ĐOẠN 2024–2026 LÀ CÚ DỊCH CHUYỂN CẤU TRÚC LỊCH SỬ (STRUCTURAL BREAK)
        </span>
      </div>
    </div>
  );
};

export default Spread08Right;
