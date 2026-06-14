"use client";
import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", phone: "", namType: "", timeSlot: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", namType: "", timeSlot: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="text-4xl mb-3">✓</div>
        <h3 className="font-bold text-charcoal text-lg mb-2">Đã nhận thông tin của bạn!</h3>
        <p className="text-muted text-sm">DS LAN SPA sẽ gọi xác nhận lịch hẹn trong vòng 2 giờ làm việc (8:00–20:00, thứ 2–thứ 7).</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-charcoal mb-1.5">
          Họ và tên <span className="text-primary">*</span>
        </label>
        <input
          type="text"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Nguyễn Thị..."
          className="w-full border border-border rounded-xl px-4 py-3 text-sm text-charcoal placeholder-muted/60 focus:outline-none focus:border-primary bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-charcoal mb-1.5">
          Số điện thoại <span className="text-primary">*</span>
        </label>
        <input
          type="tel"
          name="phone"
          required
          value={form.phone}
          onChange={handleChange}
          placeholder="09x xxx xxxx"
          className="w-full border border-border rounded-xl px-4 py-3 text-sm text-charcoal placeholder-muted/60 focus:outline-none focus:border-primary bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-charcoal mb-1.5">
          Tình trạng nám của bạn
        </label>
        <select
          name="namType"
          value={form.namType}
          onChange={handleChange}
          className="w-full border border-border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-primary bg-white"
        >
          <option value="">Chọn tình trạng gần nhất</option>
          <option value="chua-ro">Mới lo ngại, chưa rõ loại nám</option>
          <option value="da-dung-kem">Đã dùng kem/serum, chưa hiệu quả</option>
          <option value="sau-sinh">Nám sau sinh hoặc thay đổi nội tiết</option>
          <option value="da-lam-spa">Đã làm spa/laser nơi khác, muốn thử lại</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-charcoal mb-1.5">
          Giờ thuận tiện để gọi lại
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[["sang", "Sáng 8–12h"], ["chieu", "Chiều 13–17h"], ["toi", "Tối 17–20h"]].map(([v, l]) => (
            <label
              key={v}
              className={`flex items-center justify-center text-xs font-medium py-2.5 rounded-xl border cursor-pointer transition-all ${
                form.timeSlot === v
                  ? "bg-primary text-white border-primary"
                  : "border-border text-muted hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="timeSlot"
                value={v}
                checked={form.timeSlot === v}
                onChange={handleChange}
                className="sr-only"
              />
              {l}
            </label>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-primary font-medium bg-primary/8 px-3 py-2 rounded-lg">
        <span>🟢</span>
        <span>Còn chỗ trong tuần này · Xác nhận trong 1–2 giờ làm việc</span>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-primary hover:bg-primary-dark disabled:opacity-60 text-white font-bold py-4 rounded-xl transition-colors text-sm"
      >
        {status === "loading" ? "Đang gửi..." : "Đặt lịch thăm khám — Miễn phí"}
      </button>

      {status === "error" && (
        <p className="text-red-500 text-xs text-center">Có lỗi xảy ra. Vui lòng gọi trực tiếp 0973 208 735.</p>
      )}

      <p className="text-xs text-muted text-center">
        🔒 Thông tin của bạn được bảo mật. DS LAN SPA chỉ gọi 1 lần để xác nhận lịch.
      </p>
    </form>
  );
}
