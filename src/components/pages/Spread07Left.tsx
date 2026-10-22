import React from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

export const Spread07Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 07 · CHAPTER 7
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            DỰ BÁO THỰC NGHIỆM
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            Out-of-sample Testing: Kiểm Thử 31 Tháng
          </h3>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
            MAPE = 6.39% · XUẤT SẮC
          </span>
        </div>

        {/* Train vs Test Split Metrics */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-mono">
          <div className="p-1.5 rounded-lg bg-black/40 border border-white/10 text-[#d3c5ac] flex items-center justify-between">
            <span>TẬP HUẤN LUYỆN (TRAIN 80%):</span>
            <span className="font-bold text-amber-300">122 Tháng (2014-2024)</span>
          </div>
          <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
            <span>TẬP KIỂM THỬ (TEST 20%):</span>
            <span className="font-bold text-emerald-400">31 Tháng (Bão giá)</span>
          </div>
        </div>
      </div>

      {/* Forecast vs Actual Line Chart - Enlarged to 320px */}
      <div className="relative w-full h-[320px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.35)] flex items-center justify-center">
        <Image
          src="/images/fig09_forecast_vs_actual.png"
          alt="Đường dự báo OLS ngoài mẫu (Out-of-sample) bám sát giá thực tế giai đoạn 2024 - 2026"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#71fdbf]" />
          Đánh giá chuẩn quốc tế:
        </span>
        <span className="text-emerald-400 font-bold truncate">
          MAPE &lt; 10% (6.39%) · ĐƯỢC XẾP HẠNG DỰ BÁO RẤT XUẤT SẮC (HIGH ACCURACY)
        </span>
      </div>
    </div>
  );
};

export default Spread07Left;
