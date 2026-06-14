import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tại Sao Chống Nắng Là Bước Không Thể Bỏ Khi Trị Nám",
  description: "Chống nắng ảnh hưởng đến kết quả trị nám như thế nào? SPF bao nhiêu là đủ? Dùng sai cách thì không có tác dụng — tất cả trong bài viết này.",
};

export default function Post5() {
  return (
    <>
      <article className="pt-32 pb-16">
        <div className="container-narrow max-w-3xl">
          <div className="mb-8">
            <Link href="/kien-thuc" className="text-sm text-primary hover:underline">← Quay lại Blog</Link>
          </div>
          <span className="text-xs font-semibold text-primary border border-primary/30 px-3 py-1 rounded-full">Chăm sóc tại nhà</span>
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mt-4 mb-3 leading-tight">
            Tại Sao Chống Nắng Là Bước Không Thể Bỏ Trong Điều Trị Nám
          </h1>
          <p className="text-muted text-sm mb-8">Đọc 5 phút · DS LAN SPA</p>

          <div className="space-y-6 text-charcoal">
            <p className="text-lg leading-relaxed text-muted">
              Trong tất cả các bước chăm sóc khi điều trị nám, chống nắng là bước mà hầu hết khách của DS LAN SPA bỏ qua hoặc làm chưa đúng — và đây cũng là lý do phổ biến nhất khiến kết quả không giữ được.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Nắng gây ra nám như thế nào?</h2>
            <p className="leading-relaxed text-muted">
              Tia UV (đặc biệt UVA và UVB) kích thích melanocyte — tế bào tạo sắc tố da — sản xuất melanin như một cơ chế tự bảo vệ. Với da bình thường, melanin phân bố đều. Với da có nám, các cụm melanocyte hoạt động quá mức tạo ra sự tập trung sắc tố không đồng đều.
            </p>
            <p className="leading-relaxed text-muted">
              Điều quan trọng: tia UVA xuyên qua kính cửa sổ và vẫn hiện diện kể cả ngày mây. Ngồi gần cửa sổ 8 tiếng/ngày mà không có kem chống nắng vẫn đang tiếp xúc UVA liên tục.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Chống nắng ảnh hưởng đến liệu trình điều trị như thế nào?</h2>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
              <p className="font-semibold text-charcoal mb-3 text-sm">Hãy tưởng tượng điều trị nám như đổ nước ra khỏi xô:</p>
              <ul className="space-y-2 text-sm text-muted">
                <li>• Liệu trình spa = múc nước ra</li>
                <li>• Chống nắng = bịt lỗ thủng ở đáy xô</li>
                <li>• Không chống nắng = đổ bao nhiêu nước ra cũng có nước mới đổ vào</li>
              </ul>
            </div>
            <p className="leading-relaxed text-muted mt-3">
              Chống nắng không giúp mờ nám đã có — nó <strong>bảo vệ kết quả điều trị</strong> và ngăn nám tối màu thêm trong quá trình điều trị. Thiếu bước này, mọi liệu trình đều kém hiệu quả hơn đáng kể.
            </p>

            <h2 className="text-xl font-bold text-charcoal mt-8">Dùng chống nắng đúng cách</h2>
            <div className="space-y-4">
              {[
                { title: "SPF 50+ và PA++++", desc: "SPF bảo vệ UVB, PA bảo vệ UVA. Khi điều trị nám, cần cả hai. PA++++ là mức bảo vệ UVA cao nhất." },
                { title: "Lượng đủ: 1/4 muỗng cà phê cho mặt", desc: "Hầu hết mọi người bôi ít hơn 1/4 lượng cần thiết — lúc đó SPF 50 chỉ còn tác dụng như SPF 10–15." },
                { title: "Bôi lại mỗi 2 tiếng khi ra nắng", desc: "Chống nắng bị phân hủy bởi mồ hôi, ánh sáng và tiếp xúc. Bôi 1 lần buổi sáng rồi ra ngoài cả ngày là không đủ." },
                { title: "Ngay cả khi ở trong nhà", desc: "Gần cửa sổ, dưới đèn LED mạnh hoặc màn hình máy tính phát ánh sáng xanh — vẫn cần chống nắng nếu ngồi tiếp xúc nhiều giờ." },
                { title: "Chọn chống nắng phổ rộng (broad spectrum)", desc: "Ghi rõ 'broad spectrum' hoặc 'UVA/UVB protection' trên nhãn. Không nên chỉ dùng loại ghi SPF mà không có thông tin UVA." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 bg-cream rounded-xl border border-border">
                  <span className="text-primary font-bold shrink-0 text-lg">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-charcoal text-sm">{item.title}</p>
                    <p className="text-sm text-muted mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-xl font-bold text-charcoal mt-8">Chống nắng vật lý hay hoá học?</h2>
            <p className="leading-relaxed text-muted">
              <strong>Chống nắng vật lý</strong> (mineral sunscreen, chứa Zinc oxide/Titanium dioxide): Phản chiếu tia UV, ít gây kích ứng, phù hợp da nhạy cảm và da đang điều trị. Nhược điểm: có thể để lại vệt trắng.
            </p>
            <p className="leading-relaxed text-muted">
              <strong>Chống nắng hoá học</strong> (chemical sunscreen): Hấp thụ và chuyển hoá tia UV. Thường không để lại vệt trắng. Một số hoạt chất như oxybenzone có thể gây kích ứng với da nhạy.
            </p>
            <p className="leading-relaxed text-muted">
              Khi đang điều trị nám, DS LAN SPA thường khuyến nghị <strong>chống nắng vật lý hoặc hỗn hợp</strong> (hybrid) vì ít nguy cơ kích ứng và ổn định hơn dưới ánh nắng mạnh.
            </p>
          </div>

          <div className="mt-12 p-6 bg-cream rounded-2xl border border-border">
            <h3 className="font-bold text-charcoal mb-2">Đang điều trị nám mà không thấy kết quả?</h3>
            <p className="text-sm text-muted mb-4">Chống nắng sai cách là nguyên nhân số 1. Đặt lịch thăm khám để DS LAN SPA rà soát toàn bộ routine của bạn.</p>
            <Link href="/dat-lich" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Đặt lịch tư vấn miễn phí →
            </Link>
          </div>
        </div>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Tại Sao Chống Nắng Là Bước Không Thể Bỏ Trong Điều Trị Nám",
        "author": { "@type": "Organization", "name": "DS LAN SPA" },
        "publisher": { "@type": "Organization", "name": "DS LAN SPA" },
        "datePublished": "2024-04-15",
      })}} />
    </>
  );
}
