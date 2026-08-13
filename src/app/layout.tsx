import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Syne, Geist } from "next/font/google";
import "./globals.css";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: `${SITE.name} · ${SITE.title}`,
  description: SITE.summary,
  openGraph: {
    title: `${SITE.name} · ${SITE.title}`,
    description: SITE.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", display.variable, body.variable, mono.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full font-[family-name:var(--font-body)] text-ink">
        {children}
      </body>
    </html>
  );
}
