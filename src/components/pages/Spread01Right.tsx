import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

export const Spread01Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-3">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-[#71fdbf]/15 text-[#71fdbf] border border-[#71fdbf]/30">
            KIẾN TRÚC MÔ HÌNH
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            HỒI QUY BỘI OLS STEPWISE
          </span>
        </div>
        <h3 className="font-sans font-bold text-xl text-[#f3ded4] mt-1.5 leading-snug">
          Phương Trình Vàng OLS Thực Nghiệm
        </h3>
        <p className="text-xs text-[#d3c5ac] mt-1 leading-relaxed">
          Định lượng cơ chế truyền dẫn giá kỳ hạn quốc tế và chi phí năng lượng
          vào thị trường nội địa.
        </p>
      </div>

      {/* The Golden Equation Card */}
      <div className="p-3.5 rounded-xl bg-[#281d17]/90 border border-amber-400/40 space-y-2.5 shadow-[0_0_20px_rgba(251,191,36,0.12)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            THE GOLDEN EQUATION
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-400 text-[#1b110b] font-mono font-bold text-[10px]">
            R² = 92.53%
          </span>
        </div>

        <div className="p-2.5 rounded-lg bg-black/60 border border-amber-400/25 text-center font-mono text-xs text-amber-200 leading-relaxed font-semibold">
          Y = -1,671.32 + 0.8631·Lag1 + 4.0976·London + 61.3689·Oil
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
          <div className="p-1.5 rounded-lg bg-black/35 border border-white/5">
            <span className="block text-[#d3c5ac]">Adj R²</span>
            <span className="font-bold text-[#f3ded4]">92.34%</span>
          </div>
          <div className="p-1.5 rounded-lg bg-black/35 border border-white/5">
            <span className="block text-[#d3c5ac]">F-statistic</span>
            <span className="font-bold text-[#f3ded4]">487.43</span>
          </div>
          <div className="p-1.5 rounded-lg bg-black/35 border border-white/5">
            <span className="block text-[#d3c5ac]">p-value</span>
            <span className="font-bold text-[#71fdbf]">&lt; 0.001</span>
          </div>
        </div>
      </div>

      {/* Actual vs Fitted Figure Preview - Enlarged to fill space */}
      <div className="relative w-full h-[270px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
        <Image
          src="/images/fig05_actual_vs_fitted.png"
          alt="Độ Khớp Mô Hình OLS: Actual vs Fitted (R2 = 92.53%)"
          fill
          className="object-contain p-1"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2.5 rounded-lg bg-[#332721]/80 border border-white/5 flex items-center justify-between text-[11px] font-mono">
        <span className="text-[#d3c5ac]">Độ chính xác Test 31 tháng:</span>
        <span className="text-[#71fdbf] font-bold">
          MAPE = 6.39% (Rất Xuất Sắc)
        </span>
      </div>
    </div>
  );
};

export default Spread01Right;
