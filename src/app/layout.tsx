import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["cyrillic", "latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ТопХолодСервис — Ремонт и обслуживание рефконтейнеров",
    template: "%s | ТопХолодСервис",
  },
  description:
    "ТопХолодСервис — современный, премиальный и доступный сервис рефрижераторных контейнеров. Выезд 24/7, сертифицированные инженеры, оригинальные запчасти. Работаем с Thermo King, Carrier, Daikin.",
  keywords: [
    "рефконтейнеры",
    "ремонт рефконтейнеров",
    "рефрижератор",
    "Thermo King",
    "Carrier",
    "Daikin",
    "техническое обслуживание",
    "холодильное оборудование",
  ],
  openGraph: {
    title: "ТопХолодСервис — Ремонт и обслуживание рефконтейнеров",
    description:
      "ТопХолодСервис — современный, премиальный и доступный сервис рефрижераторных контейнеров. Выезд 24/7, сертифицированные инженеры, гарантия на все работы.",
    type: "website",
    locale: "ru_RU",
    siteName: "ТопХолодСервис",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="bg-white text-slate-800 antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
