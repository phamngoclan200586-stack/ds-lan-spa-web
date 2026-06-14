import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dịch Vụ Điều Trị Nám Da Mặt",
  description:
    "DS LAN SPA cung cấp liệu trình điều trị nám cá nhân hoá: phân loại nám trước, chọn phương pháp phù hợp, theo dõi suốt quá trình. Tư vấn miễn phí tại Thủ Dầu Một.",
};

const services = [
  {
    id: "phan-loai",
    tag: "Bước đầu tiên",
    title: "Thăm Khám & Phân Loại Nám",
    duration: "30–45 phút",
    price: "Miễn phí",
    priceNote: "Không điều kiện",
    desc: "Đây là bước mà hầu hết nơi khác bỏ qua. Kỹ thuật viên dùng đèn Wood's và quan sát trực tiếp để xác định: nám ở tầng nào (nông/sâu/hỗn hợp), nguyên nhân chính (ánh nắng, hormone, viêm), mức độ lan rộng. Bạn ra về với đủ thông tin để tự quyết định — dù có điều trị với chúng tôi hay không.",
    includes: [
      "Phân tích tầng nám bằng đèn chuyên dụng",
      "Đánh giá nguyên nhân cụ thể",
      "Đề xuất phương pháp phù hợp",
      "Dự trù chi phí và số buổi thực tế",
    ],
    cta: "Đặt thăm khám miễn phí",
  },
  {
    id: "liet-trinh-co-ban",
    tag: "Phổ biến nhất",
    title: "Liệu Trình Điều Trị Nám Cơ Bản",
    duration: "60–75 phút / buổi",
    price: "Tham khảo sau thăm khám",
    priceNote: "Tuỳ phác đồ cá nhân",
    desc: "Kết hợp làm sạch chuyên sâu, peel hoá học nhẹ và điện di dưỡng chất theo đúng tầng nám. Phác đồ được xây dựng riêng sau buổi thăm khám — không áp dụng đồng loạt. Phù hợp với nám nông và nám hỗn hợp giai đoạn đầu.",
    includes: [
      "Làm sạch chuyên sâu + tẩy tế bào chết an toàn",
      "Peel hoá học phù hợp loại nám",
      "Điện di serum ức chế melanin",
      "Dưỡng phục hồi & chống nắng kết thúc buổi",
    ],
    cta: "Tìm hiểu thêm",
  },
  {
    id: "liet-trinh-nang-cao",
    tag: "Nám sâu / mãn tính",
    title: "Liệu Trình Điều Trị Nám Chuyên Sâu",
    duration: "75–90 phút / buổi",
    price: "Tham khảo sau thăm khám",
    priceNote: "Tuỳ mức độ nám",
    desc: "Dành cho nám chân sâu, nám hỗn hợp lâu năm hoặc nám tái phát nhiều lần. Kết hợp nhiều kỹ thuật theo thứ tự: phá vỡ cụm sắc tố tầng sâu trước, sau đó ức chế tái tạo melanin, cuối cùng củng cố hàng rào da để giảm tái phát.",
    includes: [
      "Điều trị đa tầng theo cơ chế nám cụ thể",
      "Kết hợp công nghệ và hoạt chất nâng cao",
      "Theo dõi ảnh so sánh mỗi 4 buổi",
      "Điều chỉnh phác đồ linh hoạt theo phản ứng da",
    ],
    cta: "Tư vấn phác đồ phù hợp",
  },
  {
    id: "duy-tri",
    tag: "Sau điều trị",
    title: "Chăm Sóc Duy Trì & Phòng Tái Phát",
    duration: "45–60 phút / buổi",
    price: "Linh hoạt",
    priceNote: "1–2 tháng / buổi",
    desc: "Nám không điều trị 1 lần là xong. Giai đoạn duy trì giúp giữ kết quả, chống tái phát theo mùa (đặc biệt tháng nắng gắt) và theo dõi ngưỡng kích hoạt riêng của từng người. Khoảng cách giữa các buổi được xác định riêng tuỳ cơ địa.",
    includes: [
      "Chăm sóc duy trì sắc tố ổn định",
      "Điều chỉnh skincare tại nhà theo mùa",
      "Nhắc lịch tái khám định kỳ",
      "Tư vấn xử lý khi nám có dấu hiệu tái phát",
    ],
    cta: "Hỏi về gói duy trì",
  },
];

