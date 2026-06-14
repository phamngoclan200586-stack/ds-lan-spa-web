import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kết Quả Thực Tế — Trước & Sau Điều Trị Nám",
  description:
    "Kết quả điều trị nám thực tế tại DS LAN SPA. Ảnh và phản hồi từ khách hàng thực, có sự đồng ý đăng tải. Kết quả có thể khác nhau tuỳ từng người.",
};

const cases = [
  {
    id: 1,
    name: "Chị Hương",
    age: 38,
    namType: "Nám hỗn hợp sau sinh",
    duration: "8 buổi · 3 tháng",
    improvement: "Mờ 60–70% vùng má và trán",
    quote:
      "Lần đầu tiên được giải thích rõ ràng về loại nám của mình trước khi điều trị. Biết mình đang điều trị cái gì thì mình kiên nhẫn hơn nhiều.",
    detail:
      "Nám xuất hiện sau sinh lần 2, tập trung vùng má và đuôi mắt. Được phân loại là nám hỗn hợp tầng giữa. Phác đồ kết hợp kiểm soát hormone và ức chế melanin. Sau 8 buổi, vùng má mờ rõ, vùng đuôi mắt còn nhạt nhẹ.",
  },
  {
    id: 2,
    name: "Chị Lan Anh",
    age: 34,
    namType: "Nám nội tiết",
    duration: "6 buổi · 4 tháng",
    improvement: "Mờ đều 50–60%",
    quote:
      "Không hứa hẹn quá mức nhưng nói thật về tiến trình. Mình thấy tin tưởng hơn những chỗ cam kết quá nhiều.",
    detail:
      "Nám nội tiết sau khi thay đổi thuốc tránh thai. Hormone về mức bình thường trước khi bắt đầu điều trị. Kết quả ổn định hơn so với lần điều trị ở spa cũ vì đã giải quyết gốc rễ trước.",
  },
  {
    id: 3,
    name: "Chị Minh Thư",
    age: 45,
    namType: "Nám mãn tính nhiều năm",
    duration: "12 buổi · 6 tháng",
    improvement: "Vùng má mờ rõ, vùng trán còn nhạt dần",
    quote:
      "Họ nói thật từ đầu — nám này không hết được 100%, nhưng có thể kiểm soát. Mình không bị thất vọng vì kỳ vọng đúng.",
    detail:
      "Nám sâu lâu năm, đã thử laser 2 lần ở nơi khác không hiệu quả. Phác đồ chuyên sâu kết hợp đa tầng. Sau 6 tháng, da đều màu hơn hẳn, nám không còn đậm gần như màu gốc.",
  },
  {
    id: 4,
    name: "Chị Thu Nga",
    age: 41,
    namType: "Nám mảng nông",
    duration: "5 buổi · 2 tháng",
    improvement: "Mờ 70–80%, kết quả nhanh nhất",
    quote:
      "Nám của mình loại nông nên đáp ứng tốt. Thấy nhạt rõ từ buổi thứ 3. Giờ chỉ cần duy trì.",
    detail:
      "Nám mảng nông do nắng, màu nâu rõ nét. Loại này đáp ứng tốt nhất với điều trị — thấy kết quả nhanh và duy trì tốt nếu chống nắng đúng cách.",
  },
];

