import React from "react";
import Image from "next/image";
import { Sparkles, Layers, CheckCircle2 } from "lucide-react";

export const Spread08Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 08 · CHAPTER 8
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            HỌC MÁY KHÔNG GIÁM SÁT
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            K-Means Clustering: Điểm Uốn Elbow &amp; Silhouette
          </h3>
          <span className="text-[9px] font-mono text-[#4cd7f6] bg-[#4cd7f6]/10 px-2 py-0.5 rounded border border-[#4cd7f6]/20 font-bold">
            K = 3 CỤM TỐI ƯU
          </span>
        </div>

        {/* 2 Metric Pills */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-mono">
          <div className="p-1.5 rounded-lg bg-black/40 border border-white/10 text-[#d3c5ac] flex items-center justify-between">
            <span>ELBOW INERTIA:</span>
            <span className="font-bold text-amber-300">Gập mạnh tại K=3 (180.69)</span>
          </div>
          <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
            <span>SILHOUETTE SCORE:</span>
            <span className="font-bold text-emerald-400">Đạt đỉnh 0.4694 (Chặt chẽ)</span>
          </div>
        </div>
      </div>

      {/* 2 Subplot Figures: Elbow & Silhouette with Explicit Heights */}
      <div className="grid grid-cols-1 gap-2 flex-1 min-h-0 w-full">
        {/* Figure 1: Elbow Method */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-black/75 text-amber-300 font-mono text-[8.5px] font-bold shadow-sm backdrop-blur-sm border border-amber-400/30">
            Phương Pháp Điểm Uốn (Elbow Method): K = 3
          </div>
          <Image
            src="/images/fig10_sub01_elbow_method.png"
            alt="Đồ thị Elbow Method xác định số lượng cụm K=3 tối ưu"
            fill
            className="object-contain p-1.5 pt-5"
            priority
          />
        </div>

        {/* Figure 2: Silhouette Score */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center">
          <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-black/75 text-[#4cd7f6] font-mono text-[8.5px] font-bold shadow-sm backdrop-blur-sm border border-[#4cd7f6]/30">
            Hệ Số Phân Tách Silhouette Score: 0.4694
          </div>
          <Image
            src="/images/fig10_sub02_silhouette_score.png"
            alt="Biểu đồ hệ số Silhouette Score đánh giá độ phân tách cụm K-Means"
            fill
            className="object-contain p-1.5 pt-5"
            priority
          />
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          Khoa học gom cụm:
        </span>
        <span className="text-amber-300 font-bold truncate">
          DỮ LIỆU TỰ ĐỘNG PHÂN HÓA THÀNH 3 TRẠNG THÁI KHÔNG GIAN RIÊNG BIỆT (ZERO BIAS)
        </span>
      </div>
    </div>
  );
};

export default Spread08Left;
