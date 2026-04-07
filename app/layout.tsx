import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "张泽凡 (Zefan Zhang) - AI 产品经理",
  description: "AI 产品经理实习生 | 天津大学 985 计算机科学与技术",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
