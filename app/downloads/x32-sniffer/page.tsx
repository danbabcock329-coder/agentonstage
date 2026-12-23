import { SITE_URL, FEED_PATH } from "@/lib/content";

const title = "X32-Sniffer / StageCheck: free hum, buzz and gain-structure sniffer for X32";
const description = "Free Windows tool that listens to up to 32 channels over Dante (DVS) or USB and flags hum, dimmer buzz, RF whistles and dropouts, audits X32 gain structure and output staging over read-only OSC, and writes a pre-show audit report.";
const ZIP = "/downloads/x32-sniffer.zip";
const SHA256 = "52b0589fe8689ae10d6aab82b3c0c93e74f2c05de5da16dfbc49ea64a2bd5b44";
const VERSION = "v1.0";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/downloads/x32-sniffer", types: { "application/feed+json": FEED_PATH } },
  openGraph: {
    type: "website",
    siteName: "AgentOnStage",
    url: "/downloads/x32-sniffer",
    title,
    description,
    images: [{ url: "/images/x32-sniffer-hero.png", width: 1870, height: 1144, alt: "X32-Sniffer live view with the Problem Guide open on DIMMER BUZZ" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/x32-sniffer-hero.png"] },
};

export default function X32Sniffer() {
  const url = `${SITE_URL}/downloads/x32-sniffer`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AgentOnStage X32-Sniffer / StageCheck",
    softwareVersion: VERSION,
    description,
    url,
    downloadUrl: `${SITE_URL}${ZIP}`,
    screenshot: `${SITE_URL}/images/x32-sniffer-hero.png`,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "MultimediaApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Organization", name: "AgentOnStage", url: SITE_URL },
    license: "https://opensource.org/licenses/MIT",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <header className="page-hero">
        <p className="kicker">Free tool · {VERSION}</p>
        <h1>X32-Sniffer / StageCheck</h1>
        <p className="kicker">Hum, buzz and gain-structure sniffer for Behringer X32, X32 Rack and M32</p>
        <p>
          A passive stage audio diagnostic that listens to up to 32 channels over Dante Virtual Soundcard or USB and
          flags hum, rectified supply buzz, SCR dimmer buzz, RF whistles and dropouts in real time. With the console on
          the network it also reads gain structure and output staging over <strong>read-only OSC</strong>, and it writes a
          30-second pre-show audit report.
        </p>
        <div className="hero-actions">
          <a className="ghost" href={ZIP} download>Download X32-Sniffer {VERSION} (.zip)</a>
          <span className="kicker">Read-only OSC · never writes to the console</span>
        </div>
        <p style={{ marginTop: "0.8rem", fontSize: "0.85rem", overflowWrap: "anywhere" }}>
          SHA-256: <code>{SHA256}</code>
        </p>
      </header>

      <figure style={{ margin: "1.2rem 0 0" }}>
        <img
          src="/images/x32-sniffer-hero.png"
          width={1870}
          height={1144}
          alt="X32-Sniffer running live: 32 channel strips with TRIM FIGHT on Bass, DIMMER BUZZ on Acoustic, EQ BOOST on Drums, the Problem Guide open on DIMMER BUZZ, and the spectrum showing the dimmer harmonic comb"
          style={{ width: "100%", height: "auto", borderRadius: 10, border: "1px solid var(--line)" }}
        />
        <figcaption className="kicker" style={{ marginTop: "0.5rem" }}>
          Live on an X32 Rack with a 16-channel Dante Virtual Soundcard feed, Problem Guide open on DIMMER BUZZ.
        </figcaption>
      </figure>

      <article className="prose">
        <h2>Case study: what the screenshot caught</h2>
        <p>
          During a live check, X32-Sniffer flagged three different problems at once, without touching a single console
          setting:
        </p>
        <ul>
          <li>
            <strong>SCR dimmer buzz on the acoustic guitar channel.</strong> The spectrum shows the classic dimmer comb:
            odd harmonics of the mains at 60, 180, 300, 420, 660, 780, 1020 and 1140 Hz. The usual cause is audio lines
            running parallel to dimmed lighting circuits, so the fix is on stage: re-route the cable, cross power at right
            angles, and check whether the buzz follows the dimmer levels.
          </li>
          <li>
            <strong>Headamp / trim fight on Bass.</strong> The headamp was at +19 dB while the digital trim was pulled down
            to -18 dB. The channel still works, but the gain is being added and then taken away again, which wastes
            headroom and makes the channel harder to reason about. The <code>TRIM FIGHT</code> flag points straight at it.
          </li>
          <li>
            <strong>+13.2 dB EQ boost on Drums.</strong> A large boost on one EQ band (channels 07 and 08) eats headroom
            and can push the channel into clipping later in the chain. <code>EQ BOOST</code> marks it so you can decide
            whether the boost belongs there.
          </li>
        </ul>
        <p>
          The System Output Staging bar also showed Main LR and several buses running low, which is easy to miss until
          the PA or the monitor engineer complains.
        </p>

        <h2>What it does</h2>
        <ul>
          <li>
            <strong>32-channel real-time FFT detection:</strong> 60/50 Hz HUM, 120/100 Hz RECTIFIED supply buzz, DIMMER BUZZ
            (the SCR dimmer harmonic comb), RF WHISTLE and ESD POP dropouts, with a live spectrum for the selected channel.
          </li>
          <li>
            <strong>Console gain-structure and output-staging auditor:</strong> reads headamp gain, digital trim, channel EQ,
            compressor make-up gain and faders, plus Mix Buses 1-16, Matrices 1-6 and Main LR, and flags{" "}
            <code>TRIM FIGHT</code>, <code>STARVED GAIN</code>, <code>FADER BURIED</code>, <code>COMP PUMP</code>,{" "}
            <code>EQ BOOST</code>, <code>HOT GAIN</code>, <code>OUTPUT LOW</code> and <code>OUTPUT HIGH</code>.
          </li>
          <li>
            <strong>Clickable ? Problem Guide:</strong> 13 issues, each explaining what it is, possible external / stage
            causes, possible console causes and quick field fixes. Click the round ? next to the selected channel or press{" "}
            <code>?</code>.
          </li>
          <li>
            <strong>30-second Pre-Show Audit:</strong> records a baseline and saves <code>.md</code> and <code>.json</code>{" "}
            reports with per-channel findings, gain warnings and an output staging table, ready to hand to a production
            manager.
          </li>
          <li>
            <strong>50 Hz / 60 Hz mains toggle</strong> so the harmonic detection matches the local power frequency.
          </li>
        </ul>

        <h2>Requirements</h2>
        <ul>
          <li>Windows 10 or Windows 11.</li>
          <li>Python 3.10 or newer. <code>start.bat</code> installs the Python packages (<code>PyQt6</code>, <code>numpy</code>, <code>sounddevice</code>) on first run if they are missing.</li>
          <li>An audio feed: Dante Virtual Soundcard (DVS) in WDM mode receiving the console&apos;s card outputs, or the X32/M32 USB interface (X-USB).</li>
          <li>Optional: the console on the same network for read-only OSC telemetry on UDP port 10023.</li>
        </ul>

        <h2>Quick start</h2>
        <ol>
          <li>Download the zip and extract it to a folder on the PC.</li>
          <li>Double-click <code>start.bat</code>.</li>
          <li>Pick your audio source in the <strong>Audio</strong> dropdown and click <strong>Start Audio</strong>.</li>
          <li>Optional: enter the console IP (the default placeholder is <code>192.168.0.10</code>) and click <strong>Connect</strong>.</li>
          <li>Click a channel strip to see its spectrum, and use <strong>?</strong> for causes and fixes.</li>
          <li>Click <strong>Run 30s Pre-Show Audit</strong> to save the reports in the <code>reports</code> folder.</li>
        </ol>

        <h2>Download</h2>
        <p>
          <a href={ZIP} download>x32-sniffer.zip</a> ({VERSION}) contains the app (<code>main.py</code>,{" "}
          <code>osc_client.py</code>, <code>dsp_engine.py</code>, <code>gain_audit.py</code>, <code>problem_help.py</code>,{" "}
          <code>audit_reporter.py</code>), <code>start.bat</code>, <code>requirements.txt</code>, <code>README.md</code> and{" "}
          <code>LICENSE.txt</code>.
        </p>
        <p style={{ overflowWrap: "anywhere" }}>
          Verify your download with <code>sha256sum x32-sniffer.zip</code> (or{" "}
          <code>Get-FileHash .\\x32-sniffer.zip</code> in PowerShell). It should match:
          <br />
          <code>{SHA256}</code>
        </p>

        <h2>Read-only and safe to run during a show</h2>
        <p>
          The OSC client only asks the console for its current settings. It never writes faders, gains, EQ, mutes, routing
          or scenes, and the audio analysis only listens. Review the Python source before you run it, as you should with
          any downloaded tool.
        </p>

        <h2>Free and open</h2>
        <p>
          X32-Sniffer is free under the MIT License. If you share or modify it, please keep the AgentOnStage attribution.
          This page is the official source for downloads, updates and the full guide.
        </p>
        <p>
          Also free: <a href="/downloads/switcharoo">Switcharoo</a>, a multi-port network switcher for AV techs, and{" "}
          <a href="/downloads/dante-quickstart">AgentOnStage Dante QuickStart</a>, a Windows preflight for Dante Controller.
        </p>
        <p><em>Built by AgentOnStage.</em></p>
      </article>
    </>
  );
}
