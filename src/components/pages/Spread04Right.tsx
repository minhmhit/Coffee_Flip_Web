import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

export const Spread04Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 04 · CHAPTER 4
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            TRÁI TIM MÔ HÌNH OLS
          </span>
        </div>
        <h3 className="font-sans font-bold text-base text-[#f3ded4] mt-1 leading-snug">
          Phương Trình Vàng OLS Thực Nghiệm
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Định lượng cơ chế truyền dẫn giá kỳ hạn ICE London và dầu thô Brent vào thị trường nội địa.
        </p>
      </div>

      {/* The Golden Equation Card - Compact */}
      <div className="p-2.5 rounded-xl bg-[#281d17]/95 border border-amber-400/40 space-y-1.5 shadow-[0_0_20px_rgba(251,191,36,0.12)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            THE GOLDEN EQUATION
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-400 text-[#1b110b] font-mono font-bold text-[9.5px]">
            R² = 92.53%
          </span>
        </div>

        <div className="p-1.5 rounded-lg bg-black/60 border border-amber-400/25 text-center font-mono text-xs text-amber-200 leading-relaxed font-semibold">
          Y = -1,671.32 + 0.8631·Lag1 + 4.0976·London + 61.3689·Oil
        </div>

        {/* 3 Beta Decoders */}
        <div className="grid grid-cols-3 gap-1 text-center text-[9.5px] font-mono">
          <div className="p-1 rounded-lg bg-black/40 border border-white/5">
            <span className="block text-[#d3c5ac] text-[8.5px]">β1 = +0.8631</span>
            <span className="font-bold text-amber-300">Quán tính 86%</span>
          </div>
          <div className="p-1 rounded-lg bg-black/40 border border-white/5">
            <span className="block text-[#d3c5ac] text-[8.5px]">β2 = +4.0976</span>
            <span className="font-bold text-[#4cd7f6]">+410 đ / 100$</span>
          </div>
          <div className="p-1 rounded-lg bg-black/40 border border-white/5">
            <span className="block text-[#d3c5ac] text-[8.5px]">β3 = +61.37</span>
            <span className="font-bold text-[#71fdbf]">+614 đ / 10$</span>
          </div>
        </div>
      </div>

      {/* Actual vs Fitted Figure - Enlarged to 310px */}
      <div className="relative w-full h-[310px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.35)] flex items-center justify-center">
        <Image
          src="/images/fig05_actual_vs_fitted.png"
          alt="Độ Khớp Mô Hình OLS: Actual vs Fitted (R2 = 92.53%)"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac]">Chất lượng mô hình:</span>
        <span className="text-[#71fdbf] font-bold">
          ADJ R² = 92.34% · F = 487.43 (p &lt; 0.001) · Ý NGHĨA TUYỆT ĐỐI
        </span>
      </div>
    </div>
  );
};

export default Spread04Right;
