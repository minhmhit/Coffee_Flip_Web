import React from "react";
import Image from "next/image";
import { Trophy, AlertOctagon, Lightbulb } from "lucide-react";

export const Spread06Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 06 · CHAPTER 6
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            CUỘC ĐUA THUẬT TOÁN
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            Machine Learning Leaderboard &amp; Extrapolation
          </h3>
          <span className="text-[9px] font-mono text-[#71fdbf] bg-[#71fdbf]/10 px-2 py-0.5 rounded border border-[#71fdbf]/20">
            Benchmark 5 thuật toán
          </span>
        </div>

        {/* 2 Comparative Insights */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-mono">
          <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">
              <b>QUÁN QUÂN OLS:</b> RMSE = 14,137 đ (R² = +0.810)
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 flex items-center gap-1.5">
            <AlertOctagon className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="truncate">
              <b>MÔ HÌNH CÂY:</b> Sụp đổ R² âm (-0.589 đến -0.835)
            </span>
          </div>
        </div>
      </div>

      {/* Regression Benchmark Horizontal Bar Chart - Enlarged to 310px */}
      <div className="relative w-full h-[310px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.35)] flex items-center justify-center">
        <Image
          src="/images/fig17_regression_benchmark.png"
          alt="Bảng xếp hạng hiệu năng dự báo giữa OLS, SVR, KNN, Random Forest và Decision Tree"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Extrapolation Failure Key Lesson Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          Bẫy ngoại suy:
        </span>
        <span className="text-amber-300 font-bold truncate">
          CÂY QUYẾT ĐỊNH BẤT LỰC KHI GIÁ VƯỢT TRẦN LỊCH SỬ (&gt;85K) · OLS THẮNG TUYỆT ĐỐI!
        </span>
      </div>
    </div>
  );
};

export default Spread06Right;
