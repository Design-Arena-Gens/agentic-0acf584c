import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-arabic-sans",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "متجري الجزائرية | منصة بناء المتاجر المتطورة",
  description:
    "متجري منصة جزائرية لبناء وتطوير المتاجر الإلكترونية بواجهة عربية، حلول دفع محلية، وخطط اشتراك مرنة تناسب رواد الأعمال.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${tajawal.variable} antialiased bg-[#f5f7fb] text-[#0e1629]`}
      >
        {children}
      </body>
    </html>
  );
}
