import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Về DS LAN SPA — Chuyên Gia Điều Trị Nám Thủ Dầu Một",
  description:
    "DS LAN SPA là spa chuyên sâu điều trị nám tại Phú Lợi, Thủ Dầu Một. Triết lý: phân loại đúng loại nám trước — điều trị sau. Tư vấn trung thực, không áp lực.",
};

const values = [
  {
    icon: "🔍",
    title: "Ấm",
    desc: "Mỗi khách đến với chúng tôi là một câu chuyện khác nhau — sau sinh, công việc, cuộc sống. Chúng tôi lắng nghe trước khi đề xuất bất cứ điều gì.",
  },
  {
    icon: "💬",
    title: "Thật",
    desc: "Không hứa kết quả không thể kiểm soát. Không phóng đại trước khi biết rõ tình trạng. Nói thật về giới hạn — đó là cách tôn trọng khách nhất.",
  },
  {
    icon: "🎓",
    title: "Thạo nghề",
    desc: "Phân loại nám là kỹ năng — không phải ai cũng làm được đúng. Chúng tôi đầu tư vào kiến thức vì một phác đồ sai không chỉ vô ích mà còn có thể gây hại.",
  },
];

const milestones = [
  { year: "2018", desc: "DS LAN SPA mở cửa tại Phú Lợi, Thủ Dầu Một với focus chuyên sâu vào điều trị nám" },
  { year: "2020", desc: "Phát triển quy trình thăm khám phân loại nám trước liệu trình — bước mà hầu hết nơi bỏ qua" },
  { year: "2022", desc: "Mở rộng đào tạo và cập nhật phác đồ điều trị nám hỗn hợp theo nghiên cứu da liễu mới" },
  { year: "2024", desc: "Xây dựng hệ thống theo dõi kết quả bằng ảnh so sánh định kỳ cho từng khách hàng" },
];

export default function GioiThieuPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-charcoal">
        <div className="container-narrow max-w-3xl">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Về chúng tôi</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Spa Chuyên Nám — Không Phải Spa Làm Tất
          </h1>
          <p className="text-white/70 text-lg leading-relaxed">
            DS LAN SPA được xây dựng với một trọng tâm duy nhất: điều trị nám đúng cách từ bước đầu tiên. Triết lý của chúng tôi đơn giản — phân loại đúng loại nám trước khi bắt đầu bất kỳ liệu trình nào.
          </p>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-charcoal mb-6">Tại Sao Chỉ Tập Trung Vào Nám?</h2>
              <div className="space-y-5 text-muted leading-relaxed">
                <p>
                  Nám là một trong những tình trạng da phức tạp nhất — có ít nhất 4 phân loại chính, mỗi loại cần hướng điều trị hoàn toàn khác nhau. Dùng cùng một phương pháp cho tất cả không chỉ vô hiệu mà đôi khi còn làm nám nặng hơn.
                </p>
                <p>
                  Khi một spa làm đủ thứ dịch vụ, nám chỉ là một mục trong danh sách. Tại DS LAN SPA, nám là tất cả — mỗi kỹ thuật viên được đào tạo chuyên sâu về phân loại và điều trị nám, không phải về tất cả mọi dịch vụ thẩm mỹ.
                </p>
                <p>
                  Khách của chúng tôi thường đến sau khi đã thử nhiều nơi khác không hiệu quả. Lý do hầu hết là một: chưa ai phân loại đúng loại nám của họ trước khi bắt đầu.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-white rounded-2xl border border-border">
                <div className="text-3xl font-bold text-primary mb-1">4</div>
                <p className="text-sm text-charcoal font-semibold">Loại nám chính</p>
                <p className="text-xs text-muted mt-1">Mỗi loại cần phác đồ khác nhau — không có gói chung</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-border">
                <div className="text-3xl font-bold text-primary mb-1">30–45'</div>
                <p className="text-sm text-charcoal font-semibold">Thăm khám phân loại</p>
                <p className="text-xs text-muted mt-1">Trước mỗi liệu trình — bước mà hầu hết nơi bỏ qua</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-border">
                <div className="text-3xl font-bold text-primary mb-1">100%</div>
                <p className="text-sm text-charcoal font-semibold">Phác đồ cá nhân hoá</p>
                <p className="text-xs text-muted mt-1">Không ai nhận cùng liệu trình như người khác</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-charcoal mb-4">Giá Trị Cốt Lõi</h2>
            <p className="text-primary font-semibold">Ấm · Thật · Thạo nghề</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="text-center p-8 bg-cream rounded-2xl border border-border">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-2xl font-bold text-charcoal mb-3">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container-narrow max-w-3xl">
          <h2 className="text-3xl font-bold text-charcoal text-center mb-12">Hành Trình Phát Triển</h2>
          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-border hidden md:block" />
            <div className="space-y-8">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-8 items-start">
                  <div className="w-12 text-right shrink-0">
                    <span className="font-bold text-primary text-sm">{m.year}</span>
                  </div>
                  <div className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 border-2 border-primary shrink-0 -ml-4 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <p className="text-sm text-charcoal leading-relaxed flex-1 pb-2">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-charcoal mb-6">Địa Chỉ & Liên Hệ</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-left mb-8">
            {[
              { label: "Địa chỉ", value: "19 - Lô 3 - Đường số 3, Phú Lợi, Thủ Dầu Một, Bình Dương" },
              { label: "Điện thoại", value: "0973 208 735", href: "tel:0973208735" },
              { label: "Zalo", value: "0973 208 735", href: "https://zalo.me/0973208735" },
              { label: "Giờ mở cửa", value: "Thứ 2 – Thứ 7 · 8:00 – 20:00" },
            ].map((item) => (
              <div key={item.label} className="p-4 bg-cream rounded-xl border border-border">
                <p className="text-xs text-muted mb-1">{item.label}</p>
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm font-semibold text-charcoal hover:text-primary transition-colors">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm font-semibold text-charcoal">{item.value}</p>
                )}
              </div>
            ))}
          </div>
          <div className="rounded-2xl overflow-hidden border border-border h-56 mb-6">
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
            className="inline-flex items-center gap-2 mb-6 text-sm text-primary font-semibold hover:underline"
          >
            📍 Mở trong Google Maps →
          </a>
          <br />
          <Link
            href="/dat-lich"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-full transition-colors"
          >
            Đặt lịch thăm khám miễn phí →
          </Link>
        </div>
      </section>
    </>
  );
}
