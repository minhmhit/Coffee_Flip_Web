import React from "react";
import Image from "next/image";
import { Cpu, Compass } from "lucide-react";

export const Spread01Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 01 · CHAPTER 1
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            THỊ XÃ BUÔN HỒ · ĐẮK LẮK
          </span>
        </div>
        <h3 className="font-serif font-bold text-lg text-deep-forest mt-1.5 leading-snug">
          Cốt Truyện: Cuộc Gặp Gỡ Định Mệnh
        </h3>
        <p className="font-sans text-xs text-primary-slate italic leading-relaxed mt-0.5">
          Khi thuật toán Khám phá Tri thức (KDD) hội ngộ kinh nghiệm canh tác 4 năm trên đất đỏ bazan.
        </p>
      </div>

      {/* 2 Characters Cards - Crisp White Cards with Slate Border */}
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        {/* Minh Coder Card */}
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle space-y-1">
          <div className="flex items-center gap-1.5 text-deep-forest">
            <Cpu className="w-3.5 h-3.5 shrink-0 text-teal-slate" />
            <span className="font-serif font-bold text-xs truncate">Minh Coder (SGU)</span>
          </div>
          <p className="font-sans text-teal-slate text-[10px] leading-snug line-clamp-2">
            Mùa đông IT, có 3ha rẫy Cư M&apos;gar: Về quê làm Data Farmer?
          </p>
          <span className="inline-block text-[9px] font-mono text-primary-slate bg-slate-light border border-[#606B70]/15 px-1.5 py-0.5 rounded">
            Vũ khí: Python · KDD · OLS
          </span>
        </div>

        {/* Bảy Lực Điền Card */}
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle space-y-1">
          <div className="flex items-center gap-1.5 text-deep-forest">
            <Compass className="w-3.5 h-3.5 shrink-0 text-sage-accent" />
            <span className="font-serif font-bold text-xs truncate">Bảy Lực Điền</span>
          </div>
          <p className="font-sans text-teal-slate text-[10px] leading-snug line-clamp-2">
            Trúng đỉnh 170k đ/kg: Mua xe, xây nhà hay vay nợ tái canh?
          </p>
          <span className="inline-block text-[9px] font-mono text-deep-forest bg-sage-light border border-sage-accent/30 px-1.5 py-0.5 rounded font-medium">
            Vũ khí: Thổ nhưỡng thực tế
          </span>
        </div>
      </div>

      {/* Timeseries Figure */}
      <div className="relative w-full h-[300px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
        <Image
          src="/images/fig01_timeseries_overview.png"
          alt="Tổng quan 153 Tháng Giá Cà Phê Tây Nguyên (2014-2026)"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* 3 Research Missions - Editorial Pill Grid */}
      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-sans">
        <div className="p-1.5 rounded-lg bg-white border border-slate-border shadow-card-subtle flex items-center justify-center gap-1">
          <span className="text-deep-forest font-bold">1. ĐỊNH LƯỢNG:</span>
          <span className="text-teal-slate">Biến vĩ mô</span>
        </div>
        <div className="p-1.5 rounded-lg bg-white border border-slate-border shadow-card-subtle flex items-center justify-center gap-1">
          <span className="text-deep-forest font-bold">2. DỰ BÁO:</span>
          <span className="text-teal-slate">Cú sốc giá</span>
        </div>
        <div className="p-1.5 rounded-lg bg-white border border-slate-border shadow-card-subtle flex items-center justify-center gap-1">
          <span className="text-deep-forest font-bold">3. NHẬN DIỆN:</span>
          <span className="text-teal-slate">Siêu chu kỳ</span>
        </div>
      </div>
    </div>
  );
};

export default Spread01Right;
