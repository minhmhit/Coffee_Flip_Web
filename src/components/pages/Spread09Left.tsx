import React from "react";
import Image from "next/image";
import { GitFork } from "lucide-react";

export const Spread09Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 09 · CHAPTER 9
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            TRÍCH XUẤT TRI THỨC KDD
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            Cây Quyết Định CART (Decision Tree)
          </h3>
          <span className="text-[9px] font-mono text-deep-forest bg-sage-light px-2 py-0.5 rounded-md border border-sage-accent/30 font-bold">
            ACCURACY = 97.39%
          </span>
        </div>

        {/* Evaluation Metrics Ribbon - Crisp Academic Cards */}
        <div className="grid grid-cols-2 gap-1.5 mt-1 text-[9.5px] font-sans">
          <div className="p-2 rounded-lg bg-white border border-slate-border text-primary-slate flex items-center justify-between shadow-card-subtle">
            <span className="font-medium">THUẬT TOÁN:</span>
            <span className="font-mono font-bold text-teal-slate">CART Tree (Gini Impurity)</span>
          </div>
          <div className="p-2 rounded-lg bg-white border border-slate-border text-deep-forest flex items-center justify-between shadow-card-subtle">
            <span className="font-medium">MACRO F1-SCORE:</span>
            <span className="font-mono font-bold text-deep-forest">0.9702 (Cực chuẩn xác)</span>
          </div>
        </div>
      </div>

      {/* Decision Tree Figure */}
      <div className="relative w-full h-[400px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex items-center justify-center">
        <Image
          src="/images/fig18_decision_tree_rules.png"
          alt="Sơ đồ cây quyết định CART phân loại các trạng thái thị trường cà phê Tây Nguyên"
          fill
          className="object-contain p-2"
          priority
        />
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <GitFork className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Năng lực phân loại:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          CÂY CART KHÔNG NHẦM LẪN GIỮA ĐÁY CHU KỲ VÀ SIÊU CHU KỲ (ĐỘ TIN CẬY 100%)
        </span>
      </div>
    </div>
  );
};

export default Spread09Left;
