import React from "react";
import { Laptop, Tractor, HeartHandshake, Sparkles, Smile } from "lucide-react";

export const Spread11Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPECIAL BONUS PAGE
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            GÓC KẾT NỐI HAI THẾ GIỚI
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight flex items-center gap-1.5">
            <Smile className="w-4 h-4 text-deep-forest" />
            Oop!? Lời Khuyên Riêng Cho Minh &amp; Bảy
          </h3>
          <span className="text-[9px] font-mono text-deep-forest bg-sage-light px-2 py-0.5 rounded-md border border-sage-accent/30 font-bold">
            Bài toán đã có lời giải!
          </span>
        </div>
        <p className="font-sans text-xs text-primary-slate leading-relaxed mt-0.5">
          Sau 153 tháng dữ liệu và 7 bước KDD, nhóm nghiên cứu gửi tặng 2 nhân vật định mệnh lời kết thực tế nhất:
        </p>
      </div>

      {/* 2 Special Character Advice Cards - Crisp White Academic Cards */}
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {/* Advice for Minh Coder */}
        <div className="p-3 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center justify-between text-deep-forest">
            <span className="font-serif font-bold text-xs flex items-center gap-1.5">
              <Laptop className="w-4 h-4 text-teal-slate" />
              GỬI MINH &ldquo;CODER&rdquo; (SV NĂM CUỐI SGU)
            </span>
            <span className="px-1.5 py-0.5 rounded bg-slate-light text-teal-slate font-mono text-[8.5px] font-bold border border-slate-border">
              LÀM AGRI-DEV THÀNH CÔNG
            </span>
          </div>
          <p className="font-serif text-[11px] text-teal-slate leading-relaxed italic">
            &ldquo;Mùa đông IT chỉ là chu kỳ tạm thời! Đừng bán đất rẫy tổ tiên hay vội bỏ code đi cuốc đất. Hãy dùng tấm bằng CNTT SGU lập dashboard theo dõi sàn London hằng ngày cho bà con cả xã. Làm <b className="text-deep-forest">Data-driven Farmer</b> ở quê thu nhập còn đỉnh hơn cả Junior Dev ở phố!&rdquo;
          </p>
        </div>

        {/* Advice for Bay Luc Dien */}
        <div className="p-3 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center justify-between text-deep-forest">
            <span className="font-serif font-bold text-xs flex items-center gap-1.5">
              <Tractor className="w-4 h-4 text-sage-accent" />
              GỬI ANH BẢY &ldquo;LỰC ĐIỀN&rdquo; (NÔNG DÂN ĐẮK LẮK)
            </span>
            <span className="px-1.5 py-0.5 rounded bg-sage-light text-deep-forest font-mono text-[8.5px] font-bold border border-sage-accent/30">
              CƯỚI VỢ &amp; GIỮ VỐN
            </span>
          </div>
          <p className="font-serif text-[11px] text-teal-slate leading-relaxed italic">
            &ldquo;Bình tĩnh Bảy ơi! Đừng vội cọc mua xe sang hay dốc hết tiền vay nợ mua đất lúc giá đỉnh 170k. Mô hình K-Means và CART đã chỉ ra: Siêu chu kỳ rồi sẽ thoái trào về vùng Bình ổn (99k). Hãy trích tiền <b className="text-deep-forest">cưới cô Thắm</b>, đầu tư tưới nhỏ giọt và kho trữ chuẩn. Có vợ hiền, có kho trữ hàng, giá lên hay xuống Bảy đều cười tươi!&rdquo;
          </p>
        </div>
      </div>

      {/* Cú bắt tay lịch sử Badge */}
      <div className="p-2.5 rounded-xl bg-ivory-surface border border-slate-border flex items-center justify-between text-[10px] font-sans shadow-card-subtle">
        <span className="text-teal-slate flex items-center gap-1.5">
          <HeartHandshake className="w-4 h-4 text-deep-forest shrink-0" />
          <b className="text-deep-forest">CÚ BẮT TAY LỊCH SỬ:</b> THUẬT TOÁN KDD HỘI NGỘ ĐẤT ĐỎ TÂY NGUYÊN
        </span>
        <span className="text-deep-forest font-serif font-bold">HOÀN HẢO!</span>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Happy Ending:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          KHOA HỌC DỮ LIỆU ĐEM LẠI NỤ CƯỜI CHO BẢN LÀNG VÀ TƯƠNG LAI NÔNG SẢN VIỆT!
        </span>
      </div>
    </div>
  );
};

export default Spread11Right;
