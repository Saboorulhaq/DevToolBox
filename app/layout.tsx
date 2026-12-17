import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import Footer from "./components/Footer";
import { SITE_NAME, SITE_URL } from "./lib/site";

const description =
  "Free online developer tools: epoch & Unix timestamp converter, regex tester, HEX/RGB color converters, diff checker, .htaccess generator, favicon generator and more. Everything runs in your browser.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DevToolbox — free online developer utilities",
    template: `%s | ${SITE_NAME}`,
  },
  description,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "DevToolbox — free online developer utilities",
    description,
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "DevToolbox — free online developer utilities",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#050806",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
