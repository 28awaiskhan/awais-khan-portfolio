import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const title = "Awais Khan | Frontend Developer";
const description =
  "Frontend Developer. Aspiring Fullstack & AI Agent builder. Learning, creating and growing every day.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Awais Khan Portfolio",
  authors: [{ name: "Awais Khan", url: siteUrl }],
  creator: "Awais Khan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Awais Khan Portfolio",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171717",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