export default function KetQuaPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-cream">
        <div className="container-narrow text-center">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Minh chứng thực tế</p>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-5">Kết Quả Thực Tế</h1>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Phản hồi và tiến trình từ khách hàng thực. Đăng với sự đồng ý của từng người.
          </p>
          <p className="mt-4 text-xs text-muted max-w-lg mx-auto">
            Kết quả có thể khác nhau tuỳ loại nám, cơ địa và độ tuân thủ phác đồ.
            DS LAN SPA không cam kết kết quả tương tự cho tất cả mọi người.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="mb-10 p-5 bg-cream border border-primary/20 rounded-xl text-sm text-charcoal max-w-2xl mx-auto text-center">
            <strong>Về ảnh trước–sau:</strong> Chúng tôi đang thu thập ảnh từ khách hàng đã đồng ý đăng.
            Nếu bạn muốn xem ảnh thực tế, hãy{" "}
            <a href="https://zalo.me/0973208735" target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              nhắn Zalo
            </a>{" "}
            — chúng tôi có thể chia sẻ trực tiếp.
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {cases.map((c) => (
              <div key={c.id} className="bg-white rounded-2xl border border-border overflow-hidden">
                <a
                  href="https://zalo.me/0973208735"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-br from-cream to-primary/10 h-48 flex flex-col items-center justify-center border-b border-border hover:from-primary/10 hover:to-primary/20 transition-colors cursor-pointer block"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center mb-3 group-hover:bg-primary/25 transition-colors">
                    <span className="text-2xl">📸</span>
                  </div>
                  <p className="text-sm font-semibold text-charcoal">Xem ảnh trước–sau</p>
                  <p className="text-xs text-primary mt-1 font-medium group-hover:underline">Nhắn Zalo để nhận ngay →</p>
                </a>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-charcoal">{c.name} · {c.age} tuổi</h3>
                      <p className="text-sm text-muted">{c.namType}</p>
                    </div>
                    <span className="text-xs font-medium text-primary border border-primary/30 px-3 py-1 rounded-full shrink-0">
                      {c.duration}
                    </span>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 mb-4">
                    <p className="text-xs text-green-700 font-semibold">Kết quả: {c.improvement}</p>
                  </div>
                  <p className="text-sm text-charcoal leading-relaxed mb-4 italic">
                    &ldquo;{c.quote}&rdquo;
                  </p>
                  <details className="group">
                    <summary className="text-xs text-muted cursor-pointer hover:text-primary transition-colors list-none flex items-center gap-1">
                      <span className="group-open:rotate-90 transition-transform inline-block">▶</span>
                      Chi tiết phác đồ
                    </summary>
                    <p className="text-xs text-muted leading-relaxed mt-3 pl-4 border-l-2 border-border">
                      {c.detail}
                    </p>
                  </details>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container-narrow max-w-2xl">
          <h2 className="text-2xl font-bold text-charcoal text-center mb-8">Điều Gì Tạo Ra Sự Khác Biệt?</h2>
          <div className="space-y-4">
            {[
              {
                icon: "🔍",
                title: "Phân loại đúng loại nám trước khi bắt đầu",
                desc: "Nám sâu và nám nông cần cách điều trị hoàn toàn khác nhau. Dùng chung phương pháp cho cả hai là lý do nhiều người không thấy kết quả.",
              },
              {
                icon: "📊",
                title: "Theo dõi ảnh so sánh mỗi 4 buổi",
                desc: "Chụp ảnh dưới cùng điều kiện ánh sáng sau mỗi chu kỳ để đánh giá tiến trình thực tế, không phụ thuộc cảm giác chủ quan.",
              },
              {
                icon: "🔄",
                title: "Điều chỉnh phác đồ theo phản ứng da",
                desc: "Nếu da không đáp ứng như dự kiến, phác đồ được điều chỉnh — không tiếp tục cùng hướng mà không xem xét lại.",
              },
              {
                icon: "🌿",
                title: "Trung thực về giới hạn",
                desc: "Một số loại nám cần duy trì lâu dài, không điều trị một lần là xong. Nói thật về điều này từ đầu giúp khách đặt kỳ vọng đúng và kiên nhẫn hơn.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-5 bg-white rounded-xl border border-border">
                <span className="text-2xl shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-charcoal mb-1 text-sm">{item.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-charcoal">
        <div className="container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Kết Quả Của Bạn Bắt Đầu Từ Buổi Thăm Khám
          </h2>
          <p className="text-white/70 mb-8 max-w-md mx-auto">
            Phân loại đúng loại nám là bước quan trọng nhất. Miễn phí, không cam kết.
          </p>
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
