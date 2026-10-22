import React from "react";
import { Sparkles, Terminal, ShieldAlert } from "lucide-react";

export const Spread09Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 09 · CHAPTER 9
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            RULES OF THE GAME
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            5 Bộ Luật Kinh Doanh Thực Chiến (IF-THEN)
          </h3>
          <span className="text-[9px] font-mono text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20 font-bold">
            Trích xuất từ CART Tree
          </span>
        </div>
        <p className="text-xs text-[#d3c5ac] leading-relaxed mt-1">
          Chuyển hóa cấu trúc cây phân nhánh thành các quy tắc thực thi giao dịch tài chính và sinh kế cho nông hộ.
        </p>
      </div>

      {/* 5 IF-THEN Rule Cards */}
      <div className="space-y-1.5 flex-1 flex flex-col justify-center">
        {/* Rule 1: Supercycle */}
        <div className="p-2.5 rounded-xl bg-gradient-to-r from-rose-950/40 via-red-900/20 to-black/50 border border-rose-500/40 space-y-0.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-rose-300">
              LUẬT 1: SIÊU CHU KỲ BÙNG NỔ
            </span>
            <span className="px-1.5 py-0.5 rounded bg-rose-500/30 text-rose-200 font-mono text-[9px] font-bold">
              ĐỘ TIN CẬY 100%
            </span>
          </div>
          <div className="p-1 rounded bg-black/60 font-mono text-[9.5px] text-rose-200 border border-rose-500/20">
            IF London &gt; 3.665 USD/tấn $\to$ THEN Cụm 3: Siêu chu kỳ (Đỉnh giá lịch sử)
          </div>
        </div>

        {/* Rule 2: Stability */}
        <div className="p-2.5 rounded-xl bg-gradient-to-r from-amber-950/40 via-yellow-900/20 to-black/50 border border-amber-400/40 space-y-0.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-amber-300">
              LUẬT 2: THỊ TRƯỜNG BÌNH ỔN CAO
            </span>
            <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-mono text-[9px] font-bold">
              ĐỘ TIN CẬY 95.5%
            </span>
          </div>
          <div className="p-1 rounded bg-black/60 font-mono text-[9.5px] text-amber-200 border border-amber-400/20">
            IF London in [2.800 – 3.665] AND Lag1 &gt; 70.000 $\to$ THEN Cụm 2: Bình ổn lành mạnh
          </div>
        </div>

        {/* Rule 3: Depression */}
        <div className="p-2.5 rounded-xl bg-gradient-to-r from-blue-950/40 via-cyan-900/20 to-black/50 border border-blue-500/40 space-y-0.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-blue-300">
              LUẬT 3: VÙNG ĐÁY TRẦM LẮNG
            </span>
            <span className="px-1.5 py-0.5 rounded bg-blue-500/30 text-blue-200 font-mono text-[9px] font-bold">
              ĐỘ TIN CẬY 100%
            </span>
          </div>
          <div className="p-1 rounded bg-black/60 font-mono text-[9.5px] text-blue-200 border border-blue-500/20">
            IF London $\le$ 2.150 USD/tấn $\to$ THEN Cụm 1: Đáy chu kỳ (Được mùa mất giá)
          </div>
        </div>

        {/* Rule 4: Rebound */}
        <div className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-green-900/20 to-black/50 border border-emerald-500/40 space-y-0.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300">
              LUẬT 4: CÚ BẬT PHỤC HỒI
            </span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-200 font-mono text-[9px] font-bold">
              ĐỘ TIN CẬY 91.2%
            </span>
          </div>
          <div className="p-1 rounded bg-black/60 font-mono text-[9.5px] text-emerald-200 border border-emerald-500/20">
            IF London in [2.150 – 2.800] AND Dầu Brent &gt; 78$ $\to$ THEN Chớm phục hồi
          </div>
        </div>

        {/* Rule 5: Safe Exit */}
        <div className="p-2.5 rounded-xl bg-gradient-to-r from-purple-950/40 via-violet-900/20 to-black/50 border border-purple-500/40 space-y-0.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-purple-300">
              LUẬT 5: THOÁT HÀNG AN TOÀN
            </span>
            <span className="px-1.5 py-0.5 rounded bg-purple-500/30 text-purple-200 font-mono text-[9px] font-bold">
              CHIẾN LƯỢC BÁN
            </span>
          </div>
          <div className="p-1 rounded bg-black/60 font-mono text-[9.5px] text-purple-200 border border-purple-500/20">
            IF Lag1 &gt; 120.000 AND London rớt dưới 3.000$ $\to$ THEN Canh bán chốt lời ngay
          </div>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <Terminal className="w-3.5 h-3.5 text-amber-400" />
          Điểm kích hoạt:
        </span>
        <span className="text-amber-300 font-bold truncate">
          MỐC 3.665 USD/TẤN Ở LONDON CHÍNH LÀ NGƯỠNG KÍCH HOẠT SIÊU CHU KỲ NỘI ĐỊA!
        </span>
      </div>
    </div>
  );
};

export default Spread09Right;
