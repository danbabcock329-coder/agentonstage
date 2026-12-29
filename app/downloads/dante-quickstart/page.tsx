import fs from "fs";
import path from "path";
import { SITE_URL, FEED_PATH, toHtml } from "@/lib/content";

const title = "AgentOnStage Dante QuickStart: free Windows preflight for Dante Controller";
const description = "Free Windows utility that checks Tailscale /32 conflicts, the Dante Ethernet adapter, Bonjour firewall profiles, and Audinate services, then launches Dante Controller.";
const ZIP = "/downloads/dante-quickstart.zip";

function readGuide() {
  const raw = fs.readFileSync(path.join(process.cwd(), "tools-src", "dante-quickstart", "README.md"), "utf8");
  return raw.replace(/^\uFEFF?# .+\r?\n+/, "");
}

export const metadata = {
  title,
  description,
  alternates: { canonical: "/downloads/dante-quickstart", types: { "application/feed+json": FEED_PATH } },
  openGraph: { type: "website", siteName: "AgentOnStage", url: "/downloads/dante-quickstart", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function DanteQuickStart() {
  const url = `${SITE_URL}/downloads/dante-quickstart`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AgentOnStage Dante QuickStart",
    description,
    url,
    downloadUrl: `${SITE_URL}${ZIP}`,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "UtilitiesApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Organization", name: "AgentOnStage" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <header className="page-hero">
        <p className="kicker">Free tool</p>
        <h1>AgentOnStage Dante QuickStart</h1>
        <p className="kicker">Dante QuickStart by AgentOnStage — Windows preflight for Dante Controller</p>
        <p>
          A double-click Windows utility that checks the laptop problems that stop Dante Controller from seeing devices:
          Tailscale and other /32 VPN adapters, a messy Dante Ethernet NIC, Bonjour firewall rules stuck on Private, and
          stopped discovery services.
        </p>
        <div className="hero-actions">
          <a className="ghost" href={ZIP} download>Download Dante QuickStart (.zip)</a>
        </div>
      </header>

      <article className="prose">
        <h2>Who it&apos;s for</h2>
        <p>
          AV techs who open Dante Controller on a Windows laptop and get missing devices, a Public-profile Ethernet
          warning, or the Invalid Address Configuration message after Tailscale or another VPN is connected.
        </p>

        <h2>Quick Setup Guide</h2>
        <p>
          The same guide ships in the zip as <code>README.md</code>. Read it here, or download the zip and keep the notes next to the script.
        </p>
        <div dangerouslySetInnerHTML={{ __html: toHtml(readGuide()) }} />

        <h2>Download</h2>
        <p>
          <a href={ZIP} download>dante-quickstart.zip</a> contains four files:
        </p>
        <ul>
          <li><code>DanteQuickStart.bat</code>: double-click launcher. It starts <code>DanteQuickStart.ps1</code> with <code>-ExecutionPolicy Bypass</code>.</li>
          <li><code>DanteQuickStart.ps1</code>: the preflight script. Supports <code>-CheckOnly</code> and <code>-Reset</code>.</li>
          <li><code>config.example.json</code>: copy to <code>config.json</code> and edit for this laptop. Generic example values only.</li>
          <li><code>README.md</code>: this Quick Setup Guide.</li>
        </ul>
        <p>
          If <code>config.json</code> is missing, QuickStart runs in auto-detect / check mode and does not change the adapter IP.
        </p>

        <h2>Free and open</h2>
        <p>
          Dante QuickStart is free, and the PowerShell source is plain text you can open in any editor. Review the script before
          you run it, as you should with any script that can change network settings, and test it on your own setup before a show.
        </p>
        <p>Independent utility by AgentOnStage; not affiliated with or endorsed by Audinate.</p>
        <p>
          Also free: <a href="/downloads/switcharoo">Switcharoo</a>, a multi-port network switcher for AV techs, and{" "}
          <a href="/downloads/x32-sniffer">X32-Sniffer</a>, a hum, buzz and gain-structure sniffer for X32.
        </p>
        <p><em>Built by AgentOnStage.</em></p>
      </article>
    </>
  );
}
