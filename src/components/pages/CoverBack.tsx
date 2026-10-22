import React from "react";
import Image from "next/image";
import { PROJECT_INFO } from "@/constants/spreadsData";

export const CoverBack: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-7 rounded-lg bg-gradient-to-br from-[#26160d] via-[#1a0f09] to-[#0f0805] text-[#fff8f5] border-2 border-amber-400/30 shadow-[0_28px_70px_rgba(24,14,8,0.5)]">
      {/* Corner Accents */}
      <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-amber-400/60 rounded-tl-sm pointer-events-none" />
      <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-amber-400/60 rounded-tr-sm pointer-events-none" />
      <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-amber-400/60 rounded-bl-sm pointer-events-none" />
      <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-amber-400/60 rounded-br-sm pointer-events-none" />

      {/* Outer & Inner Embossed Margin Lines */}
      <div className="absolute inset-4 rounded-xl border border-amber-400/20 pointer-events-none" />
      <div className="absolute inset-5 rounded-lg border border-amber-400/10 pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 text-center space-y-1 pt-2">
        <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-400/15 text-amber-300 font-mono text-[10px] tracking-widest uppercase font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          {PROJECT_INFO.faculty} · {PROJECT_INFO.lab}
        </div>
        <h3 className="font-sans font-bold text-base text-[#f3ded4] tracking-wide uppercase">
          Báo Cáo Nghiên Cứu Chuyên Khảo
        </h3>
        <p className="font-mono text-[10px] text-[#d3c5ac]">
          Hệ Thống Phân Tích & Dự Báo Thị Trường Nông Sản Tây Nguyên
        </p>
      </div>

      {/* Center Art & Heartfelt Thanks */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center space-y-3 py-2">
        {/* Soft Vignetted Artwork Frame */}
        <div className="relative w-48 aspect-[1.34/1] rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.6)] p-0.5 bg-gradient-to-b from-amber-400/40 via-[#332219]/20 to-transparent">
          <div className="w-full h-full rounded-[14px] overflow-hidden relative bg-[#120b07]">
            <Image
              src="/images/cover_back_template.png"
              alt="Thanks for Watching Artwork"
              fill
              className="object-cover object-center filter brightness-95 contrast-105"
              priority
            />
          </div>
        </div>

        <div className="max-w-xs space-y-1">
          <h2 className="font-sans font-extrabold text-base sm:text-lg text-amber-300 tracking-tight leading-tight drop-shadow-sm">
            CHÂN THÀNH CẢM ƠN QUÝ THẦY CÔ &amp; HỘI ĐỒNG
          </h2>
          <p className="font-body text-xs text-[#d3c5ac] italic leading-relaxed px-2">
            &ldquo;Hành trình nghiên cứu khép lại, mở ra những ứng dụng thực tiễn
            bền vững cho ngành cà phê Việt Nam.&rdquo;
          </p>
        </div>
      </div>

      {/* Bottom Section: Mentors, Authors & Credits */}
      <div className="relative z-10 space-y-2 pt-2 border-t border-white/10">
        <div className="grid grid-cols-2 gap-2 text-left bg-white/5 p-2 rounded-xl backdrop-blur-sm text-xs font-mono">
          <div>
            <span className="block text-[9px] uppercase tracking-wider text-[#d3c5ac]/70">
              Giảng Viên Hướng Dẫn
            </span>
            <span className="font-bold text-[#f3ded4] truncate">
              {PROJECT_INFO.mentor}
            </span>
          </div>
          <div>
            <span className="block text-[9px] uppercase tracking-wider text-[#d3c5ac]/70">
              Sinh Viên Thực Hiện
            </span>
            <span className="font-bold text-[#f3ded4] truncate">
              {PROJECT_INFO.authors}
            </span>
          </div>
        </div>

        <div className="text-center font-mono text-[9px] text-[#d3c5ac]/60">
          © 2026 DA-SGU KDD RESEARCH LAB · SUNLIT HARVEST EDITION
        </div>
      </div>
    </div>
  );
};

export default CoverBack;
