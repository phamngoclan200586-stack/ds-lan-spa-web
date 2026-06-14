import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80 pt-14 pb-8">
      <div className="container-narrow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <p className="text-xl font-bold text-white mb-1">DS LAN SPA</p>
            <p className="text-sm text-primary mb-4">Ấm · Thật · Thạo nghề</p>
            <p className="text-sm leading-relaxed">
              Spa chuyên sâu điều trị nám da mặt tại Thủ Dầu Một, Bình Dương.
              Thăm khám phân loại nám cá nhân hoá trước mỗi liệu trình.
            </p>
          </div>

          <div>
            <p className="font-semibold text-white mb-4">Liên kết</p>
            <ul className="space-y-2 text-sm">
              {[
                ["/dich-vu/dieu-tri-nam", "Điều trị nám"],
                ["/ket-qua", "Kết quả thực tế"],
                ["/bang-gia", "Bảng giá"],
                ["/kien-thuc", "Kiến thức nám"],
                ["/gioi-thieu", "Về DS LAN SPA"],
                ["/dat-lich", "Đặt lịch tư vấn"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white mb-4">Liên hệ</p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="text-primary mt-0.5">📍</span>
                <span>19 - Lô 3 - Đường số 3 - Phú Lợi<br />Thủ Dầu Một, Bình Dương</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">📞</span>
                <a href="tel:0973208735" className="hover:text-primary transition-colors">
                  0973 208 735
                </a>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">🕐</span>
                <span>Thứ 2 – Thứ 7 · 8:00 – 20:00</span>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href="https://zalo.me/0973208735"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
              >
                Zalo
              </a>
              <a
                href="https://www.facebook.com/dslanspa"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} DS LAN SPA. Tất cả quyền được bảo lưu.</p>
          <div className="flex gap-4">
            <Link href="/chinh-sach-bao-mat" className="hover:text-white/70">Chính sách bảo mật</Link>
            <Link href="/dieu-khoan" className="hover:text-white/70">Điều khoản sử dụng</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
