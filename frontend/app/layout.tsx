import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppThemeProvider } from "./components/theme-provider";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: {
    default: "Blogify - Share Ideas & Learn from Developers",
    template: "%s | Blogify",
  },
  description:
    "Blogify is a modern platform to share articles, explore knowledge, and grow your personal brand. Read, write, and learn from developers worldwide.",

  keywords: [
    "Blogify",
    "blog platform",
    "developer blog",
    "learn programming",
    "tech articles",
    "coding tutorials",
    "mern blog",
    "software development",
  ],

  authors: [{ name: "Blogify Team" }],

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      > <AppThemeProvider>
         
          {children}
         
        </AppThemeProvider>
      </body>
    </html>
  );
}
