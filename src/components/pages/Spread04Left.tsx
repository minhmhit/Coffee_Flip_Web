import React from "react";
import Image from "next/image";
import { XCircle, Trophy, Filter } from "lucide-react";

export const Spread04Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 04 · CHAPTER 4
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            TRÁI TIM MÔ HÌNH OLS
          </span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#f3ded4] mt-1 leading-snug">
          Chiến Trường Loại Trừ: Stepwise Elimination
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Đấu trường loại trừ biến: Thanh lọc các yếu tố nhiễu thống kê để chọn
          ra 3 biến số có sức mạnh giải thích lớn nhất.
        </p>
      </div>

      {/* The Elimination Arena vs The Champions */}
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2.5 rounded-xl bg-red-950/30 border border-red-500/35 space-y-1">
          <div className="flex items-center gap-1.5 text-red-400">
            <XCircle className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono font-bold text-[11px]">
              3 Ứng Viên Bị Loại
            </span>
          </div>
          <ul className="text-[10px] text-[#d3c5ac] space-y-0.5 font-mono">
            <li>• Sản Lượng (p = 0.547 &gt; 0.05)</li>
            <li>• Mùa Vụ (p = 0.428 &gt; 0.05)</li>
            <li>• Tỷ Giá USD/VND (VIF &gt; 10)</li>
          </ul>
        </div>

        <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-400/40 space-y-1">
          <div className="flex items-center gap-1.5 text-amber-300">
            <Trophy className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono font-bold text-[11px]">
              3 Nhà Vô Địch Trụ Lại
            </span>
          </div>
          <ul className="text-[10px] text-amber-200 space-y-0.5 font-mono">
            <li>✔ Lag 1 Cà Phê (p &lt; 0.001)</li>
            <li>✔ Sàn ICE London (p &lt; 0.001)</li>
            <li>✔ Dầu Thô Brent (p &lt; 0.001)</li>
          </ul>
        </div>
      </div>

      {/* Linearity Scatter Matrix Figure Preview - Enlarged */}
      <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
        <Image
          src="/images/fig04_scatter_matrix_linearity.png"
          alt="Ma trận phân tán kiểm tra tuyến tính giữa các biến số"
          fill
          className="object-contain p-1"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#d3c5ac]">Chuẩn mực lọc biến:</span>
        <span className="text-amber-300 font-bold">
          NGƯỠNG P &lt; 0.05 • VIF &lt; 5.0 • 3 BIẾN ĐẠT CỰC ĐẠI GIẢI THÍCH
        </span>
      </div>
    </div>
  );
};

export default Spread04Left;
