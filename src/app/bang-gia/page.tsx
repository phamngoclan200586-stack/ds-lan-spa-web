import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bảng Giá Dịch Vụ Điều Trị Nám",
  description:
    "Bảng giá tham khảo các liệu trình điều trị nám tại DS LAN SPA. Chi phí chính xác được tư vấn sau buổi thăm khám phân loại nám miễn phí.",
};

const pricingNotes = [
  "Chi phí thực tế xác nhận sau buổi thăm khám miễn phí",
  "Không mua gói trước khi biết chính xác loại nám của bạn",
  "Không ép mua thêm dịch vụ trong quá trình điều trị",
  "Thanh toán từng buổi hoặc mua gói tuỳ lựa chọn của bạn",
];

const tiers = [
  {
    name: "Thăm Khám & Phân Loại Nám",
    price: "Miễn phí",
    priceNote: "Không điều kiện",
    highlight: true,
    tag: "Bắt đầu tại đây",
    features: [
      "Phân tích tầng nám bằng đèn Wood's",
      "Đánh giá nguyên nhân cụ thể",
      "Đề xuất hướng điều trị phù hợp",
      "Dự trù số buổi và chi phí thực tế",
      "Không áp lực mua gói sau thăm khám",
    ],
    cta: "Đặt lịch thăm khám",
    ctaLink: "/dat-lich",
  },
  {
    name: "Liệu Trình Cơ Bản",
    price: "Liên hệ tư vấn",
    priceNote: "Sau thăm khám phân loại",
    highlight: false,
    tag: "Nám nông · Nám hỗn hợp nhẹ",
    features: [
      "Phù hợp: nám nông, nám hỗn hợp giai đoạn đầu",
      "Thời gian: 60–75 phút / buổi",
      "Thường 4–8 buổi / liệu trình",
      "Làm sạch chuyên sâu + peel nhẹ + điện di",
      "Đánh giá tiến trình sau mỗi 4 buổi",
    ],
    cta: "Tư vấn phác đồ",
    ctaLink: "/dat-lich",
  },
  {
    name: "Liệu Trình Chuyên Sâu",
    price: "Liên hệ tư vấn",
    priceNote: "Sau thăm khám phân loại",
    highlight: false,
    tag: "Nám sâu · Nám mãn tính",
    features: [
      "Phù hợp: nám chân sâu, nám tái phát nhiều lần",
      "Thời gian: 75–90 phút / buổi",
      "Thường 8–12 buổi / liệu trình",
      "Điều trị đa tầng, công nghệ nâng cao",
      "Ảnh so sánh và điều chỉnh phác đồ định kỳ",
    ],
    cta: "Tư vấn phác đồ",
    ctaLink: "/dat-lich",
  },
  {
    name: "Chăm Sóc Duy Trì",
    price: "Linh hoạt",
    priceNote: "1–2 tháng / buổi",
    highlight: false,
    tag: "Sau điều trị xong",
    features: [
      "Duy trì kết quả sau khi hoàn tất liệu trình",
      "Thời gian: 45–60 phút / buổi",
      "Điều chỉnh theo mùa (hè cần dày hơn)",
      "Tư vấn skincare tại nhà phù hợp từng giai đoạn",
      "Xử lý kịp thời khi có dấu hiệu tái phát",
    ],
    cta: "Hỏi về gói duy trì",
    ctaLink: "/dat-lich",
  },
];

export default function BangGiaPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-cream">
        <div className="container-narrow text-center">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Minh bạch chi phí</p>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-5">Bảng Giá Dịch Vụ</h1>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Chúng tôi không niêm yết giá cố định vì mỗi phác đồ khác nhau. Chi phí chính xác được tư vấn sau buổi thăm khám miễn phí — bạn biết đủ trước khi quyết định.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`rounded-2xl border flex flex-col ${
                  t.highlight
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border bg-white"
                }`}
              >
                {t.highlight && (
                  <div className="bg-primary text-white text-xs font-bold text-center py-2 rounded-t-2xl tracking-wide">
                    BẮT ĐẦU TẠI ĐÂY
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs text-muted mb-3">{t.tag}</span>
                  <h3 className="font-bold text-charcoal text-base mb-2 leading-snug">{t.name}</h3>
                  <p className={`text-2xl font-bold mb-0.5 ${t.highlight ? "text-primary" : "text-charcoal"}`}>
                    {t.price}
                  </p>
                  <p className="text-xs text-muted mb-5">{t.priceNote}</p>
                  <ul className="space-y-2 flex-1 mb-6">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-charcoal">
                        <span className="text-primary shrink-0 mt-0.5">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={t.ctaLink}
                    className={`block text-center text-sm font-bold py-3 rounded-xl transition-colors ${
                      t.highlight
                        ? "bg-primary text-white hover:bg-primary-dark"
                        : "border border-primary text-primary hover:bg-primary hover:text-white"
                    }`}
                  >
                    {t.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto p-6 bg-cream rounded-2xl border border-border">
            <h2 className="font-bold text-charcoal mb-4 text-center">Cam Kết Về Giá</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {pricingNotes.map((note) => (
                <div key={note} className="flex items-start gap-2">
                  <span className="text-primary shrink-0 font-bold">✓</span>
                  <p className="text-sm text-charcoal">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-charcoal">
        <div className="container-narrow text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Bắt Đầu Với Thăm Khám Miễn Phí
          </h2>
          <p className="text-white/70 mb-8">
            30–45 phút · Biết chính xác loại nám · Biết chi phí trước khi quyết định
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dat-lich"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-full transition-colors"
            >
              Đặt lịch thăm khám →
            </Link>
            <a
              href="tel:0973208735"
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white font-medium px-8 py-4 rounded-full transition-colors"
            >
              Gọi 0973 208 735
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
