import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nám Sau Sinh Có Điều Trị Được Không? Câu Trả Lời Thật",
  description: "Nám sau sinh điều trị được không? Khi nào nên bắt đầu? Bài viết giải thích cơ chế nám nội tiết sau sinh và phác đồ phù hợp từng giai đoạn.",
};

export default function Post2() {
  return (
    <>
      <article className="pt-32 pb-16">
        <div className="container-narrow max-w-3xl">
          <div className="mb-8">
            <Link href="/kien-thuc" className="text-sm text-primary hover:underline">← Quay lại Blog</Link>
          </div>
          <span className="text-xs font-semibold text-primary border border-primary/30 px-3 py-1 rounded-full">Nám sau sinh</span>
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mt-4 mb-3 leading-tight">
            Nám Sau Sinh Có Điều Trị Được Không? Câu Trả Lời Thật Từ Chuyên Gia
          </h1>
          <p className="text-muted text-sm mb-8">Đọc 6 phút · DS LAN SPA</p>

          <div className="space-y-6 text-charcoal">
            <p className="text-lg leading-relaxed text-muted">
              Câu trả lời ngắn: <strong>Điều trị được</strong> — nhưng thời điểm bắt đầu quan trọng hơn phương pháp bạn chọn. Nhiều chị em vội vàng điều trị ngay sau sinh và không thấy kết quả, không phải vì liệu trình kém mà vì hormone chưa ổn định.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Tại sao lại bị nám sau sinh?</h2>
            <p className="leading-relaxed text-muted">
              Trong thai kỳ, estrogen và progesterone tăng cao kích thích các tế bào melanocyte (tế bào tạo sắc tố) hoạt động mạnh hơn. Kết quả: melanin sản xuất nhiều hơn, tích tụ thành mảng nám — thường ở má, trán, môi trên và mũi.
            </p>
            <p className="leading-relaxed text-muted">
              Sau sinh, hormone bắt đầu giảm dần, nhưng không giảm ngay lập tức. Nếu bạn đang cho con bú, prolactin tiếp tục duy trì ở mức cao — và melanocyte tiếp tục nhận tín hiệu kích hoạt.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Nám sau sinh có tự hết không?</h2>
            <p className="leading-relaxed text-muted">
              Một số trường hợp nám thai kỳ nhạt dần trong vòng 3–6 tháng sau khi nội tiết ổn định. Nhưng đây là trường hợp thiểu số. Với hầu hết phụ nữ:
            </p>
            <ul className="space-y-2 text-muted pl-4">
              <li>• Nếu sau 6 tháng ngừng cho con bú mà nám vẫn không nhạt → nám đã bám rễ, cần can thiệp</li>
              <li>• Nếu nám xuất hiện từ lần sinh thứ 2 trở đi → thường đậm hơn và khó tự nhạt</li>
              <li>• Nếu có tiền sử gia đình bị nám → nguy cơ bám lâu dài cao hơn</li>
            </ul>

            <h2 className="text-xl font-bold text-charcoal mt-8">Khi nào nên bắt đầu điều trị?</h2>
            <div className="bg-cream border border-border rounded-xl p-5 space-y-3">
              <div className="flex gap-3">
                <span className="text-primary font-bold shrink-0">✓</span>
                <div>
                  <p className="font-semibold text-charcoal text-sm">Đang cho con bú</p>
                  <p className="text-sm text-muted">Chăm sóc nhẹ nhàng: chống nắng SPF 50+, tránh hoạt chất mạnh. Chưa nên dùng peel hay kem chứa hydroquinone.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-primary font-bold shrink-0">✓</span>
                <div>
                  <p className="font-semibold text-charcoal text-sm">Sau 3 tháng ngừng cho con bú</p>
                  <p className="text-sm text-muted">Hormone bắt đầu ổn định. Có thể bắt đầu thăm khám phân loại nám và xây dựng phác đồ nhẹ.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-primary font-bold shrink-0">✓</span>
                <div>
                  <p className="font-semibold text-charcoal text-sm">Sau 6 tháng ngừng cho con bú</p>
                  <p className="text-sm text-muted">Thời điểm lý tưởng nhất để bắt đầu liệu trình đầy đủ. Hormone ổn định, phác đồ cho kết quả tốt và bền hơn.</p>
                </div>
              </div>
            </div>

            <h2 className="text-xl font-bold text-charcoal mt-8">Phác đồ điều trị nám sau sinh khác gì so với nám thông thường?</h2>
            <p className="leading-relaxed text-muted">
              Nám nội tiết sau sinh thường là nám hỗn hợp (cả tầng nông lẫn sâu) và rất nhạy cảm với kích thích. Vì vậy phác đồ cần:
            </p>
            <ul className="space-y-2 text-muted pl-4">
              <li>• <strong>Bắt đầu nhẹ, tăng dần</strong> — không tấn công ngay với cường độ cao</li>
              <li>• <strong>Ưu tiên ức chế melanin</strong> trước khi làm sạch sắc tố cũ</li>
              <li>• <strong>Chú trọng chống nắng</strong> — đây là yếu tố quyết định kết quả duy trì</li>
              <li>• <strong>Theo dõi phản ứng da</strong> sau từng buổi, điều chỉnh linh hoạt</li>
            </ul>

            <h2 className="text-xl font-bold text-charcoal mt-8">Kỳ vọng thực tế</h2>
            <p className="leading-relaxed text-muted">
              Nám sau sinh thường cần 4–6 tháng điều trị để thấy kết quả rõ. Kết quả tốt nhất đạt được khi kết hợp liệu trình spa với skincare tại nhà đúng cách và chống nắng nghiêm túc.
            </p>
            <p className="leading-relaxed text-muted">
              Một điều quan trọng cần biết: nám nội tiết có xu hướng tái phát nếu hormone thay đổi lại (mang thai lần tiếp, thay đổi thuốc tránh thai, tiền mãn kinh). Phác đồ duy trì sau điều trị giúp kiểm soát nguy cơ này.
            </p>
          </div>

          <div className="mt-12 p-6 bg-cream rounded-2xl border border-border">
            <h3 className="font-bold text-charcoal mb-2">Bạn đang lo lắng về nám sau sinh?</h3>
            <p className="text-sm text-muted mb-4">DS LAN SPA có phác đồ riêng cho nám sau sinh, phù hợp từng giai đoạn — kể cả khi đang cho con bú. Thăm khám miễn phí, không áp lực.</p>
            <Link href="/dat-lich" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Đặt lịch tư vấn miễn phí →
            </Link>
          </div>
        </div>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Nám Sau Sinh Có Điều Trị Được Không? Câu Trả Lời Thật Từ Chuyên Gia",
        "author": { "@type": "Organization", "name": "DS LAN SPA" },
        "publisher": { "@type": "Organization", "name": "DS LAN SPA" },
        "datePublished": "2024-05-20",
      })}} />
    </>
  );
}
