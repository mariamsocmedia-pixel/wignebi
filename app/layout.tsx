import type { Metadata } from "next";
import { Noto_Sans_Georgian, Noto_Serif_Georgian } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

// Georgian-capable fonts: sans for the interface, serif for reading and titles.
const uiFont = Noto_Sans_Georgian({
  variable: "--font-ui",
  subsets: ["georgian", "latin"],
});

const textFont = Noto_Serif_Georgian({
  variable: "--font-text",
  subsets: ["georgian", "latin"],
});

export const metadata: Metadata = {
  title: "WIGNEBI — ისტორიები",
  description: "ქართული ისტორიების პლატფორმა",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ka"
      className={`${uiFont.variable} ${textFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2"
        >
          მთავარ შინაარსზე გადასვლა
        </a>
        <SiteHeader />
        <div id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </div>
      </body>
    </html>
  );
}
