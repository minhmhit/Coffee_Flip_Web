import React from "react";
import Image from "next/image";
import { Trophy, AlertOctagon, Lightbulb } from "lucide-react";

export const Spread06Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 06 · CHAPTER 6
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            CUỘC ĐUA THUẬT TOÁN
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            Machine Learning Leaderboard &amp; Extrapolation
          </h3>
          <span className="text-[9px] font-mono text-teal-slate bg-slate-light px-2 py-0.5 rounded-md border border-slate-border font-semibold">
            Benchmark 5 thuật toán
          </span>
        </div>

        {/* 2 Comparative Insights - Crisp Academic Cards */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-sans">
          <div className="p-2 rounded-lg bg-white border border-slate-border text-teal-slate flex items-center gap-1.5 shadow-card-subtle">
            <Trophy className="w-3.5 h-3.5 text-deep-forest shrink-0" />
            <span className="leading-tight">
              <b className="text-deep-forest">QUÁN QUÂN OLS:</b> RMSE = 14,137 đ (R² = +0.810)
            </span>
          </div>
          <div className="p-2 rounded-lg bg-white border border-slate-border text-teal-slate flex items-center gap-1.5 shadow-card-subtle">
            <AlertOctagon className="w-3.5 h-3.5 text-alert-rose shrink-0" />
            <span className="leading-tight">
              <b className="text-alert-rose">MÔ HÌNH CÂY:</b> Sụp đổ R² âm (-0.589 đến -0.835)
            </span>
          </div>
        </div>
      </div>

      {/* Regression Benchmark Horizontal Bar Chart */}
      <div className="relative w-full h-[310px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
        <Image
          src="/images/fig17_regression_benchmark.png"
          alt="Bảng xếp hạng hiệu năng dự báo giữa OLS, SVR, KNN, Random Forest và Decision Tree"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Extrapolation Failure Key Lesson Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <Lightbulb className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Bẫy ngoại suy:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          CÂY QUYẾT ĐỊNH BẤT LỰC KHI GIÁ VƯỢT TRẦN LỊCH SỬ (&gt;85K) · OLS THẮNG TUYỆT ĐỐI!
        </span>
      </div>
    </div>
  );
};

export default Spread06Right;
