import React from "react";
import Image from "next/image";
import { PROJECT_INFO } from "@/constants/spreadsData";

export const Spread01Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2.5">
      {/* Top Header Badge */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-widest text-amber-300 font-bold">
            {PROJECT_INFO.lab} · CHUYÊN BẢN 2026
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 font-mono text-[10px] font-semibold">
          BÌA LÓT
        </span>
      </div>

      {/* Institutional Crest Banner */}
      <div className="p-3 rounded-xl bg-[#281d17]/90 border border-amber-400/25 flex items-center gap-3 shadow-md">
        <div className="w-10 h-10 rounded-lg bg-amber-400 text-[#1b110b] flex items-center justify-center font-bold font-mono text-sm shrink-0 shadow-sm">
          SGU
        </div>
        <div className="min-w-0">
          <h4 className="font-sans font-bold text-xs text-[#f3ded4] uppercase tracking-wide truncate">
            {PROJECT_INFO.faculty}
          </h4>
          <p className="font-mono text-[10px] text-[#d3c5ac] truncate">
            Bộ Môn CNTT · Đề Tài Khám Phá Tri Thức &amp; Kinh Tế Lượng
          </p>
        </div>
      </div>

      {/* Epigraph Quote Card */}
      <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#332219]/90 to-[#1f140e]/90 border border-amber-400/30 shadow-md space-y-2">
        <blockquote className="font-body text-xs text-[#f3ded4] leading-relaxed italic font-light">
          &ldquo;Dữ liệu lịch sử 12 năm không chỉ tái hiện những biến động khắc
          nghiệt của thị trường nông sản, mà còn là chiếc chìa khóa định lượng
          mở ra kỷ nguyên dự báo chính xác và phát triển sinh kế bền vững cho hạt
          cà phê Việt Nam.&rdquo;
        </blockquote>
        <div className="flex items-center justify-end gap-2 text-[10px] font-mono text-amber-300 font-medium">
          <span className="w-6 h-px bg-amber-400/40" />
          <span>Lời Tựa Ban Biên Soạn KDD</span>
        </div>
      </div>

      {/* Featured Cover Inside Artwork */}
      <div className="relative w-full h-[180px] rounded-xl overflow-hidden border border-amber-400/30 bg-black/40 shadow-md">
        <Image
          src="/images/cover_inside_intro_template.png"
          alt="Bìa Trong Chuyên Khảo KDD Cà Phê"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5">
          <span className="font-mono text-[10px] text-amber-300 font-semibold tracking-wider">
            LỘ TRÌNH 5 CHẶNG KHOA HỌC DỮ LIỆU
          </span>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-[#332721]/80 border border-white/5 flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#d3c5ac]">Chặng 1 (Spreads 01 — 05):</span>
        <span className="text-amber-400 font-bold uppercase">
          TỪ DỮ LIỆU THÔ ĐẾN TRÁI TIM OLS
        </span>
      </div>
    </div>
  );
};

export default Spread01Left;
