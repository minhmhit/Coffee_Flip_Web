import React from "react";
import Image from "next/image";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";

export const Spread04Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge & Compact Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 04 · CHAPTER 4
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            KIỂM TRA TUYẾN TÍNH
          </span>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <h3 className="font-serif font-bold text-lg text-deep-forest leading-tight">
            Kiểm Tra Tuyến Tính &amp; Đấu Trường Stepwise
          </h3>
          <span className="text-[9px] font-mono text-primary-slate bg-slate-light px-2 py-0.5 rounded border border-[#606B70]/15 font-medium">
            Ngưỡng lọc: p &lt; 0.05
          </span>
        </div>

        {/* Compact Result Pills - Academic Badges */}
        <div className="grid grid-cols-2 gap-2 mt-1.5 text-[10px] font-sans">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sage-light border border-sage-accent/30 text-deep-forest font-medium">
            <CheckCircle2 className="w-3 h-3 text-sage-accent shrink-0" />
            <span className="leading-tight">
              <b>3 CHỌN:</b> Lag1 · London · Dầu Brent (p &lt; 0.001)
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-light border border-alert-rose/30 text-alert-rose font-medium">
            <XCircle className="w-3 h-3 text-alert-rose shrink-0" />
            <span className="leading-tight">
              <b>3 LOẠI:</b> Mùa Vụ · Sản Lượng · Tỷ Giá (VIF&gt;10)
            </span>
          </div>
        </div>
      </div>

      {/* 4 Large Subplot Scatter Charts in 2x2 Grid */}
      <div className="grid grid-cols-2 gap-2 w-full my-auto">
        {/* Subplot 1: Lag 1 */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono text-[9px] font-bold border border-sage-accent/30 flex items-center gap-1 pointer-events-none">
            <CheckCircle2 className="w-2.5 h-2.5 text-sage-accent" />
            LAG 1 (r = +0.977 · CHỌN)
          </div>
          <Image
            src="/images/fig04_sub01_vn_coffee_price_lag1.png"
            alt="Đồ thị phân tán kiểm tra tuyến tính: VN Coffee Price Lag1 vs Giá Tây Nguyên"
            fill
            className="object-contain p-2 pt-6"
            priority
          />
        </div>

        {/* Subplot 2: London */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono text-[9px] font-bold border border-sage-accent/30 flex items-center gap-1 pointer-events-none">
            <CheckCircle2 className="w-2.5 h-2.5 text-sage-accent" />
            LONDON (r = +0.897 · CHỌN)
          </div>
          <Image
            src="/images/fig04_sub02_london_robusta_price.png"
            alt="Đồ thị phân tán kiểm tra tuyến tính: Sàn London vs Giá Tây Nguyên"
            fill
            className="object-contain p-2 pt-6"
            priority
          />
        </div>

        {/* Subplot 3: Crude Oil */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono text-[9px] font-bold border border-sage-accent/30 flex items-center gap-1 pointer-events-none">
            <CheckCircle2 className="w-2.5 h-2.5 text-sage-accent" />
            DẦU BRENT (r = +0.394 · CHỌN)
          </div>
          <Image
            src="/images/fig04_sub04_crude_oil_price.png"
            alt="Đồ thị phân tán kiểm tra tuyến tính: Giá Dầu thô Brent vs Giá Tây Nguyên"
            fill
            className="object-contain p-2 pt-6"
            priority
          />
        </div>

        {/* Subplot 4: Harvest Season (Eliminated) */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-rose-light text-alert-rose font-mono text-[9px] font-bold border border-alert-rose/30 flex items-center gap-1 pointer-events-none">
            <XCircle className="w-2.5 h-2.5 text-alert-rose" />
            MÙA VỤ (p = 0.428 · LOẠI)
          </div>
          <Image
            src="/images/fig04_sub05_harvest_season_in_harvest.png"
            alt="Đồ thị phân tán: Chu kỳ mùa vụ vs Giá Tây Nguyên (Đường nằm ngang phẳng lì, bị loại)"
            fill
            className="object-contain p-2 pt-6"
            priority
          />
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2.5 rounded-lg bg-ivory-surface border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate flex items-center gap-1.5 font-medium shrink-0 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-sage-accent shrink-0" />
          Quy tắc quyết định:
        </span>
        <span className="text-deep-forest font-serif font-bold uppercase tracking-wide leading-snug flex-1">
          3 BIẾN ĐẠT ĐỘ DỐC TUYẾN TÍNH MẠNH · ĐƯỜNG NGANG PHẲNG LÌ BỊ STEPWISE LOẠI BỎ
        </span>
      </div>
    </div>
  );
};

export default Spread04Left;
