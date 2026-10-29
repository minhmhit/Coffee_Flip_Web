import React from "react";
import Image from "next/image";
import { Shield, Sparkles, CheckCircle2 } from "lucide-react";

export const Spread05Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 05 · CHAPTER 5
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            PHƯƠNG THUỐC ĐIỀU TRỊ
          </span>
        </div>
        <h3 className="font-serif font-bold text-lg text-deep-forest mt-1.5 leading-snug">
          The Cure: Khiên Bảo Vệ White HC3 Robust
        </h3>
        <p className="font-sans text-xs text-primary-slate italic leading-relaxed mt-0.5">
          Ứng dụng ma trận hiệp phương sai White HC3 (MacKinnon &amp; White) để vô hiệu hóa hoàn toàn hiện tượng phương sai thay đổi.
        </p>
      </div>

      {/* The Cure Shield & Solutions Card */}
      <div className="p-3 rounded-xl bg-ivory-surface border border-slate-border space-y-2 shadow-card-subtle">
        <div className="flex items-center justify-between">
          <span className="font-serif text-xs uppercase tracking-wider text-deep-forest font-bold flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-sage-accent" />
            PHÁC ĐỒ ĐIỀU TRỊ KINH TẾ LƯỢNG
          </span>
          <span className="px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono font-bold text-[9px] border border-sage-accent/30 flex items-center gap-1 uppercase tracking-wider">
            <CheckCircle2 className="w-2.5 h-2.5 text-sage-accent" />
            100% BLUE ROBUST
          </span>
        </div>

        {/* 2 Prescription Columns */}
        <div className="grid grid-cols-2 gap-2 text-[10px] font-sans">
          <div className="p-2.5 rounded-lg bg-white border border-slate-border shadow-card-subtle">
            <span className="block text-deep-forest font-serif font-bold text-xs">
              1. White HC3 Covariance
            </span>
            <span className="text-teal-slate text-[10px] leading-snug block mt-1">
              Hiệu chỉnh sai số chuẩn trước mẫu dị phương sai. 3 biến giữ ý nghĩa p &lt; 0.001.
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-white border border-slate-border shadow-card-subtle">
            <span className="block text-deep-forest font-serif font-bold text-xs">
              2. Mô Hình Log-Log ln(Y)
            </span>
            <span className="text-teal-slate text-[10px] leading-snug block mt-1">
              Co hẹp phân tán dữ liệu cực đoan, đạt độ chính xác ấn tượng MAPE = 6.43%.
            </span>
          </div>
        </div>
      </div>

      {/* Homoscedasticity Figure */}
      <div className="relative w-full h-[310px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
        <Image
          src="/images/fig08_homoscedasticity_plot.png"
          alt="Biểu đồ phân tán phần dư Residuals vs Fitted values chẩn đoán phương sai sai số"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2.5 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate flex items-center gap-1.5 font-medium shrink-0 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-sage-accent shrink-0" />
          Kết luận nghiệm thu:
        </span>
        <span className="text-deep-forest font-serif font-bold uppercase tracking-wide leading-snug flex-1">
          MÔ HÌNH OLS VỮNG CHẮC &amp; ĐẠT CHUẨN MỰC CAO NHẤT TRƯỚC HỘI ĐỒNG SGU!
        </span>
      </div>
    </div>
  );
};

export default Spread05Right;
