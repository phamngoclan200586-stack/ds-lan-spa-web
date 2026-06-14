import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "4 Loại Nám Da Mặt: Phân Biệt và Cách Điều Trị Đúng",
  description: "Hướng dẫn phân biệt 4 loại nám da mặt: nám nông, nám sâu, nám nội tiết, nám hỗn hợp. Tại sao điều trị đúng loại quan trọng hơn điều trị mạnh.",
};

export default function Post1() {
  return (
    <>
      <article className="pt-32 pb-16">
        <div className="container-narrow max-w-3xl">
          <div className="mb-8">
            <Link href="/kien-thuc" className="text-sm text-primary hover:underline">← Quay lại Blog</Link>
          </div>
          <span className="text-xs font-semibold text-primary border border-primary/30 px-3 py-1 rounded-full">Kiến thức cơ bản</span>
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mt-4 mb-3 leading-tight">
            4 Loại Nám Da Mặt và Tại Sao Điều Trị Đúng Loại Quan Trọng Hơn Điều Trị Mạnh
          </h1>
          <p className="text-muted text-sm mb-8">Đọc 7 phút · DS LAN SPA</p>

          <div className="prose prose-slate max-w-none space-y-6 text-charcoal">
            <p className="text-lg leading-relaxed text-muted">
              Bạn đã từng thắc mắc tại sao người bạn dùng cùng loại kem trị nám thấy rõ kết quả, còn bạn dùng 3 tháng không thấy gì? Câu trả lời gần như chắc chắn là: hai người đang có hai loại nám khác nhau.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Tại sao phân loại nám quan trọng hơn tất cả?</h2>
            <p className="leading-relaxed text-muted">
              Nám không phải một bệnh đồng nhất. Có ít nhất 4 loại nám chính, mỗi loại có cơ chế hình thành và vị trí melanin tích tụ hoàn toàn khác nhau. Dùng cùng một phương pháp cho tất cả 4 loại — chỉ đúng cho 1 và sai cho 3 còn lại. Đây là lý do chính khiến nhiều người điều trị mãi mà không thấy kết quả.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Loại 1: Nám mảng nông (Epidermal melasma)</h2>
            <p className="leading-relaxed text-muted">
              Đây là loại phổ biến và <strong>dễ điều trị nhất</strong>. Melanin tích tụ ở lớp thượng bì — tức là phần da ngoài cùng. Đặc điểm nhận biết:
            </p>
            <ul className="space-y-2 text-muted pl-4">
              <li>• Màu nâu rõ nét, viền sắc</li>
              <li>• <strong>Nhạt hơn vào mùa đông</strong>, đậm hơn khi tiếp xúc nắng</li>
              <li>• Dưới đèn Wood's hiện rõ hơn</li>
              <li>• Đáp ứng tốt với peel nhẹ, kem ức chế melanin và chống nắng nghiêm túc</li>
            </ul>
            <p className="leading-relaxed text-muted">
              Nếu bạn có loại nám này và điều trị đúng, kết quả thường thấy sau 6–10 tuần. Tuy nhiên, rất dễ tái phát nếu không chống nắng sau điều trị.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Loại 2: Nám chân sâu (Dermal melasma)</h2>
            <p className="leading-relaxed text-muted">
              Melanin nằm ở lớp trung bì — sâu hơn nhiều so với nám nông. Đây là loại <strong>khó điều trị nhất</strong>. Đặc điểm:
            </p>
            <ul className="space-y-2 text-muted pl-4">
              <li>• Màu xám xanh hoặc nâu xám, viền mờ</li>
              <li>• <strong>Không thay đổi theo nắng hay theo mùa</strong></li>
              <li>• Dưới đèn Wood's không rõ hơn (vì nằm sâu)</li>
              <li>• Laser đơn thuần thường không hiệu quả, có thể làm nặng thêm</li>
            </ul>
            <p className="leading-relaxed text-muted">
              Với nám chân sâu, cần can thiệp theo từng giai đoạn: phá vỡ cụm melanin ở tầng sâu trước, rồi mới ức chế tái tạo. Quá trình thường mất 4–6 tháng.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Loại 3: Nám nội tiết (Hormonal melasma)</h2>
            <p className="leading-relaxed text-muted">
              Xuất hiện do thay đổi hormone — sau sinh, thay đổi thuốc tránh thai, hoặc giai đoạn tiền mãn kinh. Đặc điểm:
            </p>
            <ul className="space-y-2 text-muted pl-4">
              <li>• Xuất hiện đột ngột, lan nhanh</li>
              <li>• Thường ở hai bên má, trán, môi trên</li>
              <li>• Có thể kết hợp cả tầng nông và sâu</li>
              <li>• <strong>Điều trị khi hormone chưa ổn định thường không hiệu quả</strong></li>
            </ul>
            <p className="leading-relaxed text-muted">
              Với nám nội tiết sau sinh, khuyến nghị chờ ít nhất 3–6 tháng sau khi ngừng cho con bú để hormone về mức ổn định trước khi bắt đầu điều trị tích cực.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Loại 4: Nám hỗn hợp (Mixed melasma)</h2>
            <p className="leading-relaxed text-muted">
              Đây là loại <strong>phổ biến nhất</strong> — có cả tầng nông lẫn tầng sâu cùng lúc. Thường gặp ở người trên 35 tuổi hoặc đã bị nám nhiều năm không điều trị. Đặc điểm:
            </p>
            <ul className="space-y-2 text-muted pl-4">
              <li>• Màu không đồng đều, có vùng nâu, vùng xám xanh</li>
              <li>• Một phần nhạt theo nắng, một phần không thay đổi</li>
              <li>• Cần kết hợp nhiều phương pháp theo thứ tự đúng</li>
            </ul>
            <p className="leading-relaxed text-muted">
              Điều trị nám hỗn hợp sai thứ tự — ví dụ tấn công tầng sâu trước khi ổn định tầng nông — có thể kích thích melanin tái sản xuất nhiều hơn.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Làm thế nào để biết mình thuộc loại nào?</h2>
            <p className="leading-relaxed text-muted">
              Phân loại nám chính xác cần dùng đèn Wood's và quan sát kỹ thuật viên có kinh nghiệm — không thể tự phân loại chỉ qua ảnh hoặc mô tả. Đây là lý do tại sao buổi thăm khám đầu tiên quan trọng đến vậy.
            </p>
            <p className="leading-relaxed text-muted">
              Tại DS LAN SPA, buổi thăm khám phân loại nám đầu tiên hoàn toàn miễn phí. Sau 30–45 phút, bạn sẽ biết chính xác loại nám của mình và phác đồ phù hợp — trước khi quyết định bất cứ điều gì.
            </p>
          </div>

          <div className="mt-12 p-6 bg-cream rounded-2xl border border-border">
            <h3 className="font-bold text-charcoal mb-2">Chưa biết mình thuộc loại nám nào?</h3>
            <p className="text-sm text-muted mb-4">Đặt lịch thăm khám miễn phí tại DS LAN SPA — phân loại nám trước, đề xuất phác đồ sau.</p>
            <Link href="/dat-lich" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Đặt lịch thăm khám miễn phí →
            </Link>
          </div>
        </div>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "4 Loại Nám Da Mặt và Tại Sao Điều Trị Đúng Loại Quan Trọng Hơn Điều Trị Mạnh",
        "author": { "@type": "Organization", "name": "DS LAN SPA" },
        "publisher": { "@type": "Organization", "name": "DS LAN SPA" },
        "datePublished": "2024-06-01",
        "description": "Hướng dẫn phân biệt 4 loại nám da mặt và cách điều trị đúng từng loại.",
      })}} />
    </>
  );
}
