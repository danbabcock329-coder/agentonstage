import { SITE_URL, FEED_PATH } from "@/lib/content";

const title = "Switcharoo: free multi-port network switcher for AV techs";
const description = "Free Windows tool for AV techs who juggle several subnets on one laptop. One card per network port, saved presets, per-port ping, secondary IPs and pinned routes.";
const ZIP = "/downloads/switcharoo.zip";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/downloads/switcharoo", types: { "application/feed+json": FEED_PATH } },
  openGraph: { type: "website", siteName: "AgentOnStage", url: "/downloads/switcharoo", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function Switcharoo() {
  const url = `${SITE_URL}/downloads/switcharoo`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Switcharoo",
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
        <h1>Switcharoo</h1>
        <p className="kicker">Switcharoo — multi-port network switcher for AV techs</p>
        <p>
          A single-file Windows tool that gives every network port on your laptop its own card, so you can switch each one
          between saved static presets and DHCP, check that the device on that port answers, and pin a device to the right port.
        </p>
        <div className="hero-actions">
          <a className="ghost" href={ZIP} download>Download Switcharoo (.zip)</a>
        </div>
      </header>

      <article className="prose">
        <h2>Who it&apos;s for</h2>
        <p>
          AV techs who carry one laptop between several isolated show networks. Consoles, processors, control systems and audio
          networks often each sit on their own subnet, and Windows makes changing adapter settings slow and easy to get wrong.
          Switcharoo puts those changes on one screen.
        </p>

        <h2>What it does</h2>
        <ul>
          <li><strong>One card per port:</strong> every physical adapter that isn&apos;t disabled gets a card showing link state, address, mask, gateway, secondary addresses and DHCP or static mode.</li>
          <li><strong>Presets:</strong> save named static setups in the Preset Vault, pick one from a card&apos;s dropdown and click Switch to apply it to that port only.</li>
          <li><strong>DHCP:</strong> one click puts a port back on DHCP and removes its static secondary addresses. Reset All returns every port to DHCP after a confirmation.</li>
          <li><strong>Snap:</strong> saves a port&apos;s current settings, including gateway, secondary addresses, ping target and pinned hosts, as a new preset under a name you choose.</li>
          <li><strong>Per-port ping:</strong> each card pings from its own adapter, with a green, amber or red result. This matters when two ports share a subnet and Windows would otherwise send the ping out of the other one.</li>
          <li><strong>Secondary addresses:</strong> a preset can add extra addresses on the same port, so one cable can reach devices on more than one subnet.</li>
          <li><strong>Pinned host routes:</strong> if another adapter shares the subnet, Pin forces one device&apos;s traffic out of this port with a persistent route. Presets can pin hosts automatically, and Unpin removes the route.</li>
          <li><strong>Editable header name:</strong> click the subtitle under the title, or the Edit button next to it, and type your company or venue name. It is saved and loaded on every launch.</li>
          <li><strong>Desktop shortcut:</strong> Install-Shortcut.bat adds an Switcharoo shortcut to your desktop that starts the app with the console window hidden.</li>
        </ul>

        <h2>Requirements</h2>
        <ul>
          <li>Windows 10 or Windows 11.</li>
          <li>Windows PowerShell 5.1, which ships with Windows. No installs or extra modules.</li>
          <li>Administrator rights. The app asks for them itself with the Windows UAC prompt.</li>
        </ul>

        <h2>Quick start</h2>
        <ol>
          <li>Download the zip and extract it to a folder on the PC or on a USB drive.</li>
          <li>Right-click <code>ip_helper.ps1</code> and choose <strong>Run with PowerShell</strong>, then click <strong>Yes</strong> on the admin prompt. Or double-click <code>Install-Shortcut.bat</code> once and use the desktop shortcut after that.</li>
          <li>Optional: click the header subtitle or its Edit button and set your own name.</li>
          <li>In the Preset Vault at the bottom, enter a name and the address settings for one of your networks, add an optional ping target, and click Save. Or set a port up by hand once and click Snap on its card.</li>
          <li>On the card for the port wired to that network, pick the preset and click Switch.</li>
          <li>Check the ping result on that card. If it says another adapter shares the subnet, click Pin to lock the device to this port.</li>
        </ol>

        <h2>Download</h2>
        <p>
          <a href={ZIP} download>switcharoo.zip</a> contains four files:
        </p>
        <ul>
          <li><code>ip_helper.ps1</code>: the app.</li>
          <li><code>Install-Shortcut.bat</code>: the desktop shortcut installer.</li>
          <li><code>README.md</code>: full usage notes, including the preset file format.</li>
          <li><code>CHANGELOG.md</code>: fixes and features in this build.</li>
        </ul>
        <p>
          Presets are saved in <code>av_presets.json</code> and your header name in <code>av_settings.json</code>, both created
          next to the script on first use. The download ships with only the DHCP preset, so you add your own networks.
        </p>

        <h2>Free and open</h2>
        <p>
          Switcharoo is free, and the PowerShell source is plain text you can open in any editor. Review the script before
          you run it, as you should with any script that changes network settings, and test it on your own setup before a show.
        </p>
        <p>
          Also free: <a href="/downloads/dante-quickstart">AgentOnStage Dante QuickStart</a>, a Windows preflight for Dante Controller, and{" "}
          <a href="/downloads/x32-sniffer">X32-Sniffer</a>, a hum, buzz and gain-structure sniffer for X32.
        </p>
        <p><em>Built by AgentOnStage.</em></p>
      </article>
    </>
  );
}
