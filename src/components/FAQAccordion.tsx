"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Điều trị nám ở spa mất bao lâu thì thấy kết quả?",
    a: "Không có con số cố định cho tất cả mọi người. Nám nông thường cải thiện rõ sau 6–8 buổi (8–12 tuần). Nám chân sâu hoặc nám nội tiết cần 4–6 tháng. Sau buổi thăm khám đầu tiên, bạn sẽ nhận được dự báo tiến trình cụ thể cho loại nám của mình.",
  },
  {
    q: "Nám sau sinh có tự hết không hay cần điều trị?",
    a: "Một số trường hợp nám thai kỳ nhạt dần sau 3–6 tháng khi nội tiết ổn định. Nhưng nếu sau 6 tháng vẫn không thấy cải thiện, khả năng cao là nám nội tiết đã bám rễ và cần can thiệp. DS LAN SPA có phác đồ riêng cho nám sau sinh, kể cả giai đoạn đang cho con bú.",
  },
  {
    q: "Laser có trị được nám không?",
    a: "Laser phù hợp với nám mảng nông, nhưng có thể làm nám nặng hơn nếu áp dụng sai với nám chân sâu hoặc nám nội tiết. DS LAN SPA đánh giá từng trường hợp trước khi đề xuất bất kỳ phương pháp nào. Nếu laser không phù hợp, chúng tôi sẽ nói thẳng.",
  },
  {
    q: "Nám điều trị xong có tái phát không?",
    a: "Câu trả lời trung thực: có thể tái phát nếu không duy trì đúng sau điều trị. DS LAN SPA xây dựng phác đồ duy trì đi kèm mỗi liệu trình — chăm sóc tại nhà, chống nắng đúng cách, và lịch tái khám để chặn nám trước khi quay lại rõ ràng.",
  },
  {
    q: "Thăm khám lần đầu có mất phí không?",
    a: "Buổi thăm khám và tư vấn đầu tiên hoàn toàn miễn phí. Bạn ra về với thông tin rõ về loại nám của mình và phác đồ phù hợp — không có áp lực mua gói.",
  },
  {
    q: "Da nhạy cảm có điều trị được không?",
    a: "Da nhạy cảm không phải lý do không điều trị được nám — nhưng cần chọn đúng phương pháp và liều lượng. Phác đồ cho da nhạy tại DS LAN SPA bắt đầu từ mức bảo thủ nhất, theo dõi phản ứng sau từng buổi và điều chỉnh trước khi tăng cường độ.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((item, i) => (
        <div key={i} className="bg-white rounded-xl border border-border overflow-hidden">
          <button
            className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-charcoal hover:text-primary transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="text-sm md:text-base">{item.q}</span>
            <span className={`text-primary shrink-0 text-lg transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}>+</span>
          </button>
          {open === i && (
            <div className="px-6 pb-5 text-sm text-muted leading-relaxed border-t border-border pt-4">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
