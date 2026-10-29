import React from "react";
import Image from "next/image";
import { AlertTriangle, CheckCircle } from "lucide-react";

export const Spread03Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 03 · CHAPTER 3
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            LÀM SẠCH DỮ LIỆU &amp; EDA
          </span>
        </div>
        <h3 className="font-serif font-bold text-lg text-deep-forest mt-1.5 leading-snug">
          The 3-Sigma Dilemma: Giữ Hay Xóa Đỉnh 170k?
        </h3>
        <p className="font-sans text-xs text-primary-slate italic leading-relaxed mt-0.5">
          Nút thắt tư duy khoa học: Đối mặt thuật toán tự động cảnh báo ngoại lai và quyết định giữ lại biến động thật.
        </p>
      </div>

      {/* The Dilemma vs The Courageous Choice */}
      <div className="grid grid-cols-2 gap-2 text-[10px] font-sans">
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-alert-rose shrink-0" />
          <div>
            <span className="font-bold text-alert-rose block">Máy Tính Báo Lỗi</span>
            <span className="text-teal-slate text-[9.5px] leading-tight block">
              Gán nhãn 170k đ là Outlier cần xóa
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-sage-accent shrink-0" />
          <div>
            <span className="font-bold text-deep-forest block">Quyết Định: GIỮ 100%</span>
            <span className="text-teal-slate text-[9.5px] leading-tight block">
              Z = 2.91 &lt; 3.0σ (Đỉnh giá lịch sử có thật)
            </span>
          </div>
        </div>
      </div>

      {/* Boxplots Before & After Figure */}
      <div className="relative w-full h-[320px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
        <Image
          src="/images/fig02_boxplots_before_after.png"
          alt="Biểu đồ Boxplot và phân phối 3-Sigma trước và sau kiểm định ngoại lai"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Quantitative Verdict Pill */}
      <div className="p-2.5 rounded-lg bg-ivory-surface border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium shrink-0 whitespace-nowrap">Kết luận tiền xử lý:</span>
        <span className="text-deep-forest font-serif font-bold uppercase tracking-wide leading-snug flex-1">
          MISSING = 0 · DUP = 0 · Z = 2.91 &lt; 3.0σ (BẢO VỆ TOÀN VẸN ĐỈNH THẬT)
        </span>
      </div>
    </div>
  );
};

export default Spread03Left;
