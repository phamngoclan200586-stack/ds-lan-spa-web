import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Điều Khoản Sử Dụng",
  description: "Điều khoản sử dụng website và dịch vụ DS LAN SPA.",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-16">
      <div className="container-narrow max-w-3xl">
        <Link href="/" className="text-sm text-primary hover:underline mb-8 block">← Về trang chủ</Link>
        <h1 className="text-3xl font-bold text-charcoal mb-2">Điều Khoản Sử Dụng</h1>
        <p className="text-muted text-sm mb-10">Cập nhật lần cuối: tháng 6, 2024</p>

        <div className="space-y-8 text-charcoal">
          <section>
            <h2 className="text-lg font-bold mb-3">1. Nội dung website</h2>
            <p className="text-muted leading-relaxed">
              Nội dung trên website DS LAN SPA (dslanspa.vn) mang tính thông tin và tham khảo. Các bài viết về nám, phương pháp điều trị và chăm sóc da không thay thế tư vấn y tế chuyên nghiệp từ bác sĩ da liễu hoặc chuyên gia y tế có chứng chỉ.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">2. Kết quả điều trị</h2>
            <p className="text-muted leading-relaxed">
              Kết quả trước–sau và phản hồi khách hàng được chia sẻ với sự đồng ý và là kết quả của từng cá nhân cụ thể. Kết quả điều trị có thể khác nhau tuỳ loại nám, cơ địa, độ tuân thủ phác đồ và các yếu tố cá nhân khác. DS LAN SPA không cam kết kết quả tương tự cho tất cả mọi người.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">3. Đặt lịch và huỷ lịch</h2>
            <p className="text-muted leading-relaxed">
              Lịch hẹn được xác nhận qua điện thoại. Nếu cần huỷ hoặc đổi lịch, vui lòng thông báo trước ít nhất 2 giờ qua số 0973 208 735 hoặc Zalo để chúng tôi có thể sắp xếp cho khách khác.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">4. Sở hữu trí tuệ</h2>
            <p className="text-muted leading-relaxed">
              Toàn bộ nội dung trên website — bao gồm văn bản, hình ảnh, thiết kế — là tài sản của DS LAN SPA. Không được sao chép, phân phối hoặc sử dụng lại mà không có sự cho phép bằng văn bản.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">5. Liên hệ</h2>
            <p className="text-muted leading-relaxed">
              Câu hỏi về điều khoản, liên hệ DS LAN SPA qua <a href="tel:0973208735" className="text-primary font-semibold">0973 208 735</a> hoặc địa chỉ: 19 - Lô 3 - Đường số 3 - Phú Lợi, Thủ Dầu Một, Bình Dương.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
