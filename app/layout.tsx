import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";

import NavigationMain from "@/Navigation/Navigation_main";
import { PwaRegistration } from "@/components/pwa-registration";
import { appConfig } from "@/lib/config";
import "@/styles/globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700", "900"]
});

export const metadata: Metadata = {
  title: appConfig.name,
  description: appConfig.description,
  icons: {
    icon: "/gora-logo-tab.png",
    apple: "/gora-logo-tab.png"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${roboto.className} ${roboto.variable}`}>
        <div className="page-shell">
          <NavigationMain />
          <main className="page-main">{children}</main>
          <PwaRegistration />
        </div>
      </body>
    </html>
  );
}
