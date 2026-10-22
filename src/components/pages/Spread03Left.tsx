import React from "react";
import Image from "next/image";
import { AlertTriangle, CheckCircle, ShieldAlert } from "lucide-react";

export const Spread03Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 03 · CHAPTER 3
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            LÀM SẠCH DỮ LIỆU &amp; EDA
          </span>
        </div>
        <h3 className="font-sans font-bold text-base text-[#f3ded4] mt-1 leading-snug">
          The 3-Sigma Dilemma: Giữ Hay Xóa Đỉnh 170k?
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Nút thắt tư duy khoa học: Đối mặt thuật toán tự động cảnh báo ngoại lai và quyết định giữ lại biến động thật.
        </p>
      </div>

      {/* The Dilemma vs The Courageous Choice - Compact 1-Row Grid */}
      <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
        <div className="p-2 rounded-xl bg-red-950/40 border border-red-500/40 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
          <div>
            <span className="font-bold text-red-300 block">Máy Tính Báo Lỗi</span>
            <span className="text-[#d3c5ac] text-[9px] leading-tight block">
              Gán nhãn 170k đ là Outlier cần xóa
            </span>
          </div>
        </div>

        <div className="p-2 rounded-xl bg-emerald-950/40 border border-[#71fdbf]/40 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-[#71fdbf] shrink-0" />
          <div>
            <span className="font-bold text-[#71fdbf] block">Quyết Định: GIỮ 100%</span>
            <span className="text-[#d3c5ac] text-[9px] leading-tight block">
              Z = 2.91 &lt; 3.0σ (Đỉnh giá lịch sử có thật)
            </span>
          </div>
        </div>
      </div>

      {/* Boxplots Before & After Figure - Enlarged to 320px */}
      <div className="relative w-full h-[320px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.35)] flex items-center justify-center">
        <Image
          src="/images/fig02_boxplots_before_after.png"
          alt="Biểu đồ Boxplot và phân phối 3-Sigma trước và sau kiểm định ngoại lai"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Quantitative Verdict Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac]">Kết luận tiền xử lý:</span>
        <span className="text-amber-300 font-bold">
          MISSING = 0 · DUP = 0 · Z = 2.91 &lt; 3.0σ (BẢO VỆ TOÀN VẸN ĐỈNH THẬT)
        </span>
      </div>
    </div>
  );
};

export default Spread03Left;
