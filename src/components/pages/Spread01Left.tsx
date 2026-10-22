import React from "react";
import Image from "next/image";
import { Cpu, Compass } from "lucide-react";

export const Spread01Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-3">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            BỐI CẢNH NGHIÊN CỨU
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            THỊ XÃ BUÔN HỒ · ĐẮK LẮK
          </span>
        </div>
        <h3 className="font-sans font-bold text-xl text-[#f3ded4] mt-1.5 leading-snug">
          Cuộc Gặp Gỡ Định Mệnh Tại Buôn Hồ
        </h3>
        <p className="text-xs text-[#d3c5ac] mt-1 leading-relaxed">
          Khi thuật toán Khai phá Tri thức (KDD) hội ngộ cùng 4 năm kinh nghiệm
          thổ nhưỡng trên đất đỏ bazan.
        </p>
      </div>

      {/* 2 Characters Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* Minh Coder Card */}
        <div className="p-3 rounded-xl bg-[#281d17]/85 border border-[#4cd7f6]/35 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[#4cd7f6]">
            <Cpu className="w-4 h-4 shrink-0" />
            <span className="font-mono font-bold text-xs truncate">
              Minh Coder (SGU)
            </span>
          </div>
          <p className="text-[11px] text-[#d3c5ac] leading-snug line-clamp-3">
            SV IT năm cuối, đối mặt mùa đông công nghệ. Thừa kế 3ha rẫy Cư
            M&apos;gar: Bỏ phố về quê làm Data Farmer?
          </p>
          <span className="inline-block text-[9px] font-mono text-[#4cd7f6] bg-[#4cd7f6]/10 px-2 py-0.5 rounded font-medium">
            Vũ khí: Python · KDD · OLS
          </span>
        </div>

        {/* Bảy Lực Điền Card */}
        <div className="p-3 rounded-xl bg-[#281d17]/85 border border-amber-400/35 space-y-1.5">
          <div className="flex items-center gap-1.5 text-amber-400">
            <Compass className="w-4 h-4 shrink-0" />
            <span className="font-mono font-bold text-xs truncate">
              Bảy Lực Điền
            </span>
          </div>
          <p className="text-[11px] text-[#d3c5ac] leading-snug line-clamp-3">
            4 năm bám rẫy bazan, trúng đợt sốt giá 170.000 đ/kg: Mua xe biệt
            thự cưới vợ hay tất tay vay nợ mua thêm đất?
          </p>
          <span className="inline-block text-[9px] font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded font-medium">
            Vũ khí: Kinh nghiệm thực tế
          </span>
        </div>
      </div>

      {/* Timeseries Figure Preview - Enlarged to fill space */}
      <div className="relative w-full h-[270px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
        <Image
          src="/images/fig01_timeseries_overview.png"
          alt="Tổng quan 153 Tháng Giá Cà Phê Tây Nguyên (2014-2026)"
          fill
          className="object-contain p-1"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2.5 rounded-lg bg-[#332721]/80 border border-white/5 flex items-center justify-between text-[11px] font-mono">
        <span className="text-[#d3c5ac]">Chuỗi dữ liệu lịch sử:</span>
        <span className="text-amber-400 font-bold">
          01/2014 — 09/2026 (153 Tháng)
        </span>
      </div>
    </div>
  );
};

export default Spread01Left;
