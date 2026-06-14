import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kem Trị Nám Tự Chọn: Thành Phần Nên Tìm và Nên Tránh",
  description: "Hướng dẫn chọn kem trị nám đúng: Hydroquinone, Kojic acid, Vitamin C, Niacinamide hoạt động thế nào? Thành phần nào có thể gây hại nếu dùng sai?",
};

const ingredients = [
  { name: "Niacinamide (Vitamin B3)", rating: "An toàn, đa năng", color: "green", desc: "Ức chế chuyển melanin từ melanocyte sang tế bào da. Phù hợp mọi loại da, kể cả da nhạy. Hiệu quả nhất ở nồng độ 4–5%. Có thể dùng sáng lẫn tối.", suitable: "Phù hợp: Mọi loại nám, đặc biệt tốt để duy trì sau điều trị" },
  { name: "Vitamin C (L-Ascorbic acid)", rating: "Tốt, cần bảo quản đúng", color: "yellow", desc: "Chống oxy hoá, ức chế tyrosinase (enzyme tạo melanin), làm sáng da. Hiệu quả ở nồng độ 10–20%. Không bền — dễ bị oxy hoá, cần bảo quản tránh ánh sáng.", suitable: "Phù hợp: Nám nông, dùng vào buổi sáng kết hợp SPF" },
  { name: "Alpha Arbutin", rating: "An toàn, hiệu quả ổn định", color: "green", desc: "Dạng ổn định hơn của arbutin, ức chế tyrosinase. Ít gây kích ứng hơn hydroquinone, phù hợp dùng lâu dài.", suitable: "Phù hợp: Mọi loại nám, đặc biệt da nhạy" },
  { name: "Kojic Acid", rating: "Hiệu quả, cần thận trọng", color: "yellow", desc: "Ức chế tyrosinase mạnh. Một số người bị kích ứng (đỏ, ngứa). Không dùng quá 2% nồng độ. Không nên dùng lâu dài liên tục mà không có chỉ định.", suitable: "Phù hợp: Nám nông, dùng ngắn hạn dưới hướng dẫn" },
  { name: "Hydroquinone", rating: "Mạnh nhất, cần kê đơn", color: "orange", desc: "Tiêu chuẩn vàng điều trị nám nhưng phải dùng có kiểm soát. Tại Việt Nam cần kê đơn bác sĩ. Không dùng quá 3 tháng liên tục. Dừng đột ngột có thể gây nám bật lại.", suitable: "Phù hợp: Nám nông dưới chỉ định chuyên gia. Không tự mua dùng." },
  { name: "Retinol / Retinoids", rating: "Hỗ trợ tốt, cần thích nghi", color: "yellow", desc: "Tăng tốc chu kỳ tái tạo da, giúp đẩy melanin ra ngoài. Dùng buổi tối. Ban đầu da có thể bong tróc, đỏ — cần bắt đầu nồng độ thấp.", suitable: "Phù hợp: Hỗ trợ điều trị nám, dùng kèm kem dưỡng và SPF" },
];

export default function Post4() {
  const colorMap: Record<string, string> = {
    green: "bg-green-50 border-green-200 text-green-800",
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-800",
    orange: "bg-orange-50 border-orange-200 text-orange-800",
  };

  return (
    <>
      <article className="pt-32 pb-16">
        <div className="container-narrow max-w-3xl">
          <div className="mb-8">
            <Link href="/kien-thuc" className="text-sm text-primary hover:underline">← Quay lại Blog</Link>
          </div>
          <span className="text-xs font-semibold text-primary border border-primary/30 px-3 py-1 rounded-full">Chăm sóc tại nhà</span>
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mt-4 mb-3 leading-tight">
            Kem Trị Nám Tự Chọn: Những Thành Phần Nên Tìm và Nên Tránh
          </h1>
          <p className="text-muted text-sm mb-8">Đọc 9 phút · DS LAN SPA</p>

          <div className="space-y-6 text-charcoal">
            <p className="text-lg leading-relaxed text-muted">
              Kệ kem trị nám ở hiệu thuốc hay trên Shopee có hàng trăm sản phẩm, mỗi cái quảng cáo "mờ nám 90% sau 4 tuần". Làm sao biết cái nào thật sự hoạt động — và cái nào có thể gây hại nếu dùng sai?
            </p>

            <p className="leading-relaxed text-muted">
              Câu trả lời nằm ở thành phần hoạt chất, không phải thương hiệu hay giá tiền. Dưới đây là 6 thành phần phổ biến nhất trong kem trị nám và những điều bạn cần biết về từng loại.
            </p>

            <div className="space-y-5 mt-8">
              {ingredients.map((ing) => (
                <div key={ing.name} className="border border-border rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between p-4 bg-cream">
                    <h3 className="font-bold text-charcoal">{ing.name}</h3>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${colorMap[ing.color]}`}>
                      {ing.rating}
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="text-sm text-muted leading-relaxed">{ing.desc}</p>
                    <p className="text-xs text-primary font-semibold">{ing.suitable}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-xl font-bold text-charcoal mt-8">Thành phần nào NÊN TRÁNH?</h2>
            <div className="bg-red-50 border border-red-200 rounded-xl p-5 space-y-3">
              <ul className="space-y-3 text-red-700 text-sm">
                <li><strong>Mercury (thuỷ ngân):</strong> Vẫn xuất hiện trong một số kem không rõ nguồn gốc. Cực kỳ độc hại, gây hại thận và thần kinh. Tránh tuyệt đối.</li>
                <li><strong>Corticosteroid (steroid bôi da):</strong> Làm mỏng da lâu dài, gây phụ thuộc và rebound nám nặng hơn khi ngừng.</li>
                <li><strong>Kem trị nám không có thành phần rõ ràng:</strong> Nếu nhãn chỉ ghi "chiết xuất thảo dược" mà không có INCI name — không biết đang bôi gì vào da.</li>
              </ul>
            </div>

            <h2 className="text-xl font-bold text-charcoal mt-8">Kem trị nám có thể thay thế liệu trình spa không?</h2>
            <p className="leading-relaxed text-muted">
              Kem trị nám tại nhà là phần <strong>duy trì và hỗ trợ</strong>, không phải điều trị chính cho nám hỗn hợp hoặc nám sâu. Với nám nông giai đoạn đầu, kem có hoạt chất đúng kết hợp chống nắng nghiêm túc có thể đủ. Nhưng với nám đã bám lâu hoặc nám sâu, kem chỉ làm chậm quá trình tối màu, không làm mờ đáng kể phần sắc tố đã tích tụ ở tầng sâu.
            </p>
          </div>

          <div className="mt-12 p-6 bg-cream rounded-2xl border border-border">
            <h3 className="font-bold text-charcoal mb-2">Không chắc kem mình đang dùng có phù hợp không?</h3>
            <p className="text-sm text-muted mb-4">Mang theo sản phẩm bạn đang dùng đến buổi thăm khám — DS LAN SPA sẽ đánh giá và tư vấn có nên tiếp tục hay thay thế.</p>
            <Link href="/dat-lich" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Đặt lịch tư vấn miễn phí →
            </Link>
          </div>
        </div>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Kem Trị Nám Tự Chọn: Những Thành Phần Nên Tìm và Nên Tránh",
        "author": { "@type": "Organization", "name": "DS LAN SPA" },
        "publisher": { "@type": "Organization", "name": "DS LAN SPA" },
        "datePublished": "2024-04-28",
      })}} />
    </>
  );
}
