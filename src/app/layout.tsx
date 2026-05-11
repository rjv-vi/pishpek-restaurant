import type { Metadata, Viewport } from "next";
import { Cormorant, Manrope, Marck_Script } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Preloader } from "@/components/layout/Preloader";
import { FloatingCTA } from "@/components/ui/FloatingCTA";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const marck = Marck_Script({
  variable: "--font-marck",
  subsets: ["latin", "cyrillic"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ПИШПЕК — ресторан традиционной кыргызской кухни в Бишкеке",
  description:
    "Авторская подача традиционных кыргызских блюд. Бешбармак, лагман, манты, шашлык. Закрытые залы для корпоративов и фуршетов. Тоголок Молдо 17/1, Бишкек.",
  keywords: [
    "ресторан Бишкек",
    "кыргызская кухня",
    "бешбармак",
    "Пишпек ресторан",
    "корпоративы Бишкек",
    "фуршет",
  ],
  authors: [{ name: "Pishpek Restaurant" }],
  openGraph: {
    title: "ПИШПЕК — ресторан в Бишкеке",
    description: "Высокая подача традиционной кыргызской кухни.",
    type: "website",
    locale: "ru_KG",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0807",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${manrope.variable} ${marck.variable} antialiased`}
    >
      <body className="bg-night text-cream min-h-screen flex flex-col">
        <MotionProvider>
          <Preloader />
          <SmoothScroll />
          <ScrollProgress />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingCTA />
        </MotionProvider>
      </body>
    </html>
  );
}
