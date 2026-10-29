import React from "react";
import { UserCheck, Building2, Landmark, ShieldCheck } from "lucide-react";

export const Spread10Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 10 · CHAPTER 10
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            HÀNH ĐỘNG THỰC TIỄN
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            3 Trụ Cột Sinh Kế: Khuyến Nghị Thực Tiễn
          </h3>
          <span className="text-[9px] font-mono text-primary-slate bg-slate-light px-2 py-0.5 rounded-md border border-slate-border font-medium">
            Data-Driven Strategy
          </span>
        </div>
        <p className="font-sans text-xs text-primary-slate leading-relaxed mt-0.5">
          Chuyển hóa tri thức định lượng thành chiến lược ứng phó cho 3 chủ thể cốt lõi trong chuỗi giá trị cà phê.
        </p>
      </div>

      {/* 3 Pillars Actionable Cards - Crisp White Academic Cards */}
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {/* Pillar 1: Farmers */}
        <div className="p-3 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center gap-2 text-deep-forest">
            <UserCheck className="w-4 h-4 shrink-0 text-deep-forest" />
            <span className="font-serif font-bold text-xs uppercase tracking-wide">
              1. Dành Cho Người Nông Dân Tây Nguyên
            </span>
          </div>
          <ul className="text-[10.5px] font-sans text-teal-slate space-y-1 list-disc list-inside">
            <li>
              <b className="text-deep-forest">Chốt lời rải rác:</b> Không bán non khi London &gt; 3.665$, bán từng phần 20-30% khi giá đạt đỉnh.
            </li>
            <li>
              <b className="text-deep-forest">Cảnh giác bẫy tái canh:</b> Tuyệt đối không chặt phá tiêu/sầu riêng để trồng ồ ạt theo Fomo đỉnh giá.
            </li>
          </ul>
        </div>

        {/* Pillar 2: Exporters */}
        <div className="p-3 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center gap-2 text-deep-forest">
            <Building2 className="w-4 h-4 shrink-0 text-teal-slate" />
            <span className="font-serif font-bold text-xs uppercase tracking-wide">
              2. Dành Cho Doanh Nghiệp Xuất Khẩu
            </span>
          </div>
          <ul className="text-[10.5px] font-sans text-teal-slate space-y-1 list-disc list-inside">
            <li>
              <b className="text-deep-forest">Nghiệp vụ Hedging:</b> Bắt buộc dùng hợp đồng tương lai ICE London để khóa biên lợi nhuận thu mua.
            </li>
            <li>
              <b className="text-deep-forest">Cố định cước vận tải:</b> Ký hợp đồng logistics dài hạn khi giá dầu Brent dao động quanh 75-80 USD.
            </li>
          </ul>
        </div>

        {/* Pillar 3: Government */}
        <div className="p-3 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center gap-2 text-deep-forest">
            <Landmark className="w-4 h-4 shrink-0 text-sage-accent" />
            <span className="font-serif font-bold text-xs uppercase tracking-wide">
              3. Dành Cho Cơ Quan Quản Lý &amp; Nhà Nước
            </span>
          </div>
          <ul className="text-[10.5px] font-sans text-teal-slate space-y-1 list-disc list-inside">
            <li>
              <b className="text-deep-forest">Hệ thống Cảnh báo sớm:</b> Xây dựng dashboard KDD cảnh báo rủi ro chu kỳ theo thời gian thực.
            </li>
            <li>
              <b className="text-deep-forest">Kho ngoại quan đạt chuẩn:</b> Hỗ trợ hệ thống kho trữ bảo quản chất lượng cao để chủ động nguồn cung.
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <ShieldCheck className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Sứ mệnh nghiên cứu:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          DỮ LIỆU ĐỊNH HÌNH LẠI SINH KẾ &amp; BẢO VỆ NÔNG DÂN VIỆT NAM BỀN VỮNG
        </span>
      </div>
    </div>
  );
};

export default Spread10Left;
