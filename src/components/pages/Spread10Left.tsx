import React from "react";
import { UserCheck, Building2, Landmark, ShieldCheck } from "lucide-react";

export const Spread10Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 10 · CHAPTER 10
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            HÀNH ĐỘNG THỰC TIỄN
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            3 Trụ Cột Sinh Kế: Khuyến Nghị Thực Tiễn
          </h3>
          <span className="text-[9px] font-mono text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20 font-bold">
            Data-Driven Strategy
          </span>
        </div>
        <p className="text-xs text-[#d3c5ac] leading-relaxed mt-1">
          Chuyển hóa tri thức định lượng thành chiến lược ứng phó cho 3 chủ thể cốt lõi trong chuỗi giá trị cà phê.
        </p>
      </div>

      {/* 3 Pillars Actionable Cards */}
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {/* Pillar 1: Farmers */}
        <div className="p-3 rounded-xl bg-[#281d17]/90 border border-amber-400/35 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-amber-300">
            <UserCheck className="w-4 h-4 shrink-0 text-amber-400" />
            <span className="font-mono font-bold text-xs uppercase tracking-wide">
              1. Dành Cho Người Nông Dân Tây Nguyên
            </span>
          </div>
          <ul className="text-[10px] font-mono text-[#d3c5ac] space-y-1 list-disc list-inside">
            <li>
              <b>Chốt lời rải rác:</b> Không bán non khi London &gt; 3.665$, bán từng phần 20-30% khi giá đạt đỉnh.
            </li>
            <li>
              <b>Cảnh giác bẫy tái canh:</b> Tuyệt đối không chặt phá tiêu/sầu riêng để trồng ồ ạt theo Fomo đỉnh giá.
            </li>
          </ul>
        </div>

        {/* Pillar 2: Exporters */}
        <div className="p-3 rounded-xl bg-[#281d17]/90 border border-[#4cd7f6]/35 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-[#4cd7f6]">
            <Building2 className="w-4 h-4 shrink-0 text-[#4cd7f6]" />
            <span className="font-mono font-bold text-xs uppercase tracking-wide">
              2. Dành Cho Doanh Nghiệp Xuất Khẩu
            </span>
          </div>
          <ul className="text-[10px] font-mono text-[#d3c5ac] space-y-1 list-disc list-inside">
            <li>
              <b>Nghiệp vụ Hedging:</b> Bắt buộc dùng hợp đồng tương lai ICE London để khóa biên lợi nhuận thu mua.
            </li>
            <li>
              <b>Cố định cước vận tải:</b> Ký hợp đồng logistics dài hạn khi giá dầu Brent dao động quanh 75-80 USD.
            </li>
          </ul>
        </div>

        {/* Pillar 3: Government */}
        <div className="p-3 rounded-xl bg-[#281d17]/90 border border-[#71fdbf]/35 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-[#71fdbf]">
            <Landmark className="w-4 h-4 shrink-0 text-[#71fdbf]" />
            <span className="font-mono font-bold text-xs uppercase tracking-wide">
              3. Dành Cho Cơ Quan Quản Lý &amp; Nhà Nước
            </span>
          </div>
          <ul className="text-[10px] font-mono text-[#d3c5ac] space-y-1 list-disc list-inside">
            <li>
              <b>Hệ thống Cảnh báo sớm:</b> Xây dựng dashboard KDD cảnh báo rủi ro chu kỳ theo thời gian thực.
            </li>
            <li>
              <b>Kho ngoại quan đạt chuẩn:</b> Hỗ trợ hệ thống kho trữ bảo quản chất lượng cao để chủ động nguồn cung.
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#71fdbf]" />
          Sứ mệnh nghiên cứu:
        </span>
        <span className="text-amber-300 font-bold truncate">
          DỮ LIỆU ĐỊNH HÌNH LẠI SINH KẾ &amp; BẢO VỆ NÔNG DÂN VIỆT NAM BỀN VỮNG
        </span>
      </div>
    </div>
  );
};

export default Spread10Left;
