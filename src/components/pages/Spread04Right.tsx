import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

export const Spread04Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 04 · CHAPTER 4
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            PHƯƠNG TRÌNH VÀNG OLS
          </span>
        </div>
        <h3 className="font-serif font-bold text-lg text-deep-forest mt-1.5 leading-snug">
          Phương Trình Vàng OLS Thực Nghiệm
        </h3>
        <p className="font-sans text-xs text-primary-slate italic leading-relaxed mt-0.5">
          Định lượng cơ chế truyền dẫn giá kỳ hạn ICE London và dầu thô Brent vào thị trường nội địa.
        </p>
      </div>

      {/* The Golden Equation Card */}
      <div className="p-3 rounded-xl bg-ivory-surface border border-slate-border space-y-2 shadow-card-subtle">
        <div className="flex items-center justify-between">
          <span className="font-serif text-xs uppercase tracking-wider text-deep-forest font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sage-accent" />
            THE GOLDEN EQUATION
          </span>
          <span className="px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono font-bold text-[9px] border border-sage-accent/30 uppercase tracking-wider">
            R² = 92.53%
          </span>
        </div>

        <div className="p-2.5 rounded-lg bg-white border border-slate-border text-center font-mono text-sm text-deep-forest leading-relaxed font-bold shadow-xs">
          Y = -1,671.32 + 0.8631·Lag1 + 4.0976·London + 61.3689·Oil
        </div>

        {/* 3 Beta Decoders */}
        <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-sans">
          <div className="p-2 rounded-lg bg-white border border-slate-border shadow-xs">
            <span className="block text-primary-slate font-mono text-[9px]">β1 = +0.8631</span>
            <span className="font-bold text-deep-forest mt-0.5 block">Quán tính 86%</span>
          </div>
          <div className="p-2 rounded-lg bg-white border border-slate-border shadow-xs">
            <span className="block text-primary-slate font-mono text-[9px]">β2 = +4.0976</span>
            <span className="font-bold text-teal-slate mt-0.5 block">+410 đ / 100$</span>
          </div>
          <div className="p-2 rounded-lg bg-white border border-slate-border shadow-xs">
            <span className="block text-primary-slate font-mono text-[9px]">β3 = +61.37</span>
            <span className="font-bold text-teal-slate mt-0.5 block">+614 đ / 10$</span>
          </div>
        </div>
      </div>

      {/* Actual vs Fitted Figure */}
      <div className="relative w-full h-[310px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
        <Image
          src="/images/fig05_actual_vs_fitted.png"
          alt="Độ Khớp Mô Hình OLS: Actual vs Fitted (R2 = 92.53%)"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2.5 rounded-lg bg-ivory-surface border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium shrink-0 whitespace-nowrap">Chất lượng mô hình:</span>
        <span className="text-deep-forest font-serif font-bold uppercase tracking-wide leading-snug flex-1">
          ADJ R² = 92.34% · F = 487.43 (p &lt; 0.001) · Ý NGHĨA TUYỆT ĐỐI
        </span>
      </div>
    </div>
  );
};

export default Spread04Right;
