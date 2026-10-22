import React from "react";
import Image from "next/image";
import { PROJECT_INFO } from "@/constants/spreadsData";
import { Heart, Award, GraduationCap, Quote } from "lucide-react";

export const Spread11Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-3 py-2 text-center">
      {/* Chapter Title Badge */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-400/15 text-amber-300 font-mono text-[10px] tracking-widest uppercase font-semibold border border-amber-400/30">
          <GraduationCap className="w-3.5 h-3.5" />
          KHOA CNTT · ĐẠI HỌC SÀI GÒN (SGU)
        </div>
        <h3 className="font-sans font-extrabold text-lg text-amber-300 mt-2 uppercase tracking-wide">
          Lời Tri Ân &amp; Lời Kết
        </h3>
      </div>

      {/* Philosophical Epigraph Box */}
      <div className="p-4 rounded-2xl bg-gradient-to-b from-[#281d17] via-[#1f1510] to-[#140c08] border border-amber-400/40 shadow-xl relative my-auto space-y-3">
        <Quote className="w-8 h-8 text-amber-400/30 mx-auto" />
        <blockquote className="font-body text-sm sm:text-base text-[#fff1ea] italic leading-relaxed px-3">
          &ldquo;Dữ liệu không chỉ dự báo giá cả; Dữ liệu bảo vệ giọt mồ hôi trên đất đỏ bazan và định hình sinh kế bền vững cho hàng triệu nông hộ Việt Nam.&rdquo;
        </blockquote>
        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto" />
      </div>

      {/* Heartfelt Acknowledgments */}
      <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2 text-left font-mono text-[10.5px] leading-relaxed text-[#d3c5ac]">
        <p className="flex items-start gap-2">
          <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            Nhóm nghiên cứu xin bày tỏ lòng biết ơn sâu sắc nhất đến <b>{PROJECT_INFO.mentor}</b> đã tận tình định hướng phương pháp luận khoa học, dẫn dắt chúng em vượt qua những nút thắt kinh tế lượng hóc búa nhất.
          </span>
        </p>
        <p className="flex items-start gap-2">
          <Heart className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>
            Trân trọng cảm ơn Quý Thầy/Cô Bộ môn Phân tích Dữ liệu - Khoa CNTT - Trường Đại học Sài Gòn đã truyền trao ngọn lửa đam mê khám phá tri thức thực tiễn!
          </span>
        </p>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac]">Báo cáo chuyên khảo:</span>
        <span className="text-amber-300 font-bold truncate">
          DA-SGU KDD RESEARCH LAB · HOÀN THÀNH 100% SỨ MỆNH
        </span>
      </div>
    </div>
  );
};

export default Spread11Left;
