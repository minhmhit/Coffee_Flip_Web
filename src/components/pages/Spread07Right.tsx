import React from "react";
import { TrendingUp, Minus, TrendingDown, AlertCircle, Compass } from "lucide-react";

export const Spread07Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 07 · CHAPTER 7
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            STRESS TESTING KỊCH BẢN
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            Tháng 10/2026: 3 Kịch Bản Tương Lai
          </h3>
          <span className="text-[9px] font-mono text-primary-slate bg-slate-light px-2 py-0.5 rounded-md border border-slate-border font-medium">
            Mốc cơ sở: 110.000 đ/kg · London 4.400$
          </span>
        </div>
        <p className="font-sans text-xs text-primary-slate leading-relaxed mt-0.5">
          Ứng dụng phương trình hồi quy vàng OLS mô phỏng 3 kịch bản biến động thị trường thế giới cho niên vụ mới.
        </p>
      </div>

      {/* 3 Interactive Scenario Cards - Clean Academic Cards */}
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {/* Scenario 1: Bullish */}
        <div className="p-3 rounded-xl bg-white border border-slate-border shadow-card-subtle space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-xs text-deep-forest flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-alert-rose" />
              1. KỊCH BẢN TĂNG NÓNG (BULLISH +10%)
            </span>
            <span className="px-2 py-0.5 rounded bg-alert-rose/10 text-alert-rose font-mono text-xs font-bold border border-alert-rose/25">
              ~153.200 đ/kg
            </span>
          </div>
          <div className="grid grid-cols-2 text-[10.5px] font-sans text-teal-slate">
            <span>• Giả định London vọt lên 4.840 USD/tấn</span>
            <span className="text-right text-alert-rose font-medium">Khủng hoảng nguồn cung tiếp diễn</span>
          </div>
        </div>

        {/* Scenario 2: Baseline */}
        <div className="p-3 rounded-xl bg-white border border-slate-border shadow-card-subtle space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-xs text-deep-forest flex items-center gap-1.5">
              <Minus className="w-4 h-4 text-deep-forest" />
              2. KỊCH BẢN CƠ SỞ (BASELINE ỔN ĐỊNH)
            </span>
            <span className="px-2 py-0.5 rounded bg-sage-light text-deep-forest font-mono text-xs font-bold border border-sage-accent/30">
              ~151.400 đ/kg
            </span>
          </div>
          <div className="grid grid-cols-2 text-[10.5px] font-sans text-teal-slate">
            <span>• Sàn London đi ngang 4.400 USD/tấn</span>
            <span className="text-right text-deep-forest font-medium">Cung cầu cân bằng niên vụ mới</span>
          </div>
        </div>

        {/* Scenario 3: Bearish */}
        <div className="p-3 rounded-xl bg-white border border-slate-border shadow-card-subtle space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-xs text-deep-forest flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-primary-slate" />
              3. KỊCH BẢN HẠ NHIỆT (CORRECTION -8%)
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-light text-teal-slate font-mono text-xs font-bold border border-slate-border">
              ~147.200 đ/kg
            </span>
          </div>
          <div className="grid grid-cols-2 text-[10.5px] font-sans text-teal-slate">
            <span>• Sàn London điều chỉnh về 4.048 USD/tấn</span>
            <span className="text-right text-primary-slate font-medium">Quán tính Lag1 đỡ giá không rơi tự do</span>
          </div>
        </div>
      </div>

      {/* Decision Guidance Card */}
      <div className="p-3 rounded-xl bg-ivory-surface border border-slate-border flex items-center gap-2.5 shadow-card-subtle">
        <Compass className="w-5 h-5 text-deep-forest shrink-0" />
        <div className="leading-snug">
          <span className="text-deep-forest font-serif font-bold text-xs block">Khuyến nghị chiến lược phòng ngừa rủi ro:</span>
          <span className="font-sans text-[11px] text-teal-slate">
            Dù London giảm -8%, giá nội địa vẫn neo cao quanh 147k đ/kg nhờ quán tính. Nông dân nên chốt lời từng phần, tránh bán tháo non!
          </span>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <AlertCircle className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Quản trị kịch bản:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          BIÊN ĐỘ DỰ BÁO: 147.200 – 153.200 Đ/KG · AN TOÀN TUYỆT ĐỐI CHO KẾ HOẠCH TÀI CHÍNH
        </span>
      </div>
    </div>
  );
};

export default Spread07Right;
