import React from "react";
import Image from "next/image";
import { CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";

export const Spread05Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 05 · CHAPTER 5
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            KHÁM BỆNH KINH TẾ LƯỢNG
          </span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#f3ded4] mt-1 leading-snug">
          The 4 Guardrails: 4 Trụ Cột Gauss-Markov
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Kiểm định nghiêm ngặt 4 giả định cốt lõi của phương pháp OLS cổ điển
          để đảm bảo tính không chệch và hiệu quả tối ưu (BLUE).
        </p>
      </div>

      {/* 4 Guardrails 2x2 Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        {/* Guardrail 1: Linearity */}
        <div className="p-2.5 rounded-xl bg-[#281d17]/85 border border-[#71fdbf]/30 flex items-start justify-between">
          <div>
            <span className="text-[9px] font-mono text-[#d3c5ac] block">
              TRỤ CỘT 1: TUYẾN TÍNH
            </span>
            <span className="font-bold text-sm text-[#f3ded4] block mt-0.5">
              Linearity (F-test)
            </span>
            <span className="text-[10px] font-mono text-[#71fdbf] mt-1 block">
              F = 487.43 (p &lt; 0.001)
            </span>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-[#71fdbf]/20 text-[#71fdbf] font-mono text-[9px] font-bold flex items-center gap-1 border border-[#71fdbf]/30">
            <CheckCircle2 className="w-2.5 h-2.5" />
            PASS
          </span>
        </div>

        {/* Guardrail 2: Normality */}
        <div className="p-2.5 rounded-xl bg-[#281d17]/85 border border-[#71fdbf]/30 flex items-start justify-between">
          <div>
            <span className="text-[9px] font-mono text-[#d3c5ac] block">
              TRỤ CỘT 2: PHẦN DƯ CHUẨN
            </span>
            <span className="font-bold text-sm text-[#f3ded4] block mt-0.5">
              Normality Residuals
            </span>
            <span className="text-[10px] font-mono text-[#71fdbf] mt-1 block">
              Shapiro-Wilk p = 0.5096
            </span>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-[#71fdbf]/20 text-[#71fdbf] font-mono text-[9px] font-bold flex items-center gap-1 border border-[#71fdbf]/30">
            <CheckCircle2 className="w-2.5 h-2.5" />
            PASS
          </span>
        </div>

        {/* Guardrail 3: Multicollinearity */}
        <div className="p-2.5 rounded-xl bg-[#281d17]/85 border border-[#71fdbf]/30 flex items-start justify-between">
          <div>
            <span className="text-[9px] font-mono text-[#d3c5ac] block">
              TRỤ CỘT 3: ĐA CỘNG TUYẾN
            </span>
            <span className="font-bold text-sm text-[#f3ded4] block mt-0.5">
              VIF &lt; 5.0 (No Collinearity)
            </span>
            <span className="text-[10px] font-mono text-[#71fdbf] mt-1 block">
              VIF max = 3.96 &lt;&lt; 10
            </span>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-[#71fdbf]/20 text-[#71fdbf] font-mono text-[9px] font-bold flex items-center gap-1 border border-[#71fdbf]/30">
            <CheckCircle2 className="w-2.5 h-2.5" />
            PASS
          </span>
        </div>

        {/* Guardrail 4: Heteroscedasticity */}
        <div className="p-2.5 rounded-xl bg-[#281d17]/85 border border-rose-500/40 flex items-start justify-between">
          <div>
            <span className="text-[9px] font-mono text-rose-300 block">
              TRỤ CỘT 4: PHƯƠNG SAI SAI SỐ
            </span>
            <span className="font-bold text-sm text-[#f3ded4] block mt-0.5">
              Heteroscedasticity
            </span>
            <span className="text-[10px] font-mono text-rose-400 mt-1 block font-bold">
              Breusch-Pagan p &lt; 0.001
            </span>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[9px] font-bold flex items-center gap-1 border border-rose-500/30">
            <AlertTriangle className="w-2.5 h-2.5" />
            VIOLATED
          </span>
        </div>
      </div>

      {/* Dual Diagnostic Figures Grid (fig06 & fig07) */}
      <div className="grid grid-cols-2 gap-2 h-[210px]">
        {/* fig06: Normality */}
        <div className="relative rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_15px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-1">
          <Image
            src="/images/fig06_residuals_normality.png"
            alt="Kiểm định phân phối chuẩn phần dư OLS (Shapiro-Wilk p = 0.5096)"
            fill
            className="object-contain p-1"
            priority
          />
        </div>

        {/* fig07: VIF Multicollinearity */}
        <div className="relative rounded-xl overflow-hidden border border-amber-400/30 bg-white shadow-[0_4px_15px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-1">
          <Image
            src="/images/fig07_vif_multicollinearity.png"
            alt="Hệ số phóng đại phương sai VIF kiểm tra đa cộng tuyến"
            fill
            className="object-contain p-1"
            priority
          />
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#71fdbf]" />
          Kết quả chẩn đoán:
        </span>
        <span className="text-amber-300 font-bold">
          3 PASS · 1 VI PHẠM DO CÚ SỐC 2024–2026 · CẦN CHỮA BỆNH BẰNG HC3
        </span>
      </div>
    </div>
  );
};

export default Spread05Left;
