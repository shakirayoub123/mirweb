import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import PageLoader from "@/components/PageLoader";
import ScrollProgress from "@/components/ScrollProgress";

// One Poppins across the whole site: headings, body, buttons, navbar.
// Weights match the spec: 300 (body light), 400 (headings/body), 500 (buttons/navbar), 600 (emphasis).
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mir Web Solutions | Your Growth Partner",
  description: "Websites, SEO and digital marketing that grow your business.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <PageLoader />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
