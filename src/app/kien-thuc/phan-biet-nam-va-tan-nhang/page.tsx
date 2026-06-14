import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nám và Tàn Nhang Khác Nhau Như Thế Nào? Cách Phân Biệt",
  description: "Nám và tàn nhang trông giống nhau nhưng khác nhau hoàn toàn về cơ chế và cách điều trị. Bài viết hướng dẫn cách phân biệt đơn giản tại nhà.",
};

const differences = [
  { aspect: "Kích thước đốm", nam: "Mảng lớn, viền không đều, có thể lan rộng", tanNhang: "Chấm nhỏ li ti, viền rõ, kích thước đồng đều" },
  { aspect: "Vị trí phổ biến", nam: "Má, trán, mũi, môi trên — thường đối xứng 2 bên", tanNhang: "Mũi, má, vai, cánh tay — vùng tiếp xúc nắng nhiều" },
  { aspect: "Thay đổi theo nắng", nam: "Đậm hơn khi tiếp xúc nắng (đặc biệt nám nông)", tanNhang: "Đậm hơn khi có nắng, nhạt hơn vào mùa đông" },
  { aspect: "Tuổi xuất hiện", nam: "Thường từ 25–35 tuổi trở lên, liên quan hormone", tanNhang: "Có thể xuất hiện từ nhỏ, di truyền" },
  { aspect: "Yếu tố gây ra", nam: "UV + hormone + viêm da + di truyền", tanNhang: "Chủ yếu do tia UV và yếu tố di truyền" },
  { aspect: "Cách điều trị", nam: "Phác đồ phức tạp tuỳ loại, cần phân loại trước", tanNhang: "Laser, IPL hoặc peel thường hiệu quả tốt hơn" },
];

export default function Post6() {
  return (
    <>
      <article className="pt-32 pb-16">
        <div className="container-narrow max-w-3xl">
          <div className="mb-8">
            <Link href="/kien-thuc" className="text-sm text-primary hover:underline">← Quay lại Blog</Link>
          </div>
          <span className="text-xs font-semibold text-primary border border-primary/30 px-3 py-1 rounded-full">Kiến thức cơ bản</span>
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mt-4 mb-3 leading-tight">
            Nám và Tàn Nhang Khác Nhau Như Thế Nào? Cách Phân Biệt Đơn Giản
          </h1>
          <p className="text-muted text-sm mb-8">Đọc 5 phút · DS LAN SPA</p>

          <div className="space-y-6 text-charcoal">
            <p className="text-lg leading-relaxed text-muted">
              "Tôi bị nám hay tàn nhang?" — Đây là câu hỏi chúng tôi nhận được rất thường xuyên. Hai tình trạng này đều là đốm sắc tố trên da nhưng khác nhau hoàn toàn về nguồn gốc, cơ chế và cách điều trị hiệu quả.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Tàn nhang là gì?</h2>
            <p className="leading-relaxed text-muted">
              Tàn nhang (freckles, hay ephelides) là các đốm nhỏ màu nâu nhạt xuất hiện chủ yếu ở vùng tiếp xúc nắng. Chúng hình thành do <strong>yếu tố di truyền</strong> kết hợp với tia UV — một số người sinh ra đã có tế bào melanocyte "siêu nhạy" với ánh nắng. Tàn nhang thường đậm hơn vào mùa hè và nhạt dần vào mùa đông.
            </p>
            <p className="leading-relaxed text-muted">
              Quan trọng: tàn nhang <strong>không phải bệnh</strong> và không gây hại sức khoẻ. Nhiều người chọn không điều trị và chấp nhận như một đặc điểm tự nhiên.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Nám da là gì?</h2>
            <p className="leading-relaxed text-muted">
              Nám (melasma) là các mảng sắc tố lớn hơn, viền không đều, thường xuất hiện ở má, trán, mũi và môi trên. Nám hình thành do nhiều yếu tố phối hợp: UV, hormone, viêm da và di truyền. Không giống tàn nhang, nám không đơn giản nhạt đi vào mùa đông — đặc biệt nám chân sâu hầu như không thay đổi theo mùa.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">So sánh chi tiết</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-cream">
                    <th className="text-left p-3 border border-border font-semibold text-charcoal">Đặc điểm</th>
                    <th className="text-left p-3 border border-border font-semibold text-primary">Nám</th>
                    <th className="text-left p-3 border border-border font-semibold text-charcoal">Tàn nhang</th>
                  </tr>
                </thead>
                <tbody>
                  {differences.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-cream/50"}>
                      <td className="p-3 border border-border font-medium text-charcoal">{row.aspect}</td>
                      <td className="p-3 border border-border text-muted">{row.nam}</td>
                      <td className="p-3 border border-border text-muted">{row.tanNhang}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-xl font-bold text-charcoal mt-8">Cách nhận biết đơn giản tại nhà</h2>
            <div className="space-y-3">
              {[
                { q: "Đốm có kích thước đồng đều và nhỏ li ti?", hint: "Có thể là tàn nhang" },
                { q: "Đốm nhạt rõ vào mùa đông, đậm vào mùa hè?", hint: "Thường là tàn nhang" },
                { q: "Mảng lớn, không đều, xuất hiện sau sinh hoặc dùng thuốc?", hint: "Có thể là nám nội tiết" },
                { q: "Xuất hiện đối xứng ở cả hai bên má/trán?", hint: "Thường là nám" },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 p-4 bg-cream rounded-xl border border-border">
                  <span className="text-primary font-bold shrink-0">?</span>
                  <div>
                    <p className="text-sm font-medium text-charcoal">{item.q}</p>
                    <p className="text-xs text-primary mt-1">{item.hint}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 mt-6">
              <p className="text-sm text-yellow-800 font-semibold mb-1">Lưu ý quan trọng</p>
              <p className="text-sm text-yellow-700 leading-relaxed">
                Nhiều người có cả nám lẫn tàn nhang cùng lúc. Chẩn đoán chính xác cần quan sát dưới đèn Wood's và đánh giá của kỹ thuật viên có kinh nghiệm — tự phân loại qua ảnh có thể dẫn đến điều trị sai.
              </p>
            </div>

            <h2 className="text-xl font-bold text-charcoal mt-8">Điều trị tàn nhang khác nám như thế nào?</h2>
            <p className="leading-relaxed text-muted">
              Tàn nhang thường đáp ứng tốt hơn với laser (IPL, Q-switched) vì melanin nằm ở tầng nông và tập trung thành điểm rõ. Nám phức tạp hơn nhiều — cần xác định đúng loại trước khi chọn phương pháp, và laser không phải lúc nào cũng là lựa chọn tốt nhất.
            </p>
          </div>

          <div className="mt-12 p-6 bg-cream rounded-2xl border border-border">
            <h3 className="font-bold text-charcoal mb-2">Chưa chắc mình bị nám hay tàn nhang?</h3>
            <p className="text-sm text-muted mb-4">DS LAN SPA sẽ phân loại chính xác trong buổi thăm khám miễn phí đầu tiên — từ đó đề xuất phác đồ phù hợp, không điều trị nhầm.</p>
            <Link href="/dat-lich" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Đặt lịch thăm khám miễn phí →
            </Link>
          </div>
        </div>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Nám và Tàn Nhang Khác Nhau Như Thế Nào? Cách Phân Biệt Đơn Giản",
        "author": { "@type": "Organization", "name": "DS LAN SPA" },
        "publisher": { "@type": "Organization", "name": "DS LAN SPA" },
        "datePublished": "2024-04-05",
      })}} />
    </>
  );
}
