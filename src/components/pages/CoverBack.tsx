import React from "react";
import Image from "next/image";
import { PROJECT_INFO } from "@/constants/spreadsData";

export const CoverBack: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-7 rounded-lg bg-ivory-base text-teal-slate border-2 border-slate-border shadow-book-dual">
      {/* Corner Accents */}
      <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-primary-slate/40 rounded-tl-xs pointer-events-none" />
      <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-primary-slate/40 rounded-tr-xs pointer-events-none" />
      <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-primary-slate/40 rounded-bl-xs pointer-events-none" />
      <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-primary-slate/40 rounded-br-xs pointer-events-none" />

      {/* Embossed Margin Lines */}
      <div className="absolute inset-4 rounded-xl border border-[#606B70]/20 pointer-events-none" />
      <div className="absolute inset-5 rounded-lg border border-[#606B70]/10 pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 text-center space-y-1.5 pt-2">
        <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30 font-mono text-[10px] tracking-widest uppercase font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-sage-accent" />
          {PROJECT_INFO.faculty} · {PROJECT_INFO.lab}
        </div>
        <h3 className="font-serif font-bold text-base text-deep-forest tracking-wide uppercase">
          Báo Cáo Nghiên Cứu Chuyên Khảo
        </h3>
        <p className="font-sans text-xs text-primary-slate">
          Hệ Thống Phân Tích &amp; Dự Báo Thị Trường Nông Sản Tây Nguyên
        </p>
      </div>

      {/* Center Art & Heartfelt Thanks */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center space-y-3 py-2">
        {/* Artwork Frame */}
        <div className="relative w-48 aspect-[1.34/1] rounded-2xl overflow-hidden shadow-card-subtle p-0.5 border border-slate-border bg-white">
          <div className="w-full h-full rounded-[14px] overflow-hidden relative bg-ivory-surface">
            <Image
              src="/images/cover_back_template.png"
              alt="Thanks for Watching Artwork"
              fill
              className="object-cover object-center filter brightness-100 contrast-100"
              priority
            />
          </div>
        </div>

        <div className="max-w-xs space-y-1.5">
          <h2 className="font-serif font-bold text-base sm:text-lg text-deep-forest tracking-tight leading-tight">
            CHÂN THÀNH CẢM ƠN QUÝ THẦY CÔ &amp; HỘI ĐỒNG
          </h2>
          <p className="font-serif text-xs text-primary-slate italic leading-relaxed px-2">
            &ldquo;Hành trình nghiên cứu khép lại, mở ra những ứng dụng thực tiễn
            bền vững cho ngành cà phê Việt Nam.&rdquo;
          </p>
        </div>
      </div>

      {/* Bottom Section: Mentors, Authors & Credits */}
      <div className="relative z-10 space-y-2 pt-2 border-t border-[#606B70]/15">
        <div className="grid grid-cols-2 gap-2 text-left bg-white border border-slate-border p-2.5 rounded-xl shadow-card-subtle text-xs font-sans">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-primary-slate font-medium">
              Giảng Viên Hướng Dẫn
            </span>
            <span className="font-bold text-deep-forest font-serif block leading-snug">
              {PROJECT_INFO.mentor}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-primary-slate font-medium">
              Sinh Viên Thực Hiện
            </span>
            <span className="font-bold text-deep-forest font-serif block leading-snug">
              {PROJECT_INFO.authors}
            </span>
          </div>
        </div>

        <div className="text-center font-sans text-[10px] text-primary-slate">
          © 2026 DA-SGU KDD RESEARCH LAB · IVORY SLATE ACADEMIC EDITION
        </div>
      </div>
    </div>
  );
};

export default CoverBack;
