import React from "react";
import Image from "next/image";
import { Layers } from "lucide-react";

export const Spread08Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 08 · CHAPTER 8
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            HỌC MÁY KHÔNG GIÁM SÁT
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            K-Means Clustering: Điểm Uốn Elbow &amp; Silhouette
          </h3>
          <span className="text-[9px] font-mono text-deep-forest bg-sage-light px-2 py-0.5 rounded-md border border-sage-accent/30 font-bold">
            K = 3 CỤM TỐI ƯU
          </span>
        </div>

        {/* 2 Metric Pills - Crisp Academic Cards */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-sans">
          <div className="p-2 rounded-lg bg-white border border-slate-border text-primary-slate flex items-center justify-between shadow-card-subtle">
            <span className="font-medium">ELBOW INERTIA:</span>
            <span className="font-mono font-bold text-teal-slate">Gập mạnh tại K=3 (180.69)</span>
          </div>
          <div className="p-2 rounded-lg bg-white border border-slate-border text-deep-forest flex items-center justify-between shadow-card-subtle">
            <span className="font-medium">SILHOUETTE SCORE:</span>
            <span className="font-mono font-bold text-deep-forest">Đạt đỉnh 0.4694 (Chặt chẽ)</span>
          </div>
        </div>
      </div>

      {/* 2 Subplot Figures: Elbow & Silhouette with Explicit Heights */}
      <div className="grid grid-cols-1 gap-2 flex-1 min-h-0 w-full">
        {/* Figure 1: Elbow Method */}
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-white/95 text-deep-forest font-serif text-[9px] font-bold shadow-xs border border-slate-border">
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
        <div className="relative w-full h-[205px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-white/95 text-deep-forest font-serif text-[9px] font-bold shadow-xs border border-slate-border">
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
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <Layers className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Khoa học gom cụm:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          DỮ LIỆU TỰ ĐỘNG PHÂN HÓA THÀNH 3 TRẠNG THÁI KHÔNG GIAN RIÊNG BIỆT (ZERO BIAS)
        </span>
      </div>
    </div>
  );
};

export default Spread08Left;
