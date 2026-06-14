"use client";
import Link from "next/link";
import { useState } from "react";

const posts = [
  { slug: "4-loai-nam-da-mat", category: "Kiến thức cơ bản", title: "4 Loại Nám Da Mặt và Tại Sao Điều Trị Đúng Loại Quan Trọng Hơn Điều Trị Mạnh", excerpt: "Nhiều người điều trị nám không thấy kết quả không phải vì phương pháp kém — mà vì đang điều trị sai loại nám. Bài viết giải thích 4 loại nám chính và cách phân biệt.", readTime: "7 phút", date: "2024-06-01", featured: true },
  { slug: "nam-sau-sinh-co-dieu-tri-duoc-khong", category: "Nám sau sinh", title: "Nám Sau Sinh Có Điều Trị Được Không? Câu Trả Lời Thật Từ Chuyên Gia", excerpt: "Nám sau sinh là loại nám đặc thù liên quan đến thay đổi nội tiết. Không phải cứ thấy nám là điều trị ngay — thời điểm bắt đầu rất quan trọng.", readTime: "6 phút", date: "2024-05-20", featured: true },
  { slug: "laser-tri-nam-co-tot-khong", category: "Phương pháp điều trị", title: "Laser Trị Nám Có Tốt Không? Khi Nào Nên Làm, Khi Nào Không", excerpt: "Laser không phải giải pháp tối ưu cho mọi loại nám. Với nám sâu hoặc hỗn hợp, laser có thể kích thích melanin tái sản xuất nhiều hơn.", readTime: "8 phút", date: "2024-05-10", featured: false },
  { slug: "kem-tri-nam-tu-chon-dung-cach", category: "Chăm sóc tại nhà", title: "Kem Trị Nám Tự Chọn: Những Thành Phần Nên Tìm và Nên Tránh", excerpt: "Hydroquinone, Kojic acid, Vitamin C, Niacinamide — mỗi thành phần hoạt động khác nhau với từng loại nám. Chọn sai không chỉ vô ích mà còn có thể gây kích ứng.", readTime: "9 phút", date: "2024-04-28", featured: false },
  { slug: "chong-nang-va-nam", category: "Chăm sóc tại nhà", title: "Tại Sao Chống Nắng Là Bước Không Thể Bỏ Trong Điều Trị Nám", excerpt: "Chống nắng không chỉ ngăn nám tối màu thêm — nó bảo vệ thành quả điều trị và là yếu tố quyết định kết quả có duy trì được không.", readTime: "5 phút", date: "2024-04-15", featured: false },
  { slug: "phan-biet-nam-va-tan-nhang", category: "Kiến thức cơ bản", title: "Nám và Tàn Nhang Khác Nhau Như Thế Nào? Cách Phân Biệt Đơn Giản", excerpt: "Tàn nhang là những chấm nhỏ li ti, nám thường là mảng lớn hơn. Nhưng phân biệt thật sự cần nhìn đúng dưới ánh sáng đúng — bài viết hướng dẫn nhận diện tại nhà.", readTime: "5 phút", date: "2024-04-05", featured: false },
];

const categories = ["Tất cả", "Kiến thức cơ bản", "Nám sau sinh", "Phương pháp điều trị", "Chăm sóc tại nhà"];

export default function KienThucPage() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const filtered = activeCategory === "Tất cả"
    ? posts
    : posts.filter((p) => p.category === activeCategory);

  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <>
      <section className="pt-32 pb-16 bg-cream">
        <div className="container-narrow text-center">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">Kiến thức</p>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-5">Blog & Kiến Thức Nám</h1>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Thông tin trung thực về điều trị nám — không quảng cáo, không hứa hẹn quá, không clickbait.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  activeCategory === cat
                    ? "bg-primary text-white border-primary"
                    : "border-border text-muted hover:border-primary/50 hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted py-16">Không có bài viết nào trong danh mục này.</p>
          )}

          {featured.length > 0 && (
            <div className="mb-10">
              <h2 className="text-xs font-semibold text-muted uppercase tracking-wide mb-5">Bài nổi bật</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {featured.map((post) => (
                  <Link key={post.slug} href={`/kien-thuc/${post.slug}`}
                    className="group block bg-white rounded-2xl border border-border overflow-hidden hover:shadow-md transition-shadow">
                    <div className="bg-gradient-to-br from-primary/10 to-cream h-48 flex items-end p-6">
                      <span className="text-xs font-semibold text-primary bg-white/80 px-3 py-1 rounded-full">{post.category}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-charcoal text-base leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-muted">
                        <span>Đọc {post.readTime}</span>
                        <span className="text-primary font-semibold group-hover:underline">Đọc tiếp →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {rest.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold text-muted uppercase tracking-wide mb-5">
                {activeCategory === "Tất cả" ? "Tất cả bài viết" : activeCategory}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {rest.map((post) => (
                  <Link key={post.slug} href={`/kien-thuc/${post.slug}`}
                    className="group flex gap-4 p-5 bg-white rounded-xl border border-border hover:shadow-sm transition-shadow">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-cream rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-primary font-semibold">{post.category}</span>
                      <h3 className="text-sm font-bold text-charcoal leading-snug mt-0.5 mb-1 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                      <p className="text-xs text-muted">Đọc {post.readTime}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-cream border-t border-border">
        <div className="container-narrow text-center max-w-xl">
          <h2 className="text-2xl font-bold text-charcoal mb-4">Câu Hỏi Của Bạn Chưa Có Trong Blog?</h2>
          <p className="text-muted mb-6 text-sm">Nhắn Zalo trực tiếp — chúng tôi sẽ trả lời cụ thể cho tình trạng nám của bạn.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://zalo.me/0973208735" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0068FF] hover:bg-[#0054CC] text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Nhắn Zalo hỏi trực tiếp
            </a>
            <Link href="/dat-lich"
              className="inline-flex items-center justify-center gap-2 border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Đặt lịch thăm khám miễn phí
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
