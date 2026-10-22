import React from "react";
import Image from "next/image";
import { GitFork, CheckCircle2, ShieldCheck } from "lucide-react";

export const Spread09Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 09 · CHAPTER 9
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            TRÍCH XUẤT TRI THỨC KDD
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            Cây Quyết Định CART (Decision Tree)
          </h3>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
            ACCURACY = 97.39%
          </span>
        </div>

        {/* Evaluation Metrics Ribbon */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-mono">
          <div className="p-1.5 rounded-lg bg-black/40 border border-white/10 text-[#d3c5ac] flex items-center justify-between">
            <span>THUẬT TOÁN:</span>
            <span className="font-bold text-amber-300">CART Tree (Gini Impurity)</span>
          </div>
          <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
            <span>MACRO F1-SCORE:</span>
            <span className="font-bold text-emerald-400">0.9702 (Cực chuẩn xác)</span>
          </div>
        </div>
      </div>

      {/* Decision Tree Figure - Extra Large h-[420px] */}
      <div className="relative w-full h-[420px] rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.35)] flex items-center justify-center">
        <Image
          src="/images/fig18_decision_tree_rules.png"
          alt="Sơ đồ cây quyết định CART phân loại các trạng thái thị trường cà phê Tây Nguyên"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <GitFork className="w-3.5 h-3.5 text-amber-400" />
          Năng lực phân loại:
        </span>
        <span className="text-amber-300 font-bold truncate">
          CÂY CART KHÔNG NHẦM LẪN GIỮA ĐÁY CHU KỲ VÀ SIÊU CHU KỲ (ĐỘ TIN CẬY 100%)
        </span>
      </div>
    </div>
  );
};

export default Spread09Left;
