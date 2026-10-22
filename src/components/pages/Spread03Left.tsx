import React from "react";
import Image from "next/image";
import { AlertTriangle, CheckCircle, ShieldAlert } from "lucide-react";

export const Spread03Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 03 · CHAPTER 3
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            LÀM SẠCH DỮ LIỆU &amp; EDA
          </span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#f3ded4] mt-1 leading-snug">
          The 3-Sigma Dilemma: Giữ Hay Xóa Đỉnh 170k?
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Nút thắt tư duy khoa học dữ liệu: Đối mặt thuật toán tự động cảnh báo
          ngoại lai và quyết định bảo vệ dữ liệu thực tế.
        </p>
      </div>

      {/* The Dilemma vs The Courageous Choice */}
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/40 space-y-1">
          <div className="flex items-center gap-1.5 text-red-400">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono font-bold text-[11px]">
              Máy Tính Báo Lỗi
            </span>
          </div>
          <p className="text-[10px] text-[#d3c5ac] leading-snug">
            Cảnh báo điểm 170.696 đ/kg là ngoại lai lỗi do quá cách biệt trần
            quá khứ 85.000 đ/kg.
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-[#71fdbf]/40 space-y-1">
          <div className="flex items-center gap-1.5 text-[#71fdbf]">
            <CheckCircle className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono font-bold text-[11px]">
              Quyết Định: GIỮ 100%
            </span>
          </div>
          <p className="text-[10px] text-[#d3c5ac] leading-snug">
            Z = 2.91 &lt; 3.0σ. Đỉnh thật thị trường do hạn hán El Nino &amp; đứt gãy
            vận tải Biển Đỏ!
          </p>
        </div>
      </div>

      {/* Boxplots Before & After Figure Preview - Enlarged */}
      <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
        <Image
          src="/images/fig02_boxplots_before_after.png"
          alt="Biểu đồ Boxplot và phân phối 3-Sigma trước và sau kiểm định ngoại lai"
          fill
          className="object-contain p-1"
          priority
        />
      </div>

      {/* Quantitative Verdict Pill */}
      <div className="p-2 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#d3c5ac]">Kết luận tiền xử lý:</span>
        <span className="text-amber-300 font-bold">
          MISSING = 0 • DUP = 0 • Z = 2.91 &lt; 3.0σ (GIỮ LẠI ĐỈNH THẬT)
        </span>
      </div>
    </div>
  );
};

export default Spread03Left;
