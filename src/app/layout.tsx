import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { StoreProvider } from "@/components/providers/StoreProvider";
import "./globals.css";

const peyda = localFont({
  src: [
    {
      path: "../../public/fonts/peyda-thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/peyda-extralight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/peyda-light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/peyda-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/peyda-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/peyda-semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/peyda-bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/peyda-extrabold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/peyda-black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-peyda",
  display: "swap",
});

export const metadata: Metadata = {
  title: "مستر اُ | فروشگاه اینترنتی هایپرمارکتی",
  description:
    "فروشگاه اینترنتی هایپرمارکتی مستر اُ — خرید آنلاین میوه، لبنیات، پروتئین و مایحتاج روزانه",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`light ${peyda.variable} antialiased`}
      data-theme="light"
      data-scrollbar="none"
    >
      <body className="min-h-screen bg-background font-sans text-foreground">
        <QueryProvider>
          <StoreProvider>{children}</StoreProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
