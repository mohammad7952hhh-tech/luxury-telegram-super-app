import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Vazirmatn } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-vazirmatn",
});

export const metadata: Metadata = {
  title: "سل فلو | سوپراپلیکیشن اختصاصی سرویس‌های VPN، تست سرعت و تبلیغات تلگرام",
  description:
    "سوپراپلیکیشن لوکس سل فلو (CellFlow): خرید سرویس‌های اختصاصی VPN، تست سرعت زنده اینترنت، کیف پول آنی، پاداش ثابت ۱۰ سکه روزانه و پنل تبلیغات تلگرام.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#090514",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} dark`}>
      <body className="min-h-screen bg-[#090514] font-sans text-slate-100 antialiased selection:bg-cyan-400/30 selection:text-cyan-100">
        <Script
          src="https://telegram.org/js/telegram-web-app.js"
          strategy="beforeInteractive"
        />
        {children}
      </body>
    </html>
  );
}
