import { Chivo } from "next/font/google";
import "./globals.css";
import AmbientFX from "@/components/AmbientFX";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import DesignRobot from "@/components/DesignRobot";
import SiteEffects from "@/components/SiteEffects";
import SiteScripts from "@/components/SiteScripts";

const chivo = Chivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-chivo",
});

export const metadata = {
  metadataBase: new URL("https://unityess.ai"),
  title: "UnityESS — Energy, when you need it | Battery Energy Storage, India",
  description:
    "Unity ESS — battery energy storage built for India's grid by Ornate Solar and Inverted Energy. Commissioned in under 48 hours, monitored 24/7, from 2.64 kWh home systems to 6.25 MWh utility systems.",
  icons: { icon: "/assets/img/favicon.webp" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={chivo.variable}>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=G-B6Z6KT0BET" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
      </head>
      <body>
        <AmbientFX />
        <Nav />
        {children}
        <Footer />
        <DesignRobot />

        <SiteScripts />
        <SiteEffects />
      </body>
    </html>
  );
}
