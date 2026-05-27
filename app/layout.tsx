import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "洋葱学园·爆款短视频脚本生成器",
  description: "面向教育市场运营人员的 AI 辅助短视频脚本生成工具",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
