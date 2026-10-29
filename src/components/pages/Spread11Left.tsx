import React from "react";
import { PROJECT_INFO } from "@/constants/spreadsData";
import { Heart, Award, GraduationCap, Quote } from "lucide-react";

export const Spread11Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-3 py-1 text-center">
      {/* Chapter Title Badge */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono text-[10px] tracking-widest uppercase font-semibold border border-sage-accent/30">
          <GraduationCap className="w-3.5 h-3.5 text-deep-forest" />
          KHOA CNTT · ĐẠI HỌC SÀI GÒN (SGU)
        </div>
        <h3 className="font-serif font-bold text-xl text-deep-forest mt-1.5 uppercase tracking-wide">
          Lời Tri Ân &amp; Lời Kết
        </h3>
      </div>

      {/* Philosophical Epigraph Box - Elegant Academic Surface */}
      <div className="p-5 rounded-2xl bg-ivory-surface border border-slate-border shadow-card-subtle relative my-auto space-y-3">
        <Quote className="w-8 h-8 text-sage-accent mx-auto" />
        <blockquote className="font-serif text-sm sm:text-base text-deep-forest italic leading-relaxed px-3">
          &ldquo;Dữ liệu không chỉ dự báo giá cả; Dữ liệu bảo vệ giọt mồ hôi trên đất đỏ bazan và định hình sinh kế bền vững cho hàng triệu nông hộ Việt Nam.&rdquo;
        </blockquote>
        <div className="w-16 h-0.5 bg-sage-accent/40 mx-auto" />
      </div>

      {/* Heartfelt Acknowledgments - Crisp White Card */}
      <div className="p-3.5 rounded-xl bg-white border border-slate-border space-y-2.5 text-left font-sans text-[11px] leading-relaxed text-teal-slate shadow-card-subtle">
        <p className="flex items-start gap-2">
          <Award className="w-4 h-4 text-deep-forest shrink-0 mt-0.5" />
          <span>
            Nhóm nghiên cứu xin bày tỏ lòng biết ơn sâu sắc nhất đến <b>{PROJECT_INFO.mentor}</b> đã tận tình định hướng phương pháp luận khoa học, dẫn dắt chúng em vượt qua những nút thắt kinh tế lượng hóc búa nhất.
          </span>
        </p>
        <p className="flex items-start gap-2">
          <Heart className="w-4 h-4 text-alert-rose shrink-0 mt-0.5" />
          <span>
            Trân trọng cảm ơn Quý Thầy/Cô Bộ môn Phân tích Dữ liệu - Khoa CNTT - Trường Đại học Sài Gòn đã truyền trao ngọn lửa đam mê khám phá tri thức thực tiễn!
          </span>
        </p>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium shrink-0 whitespace-nowrap">Báo cáo chuyên khảo:</span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          DA-SGU KDD RESEARCH LAB · HOÀN THÀNH 100% SỨ MỆNH
        </span>
      </div>
    </div>
  );
};

export default Spread11Left;
