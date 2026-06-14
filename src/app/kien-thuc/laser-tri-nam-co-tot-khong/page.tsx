import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Laser Trị Nám Có Tốt Không? Khi Nào Nên Làm, Khi Nào Không",
  description: "Sự thật về laser trị nám: phù hợp với loại nào, nguy hiểm với loại nào. Tìm hiểu trước khi quyết định bỏ tiền làm laser trị nám.",
};

export default function Post3() {
  return (
    <>
      <article className="pt-32 pb-16">
        <div className="container-narrow max-w-3xl">
          <div className="mb-8">
            <Link href="/kien-thuc" className="text-sm text-primary hover:underline">← Quay lại Blog</Link>
          </div>
          <span className="text-xs font-semibold text-primary border border-primary/30 px-3 py-1 rounded-full">Phương pháp điều trị</span>
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mt-4 mb-3 leading-tight">
            Laser Trị Nám Có Tốt Không? Khi Nào Nên Làm, Khi Nào Không
          </h1>
          <p className="text-muted text-sm mb-8">Đọc 8 phút · DS LAN SPA</p>

          <div className="space-y-6 text-charcoal">
            <p className="text-lg leading-relaxed text-muted">
              Laser trị nám là một trong những câu hỏi chúng tôi nhận được nhiều nhất — và câu trả lời không đơn giản là "có" hay "không". Laser là công cụ, hiệu quả hay hại phụ thuộc hoàn toàn vào việc dùng đúng loại nám.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Laser hoạt động như thế nào với nám?</h2>
            <p className="leading-relaxed text-muted">
              Laser phá vỡ các cụm melanin bằng năng lượng ánh sáng. Melanin hấp thụ năng lượng, vỡ ra thành các mảnh nhỏ hơn, và cơ thể đào thải dần. Nghe có vẻ lý tưởng — nhưng vấn đề nằm ở phản ứng của da sau đó.
            </p>
            <p className="leading-relaxed text-muted">
              Khi da bị tổn thương (kể cả tổn thương có kiểm soát từ laser), melanocyte — tế bào tạo sắc tố — nhận tín hiệu "viêm" và kích hoạt sản xuất thêm melanin để "bảo vệ" da. Với nám chân sâu hoặc nám nội tiết, phản ứng này có thể mạnh hơn mức cần thiết, dẫn đến nám tái phát đậm hơn ban đầu. Hiện tượng này gọi là <strong>post-inflammatory hyperpigmentation (PIH)</strong>.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Khi nào laser PHÙ HỢP?</h2>
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 space-y-2">
              <p className="font-semibold text-green-800 text-sm">Laser cho kết quả tốt khi:</p>
              <ul className="space-y-2 text-green-700 text-sm pl-2">
                <li>✓ Nám mảng nông (epidermal) — melanin nằm gần bề mặt, laser phá vỡ hiệu quả</li>
                <li>✓ Da đã được chuẩn bị đúng cách trước: dùng kem ức chế melanin 4–6 tuần trước</li>
                <li>✓ Thực hiện vào mùa ít nắng hoặc người có thể tránh nắng nghiêm túc sau</li>
                <li>✓ Kết hợp với phác đồ chăm sóc sau laser đầy đủ</li>
              </ul>
            </div>

            <h2 className="text-xl font-bold text-charcoal mt-8">Khi nào laser CÓ THỂ GÂY HẠI?</h2>
            <div className="bg-red-50 border border-red-200 rounded-xl p-5 space-y-2">
              <p className="font-semibold text-red-800 text-sm">Cần thận trọng hoặc tránh laser khi:</p>
              <ul className="space-y-2 text-red-700 text-sm pl-2">
                <li>✗ Nám chân sâu (dermal) — laser không với tới tầng sâu, kích thích viêm không cần thiết</li>
                <li>✗ Nám nội tiết đang hoạt động (hormone chưa ổn định) — dễ kích hoạt PIH</li>
                <li>✗ Da đang trong trạng thái viêm, mụn, hoặc nhạy cảm</li>
                <li>✗ Không chuẩn bị da trước và chăm sóc đúng sau laser</li>
                <li>✗ Làm laser quá nhiều lần trong thời gian ngắn</li>
              </ul>
            </div>

            <h2 className="text-xl font-bold text-charcoal mt-8">Vậy laser có phải lựa chọn tốt nhất không?</h2>
            <p className="leading-relaxed text-muted">
              Không có câu trả lời chung. Laser là một công cụ trong bộ phác đồ điều trị nám — không phải giải pháp toàn năng cho mọi loại nám. Với nhiều trường hợp nám hỗn hợp hoặc nám nội tiết, kết hợp peel hoá học, điện di và ức chế melanin theo đúng thứ tự cho kết quả tốt hơn và an toàn hơn laser đơn thuần.
            </p>
            <p className="leading-relaxed text-muted">
              Tại DS LAN SPA, chúng tôi đánh giá từng trường hợp trước khi đề xuất bất kỳ phương pháp nào. Nếu laser không phù hợp với loại nám của bạn, chúng tôi sẽ nói thẳng — không phải để từ chối, mà để tránh lãng phí tiền và thời gian.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Câu hỏi nên hỏi trước khi làm laser</h2>
            <ul className="space-y-2 text-muted pl-4">
              <li>• "Tôi có loại nám nào?" — Đây là câu hỏi đầu tiên và quan trọng nhất</li>
              <li>• "Laser loại này phù hợp với loại nám của tôi không?"</li>
              <li>• "Cần chuẩn bị gì trước và chăm sóc như thế nào sau?"</li>
              <li>• "Nếu nám tái phát sau laser, bước tiếp theo là gì?"</li>
            </ul>
            <p className="leading-relaxed text-muted">
              Nếu không nhận được câu trả lời rõ ràng cho các câu hỏi trên — đó là dấu hiệu cần tìm tư vấn kỹ hơn trước khi quyết định.
            </p>
          </div>

          <div className="mt-12 p-6 bg-cream rounded-2xl border border-border">
            <h3 className="font-bold text-charcoal mb-2">Muốn biết laser có phù hợp với nám của bạn không?</h3>
            <p className="text-sm text-muted mb-4">Buổi thăm khám phân loại nám đầu tiên tại DS LAN SPA là miễn phí. Chúng tôi sẽ nói thật — laser phù hợp hay không.</p>
            <Link href="/dat-lich" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Đặt lịch thăm khám miễn phí →
            </Link>
          </div>
        </div>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Laser Trị Nám Có Tốt Không? Khi Nào Nên Làm, Khi Nào Không",
        "author": { "@type": "Organization", "name": "DS LAN SPA" },
        "publisher": { "@type": "Organization", "name": "DS LAN SPA" },
        "datePublished": "2024-05-10",
      })}} />
    </>
  );
}
