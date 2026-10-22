import React from "react";
import { Laptop, Tractor, HeartHandshake, Sparkles, Smile } from "lucide-react";

export const Spread11Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse">
            SPECIAL BONUS PAGE
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            GÓC KẾT NỐI HAI THẾ GIỚI
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-amber-300 leading-tight flex items-center gap-1.5">
            <Smile className="w-4 h-4 text-amber-400" />
            Oop!? Lời Khuyên Riêng Cho Minh &amp; Bảy
          </h3>
          <span className="text-[9px] font-mono text-emerald-300 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
            Bài toán đã có lời giải!
          </span>
        </div>
        <p className="text-xs text-[#d3c5ac] leading-relaxed mt-1">
          Sau 153 tháng dữ liệu và 7 bước KDD, nhóm nghiên cứu gửi tặng 2 nhân vật định mệnh lời kết thực tế nhất:
        </p>
      </div>

      {/* 2 Special Character Advice Cards */}
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {/* Advice for Minh Coder */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-blue-950/40 via-cyan-900/20 to-black/50 border border-cyan-400/40 space-y-1 shadow-md">
          <div className="flex items-center justify-between text-cyan-300">
            <span className="font-mono font-bold text-xs flex items-center gap-1.5">
              <Laptop className="w-4 h-4 text-cyan-400" />
              GỬI MINH &ldquo;CODER&rdquo; (SV NĂM CUỐI SGU)
            </span>
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-200 font-mono text-[8.5px] font-bold border border-cyan-400/30">
              LÀM AGRI-DEV THÀNH CÔNG
            </span>
          </div>
          <p className="font-body text-[10.5px] text-[#f3ded4] leading-relaxed italic">
            &ldquo;Mùa đông IT chỉ là chu kỳ tạm thời! Đừng bán đất rẫy tổ tiên hay vội bỏ code đi cuốc đất. Hãy dùng tấm bằng CNTT SGU lập dashboard theo dõi sàn London hằng ngày cho bà con cả xã. Làm <b>Data-driven Farmer</b> ở quê thu nhập còn đỉnh hơn cả Junior Dev ở phố!&rdquo;
          </p>
        </div>

        {/* Advice for Bay Luc Dien */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-amber-950/40 via-yellow-900/20 to-black/50 border border-amber-400/40 space-y-1 shadow-md">
          <div className="flex items-center justify-between text-amber-300">
            <span className="font-mono font-bold text-xs flex items-center gap-1.5">
              <Tractor className="w-4 h-4 text-amber-400" />
              GỬI ANH BẢY &ldquo;LỰC ĐIỀN&rdquo; (NÔNG DÂN ĐẮK LẮK)
            </span>
            <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-200 font-mono text-[8.5px] font-bold border border-amber-400/30">
              CƯỚI VỢ &amp; GIỮ VỐN
            </span>
          </div>
          <p className="font-body text-[10.5px] text-[#f3ded4] leading-relaxed italic">
            &ldquo;Bình tĩnh Bảy ơi! Đừng vội cọc mua xe sang hay dốc hết tiền vay nợ mua đất lúc giá đỉnh 170k. Mô hình K-Means và CART đã chỉ ra: Siêu chu kỳ rồi sẽ thoái trào về vùng Bình ổn (99k). Hãy trích tiền <b>cưới cô Thắm</b>, đầu tư tưới nhỏ giọt và kho trữ chuẩn. Có vợ hiền, có kho trữ hàng, giá lên hay xuống Bảy đều cười tươi!&rdquo;
          </p>
        </div>
      </div>

      {/* Cú bắt tay lịch sử Badge */}
      <div className="p-2 rounded-xl bg-black/50 border border-emerald-500/30 flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1.5">
          <HeartHandshake className="w-4 h-4 text-emerald-400 shrink-0" />
          <b>CÚ BẮT TAY LỊCH SỬ:</b> THUẬT TOÁN KDD HỘI NGỘ ĐẤT ĐỎ TÂY NGUYÊN
        </span>
        <span className="text-emerald-400 font-bold">HOÀN HẢO!</span>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Happy Ending:
        </span>
        <span className="text-amber-300 font-bold truncate">
          KHOA HỌC DỮ LIỆU ĐEM LẠI NỤ CƯỜI CHO BẢN LÀNG VÀ TƯƠNG LAI NÔNG SẢN VIỆT!
        </span>
      </div>
    </div>
  );
};

export default Spread11Right;
