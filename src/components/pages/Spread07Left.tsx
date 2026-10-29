import React from "react";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export const Spread07Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 07 · CHAPTER 7
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            DỰ BÁO THỰC NGHIỆM
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            Out-of-sample Testing: Kiểm Thử 31 Tháng
          </h3>
          <span className="text-[9px] font-mono text-deep-forest bg-sage-light px-2 py-0.5 rounded-md border border-sage-accent/30 font-bold">
            MAPE = 6.39% · XUẤT SẮC
          </span>
        </div>

        {/* Train vs Test Split Metrics - Crisp Academic Cards */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-sans">
          <div className="p-2 rounded-lg bg-white border border-slate-border text-primary-slate flex items-center justify-between shadow-card-subtle">
            <span className="font-medium">TẬP HUẤN LUYỆN (TRAIN 80%):</span>
            <span className="font-mono font-bold text-teal-slate">122 Tháng (2014-2024)</span>
          </div>
          <div className="p-2 rounded-lg bg-white border border-slate-border text-deep-forest flex items-center justify-between shadow-card-subtle">
            <span className="font-medium">TẬP KIỂM THỬ (TEST 20%):</span>
            <span className="font-mono font-bold text-deep-forest">31 Tháng (Bão giá)</span>
          </div>
        </div>
      </div>

      {/* Forecast vs Actual Line Chart */}
      <div className="relative w-full h-[320px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
        <Image
          src="/images/fig09_forecast_vs_actual.png"
          alt="Đường dự báo OLS ngoài mẫu (Out-of-sample) bám sát giá thực tế giai đoạn 2024 - 2026"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <ShieldCheck className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Đánh giá chuẩn quốc tế:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          MAPE &lt; 10% (6.39%) · ĐƯỢC XẾP HẠNG DỰ BÁO RẤT XUẤT SẮC (HIGH ACCURACY)
        </span>
      </div>
    </div>
  );
};

export default Spread07Left;
