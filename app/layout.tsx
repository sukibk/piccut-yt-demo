import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { siteConfig } from "@/lib/config";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "PicCut — AI Image Editor for Social Media",
    template: "%s | PicCut",
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.name,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "PicCut — AI Image Editor for Social Media",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "PicCut — AI Image Editor for Social Media",
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <nav className="border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="text-xl font-bold text-purple-600">
                PicCut
              </Link>
              <div className="flex gap-8">
                <Link
                  href="/"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  Home
                </Link>
                <Link
                  href="/blog"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  Blog
                </Link>
                <Link
                  href="/pricing"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  Pricing
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-200 py-8">
          <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} PicCut. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
