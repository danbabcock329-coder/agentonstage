import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL, FEED_PATH, getAll, toCues, CATEGORY_HUBS } from "@/lib/content";
import Newsletter from "@/components/Newsletter";
import { Analytics } from "@vercel/analytics/next";
import { IconSprite } from "@/components/Icons";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const sans = localFont({
  src: [
    { path: "../fonts/outfit-400-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/outfit-600-latin.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});
const display = localFont({
  src: "../fonts/syne-700-latin.woff2",
  weight: "700",
  variable: "--font-display",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-400-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-500-latin.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

const description="Sourced AI agent use cases for live events and stage tech, covering show control, LED and video, audio, lighting, TouchDesigner, and production ops.";
export const viewport: Viewport = { themeColor: "#08090e", colorScheme: "dark" };
export const metadata: Metadata = { metadataBase:new URL(SITE_URL), title:{default:"AgentOnStage: AI agent use cases for live events",template:"%s | AgentOnStage"}, description,
  alternates:{types:{"application/feed+json":FEED_PATH}},
  openGraph:{type:"website",url:"/",siteName:"AgentOnStage",title:"AgentOnStage: AI agent use cases for live events",description},
  twitter:{card:"summary_large_image",title:"AgentOnStage: AI agent use cases for live events",description} };
export default function RootLayout({children}:{children:React.ReactNode}){
  const cues=toCues(getAll());
  const hubs=CATEGORY_HUBS.map((hub)=>({slug:hub.slug,name:hub.name}));
  return (<html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}><body>
    <a className="skip" href="#content">Skip to content</a>
    <IconSprite />
    <SiteHeader cues={cues} hubs={hubs} />
    <main id="content" tabIndex={-1}>{children}</main>
    <Newsletter />
    <SiteFooter hubs={hubs} />
    <Analytics />
  </body></html>);
}
