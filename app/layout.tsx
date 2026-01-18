// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavigationBar from "./components/Home/NavigationBar";
import SmoothScrollProvider from "./components/providers/SmoothScrollProvider";
import Footer from "./components/footer";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Palm Lotus Tours",
  description: "Journey Beyond Limits",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <NavigationBar />
        <main>{children}</main>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>

        <Footer />
      </body>
    </html>
  );
}