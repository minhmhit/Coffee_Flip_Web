import React from "react";
import { Database, Globe2, Fuel, CloudRain, Calendar, DollarSign, Package } from "lucide-react";

export const Spread02Right: React.FC = () => {
  const variables = [
    {
      code: "X1",
      name: "Sàn ICE London Robusta",
      unit: "USD/Tấn",
      role: "Trọng số quyết định số 1 (r = +0.897)",
      icon: Globe2,
      color: "text-[#4cd7f6] border-[#4cd7f6]/30",
    },
    {
      code: "X2",
      name: "Dầu thô Brent Thế giới",
      unit: "USD/Thùng",
      role: "Chi phí vận tải biển & phân bón (r = +0.394)",
      icon: Fuel,
      color: "text-amber-400 border-amber-400/30",
    },
    {
      code: "X3",
      name: "Sản lượng xuất khẩu VN",
      unit: "Nghìn Tấn",
      role: "Cung cầu hàng hóa niên vụ thực tế",
      icon: Package,
      color: "text-[#71fdbf] border-[#71fdbf]/30",
    },
    {
      code: "X4",
      name: "Tỷ giá hối đoái USD/VND",
      unit: "VNĐ/USD",
      role: "Tỷ giá thanh toán thương mại quốc tế",
      icon: DollarSign,
      color: "text-amber-300 border-amber-300/30",
    },
    {
      code: "X5",
      name: "Chu kỳ mùa vụ thu hoạch",
      unit: "Dummy 0/1",
      role: "Tháng 11 — 1: Niên vụ thu hoạch chính",
      icon: Calendar,
      color: "text-[#4cd7f6] border-[#4cd7f6]/30",
    },
    {
      code: "X6",
      name: "Lượng mưa Tây Nguyên",
      unit: "mm/Tháng",
      role: "Tác động sinh thái & năng suất cây trồng",
      icon: CloudRain,
      color: "text-[#71fdbf] border-[#71fdbf]/30",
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
            GIẢI PHẪU DỮ LIỆU
          </span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#f3ded4] mt-1 leading-snug">
          Data Anatomy: 153 Tháng &amp; 3 Trục Ngoại Sinh
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Bản đồ hội tụ biến số: Quốc tế (London) — Chi phí (Dầu Brent) — Cung cầu nội tại (Tây Nguyên).
        </p>
      </div>

      {/* Target Variable Card (Y) */}
      <div className="p-2.5 rounded-xl bg-gradient-to-r from-[#281d17] to-[#332219] border border-amber-400/40 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-400 text-[#1b110b] flex items-center justify-center font-mono font-bold text-xs shrink-0">
            Y
          </div>
          <div>
            <span className="font-mono text-[10px] text-amber-300 font-bold uppercase block">
              Biến Phụ Thuộc Mục Tiêu
            </span>
            <span className="font-sans font-bold text-xs text-[#f3ded4]">
              Giá Cà Phê Nhân Xô Tây Nguyên (VN_Coffee_Price)
            </span>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded bg-black/40 border border-white/10 font-mono text-[10px] text-amber-400 font-bold">
          30.400 — 170.696 đ/kg
        </span>
      </div>

      {/* 6 Exogenous Variables Grid */}
      <div className="grid grid-cols-2 gap-1.5 flex-1">
        {variables.map((v) => {
          const Icon = v.icon;
          return (
            <div
              key={v.code}
              className="p-2 rounded-lg bg-[#281d17]/85 border border-white/5 flex flex-col justify-between space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-[10px] text-amber-300">
                  {v.code}
                </span>
                <Icon className="w-3 h-3 text-[#d3c5ac]" />
              </div>
              <p className="font-sans font-bold text-[10.5px] text-[#f3ded4] leading-tight truncate">
                {v.name}
              </p>
              <span className="text-[9px] font-mono text-[#d3c5ac] leading-none block truncate">
                {v.role}
              </span>
            </div>
          );
        })}
      </div>

      {/* Train / Test Split & KPI Pill */}
      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono">
        <div className="p-1.5 rounded-lg bg-black/40 border border-white/5">
          <span className="block text-amber-300 font-bold">153 THÁNG</span>
          <span className="text-[9px] text-[#d3c5ac]">0 Missing · 0 Dup</span>
        </div>
        <div className="p-1.5 rounded-lg bg-black/40 border border-white/5">
          <span className="block text-[#71fdbf] font-bold">TRAIN 80%</span>
          <span className="text-[9px] text-[#d3c5ac]">122 Tháng (35k-85k)</span>
        </div>
        <div className="p-1.5 rounded-lg bg-black/40 border border-white/5">
          <span className="block text-[#4cd7f6] font-bold">TEST 20%</span>
          <span className="text-[9px] text-[#d3c5ac]">31 Tháng (90k-170k)</span>
        </div>
      </div>
    </div>
  );
};

export default Spread02Right;
