import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "星愿宠物善终 - 让爱宠的告别充满尊严与温暖",
  description: "专业的宠物善后服务平台，提供火化、骨灰寄存、骨灰钻石、纪念相册等服务，让每一位毛孩子都能在爱的包围中平静离去。",
  keywords: "宠物善终,宠物火化,宠物骨灰,宠物纪念,宠物告别",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
