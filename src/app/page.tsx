import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import FAQAccordion from "@/components/FAQAccordion";

const namTypes = [
  { name: "Nám mảng nông", color: "#5cc8cb", desc: "Màu nâu rõ · Nhạt theo nắng · Đáp ứng tốt nhất với điều trị" },
  { name: "Nám chân sâu", color: "#2a7a7e", desc: "Màu xám xanh · Không thay đổi theo nắng · Cần can thiệp sâu" },
  { name: "Nám nội tiết", color: "#089099", desc: "Sau sinh/hormone · Xuất hiện đột ngột · Phác đồ riêng biệt" },
  { name: "Nám hỗn hợp", color: "#062b2e", desc: "Cả hai tầng · Phổ biến nhất · Cần kết hợp nhiều phương pháp" },
];

const reasons = [
  { icon: "🔍", title: "Thăm khám phân loại trước", desc: "Trước mỗi liệu trình, da bạn được phân tích để xác định đúng loại nám — bước mà hầu hết nơi bỏ qua." },
  { icon: "🧬", title: "Phác đồ cá nhân hoá", desc: "Không có gói nám chung cho tất cả. Phương pháp và thứ tự điều trị được xây dựng riêng cho từng người." },
  { icon: "📊", title: "Theo dõi suốt quá trình", desc: "Ảnh so sánh, đánh giá sau từng buổi, điều chỉnh kịp thời — không để bạn tự bơi giữa các buổi điều trị." },
  { icon: "🌿", title: "Trung thực về giới hạn", desc: "Nếu loại nám của bạn cần cách tiếp cận khác hoặc cần thêm thời gian — chúng tôi nói thẳng, không hứa hẹn quá." },
];

const testimonials = [
  { name: "Chị Hương", age: 38, type: "Nám hỗn hợp sau sinh", sessions: "8 buổi · 3 tháng", text: "Sau 3 tháng theo phác đồ của spa, nám mờ khoảng 60–70%. Lần đầu tiên được giải thích rõ ràng về loại nám của mình trước khi điều trị." },
  { name: "Chị Lan Anh", age: 34, type: "Nám nội tiết sau sinh lần 2", sessions: "6 buổi · 4 tháng", text: "Không hứa hẹn quá mức nhưng nói thật về tiến trình. Mình thấy tin tưởng hơn những chỗ cam kết quá nhiều." },
  { name: "Chị Minh Thư", age: 45, type: "Nám mãn tính nhiều năm", sessions: "12 buổi · 6 tháng", text: "Họ nói thật, không thổi phồng. Nám vùng má mờ rõ rệt. Nám vùng trán vẫn còn nhưng đã nhạt hơn nhiều." },
];

