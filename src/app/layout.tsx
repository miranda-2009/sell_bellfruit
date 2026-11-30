import type { Metadata } from "next";
import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Lottery from "@/components/Lottery";
import WelcomeModal from "@/components/WelcomeModal";

const sans = Noto_Sans_TC({
  variable: "--font-noto-sans",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const serif = Noto_Serif_TC({
  variable: "--font-noto-serif",
  weight: ["500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  // 其他分頁可只設定 title，會自動套用「xxx｜霧色果園」格式
  title: {
    default: "霧色果園｜屏東林邊黑珍珠蓮霧",
    template: "%s｜霧色果園",
  },
  description: "屏東林邊產地直送的黑珍珠蓮霧，冬季限定、當日採收、冷藏宅配。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* 所有分頁共用：紙張質感、導覽列、頁尾 */}
        <div className="grain relative flex flex-1 flex-col overflow-x-clip">
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
        <Lottery />
        <WelcomeModal />
      </body>
    </html>
  );
}
