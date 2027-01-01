import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const display = Sora({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = { title: `${site.brand} | ${site.role}`, description: site.tagline };

// Applies the saved theme before the page paints.
const theme = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} scroll-smooth`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        {children}
      </body>
    </html>
  );
}
