import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Đặt Lịch Thăm Khám Nám Miễn Phí",
  description:
    "Đặt lịch thăm khám và tư vấn nám miễn phí tại DS LAN SPA, Phú Lợi, Thủ Dầu Một. Phân loại nám cá nhân hoá, không áp lực chốt gói.",
};

const steps = [
  { num: "01", title: "Điền form đặt lịch", desc: "Chỉ cần họ tên và số điện thoại — 30 giây." },
  { num: "02", title: "DS LAN SPA xác nhận", desc: "Gọi lại trong vòng 2 giờ làm việc để xác nhận giờ hẹn." },
  { num: "03", title: "Thăm khám 30–45 phút", desc: "Phân loại nám, giải thích kết quả, đề xuất phác đồ phù hợp." },
  { num: "04", title: "Bạn tự quyết định", desc: "Biết đủ thông tin rồi quyết định — không áp lực, không cam kết ngay." },
];

export default function DatLichPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-cream">
        <div className="container-narrow text-center">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Miễn phí · Không áp lực</p>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-5">
            Đặt Lịch Thăm Khám Nám
          </h1>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Buổi đầu tiên: phân loại nám · hiểu nguyên nhân · nhận đề xuất phác đồ.
            Hoàn toàn miễn phí, không kèm điều kiện mua gói.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-2xl font-bold text-charcoal mb-8">Quy trình đặt lịch</h2>
              <div className="space-y-6">
                {steps.map((s) => (
                  <div key={s.num} className="flex gap-5">
                    <span className="text-2xl font-bold text-primary/30 shrink-0 w-10">{s.num}</span>
                    <div>
                      <h3 className="font-bold text-charcoal mb-1">{s.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 rounded-2xl bg-cream border border-border">
                <h3 className="font-bold text-charcoal mb-4">Hoặc liên hệ trực tiếp</h3>
                <div className="space-y-3 text-sm">
                  <a href="tel:0973208735" className="flex items-center gap-3 text-charcoal hover:text-primary transition-colors font-semibold text-lg">
                    📞 0973 208 735
                  </a>
                  <a href="https://zalo.me/0973208735" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-charcoal hover:text-primary transition-colors">
                    💬 Zalo: 0973 208 735
                  </a>
                  <p className="flex items-center gap-3 text-muted">
                    📍 19 - Lô 3 - Đường số 3, Phú Lợi, Thủ Dầu Một
                  </p>
                  <p className="flex items-center gap-3 text-muted">
                    🕐 Thứ 2 – Thứ 7 · 8:00 – 20:00
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-cream border border-primary/20 text-sm text-charcoal">
                <strong>Không cần chuẩn bị gì đặc biệt.</strong> Đến với da tự nhiên — không trang điểm, không cần mang hồ sơ. Chỉ cần nhớ tên các thuốc nếu bạn đang dùng điều trị nội tiết hoặc da liễu.
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm p-6 md:p-8 sticky top-24">
              <h2 className="font-bold text-charcoal text-xl mb-1">Đặt lịch ngay</h2>
              <p className="text-muted text-sm mb-6">Xác nhận trong 2 giờ làm việc (8:00–20:00)</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-cream border-t border-border">
        <div className="container-narrow">
          <h2 className="text-lg font-bold text-charcoal mb-4">Vị trí DS LAN SPA</h2>
          <div className="rounded-2xl overflow-hidden border border-border h-64 md:h-80">
            <iframe
              src="https://www.google.com/maps?q=Phú+Lợi+Thủ+Dầu+Một+Bình+Dương+Việt+Nam&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bản đồ DS LAN SPA"
            />
          </div>
          <a
            href="https://maps.google.com/?q=19+Lô+3+Đường+số+3+Phú+Lợi+Thủ+Dầu+Một+Bình+Dương"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-3 text-sm text-primary font-semibold hover:underline"
          >
            📍 Mở trong Google Maps →
          </a>
        </div>
      </section>

      <section className="py-12 bg-cream border-t border-border">
        <div className="container-narrow">
          <p className="text-center text-xs text-muted max-w-2xl mx-auto">
            Nội dung tư vấn mang tính tham khảo và không thay thế ý kiến y tế chuyên nghiệp.
            Kết quả điều trị có thể khác nhau tuỳ từng trường hợp. DS LAN SPA không cam kết kết quả tương tự cho mọi người.
          </p>
        </div>
      </section>
    </>
  );
}
