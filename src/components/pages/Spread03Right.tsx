import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

export const Spread03Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 03 · CHAPTER 3
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            KỸ THUẬT ĐẶC TRƯNG
          </span>
        </div>
        <h3 className="font-serif font-bold text-lg text-deep-forest mt-1.5 leading-snug">
          Feature Engineering &amp; Ma Trận Tương Quan
        </h3>
        <p className="font-sans text-xs text-primary-slate italic leading-relaxed mt-0.5">
          Tạo biến quán tính trễ (Lag 1) và phân tích tương quan Pearson giữa các biến số vĩ mô.
        </p>
      </div>

      {/* 3 Core Engineering Insights */}
      <div className="grid grid-cols-3 gap-2 text-center font-sans text-[10px]">
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle">
          <span className="text-[9px] text-primary-slate block uppercase font-medium">Quán Tính Lag1</span>
          <span className="font-mono font-bold text-deep-forest text-sm tabular-nums mt-0.5 block">r = +0.977</span>
          <span className="text-[8.5px] font-mono text-sage-accent font-semibold block mt-0.5">p &lt; 10⁻¹⁰⁰</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle">
          <span className="text-[9px] text-primary-slate block uppercase font-medium">Sàn ICE London</span>
          <span className="font-mono font-bold text-deep-forest text-sm tabular-nums mt-0.5 block">r = +0.897</span>
          <span className="text-[8.5px] font-mono text-sage-accent font-semibold block mt-0.5">p &lt; 10⁻⁵⁰</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle">
          <span className="text-[9px] text-primary-slate block uppercase font-medium">Dầu Brent</span>
          <span className="font-mono font-bold text-deep-forest text-sm tabular-nums mt-0.5 block">r = +0.394</span>
          <span className="text-[8.5px] font-mono text-sage-accent font-semibold block mt-0.5">p &lt; 10⁻⁶</span>
        </div>
      </div>

      {/* Correlation Heatmap Figure */}
      <div className="relative w-full h-[320px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
        <Image
          src="/images/fig03_correlation_heatmap.png"
          alt="Ma trận nhiệt tương quan Pearson giữa giá cà phê và các biến vĩ mô"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2.5 rounded-lg bg-ivory-surface border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate flex items-center gap-1.5 font-medium shrink-0 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-sage-accent shrink-0" />
          Kỹ thuật biến đổi:
        </span>
        <span className="text-deep-forest font-serif font-bold uppercase tracking-wide leading-snug flex-1">
          pd.get_dummies (Mùa Vụ) · LabelEncoder (Mưa) · StandardScaler N(0,1)
        </span>
      </div>
    </div>
  );
};

export default Spread03Right;
