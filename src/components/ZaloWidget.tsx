"use client";
import { useState } from "react";

export default function ZaloWidget() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {showTooltip && (
        <div className="bg-white shadow-lg rounded-xl px-4 py-2.5 text-sm text-charcoal max-w-[200px] text-right border border-border relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-2 -right-2 w-5 h-5 bg-muted text-white rounded-full text-xs flex items-center justify-center"
          >
            ×
          </button>
          <p className="font-semibold text-primary">Tư vấn miễn phí</p>
          <p className="text-xs text-muted mt-0.5">Nhắn Zalo ngay để được tư vấn</p>
        </div>
      )}
      <a
        href="https://zalo.me/0973208735"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center shadow-lg transition-all hover:scale-110 active:scale-95"
        aria-label="Chat Zalo"
      >
        <svg width="28" height="28" viewBox="0 0 60 60" fill="none">
          <path d="M30 5C16.2 5 5 15.7 5 29c0 4.9 1.5 9.5 4 13.3L5 55l13.2-4c3.6 2.1 7.7 3.3 12.2 3.3 13.8 0 25-10.7 25-24C55.4 16.3 43.8 5 30 5z" fill="white"/>
          <path d="M22 24h16M22 31h10" stroke="#2196F3" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </a>

      <a
        href="tel:0973208735"
        className="w-12 h-12 rounded-full bg-primary hover:bg-primary-dark flex items-center justify-center shadow-lg transition-all hover:scale-110 active:scale-95"
        aria-label="Gọi điện"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </a>
    </div>
  );
}
