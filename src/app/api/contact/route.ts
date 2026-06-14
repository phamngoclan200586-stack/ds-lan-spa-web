import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, namType, timeSlot } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: "Thiếu thông tin bắt buộc" }, { status: 400 });
    }

    // Ghi log để xem submissions trong Vercel dashboard
    console.log("📋 Đặt lịch mới:", { name, phone, namType, timeSlot, time: new Date().toISOString() });

    // Nếu có email SMTP — uncomment và cấu hình biến môi trường:
    // await sendEmail({ name, phone, namType, timeSlot });

    // Có thể tích hợp Google Sheets qua Apps Script webhook:
    // await fetch(process.env.GOOGLE_SHEET_WEBHOOK, {
    //   method: "POST",
    //   body: JSON.stringify({ name, phone, namType, timeSlot })
    // });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
