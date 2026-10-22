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
        <h3 className="font-sans font-bold text-base text-[#f3ded4] mt-1 leading-snug">
          The 4 Guardrails: 4 Trụ Cột Gauss-Markov
        </h3>
        <p className="text-xs text-[#d3c5ac] leading-relaxed">
          Kiểm định nghiêm ngặt 4 giả định cốt lõi của OLS cổ điển để đảm bảo
          tính không chệch và hiệu quả tối ưu (BLUE).
        </p>
      </div>

      {/* 4 Guardrails 2x2 Grid - Compact */}
      <div className="grid grid-cols-2 gap-1.5 text-xs">
        {/* Guardrail 1: Linearity */}
        <div className="p-2 rounded-xl bg-[#281d17]/85 border border-[#71fdbf]/30 flex items-center justify-between">
          <div>
            <span className="text-[8.5px] font-mono text-[#d3c5ac] block">
              1. TUYẾN TÍNH (LINEARITY)
            </span>
            <span className="font-bold text-xs text-[#f3ded4] block">
              F = 487.43 (p &lt; 0.001)
            </span>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-[#71fdbf]/20 text-[#71fdbf] font-mono text-[8.5px] font-bold flex items-center gap-1 border border-[#71fdbf]/30">
            <CheckCircle2 className="w-2.5 h-2.5" />
            PASS
          </span>
        </div>

        {/* Guardrail 2: Normality */}
        <div className="p-2 rounded-xl bg-[#281d17]/85 border border-[#71fdbf]/30 flex items-center justify-between">
          <div>
            <span className="text-[8.5px] font-mono text-[#d3c5ac] block">
              2. PHẦN DƯ CHUẨN (NORMALITY)
            </span>
            <span className="font-bold text-xs text-[#f3ded4] block">
              Shapiro-Wilk p = 0.5096
            </span>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-[#71fdbf]/20 text-[#71fdbf] font-mono text-[8.5px] font-bold flex items-center gap-1 border border-[#71fdbf]/30">
            <CheckCircle2 className="w-2.5 h-2.5" />
            PASS
          </span>
        </div>

        {/* Guardrail 3: Multicollinearity */}
        <div className="p-2 rounded-xl bg-[#281d17]/85 border border-[#71fdbf]/30 flex items-center justify-between">
          <div>
            <span className="text-[8.5px] font-mono text-[#d3c5ac] block">
              3. ĐA CỘNG TUYẾN (MULTICOLLIN)
            </span>
            <span className="font-bold text-xs text-[#f3ded4] block">
              VIF max = 3.96 &lt;&lt; 10
            </span>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-[#71fdbf]/20 text-[#71fdbf] font-mono text-[8.5px] font-bold flex items-center gap-1 border border-[#71fdbf]/30">
            <CheckCircle2 className="w-2.5 h-2.5" />
            PASS
          </span>
        </div>

        {/* Guardrail 4: Heteroscedasticity */}
        <div className="p-2 rounded-xl bg-[#281d17]/85 border border-rose-500/40 flex items-center justify-between">
          <div>
            <span className="text-[8.5px] font-mono text-rose-300 block">
              4. PHƯƠNG SAI THAY ĐỔI
            </span>
            <span className="font-bold text-xs text-[#f3ded4] block">
              Breusch-Pagan p &lt; 0.001
            </span>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[8.5px] font-bold flex items-center gap-1 border border-rose-500/30">
            <AlertTriangle className="w-2.5 h-2.5" />
            VIOLATED
          </span>
        </div>
      </div>

      {/* 3 Diagnostic Figures Grid - Explicit Height on Image Containers */}
      <div className="grid grid-cols-3 gap-1.5 w-full">
        {/* Figure 1: Histogram & KDE Normality */}
        <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-[#71fdbf]/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.3)] flex flex-col justify-between p-1">
          <span className="text-[8px] font-mono font-bold text-slate-800 text-center block">
            Histogram &amp; Gauss KDE
          </span>
          <div className="relative w-full h-[225px]">
            <Image
              src="/images/fig06_sub01_histogram&kde.png"
              alt="Histogram và đường cong mật độ KDE của phần dư OLS"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Figure 2: Q-Q Plot Normality */}
        <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-[#71fdbf]/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.3)] flex flex-col justify-between p-1">
          <span className="text-[8px] font-mono font-bold text-slate-800 text-center block">
            Normal Q-Q Plot
          </span>
          <div className="relative w-full h-[225px]">
            <Image
              src="/images/fig06_sub02_q_q_plot.png"
              alt="Biểu đồ Q-Q Plot kiểm định phân phối chuẩn phần dư"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Figure 3: VIF Multicollinearity */}
        <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-[#71fdbf]/30 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.3)] flex flex-col justify-between p-1">
          <span className="text-[8px] font-mono font-bold text-slate-800 text-center block">
            Hệ Số VIF &lt; 5.0
          </span>
          <div className="relative w-full h-[225px]">
            <Image
              src="/images/fig07_vif_multicollinearity.png"
              alt="Hệ số phóng đại phương sai VIF kiểm tra đa cộng tuyến"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#71fdbf]" />
          Kết luận chẩn đoán:
        </span>
        <span className="text-amber-300 font-bold">
          3 PASS · 1 VI PHẠM DO CÚ SỐC 2024–2026 · ĐÃ CHỮA BỆNH BẰNG WHITE HC3
        </span>
      </div>
    </div>
  );
};

export default Spread05Left;
