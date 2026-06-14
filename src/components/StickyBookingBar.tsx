"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function StickyBookingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-charcoal border-t border-white/10 px-4 py-3 flex items-center gap-3 shadow-2xl">
      <a
        href="tel:0973208735"
        className="flex-1 flex items-center justify-center gap-2 border border-white/20 text-white font-semibold py-3 rounded-xl text-sm"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
        Gọi ngay
      </a>
      <Link
        href="/dat-lich"
        className="flex-1 flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl text-sm transition-colors"
      >
        Đặt lịch miễn phí
      </Link>
    </div>
  );
}
