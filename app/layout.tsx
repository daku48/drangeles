import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dirke Angeles | Aspiring Front-End Developer & UI/UX Designer",
  description:
    "Portfolio of Dirke Romaine D. Angeles, a BSIT student at Holy Cross of Davao College learning front-end development, UI/UX design, and back-end development.",
  openGraph: {
    title: "Dirke Angeles | Developer Portfolio",
    description:
      "Selected web and Android projects by Dirke Romaine D. Angeles, a BSIT student in Davao City.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dirke Angeles | Developer Portfolio",
    description:
      "Selected web and Android projects by Dirke Romaine D. Angeles.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1218",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}