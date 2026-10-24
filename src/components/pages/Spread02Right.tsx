import React from "react";
import { Globe2, Fuel, CloudRain, Calendar, DollarSign, Package } from "lucide-react";

export const Spread02Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Chapter Tag & Main Serif Heading */}
      <div>
        <span className="font-sans text-[10px] uppercase tracking-widest text-primary-slate font-semibold block">
          CHAPTER 2 — SPREAD 02: DATA ANATOMY
        </span>
        <h3 className="font-serif font-bold text-xl text-deep-forest mt-1 leading-snug">
          Data Anatomy: 153 Tháng &amp; 3 Trục Ngoại Sinh
        </h3>
        
        {/* Dependent Variable Badge */}
        <div className="mt-1.5 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-sage-accent" />
            BIẾN PHỤ THUỘC (Y): GIÁ CÀ PHÊ NHÂN XÔ TÂY NGUYÊN (30.4k – 170.7k đ/kg)
          </span>
        </div>
      </div>

      {/* Top 2 Primary Drivers - Academic Surface Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="p-3.5 rounded-xl bg-ivory-surface border border-slate-border shadow-card-subtle space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-xs text-deep-forest">
              Sàn ICE London Robusta
            </span>
            <Globe2 className="w-3.5 h-3.5 text-primary-slate" />
          </div>
          <div className="font-mono font-bold text-base text-deep-forest tabular-nums">
            33.87 bmh / $4,400
          </div>
          <p className="font-sans text-[10px] text-primary-slate">
            Trọng số quyết định số 1 (Pearson r = +0.897)
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-ivory-surface border border-slate-border shadow-card-subtle space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-xs text-deep-forest">
              Dầu thô Brent Thế giới
            </span>
            <Fuel className="w-3.5 h-3.5 text-primary-slate" />
          </div>
          <div className="font-mono font-bold text-base text-deep-forest tabular-nums">
            $60.06 / thùng
          </div>
          <p className="font-sans text-[10px] text-primary-slate">
            Cú sốc chi phí vận tải biển &amp; phân bón
          </p>
        </div>
      </div>

      {/* 4 Supporting Exogenous Factors with Sage Bullets */}
      <div className="grid grid-cols-2 gap-2 my-auto">
        <div className="p-2.5 rounded-lg bg-white border border-slate-border shadow-card-subtle flex items-start gap-2">
          <span className="w-2 h-2 rounded-full bg-sage-accent mt-1 shrink-0" />
          <div>
            <span className="font-serif font-bold text-xs text-deep-forest block">
              Xuất khẩu VN
            </span>
            <span className="font-mono text-xs text-teal-slate font-semibold block">
              2.80% / Niên vụ
            </span>
            <span className="font-sans text-[9.5px] text-primary-slate">
              Cung cầu hàng hóa thực tế
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-white border border-slate-border shadow-card-subtle flex items-start gap-2">
          <span className="w-2 h-2 rounded-full bg-sage-accent mt-1 shrink-0" />
          <div>
            <span className="font-serif font-bold text-xs text-deep-forest block">
              Tỷ giá USD/VND
            </span>
            <span className="font-mono text-xs text-teal-slate font-semibold block">
              25.450 VNĐ/USD
            </span>
            <span className="font-sans text-[9.5px] text-primary-slate">
              Tỷ giá thanh toán thương mại
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-white border border-slate-border shadow-card-subtle flex items-start gap-2">
          <span className="w-2 h-2 rounded-full bg-sage-accent mt-1 shrink-0" />
          <div>
            <span className="font-serif font-bold text-xs text-deep-forest block">
              Chu kỳ mùa vụ
            </span>
            <span className="font-mono text-xs text-teal-slate font-semibold block">
              2 – 6 tháng vụ đông
            </span>
            <span className="font-sans text-[9.5px] text-primary-slate">
              Thu hoạch đỉnh điểm T11 – T1
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-white border border-slate-border shadow-card-subtle flex items-start gap-2">
          <span className="w-2 h-2 rounded-full bg-sage-accent mt-1 shrink-0" />
          <div>
            <span className="font-serif font-bold text-xs text-deep-forest block">
              Lượng mưa Tây Nguyên
            </span>
            <span className="font-mono text-xs text-teal-slate font-semibold block">
              185.3 mm/tháng
            </span>
            <span className="font-sans text-[9.5px] text-primary-slate">
              Sinh thái và năng suất quả
            </span>
          </div>
        </div>
      </div>

      {/* Train / Test Split & KPI Pill */}
      <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-sans">
        <div className="p-2 rounded-lg bg-white border border-slate-border shadow-card-subtle">
          <span className="block font-mono text-deep-forest font-bold text-xs">153 THÁNG</span>
          <span className="text-[9px] text-primary-slate">0 Missing · 0 Dup</span>
        </div>
        <div className="p-2 rounded-lg bg-white border border-slate-border shadow-card-subtle">
          <span className="block font-mono text-sage-accent font-bold text-xs">TRAIN 80%</span>
          <span className="text-[9px] text-primary-slate">122 Tháng (35k-85k)</span>
        </div>
        <div className="p-2 rounded-lg bg-white border border-slate-border shadow-card-subtle">
          <span className="block font-mono text-teal-slate font-bold text-xs">TEST 20%</span>
          <span className="text-[9px] text-primary-slate">31 Tháng (90k-170k)</span>
        </div>
      </div>
    </div>
  );
};

export default Spread02Right;
