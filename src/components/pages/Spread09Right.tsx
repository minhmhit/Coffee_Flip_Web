import React from "react";
import { Terminal } from "lucide-react";

export const Spread09Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 09 · CHAPTER 9
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            RULES OF THE GAME
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            5 Bộ Luật Kinh Doanh Thực Chiến (IF-THEN)
          </h3>
          <span className="text-[9px] font-mono text-primary-slate bg-slate-light px-2 py-0.5 rounded-md border border-slate-border font-medium">
            Trích xuất từ CART Tree
          </span>
        </div>
        <p className="font-sans text-xs text-primary-slate leading-relaxed mt-0.5">
          Chuyển hóa cấu trúc cây phân nhánh thành các quy tắc thực thi giao dịch tài chính và sinh kế cho nông hộ.
        </p>
      </div>

      {/* 5 IF-THEN Rule Cards - Crisp White Academic Cards */}
      <div className="space-y-1.5 flex-1 flex flex-col justify-center">
        {/* Rule 1: Supercycle */}
        <div className="p-2 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-serif font-bold text-deep-forest uppercase tracking-wide">
              LUẬT 1: SIÊU CHU KỲ BÙNG NỔ
            </span>
            <span className="px-1.5 py-0.5 rounded bg-sage-light text-deep-forest border border-sage-accent/30 font-mono text-[8.5px] font-bold">
              ĐỘ TIN CẬY 100%
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-ivory-surface border border-slate-border font-mono text-[9.5px] text-teal-slate">
            IF London &gt; 3.665 USD/tấn &rarr; THEN Cụm 3: Siêu chu kỳ (Đỉnh giá lịch sử)
          </div>
        </div>

        {/* Rule 2: Stability */}
        <div className="p-2 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-serif font-bold text-deep-forest uppercase tracking-wide">
              LUẬT 2: THỊ TRƯỜNG BÌNH ỔN CAO
            </span>
            <span className="px-1.5 py-0.5 rounded bg-slate-light text-teal-slate border border-slate-border font-mono text-[8.5px] font-bold">
              ĐỘ TIN CẬY 95.5%
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-ivory-surface border border-slate-border font-mono text-[9.5px] text-teal-slate">
            IF London in [2.800 – 3.665] AND Lag1 &gt; 70.000 &rarr; THEN Cụm 2: Bình ổn lành mạnh
          </div>
        </div>

        {/* Rule 3: Depression */}
        <div className="p-2 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-serif font-bold text-deep-forest uppercase tracking-wide">
              LUẬT 3: VÙNG ĐÁY TRẦM LẮNG
            </span>
            <span className="px-1.5 py-0.5 rounded bg-slate-light text-teal-slate border border-slate-border font-mono text-[8.5px] font-bold">
              ĐỘ TIN CẬY 100%
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-ivory-surface border border-slate-border font-mono text-[9.5px] text-teal-slate">
            IF London &le; 2.150 USD/tấn &rarr; THEN Cụm 1: Đáy chu kỳ (Được mùa mất giá)
          </div>
        </div>

        {/* Rule 4: Rebound */}
        <div className="p-2 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-serif font-bold text-deep-forest uppercase tracking-wide">
              LUẬT 4: CÚ BẬT PHỤC HỒI
            </span>
            <span className="px-1.5 py-0.5 rounded bg-sage-light text-deep-forest border border-sage-accent/30 font-mono text-[8.5px] font-bold">
              ĐỘ TIN CẬY 91.2%
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-ivory-surface border border-slate-border font-mono text-[9.5px] text-teal-slate">
            IF London in [2.150 – 2.800] AND Dầu Brent &gt; 78$ &rarr; THEN Chớm phục hồi
          </div>
        </div>

        {/* Rule 5: Safe Exit */}
        <div className="p-2 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-serif font-bold text-deep-forest uppercase tracking-wide">
              LUẬT 5: THOÁT HÀNG AN TOÀN
            </span>
            <span className="px-1.5 py-0.5 rounded bg-alert-rose/10 text-alert-rose border border-alert-rose/25 font-mono text-[8.5px] font-bold">
              CHIẾN LƯỢC BÁN
            </span>
          </div>
          <div className="p-1.5 rounded-lg bg-ivory-surface border border-slate-border font-mono text-[9.5px] text-teal-slate">
            IF Lag1 &gt; 120.000 AND London rớt dưới 3.000$ &rarr; THEN Canh bán chốt lời ngay
          </div>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <Terminal className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Điểm kích hoạt:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          MỐC 3.665 USD/TẤN Ở LONDON CHÍNH LÀ NGƯỠNG KÍCH HOẠT SIÊU CHU KỲ NỘI ĐỊA!
        </span>
      </div>
    </div>
  );
};

export default Spread09Right;
