import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Chính Sách Bảo Mật",
  description: "Chính sách bảo mật thông tin khách hàng của DS LAN SPA.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-16">
      <div className="container-narrow max-w-3xl">
        <Link href="/" className="text-sm text-primary hover:underline mb-8 block">← Về trang chủ</Link>
        <h1 className="text-3xl font-bold text-charcoal mb-2">Chính Sách Bảo Mật</h1>
        <p className="text-muted text-sm mb-10">Cập nhật lần cuối: tháng 6, 2024</p>

        <div className="space-y-8 text-charcoal">
          <section>
            <h2 className="text-lg font-bold mb-3">1. Thông tin chúng tôi thu thập</h2>
            <p className="text-muted leading-relaxed">
              Khi bạn điền form đặt lịch trên website DS LAN SPA, chúng tôi thu thập: họ tên, số điện thoại, và thông tin tình trạng nám bạn cung cấp. Chúng tôi không thu thập thông tin thanh toán, không yêu cầu CCCD hay thông tin nhạy cảm qua website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">2. Mục đích sử dụng thông tin</h2>
            <p className="text-muted leading-relaxed">
              Thông tin bạn cung cấp chỉ được dùng để: xác nhận lịch hẹn, liên hệ nhắc lịch, và tư vấn phù hợp với tình trạng nám của bạn. DS LAN SPA không bán, không chia sẻ và không sử dụng thông tin của bạn cho mục đích quảng cáo bên thứ ba.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">3. Bảo mật thông tin</h2>
            <p className="text-muted leading-relaxed">
              Thông tin được lưu trữ an toàn và chỉ nhân viên DS LAN SPA được uỷ quyền mới có quyền truy cập. Chúng tôi không lưu trữ thông tin khách hàng trên các hệ thống bên thứ ba không được kiểm soát.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">4. Quyền của bạn</h2>
            <p className="text-muted leading-relaxed">
              Bạn có quyền yêu cầu xem, chỉnh sửa hoặc xoá thông tin cá nhân đã cung cấp bất kỳ lúc nào bằng cách liên hệ trực tiếp qua số điện thoại 0973 208 735 hoặc Zalo.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">5. Liên hệ</h2>
            <p className="text-muted leading-relaxed">
              Mọi câu hỏi về chính sách bảo mật, vui lòng liên hệ DS LAN SPA qua số điện thoại <a href="tel:0973208735" className="text-primary font-semibold">0973 208 735</a> hoặc địa chỉ: 19 - Lô 3 - Đường số 3 - Phú Lợi, Thủ Dầu Một, Bình Dương.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
