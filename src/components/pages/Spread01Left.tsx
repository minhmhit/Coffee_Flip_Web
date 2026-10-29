import React from "react";
import Image from "next/image";
import { PROJECT_INFO } from "@/constants/spreadsData";

export const Spread01Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Top Header Badge */}
      <div className="flex items-center justify-between border-b border-[#606B70]/15 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sage-accent" />
          <span className="font-mono text-xs uppercase tracking-widest text-primary-slate font-bold">
            {PROJECT_INFO.lab} · CHUYÊN BẢN 2026
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30 font-mono text-[10px] font-semibold">
          BÌA LÓT
        </span>
      </div>

      {/* Institutional Crest Banner - Ivory Academic Card */}
      <div className="p-3.5 rounded-xl bg-white border border-slate-border flex items-center gap-3.5 shadow-card-subtle">
        <div className="w-10 h-10 rounded-lg bg-deep-forest text-white flex items-center justify-center font-bold font-serif text-sm shrink-0 shadow-xs">
          SGU
        </div>
        <div className="min-w-0">
          <h4 className="font-serif font-bold text-xs text-deep-forest uppercase tracking-wide leading-snug">
            {PROJECT_INFO.faculty}
          </h4>
          <p className="font-sans text-[11px] text-primary-slate leading-snug mt-0.5">
            Bộ Môn CNTT · Đề Tài Khám Phá Tri Thức &amp; Kinh Tế Lượng
          </p>
        </div>
      </div>

      {/* Epigraph Quote Card - Crisp & Elegant */}
      <div className="p-4 rounded-xl bg-ivory-surface border border-slate-border shadow-card-subtle space-y-2.5">
        <blockquote className="font-serif text-[12.5px] text-teal-slate leading-relaxed italic">
          &ldquo;Dữ liệu lịch sử 12 năm không chỉ tái hiện những biến động khắc
          nghiệt của thị trường nông sản, mà còn là chiếc chìa khóa định lượng
          mở ra kỷ nguyên dự báo chính xác và phát triển sinh kế bền vững cho hạt
          cà phê Việt Nam.&rdquo;
        </blockquote>
        <div className="flex items-center justify-end gap-2 text-[10.5px] font-sans text-primary-slate font-medium">
          <span className="w-6 h-px bg-[#606B70]/30" />
          <span className="italic">Lời Tựa Ban Biên Soạn KDD</span>
        </div>
      </div>

      {/* Featured Cover Inside Artwork */}
      <div className="relative w-full h-[180px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle">
        <Image
          src="/images/cover_inside_intro_template.png"
          alt="Bìa Trong Chuyên Khảo KDD Cà Phê"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 via-transparent to-transparent flex items-end p-3">
          <span className="font-sans text-[11px] text-white font-semibold tracking-wider uppercase">
            LỘ TRÌNH 5 CHẶNG KHOA HỌC DỮ LIỆU
          </span>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2.5 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium shrink-0 whitespace-nowrap">Chặng 1 (Spreads 01 — 05):</span>
        <span className="text-deep-forest font-serif font-bold tracking-wide uppercase leading-snug flex-1">
          TỪ DỮ LIỆU THÔ ĐẾN TRÁI TIM OLS
        </span>
      </div>
    </div>
  );
};

export default Spread01Left;
