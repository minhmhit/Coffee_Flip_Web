import React from "react";
import { CheckCircle2, Cog, Coffee, BarChart3, ShieldCheck, FileSpreadsheet, Share2 } from "lucide-react";

export const Spread02Left: React.FC = () => {
  const pipelineSteps = [
    {
      step: "01",
      name: "CÀ PHÊ THÔ (DATA SELECTION)",
      desc: "Thu thập 153 tháng liên tục (2014 - 2026) từ World Bank, ICE Futures & Bộ NN-PTNT.",
      icon: Coffee,
      color: "text-amber-400 border-amber-400/30 bg-amber-400/10",
    },
    {
      step: "02",
      name: "SƠ CHẾ & LÀM SẠCH (PREPROCESSING)",
      desc: "Kiểm định 3-Sigma: Z = 2.91 < 3.0σ. Dũng cảm giữ nguyên đỉnh giá thật 170.696 đ/kg.",
      icon: ShieldCheck,
      color: "text-[#71fdbf] border-[#71fdbf]/30 bg-[#71fdbf]/10",
    },
    {
      step: "03",
      name: "RANG XAY & BIẾN ĐỔI (TRANSFORMATION)",
      desc: "Tạo độ trễ Lag1 quán tính, mã hóa One-Hot mùa vụ, chuẩn hóa StandardScaler.",
      icon: Cog,
      color: "text-[#4cd7f6] border-[#4cd7f6]/30 bg-[#4cd7f6]/10",
    },
    {
      step: "04",
      name: "PHỐI TRỘN CÔNG THỨC (DATA MINING)",
      desc: "Hồi quy OLS Stepwise, Đa thức phi tuyến Parabol, Phân cụm K-Means & Cây CART.",
      icon: BarChart3,
      color: "text-amber-300 border-amber-300/30 bg-amber-300/10",
    },
    {
      step: "05",
      name: "THỬ NẾM CUPPING (EVALUATION)",
      desc: "Kiểm tra 4 giả định Gauss-Markov, xử lý vi phạm bằng White HC3, Benchmark 5 mô hình.",
      icon: CheckCircle2,
      color: "text-[#71fdbf] border-[#71fdbf]/30 bg-[#71fdbf]/10",
    },
    {
      step: "06",
      name: "ĐÓNG GÓI THÀNH PHẨM (INTERPRETATION)",
      desc: "Trích xuất 5 luật kinh doanh IF-THEN, khuyến nghị sinh kế cho Minh IT & Bảy Lực Điền.",
      icon: FileSpreadsheet,
      color: "text-[#4cd7f6] border-[#4cd7f6]/30 bg-[#4cd7f6]/10",
    },
    {
      step: "07",
      name: "THƯỞNG THỨC (DEPLOYMENT)",
      desc: "Đóng gói ứng dụng Web FlipBook 3D tương tác đa nền tảng phong cách Sunlit Harvest.",
      icon: Share2,
      color: "text-amber-400 border-amber-400/30 bg-amber-400/10",
    },
  ];

  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 02 · CHAPTER 2
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            KIẾN TRÚC ĐỒ ÁN
          </span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#f3ded4] mt-1 leading-snug">
          Quy Trình KDD 7 Bước Chuẩn DA-SGU
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Infographic dây chuyền chế biến cà phê: Chuyển hóa dữ liệu thô thành
          tri thức và giải pháp kinh tế thực nghiệm.
        </p>
      </div>

      {/* 7 Pipeline Steps Stack */}
      <div className="flex-1 flex flex-col justify-between gap-1.5 overflow-hidden">
        {pipelineSteps.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="px-2.5 py-1.5 rounded-lg bg-[#281d17]/85 border border-white/5 hover:border-amber-400/30 transition-colors flex items-center gap-2.5"
            >
              <div
                className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${item.color}`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[10px] text-amber-300">
                    BƯỚC {item.step}
                  </span>
                  <span className="font-sans font-bold text-[11px] text-[#f3ded4] truncate">
                    {item.name}
                  </span>
                </div>
                <p className="text-[10px] text-[#d3c5ac] leading-tight truncate">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom KPI Card */}
      <div className="p-2.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#d3c5ac]">Cam kết học thuật:</span>
        <span className="text-[#71fdbf] font-bold">
          CHUẨN DA-SGU • ZERO HALLUCINATION • REPRODUCIBLE
        </span>
      </div>
    </div>
  );
};

export default Spread02Left;
