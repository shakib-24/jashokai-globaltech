import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali, Noto_Sans_JP } from "next/font/google";
import Header from "./_components/layout/Header";
import Footer from "./_components/layout/Footer";
import WhatsAppButton from "./_components/layout/WhatsAppButton";
import { I18nProvider } from "./_i18n/I18nContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  preload: false,
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bn",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: "JASHOKAI GlobalTech — Japanese Language Education in Jashore",
  description:
    "JASHOKAI GlobalTech offers professional, structured Japanese language education — N5, N4, JLPT and JFT-Basic preparation — taught by qualified teachers in Jashore.",
  keywords: [
    "Japanese language course Jashore",
    "JLPT preparation Bangladesh",
    "JFT-Basic preparation",
    "Learn Japanese Bangladesh",
    "JASHOKAI GlobalTech",
  ],
  openGraph: {
    title: "JASHOKAI GlobalTech — Japanese Language Education",
    description:
      "Professional Japanese language education from N5 to JLPT and JFT-Basic preparation. Born in Jashore, built for global opportunities.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansJP.variable} ${notoSansBengali.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-offwhite text-ink">
        <I18nProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </I18nProvider>
      </body>
    </html>
  );
}