const faqs = [
  {
    q: "Mấy buổi thì thấy kết quả?",
    a: "Tuỳ loại nám. Nám nông có thể thấy nhạt dần từ buổi 3–4. Nám sâu hoặc hỗn hợp thường cần 6–8 buổi để thấy rõ. Chúng tôi sẽ nói thật con số này sau khi thăm khám.",
  },
  {
    q: "Có đau không? Sau buổi có cần nghỉ không?",
    a: "Quy trình cơ bản thường không đau, da có thể hơi đỏ nhẹ 2–4 giờ sau. Quy trình chuyên sâu có thể có cảm giác nóng nhẹ. Đa số khách đi làm bình thường sau buổi.",
  },
  {
    q: "Chi phí một liệu trình là bao nhiêu?",
    a: "Chúng tôi không công bố giá cố định vì phác đồ khác nhau cho mỗi người. Sau buổi thăm khám miễn phí, bạn sẽ biết chính xác chi phí dự kiến trước khi quyết định.",
  },
  {
    q: "Nám sau sinh có điều trị được không?",
    a: "Được — nhưng cần xác định giai đoạn hormone đã ổn định chưa. Nếu bạn vẫn đang cho con bú hoặc nội tiết chưa về mức trước sinh, phác đồ sẽ được điều chỉnh phù hợp.",
  },
];

export default function DieuTriNamPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-charcoal">
        <div className="container-narrow">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Dịch vụ</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 max-w-2xl">
            Điều Trị Nám Da Mặt — Phân Loại Trước, Điều Trị Sau
          </h1>
          <p className="text-white/70 max-w-xl text-lg leading-relaxed mb-8">
            Mỗi phác đồ được xây dựng sau khi biết chính xác loại nám của bạn — không có gói chung áp dụng cho tất cả.
          </p>
          <Link
            href="/dat-lich"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-full transition-colors"
          >
            Đặt thăm khám miễn phí →
          </Link>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">Các Liệu Trình</h2>
            <p className="text-muted max-w-xl mx-auto">
              Bắt đầu từ buổi thăm khám miễn phí để biết liệu trình nào phù hợp với loại nám và tình trạng của bạn.
            </p>
          </div>

          <div className="space-y-6">
            {services.map((s) => (
              <div key={s.id} className="bg-white rounded-2xl border border-border overflow-hidden">
                <div className="grid md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-border">
                  <div className="md:col-span-3 p-6 md:p-8">
                    <span className="inline-block text-xs font-semibold text-primary border border-primary/30 px-3 py-1 rounded-full mb-4">
                      {s.tag}
                    </span>
                    <h3 className="text-xl font-bold text-charcoal mb-3">{s.title}</h3>
                    <p className="text-sm text-muted leading-relaxed mb-5">{s.desc}</p>
                    <ul className="space-y-2">
                      {s.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-charcoal">
                          <span className="text-primary mt-0.5 shrink-0">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:col-span-2 p-6 md:p-8 bg-cream flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-muted mb-1">Thời gian / buổi</p>
                      <p className="font-bold text-charcoal mb-4">{s.duration}</p>
                      <p className="text-xs text-muted mb-1">Chi phí</p>
                      <p className="text-xl font-bold text-primary">{s.price}</p>
                      <p className="text-xs text-muted mt-1">{s.priceNote}</p>
                    </div>
                    <Link
                      href="/dat-lich"
                      className="mt-6 inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
                    >
                      {s.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow max-w-3xl">
          <h2 className="text-2xl font-bold text-charcoal mb-8 text-center">Câu Hỏi Thường Gặp</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-6 bg-cream rounded-xl border border-border">
                <h3 className="font-bold text-charcoal mb-2">{faq.q}</h3>
                <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary">
        <div className="container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Chưa Biết Mình Thuộc Loại Nám Nào?
          </h2>
          <p className="text-white/80 mb-8 max-w-md mx-auto">
            Buổi thăm khám đầu tiên miễn phí — 30 phút, bạn sẽ biết đủ để quyết định bước tiếp theo.
          </p>
          <Link
            href="/dat-lich"
            className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-full hover:bg-cream transition-colors"
          >
            Đặt lịch thăm khám ngay →
          </Link>
        </div>
      </section>
    </>
  );
}
