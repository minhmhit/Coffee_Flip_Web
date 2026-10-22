import React from "react";
import { TrendingUp, Minus, TrendingDown, AlertCircle, Compass } from "lucide-react";

export const Spread07Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 07 · CHAPTER 7
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            STRESS TESTING KỊCH BẢN
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            Tháng 10/2026: 3 Kịch Bản Tương Lai
          </h3>
          <span className="text-[9px] font-mono text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
            Mốc cơ sở: 110.000 đ/kg · London 4.400$
          </span>
        </div>
        <p className="text-xs text-[#d3c5ac] leading-relaxed mt-1">
          Ứng dụng phương trình hồi quy vàng OLS mô phỏng 3 kịch bản biến động thị trường thế giới cho niên vụ mới.
        </p>
      </div>

      {/* 3 Interactive Scenario Cards - Big & Striking */}
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {/* Scenario 1: Bullish */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-rose-950/40 via-red-900/20 to-black/40 border border-rose-500/40 shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-rose-300 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-rose-400" />
              1. KỊCH BẢN TĂNG NÓNG (BULLISH +10%)
            </span>
            <span className="px-2 py-0.5 rounded bg-rose-500/30 text-rose-200 font-mono text-xs font-bold border border-rose-500/40">
              ~153.200 đ/kg
            </span>
          </div>
          <div className="grid grid-cols-2 text-[10px] font-mono text-[#d3c5ac]">
            <span>• Giả định London vọt lên 4.840 USD/tấn</span>
            <span className="text-right text-rose-300">Khủng hoảng nguồn cung tiếp diễn</span>
          </div>
        </div>

        {/* Scenario 2: Baseline */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-950/40 via-green-900/20 to-black/40 border border-emerald-500/40 shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <Minus className="w-4 h-4 text-emerald-400" />
              2. KỊCH BẢN CƠ SỞ (BASELINE ỔN ĐỊNH)
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/30 text-emerald-200 font-mono text-xs font-bold border border-emerald-500/40">
              ~151.400 đ/kg
            </span>
          </div>
          <div className="grid grid-cols-2 text-[10px] font-mono text-[#d3c5ac]">
            <span>• Sàn London đi ngang 4.400 USD/tấn</span>
            <span className="text-right text-emerald-300">Cung cầu cân bằng niên vụ mới</span>
          </div>
        </div>

        {/* Scenario 3: Bearish */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-blue-950/40 via-cyan-900/20 to-black/40 border border-cyan-500/40 shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-cyan-300 flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-cyan-400" />
              3. KỊCH BẢN HẠ NHIỆT (CORRECTION -8%)
            </span>
            <span className="px-2 py-0.5 rounded bg-cyan-500/30 text-cyan-200 font-mono text-xs font-bold border border-cyan-500/40">
              ~147.200 đ/kg
            </span>
          </div>
          <div className="grid grid-cols-2 text-[10px] font-mono text-[#d3c5ac]">
            <span>• Sàn London điều chỉnh về 4.048 USD/tấn</span>
            <span className="text-right text-cyan-300">Quán tính Lag1 đỡ giá không rơi tự do</span>
          </div>
        </div>
      </div>

      {/* Decision Guidance Card */}
      <div className="p-2 rounded-xl bg-[#281d17]/90 border border-amber-400/30 flex items-center gap-2.5 text-[10px] font-mono">
        <Compass className="w-5 h-5 text-amber-400 shrink-0" />
        <div className="leading-snug">
          <span className="text-amber-300 font-bold block">Khuyến nghị chiến lược phòng ngừa rủi ro:</span>
          <span className="text-[#d3c5ac]">
            Dù London giảm -8%, giá nội địa vẫn neo cao quanh 147k đ/kg nhờ quán tính. Nông dân nên chốt lời từng phần, tránh bán tháo non!
          </span>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
          Quản trị kịch bản:
        </span>
        <span className="text-amber-300 font-bold truncate">
          BIÊN ĐỘ DỰ BÁO: 147.200 – 153.200 Đ/KG · AN TOÀN TUYỆT ĐỐI CHO KẾ HOẠCH TÀI CHÍNH
        </span>
      </div>
    </div>
  );
};

export default Spread07Right;
