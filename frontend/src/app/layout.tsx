import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "IT Jobs - Nền tảng tuyển dụng IT",
    template: "%s | IT Jobs",
  },
  description: "Nền tảng tuyển dụng IT hàng đầu với công nghệ AI phân tích CV thông minh",
  keywords: ["việc làm IT", "tuyển dụng", "developer", "lập trình viên"],
};

import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <Providers>
          <Header />
          <div className="flex-1 flex flex-col">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}