const faqSchema = [
  { q: "Điều trị nám ở spa mất bao lâu thì thấy kết quả?", a: "Không có con số cố định cho tất cả mọi người. Nám nông thường cải thiện rõ sau 6–8 buổi (8–12 tuần). Nám chân sâu hoặc nám nội tiết cần 4–6 tháng. Sau buổi thăm khám đầu tiên, bạn sẽ nhận được dự báo tiến trình cụ thể cho loại nám của mình." },
  { q: "Nám sau sinh có tự hết không hay cần điều trị?", a: "Một số trường hợp nám thai kỳ nhạt dần sau 3–6 tháng khi nội tiết ổn định. Nhưng nếu sau 6 tháng vẫn không thấy cải thiện, khả năng cao là nám nội tiết đã bám rễ và cần can thiệp. DS LAN SPA có phác đồ riêng cho nám sau sinh, kể cả giai đoạn đang cho con bú." },
  { q: "Laser có trị được nám không?", a: "Laser phù hợp với nám mảng nông, nhưng có thể làm nám nặng hơn nếu áp dụng sai với nám chân sâu hoặc nám nội tiết. DS LAN SPA đánh giá từng trường hợp trước khi đề xuất bất kỳ phương pháp nào." },
  { q: "Nám điều trị xong có tái phát không?", a: "Có thể tái phát nếu không duy trì đúng sau điều trị. DS LAN SPA xây dựng phác đồ duy trì đi kèm mỗi liệu trình — chăm sóc tại nhà, chống nắng đúng cách, và lịch tái khám để chặn nám trước khi quay lại rõ ràng." },
  { q: "Thăm khám lần đầu có mất phí không?", a: "Buổi thăm khám và tư vấn đầu tiên hoàn toàn miễn phí. Bạn ra về với thông tin rõ về loại nám của mình và phác đồ phù hợp — không có áp lực mua gói." },
  { q: "Da nhạy cảm có điều trị được không?", a: "Da nhạy cảm không phải lý do không điều trị được nám — nhưng cần chọn đúng phương pháp và liều lượng. Phác đồ cho da nhạy tại DS LAN SPA bắt đầu từ mức bảo thủ nhất, theo dõi phản ứng sau từng buổi và điều chỉnh trước khi tăng cường độ." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center bg-charcoal overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal to-primary/30" />
        <div className="relative container-narrow py-32 md:py-40">
          <p className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-6 border border-primary/30 px-4 py-1.5 rounded-full">
            Spa điều trị nám chuyên sâu · Phú Lợi, Thủ Dầu Một, Bình Dương
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight max-w-3xl mb-4">
            Nám Mờ Rồi{" "}
            <span className="text-primary">Lại Quay Về</span>
            {" "}—<br className="hidden md:block" />
            Không Phải Bạn Sai.
          </h1>
          <p className="text-base text-primary/80 font-medium mb-4">
            DS LAN SPA — chuyên điều trị nám da mặt tại Thủ Dầu Một, Bình Dương
          </p>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-10 leading-relaxed">
            Hầu hết liệu trình thất bại vì chưa ai phân loại đúng loại nám của bạn
            trước khi bắt đầu. DS LAN SPA thăm khám trước — điều trị sau.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/dat-lich" className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-full text-base transition-colors">
              Đặt lịch thăm khám miễn phí →
            </Link>
            <Link href="/dich-vu/dieu-tri-nam" className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white font-medium px-8 py-4 rounded-full text-base transition-colors">
              Xem dịch vụ
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/40">
            Thăm khám đầu tiên miễn phí · Không áp lực chốt gói · Liệu trình từ 500.000đ/buổi
          </p>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-primary py-4">
        <div className="container-narrow">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-white text-sm font-semibold text-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">200+</span>
              <span className="text-white/80 text-xs leading-tight">khách hàng<br />điều trị nám</span>
            </div>
            <div className="w-px bg-white/20 hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">6+</span>
              <span className="text-white/80 text-xs leading-tight">năm kinh nghiệm<br />chuyên nám</span>
            </div>
            <div className="w-px bg-white/20 hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">4.9★</span>
              <span className="text-white/80 text-xs leading-tight">đánh giá<br />từ khách hàng</span>
            </div>
            <div className="w-px bg-white/20 hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">100%</span>
              <span className="text-white/80 text-xs leading-tight">phác đồ<br />cá nhân hoá</span>
            </div>
          </div>
        </div>
      </section>

      {/* NỖI ĐAU */}
      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">Bạn Có Đang Ở Trong Vòng Lặp Này?</h2>
            <p className="text-muted max-w-xl mx-auto">Nếu bạn gật đầu với ít nhất 2 điều bên dưới — bạn đang ở đúng chỗ cần đến.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[
              "Dùng kem trị nám đủ kiểu, đủ kiên nhẫn — nhưng nhìn vào gương vẫn thấy y như cũ.",
              "Nám nhạt được một chút sau liệu trình, nhưng chỉ cần một kỳ nghỉ ra nắng là quay về như chưa làm gì.",
              "Làm laser tốn mấy triệu, da đỏ rát, nhưng nám không mờ thậm chí còn nặng hơn.",
              "Đọc review, hỏi bạn bè — mỗi người nói một kiểu, không biết đâu là đúng.",
            ].map((text, i) => (
              <div key={i} className="flex gap-4 items-start p-5 rounded-xl bg-cream border border-border">
                <span className="text-primary font-bold text-lg mt-0.5 shrink-0">✗</span>
                <p className="text-sm text-charcoal leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHÂN LOẠI NÁM */}
      <section className="section-padding bg-cream">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Tại sao quan trọng</p>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">4 Loại Nám — 4 Cách Điều Trị Khác Nhau</h2>
            <p className="text-muted max-w-2xl mx-auto">
              Dùng cùng một phương pháp cho cả 4 loại nám — chỉ đúng cho 1 loại và sai cho 3 loại còn lại.
              Đây là lý do tại sao nhiều người điều trị mãi mà không thấy kết quả.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {namTypes.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-border hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-full mb-4" style={{ backgroundColor: t.color }} />
                <h3 className="font-bold text-charcoal mb-2">{t.name}</h3>
                <p className="text-sm text-muted leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted mt-8">
            Chưa biết mình thuộc loại nào?{" "}
            <Link href="/dat-lich" className="text-primary font-semibold hover:underline">Đặt lịch thăm khám miễn phí →</Link>
          </p>
        </div>
      </section>

      {/* TẠI SAO DS LAN SPA */}
      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Cách tiếp cận</p>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">DS LAN SPA Làm Khác Ở Đây</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="flex gap-5 p-6 rounded-2xl bg-cream border border-border">
                <span className="text-3xl shrink-0">{r.icon}</span>
                <div>
                  <h3 className="font-bold text-charcoal mb-2">{r.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-cream">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Khách hàng nói gì</p>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">Kết Quả Thực Tế</h2>
            <p className="text-muted mt-3 text-sm">Kết quả có thể khác nhau tuỳ từng trường hợp. Thông tin đăng với sự đồng ý của khách hàng.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-border flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-base shrink-0">
                    {t.name.split(" ").pop()?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm">{t.name} · {t.age} tuổi</p>
                    <p className="text-xs text-muted">{t.type}</p>
                  </div>
                </div>
                <div className="text-primary mb-3 text-sm">★★★★★</div>
                <blockquote className="text-sm text-charcoal leading-relaxed flex-1 mb-4 italic">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <p className="text-xs text-primary font-medium border-t border-border pt-3">{t.sessions}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/ket-qua" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              Xem thêm kết quả thực tế →
            </Link>
          </div>
        </div>
      </section>

      {/* GIÁ THAM KHẢO */}
      <section className="py-12 bg-white border-y border-border">
        <div className="container-narrow">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-3xl mx-auto">
            <div>
              <p className="text-sm text-muted mb-1">Chi phí điều trị nám tại DS LAN SPA</p>
              <p className="text-2xl font-bold text-charcoal">Từ 500.000đ <span className="text-base font-normal text-muted">/ buổi</span></p>
              <p className="text-sm text-muted mt-1">Chi phí chính xác sau buổi thăm khám miễn phí — bạn biết trước khi quyết định</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/bang-gia" className="inline-flex items-center justify-center border border-primary text-primary font-semibold px-6 py-3 rounded-full text-sm hover:bg-primary hover:text-white transition-colors">
                Xem bảng giá
              </Link>
              <Link href="/dat-lich" className="inline-flex items-center justify-center bg-primary text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-primary-dark transition-colors">
                Tư vấn miễn phí →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-cream">
        <div className="container-narrow">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">Câu Hỏi Thường Gặp</h2>
            <p className="text-muted">Câu trả lời thật — không phải để chốt đơn.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* CTA + FORM */}
      <section className="section-padding bg-charcoal">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Bắt Đầu Bằng Một Buổi Thăm Khám</h2>
              <p className="text-white/70 mb-6 leading-relaxed">
                Không cần biết chính xác mình có loại nám nào. Không cần chuẩn bị gì.
                30 phút đầu tiên — DS LAN SPA sẽ giải thích tất cả.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Thăm khám & phân loại nám — Miễn phí",
                  "Đề xuất phác đồ cá nhân hoá",
                  "Chi phí dự kiến rõ ràng trước khi quyết định",
                  "Không áp lực chốt gói ngay hôm đó",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/80 text-sm">
                    <span className="text-primary">✓</span>{item}
                  </li>
                ))}
              </ul>
              <div className="p-5 rounded-xl bg-white/5 border border-white/10">
                <p className="text-white/50 text-xs mb-1">Gọi trực tiếp</p>
                <a href="tel:0973208735" className="text-white text-2xl font-bold hover:text-primary transition-colors">0973 208 735</a>
                <p className="text-white/40 text-xs mt-1">Thứ 2 – Thứ 7 · 8:00 – 20:00</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl">
              <h3 className="font-bold text-charcoal text-lg mb-1">Đặt lịch thăm khám</h3>
              <p className="text-muted text-sm mb-6">DS LAN SPA xác nhận trong 2 giờ làm việc</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* SCHEMA: LocalBusiness */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "BeautySalon"],
        "name": "DS LAN SPA",
        "description": "Spa chuyên sâu điều trị nám da mặt tại Phú Lợi, Thủ Dầu Một, Bình Dương. Thăm khám phân loại nám cá nhân hoá trước mỗi liệu trình.",
        "url": "https://dslanspa.vn",
        "telephone": "+840973208735",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "19 - Lô 3 - Đường số 3 - Phú Lợi",
          "addressLocality": "Thủ Dầu Một",
          "addressRegion": "Bình Dương",
          "addressCountry": "VN",
        },
        "openingHours": "Mo-Sa 08:00-20:00",
        "priceRange": "500.000đ – 2.000.000đ",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "50",
        },
      })}} />

      {/* SCHEMA: FAQPage */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqSchema.map(({ q, a }) => ({
          "@type": "Question",
          "name": q,
          "acceptedAnswer": { "@type": "Answer", "text": a },
        })),
      })}} />
    </>
  );
}
