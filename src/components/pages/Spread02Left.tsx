import React from "react";
import { Coffee, ShieldCheck, Cog, BarChart3, CheckCircle2, FileSpreadsheet, Share2 } from "lucide-react";

export const Spread02Left: React.FC = () => {
  const timelineSteps = [
    {
      num: "01",
      title: "CÀ PHÊ THÔ",
      sub: "Data Selection: 153 tháng lịch sử World Bank, ICE Futures & Bộ NN-PTNT",
      icon: Coffee,
    },
    {
      num: "02",
      title: "SƠ CHẾ & LÀM SẠCH",
      sub: "Preprocessing: Kiểm định 3-Sigma, dũng cảm giữ nguyên đỉnh giá thật 170.696 đ/kg",
      icon: ShieldCheck,
    },
    {
      num: "03",
      title: "RANG XAY & BIẾN ĐỔI",
      sub: "Transformation: Tạo biến trễ Lag1 quán tính, One-Hot mùa vụ, chuẩn hóa StandardScaler",
      icon: Cog,
    },
    {
      num: "04",
      title: "PHỐI TRỘN CÔNG THỨC",
      sub: "Data Mining: OLS Stepwise Backward, Đa thức Parabol, K-Means & Cây CART",
      icon: BarChart3,
    },
    {
      num: "05",
      title: "THỬ NẾM CUPPING",
      sub: "Evaluation: Kiểm định 4 giả định Gauss-Markov, bảo vệ mô hình bằng White HC3",
      icon: CheckCircle2,
    },
    {
      num: "06",
      title: "ĐÓNG GÓI THÀNH PHẨM",
      sub: "Interpretation: Trích xuất 5 luật kinh doanh IF-THEN, khuyến nghị sinh kế thực tiễn",
      icon: FileSpreadsheet,
    },
    {
      num: "07",
      title: "THƯỞNG THỨC",
      sub: "Deployment: Web FlipBook tương tác chuyên khảo chuẩn tạp chí khoa học quốc tế",
      icon: Share2,
    },
  ];

  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Tag & Main Serif Heading */}
      <div>
        <span className="font-sans text-[10px] uppercase tracking-widest text-primary-slate font-semibold block">
          CHAPTER 2 — SPREAD 02: QUY TRÌNH KDD 7 BƯỚC
        </span>
        <h3 className="font-serif font-bold text-xl text-deep-forest mt-1 leading-snug">
          Quy Trình KDD
        </h3>
        <p className="font-serif italic text-xs text-primary-slate leading-relaxed mt-0.5">
          Dây chuyền chế biến dữ liệu thô thành tri thức và giải pháp kinh tế lượng thực nghiệm.
        </p>
      </div>

      {/* Editorial Journalistic Timeline */}
      <div className="relative pl-6 space-y-2.5 my-auto before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1.5px] before:bg-[#606B70]/25">
        {timelineSteps.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.num} className="relative flex items-start gap-3 group">
              {/* Timeline Sage Accent Bullet */}
              <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-sage-light border border-sage-accent flex items-center justify-center shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-deep-forest" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-xs text-deep-forest tracking-wide">
                    {step.num}. {step.title}
                  </span>
                </div>
                <p className="font-sans text-[10px] text-teal-slate/85 leading-tight mt-0.5">
                  {step.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Editorial Callout */}
      <div className="p-2.5 rounded-lg bg-ivory-surface border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium shrink-0 whitespace-nowrap">Cam kết học thuật:</span>
        <span className="text-deep-forest font-serif font-bold tracking-wide uppercase leading-snug flex-1">
          CHUẨN DA-SGU • ZERO HALLUCINATION • REPRODUCIBLE
        </span>
      </div>
    </div>
  );
};

export default Spread02Left;
