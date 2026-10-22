import React from "react";
import Image from "next/image";
import { GitBranch, Layers, Sparkles } from "lucide-react";

export const Spread03Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 03 · CHAPTER 3
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            KỸ THUẬT ĐẶC TRƯNG
          </span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#f3ded4] mt-1 leading-snug">
          Feature Engineering &amp; Ma Trận Tương Quan
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Tạo biến quán tính trễ (Lag 1) và phân tích tương quan Pearson giữa
          các biến số vĩ mô trước khi đưa vào mô hình hồi quy.
        </p>
      </div>

      {/* 3 Core Engineering Insights */}
      <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[10px]">
        <div className="p-2 rounded-xl bg-[#281d17]/85 border border-amber-400/30">
          <span className="text-[9px] text-[#d3c5ac] block">Quán Tính Lag1</span>
          <span className="font-bold text-amber-300 text-xs">r = +0.977</span>
          <span className="text-[8.5px] text-[#71fdbf] block">p &lt; 10⁻¹⁰⁰</span>
        </div>
        <div className="p-2 rounded-xl bg-[#281d17]/85 border border-[#4cd7f6]/30">
          <span className="text-[9px] text-[#d3c5ac] block">Sàn ICE London</span>
          <span className="font-bold text-[#4cd7f6] text-xs">r = +0.897</span>
          <span className="text-[8.5px] text-[#71fdbf] block">p &lt; 10⁻⁵⁰</span>
        </div>
        <div className="p-2 rounded-xl bg-[#281d17]/85 border border-[#71fdbf]/30">
          <span className="text-[9px] text-[#d3c5ac] block">Dầu Brent</span>
          <span className="font-bold text-[#71fdbf] text-xs">r = +0.394</span>
          <span className="text-[8.5px] text-[#71fdbf] block">p &lt; 10⁻⁶</span>
        </div>
      </div>

      {/* Correlation Heatmap Figure Preview - Enlarged */}
      <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
        <Image
          src="/images/fig03_correlation_heatmap.png"
          alt="Ma trận nhiệt tương quan Pearson giữa giá cà phê và các biến vĩ mô"
          fill
          className="object-contain p-1"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#d3c5ac]">Kỹ thuật xử lý:</span>
        <span className="text-amber-300 font-bold">
          pd.get_dummies (Mùa Vụ) · LabelEncoder (Mưa) · StandardScaler
        </span>
      </div>
    </div>
  );
};

export default Spread03Right;
