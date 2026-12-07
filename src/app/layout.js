import "./globals.css";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata = {
  title: "Mohammed Siyadh A S | Software Engineer – Flutter, Next.js, Django",
  description: "Portfolio of Mohammed Siyadh A S, a Dubai-based Software Engineer with 4+ years of experience building scalable mobile, web and backend applications with Flutter, Next.js, Django, FastAPI, Odoo ERP and AWS.",
  metadataBase: new URL("https://siyad-portfolio-dusky.vercel.app"),
  openGraph: {
    title: "Mohammed Siyadh A S | Software Engineer",
    description: "Flutter, Next.js and Django engineer building business platforms, ERP integrations and AI-powered apps.",
    url: "https://siyad-portfolio-dusky.vercel.app",
    images: ["/images/3s_business.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
