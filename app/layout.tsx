import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppLayout, SiteFooter, SiteHeaderRoute } from "@/components/layout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FarmlyLink",
  description: "FarmlyLink - Linking Farms. Feeding Futures.",
  icons: {
    icon: [
      {
        url: "/images/farmylink_icon.png",
        type: "image/png",
        sizes: "any",
      },
    ],
    shortcut: "/images/farmylink_icon.png",
    apple: [
      {
        url: "/images/farmylink_icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: "FarmlyLink",
    description: "FarmlyLink - Linking Farms. Feeding Futures.",
    images: "/images/farmylink_icon.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "FarmlyLink",
    description: "FarmlyLink - Linking Farms. Feeding Futures.",
    images: "/images/farmylink_icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/images/farmylink_icon.png" sizes="any" type="image/png" />
        <link rel="shortcut icon" href="/images/farmylink_icon.png" type="image/png" />
      </head>
      <body className="flex min-h-full flex-col">
        <AppLayout header={<SiteHeaderRoute />} footer={<SiteFooter />}>
          {children}
        </AppLayout>
      </body>
    </html>
  );
}
