import React from "react";
import Image from "next/image";
import { Shield, Sparkles, CheckCircle2 } from "lucide-react";

export const Spread05Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 05 · CHAPTER 5
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            PHƯƠNG THUỐC ĐIỀU TRỊ
          </span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#f3ded4] mt-1 leading-snug">
          The Cure: Khiên Bảo Vệ White HC3 Robust
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Ứng dụng ma trận hiệp phương sai sai số chuẩn vững White HC3 (MacKinnon &amp; White)
          để vô hiệu hóa hoàn toàn hiện tượng phương sai thay đổi.
        </p>
      </div>

      {/* The Cure Shield & Solutions Card */}
      <div className="p-3 rounded-xl bg-[#281d17]/95 border border-amber-400/40 space-y-2 shadow-[0_0_20px_rgba(251,191,36,0.12)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            PHÁC ĐỒ ĐIỀU TRỊ KINH TẾ LƯỢNG
          </span>
          <span className="px-2 py-0.5 rounded bg-[#71fdbf]/20 text-[#71fdbf] font-mono font-bold text-[10px] border border-[#71fdbf]/30 flex items-center gap-1">
            <CheckCircle2 className="w-2.5 h-2.5" />
            100% BLUE ROBUST
          </span>
        </div>

        {/* 2 Prescription Columns */}
        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
          <div className="p-2 rounded-lg bg-black/50 border border-amber-400/20">
            <span className="block text-amber-300 font-bold text-[10.5px]">
              1. White HC3 Covariance
            </span>
            <span className="text-[#d3c5ac] text-[9.5px] leading-tight block mt-0.5">
              Hiệu chỉnh sai số chuẩn trước mẫu dị phương sai. Cả 3 biến độc lập giữ vững ý nghĩa tuyệt đối (p &lt; 0.001).
            </span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-[#4cd7f6]/20">
            <span className="block text-[#4cd7f6] font-bold text-[10.5px]">
              2. Mô Hình Log-Log ln(Y)
            </span>
            <span className="text-[#d3c5ac] text-[9.5px] leading-tight block mt-0.5">
              Co hẹp phân tán dữ liệu cực đoan, nén biên độ dao động, đạt độ chính xác ấn tượng MAPE = 6.43%.
            </span>
          </div>
        </div>
      </div>

      {/* Homoscedasticity / Residuals vs Fitted Figure Preview - Enlarged */}
      <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
        <Image
          src="/images/fig08_homoscedasticity_plot.png"
          alt="Biểu đồ phân tán phần dư Residuals vs Fitted values chẩn đoán phương sai sai số"
          fill
          className="object-contain p-1"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Kết luận nghiệm thu:
        </span>
        <span className="text-[#71fdbf] font-bold">
          MÔ HÌNH OLS VỮNG CHẮC &amp; ĐẠT CHUẨN MỰC CAO NHẤT TRƯỚC HỘI ĐỒNG SGU!
        </span>
      </div>
    </div>
  );
};

export default Spread05Right;
