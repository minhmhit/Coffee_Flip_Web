import React from "react";
import Image from "next/image";
import { Cpu, Compass } from "lucide-react";

export const Spread01Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 01 · CHAPTER 1
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            THỊ XÃ BUÔN HỒ · ĐẮK LẮK
          </span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#f3ded4] mt-1 leading-snug">
          Cốt Truyện: Cuộc Gặp Gỡ Định Mệnh
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Khi thuật toán Khám phá Tri thức (KDD) hội ngộ kinh nghiệm canh tác
          4 năm trên đất đỏ bazan.
        </p>
      </div>

      {/* 2 Characters Cards */}
      <div className="grid grid-cols-2 gap-2">
        {/* Minh Coder Card */}
        <div className="p-2.5 rounded-xl bg-[#281d17]/85 border border-[#4cd7f6]/35 space-y-1">
          <div className="flex items-center gap-1.5 text-[#4cd7f6]">
            <Cpu className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono font-bold text-xs truncate">
              Minh Coder (SGU)
            </span>
          </div>
          <p className="text-[10px] text-[#d3c5ac] leading-snug line-clamp-3">
            SV IT năm cuối, đối mặt mùa đông công nghệ. Có rẫy 3ha Cư M&apos;gar:
            Về quê làm Data Farmer?
          </p>
          <span className="inline-block text-[9px] font-mono text-[#4cd7f6] bg-[#4cd7f6]/10 px-2 py-0.5 rounded font-medium">
            Vũ khí: Python · KDD · OLS
          </span>
        </div>

        {/* Bảy Lực Điền Card */}
        <div className="p-2.5 rounded-xl bg-[#281d17]/85 border border-amber-400/35 space-y-1">
          <div className="flex items-center gap-1.5 text-amber-400">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono font-bold text-xs truncate">
              Bảy Lực Điền
            </span>
          </div>
          <p className="text-[10px] text-[#d3c5ac] leading-snug line-clamp-3">
            4 năm bám rẫy bazan, trúng đỉnh 170k đ/kg: Mua xe, xây biệt phủ cưới
            vợ hay vay nợ tái canh?
          </p>
          <span className="inline-block text-[9px] font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded font-medium">
            Vũ khí: Thổ nhưỡng thực tế
          </span>
        </div>
      </div>

      {/* Timeseries Figure Preview - Enlarged & Crisp */}
      <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
        <Image
          src="/images/fig01_timeseries_overview.png"
          alt="Tổng quan 153 Tháng Giá Cà Phê Tây Nguyên (2014-2026)"
          fill
          className="object-contain p-1"
          priority
        />
      </div>

      {/* 3 Research Missions */}
      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono">
        <div className="p-1.5 rounded-lg bg-black/40 border border-white/5">
          <span className="block text-amber-300 font-bold truncate">1. ĐỊNH LƯỢNG</span>
          <span className="text-[9px] text-[#d3c5ac]">Biến vĩ mô</span>
        </div>
        <div className="p-1.5 rounded-lg bg-black/40 border border-white/5">
          <span className="block text-[#4cd7f6] font-bold truncate">2. DỰ BÁO</span>
          <span className="text-[9px] text-[#d3c5ac]">Cú sốc giá</span>
        </div>
        <div className="p-1.5 rounded-lg bg-black/40 border border-white/5">
          <span className="block text-[#71fdbf] font-bold truncate">3. NHẬN DIỆN</span>
          <span className="text-[9px] text-[#d3c5ac]">Siêu chu kỳ</span>
        </div>
      </div>
    </div>
  );
};

export default Spread01Right;
