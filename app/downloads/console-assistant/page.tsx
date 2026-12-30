import { SITE_URL, FEED_PATH } from "@/lib/content";
import { isReleaseReady } from "@/lib/download-release";
import { DownloadHeroAction, DownloadReleaseMeta, DownloadVerify } from "@/components/DownloadRelease";

const title = "AgentOnStage Console Assistant: free guided soundcheck for Behringer X32";
const description =
  "Free Windows assistant for Behringer X32 consoles: guided soundcheck, setup and routing wizards, a built-in test band, and optional local AI help, with preview, snapshots and undo. Midas M32 consoles use the same OSC protocol; M32 support has not yet been tested.";

// Fill VERSION, SIZE and SHA256 when the release zip is published.
// Leave them empty to keep the non-clickable "Download coming soon" state.
const ZIP = "/downloads/console-assistant.zip";
const VERSION = "";
const SIZE = "";
const SHA256 = "";
const release = { zip: ZIP, version: VERSION, size: SIZE, sha256: SHA256 };

export const metadata = {
  title,
  description,
  alternates: { canonical: "/downloads/console-assistant", types: { "application/feed+json": FEED_PATH } },
  openGraph: { type: "website", siteName: "AgentOnStage", url: "/downloads/console-assistant", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function ConsoleAssistant() {
  const url = `${SITE_URL}/downloads/console-assistant`;
  const ready = isReleaseReady(release);
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AgentOnStage Console Assistant",
    ...(ready ? { softwareVersion: VERSION, downloadUrl: `${SITE_URL}${ZIP}` } : {}),
    description,
    url,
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
        <p className="kicker">{ready ? `Free tool · ${VERSION}` : "Free tool"}</p>
        <h1>AgentOnStage Console Assistant</h1>
        <p className="kicker">For Behringer X32 consoles</p>
        <p>Midas M32 consoles use the same OSC protocol; M32 support has not yet been tested.</p>
        <p>
          A guided live-sound assistant that talks to the console over OSC on your local network. It walks you through
          monitor ring-out and each instrument and voice, helps plan setup and routing, and can play a built-in test band
          so you can check the rig before anyone is on stage. Changes can be previewed before they are sent, and the
          settings a change touches are saved first so you can undo.
        </p>
        <div className="hero-actions">
          <DownloadHeroAction release={release} readyLabel="Download Console Assistant" />
        </div>
        <DownloadReleaseMeta release={release} />
      </header>

      <article className="prose">
        <h2>Who it&apos;s for</h2>
        <p>
          FOH and monitor engineers, church and venue techs, and volunteers who run a Behringer X32 and want a calmer,
          step-by-step soundcheck, including days when the band isn&apos;t there yet.
        </p>

        <h2>What it does</h2>
        <ul>
          <li>
            <strong>Guided Soundcheck:</strong> a step-by-step wizard that opens in your browser, served only on your own
            computer. Pick who&apos;s on stage (Full Band, Acoustic Duo / Trio, Panel / Speech Only, or individual
            instruments). Steps cover Monitor Ring-Out, Kick, Snare, Toms &amp; Overheads, Bass, Acoustic Guitar, Electric
            Guitar, Keys / Synth, Lead Vocal / Panel Speech, and Backing Vocals. Each step has a timer, Preview OSC, Apply
            to Console, Undo Step, and a short frequency and dynamics guide with quick-tweak buttons. Spoken cues guide the
            stage, and a GOD MIC button lets you talk to the stage over talkback.
          </li>
          <li>
            <strong>Ring-out with mute restore:</strong> optionally opens the stage vocal mics during ring-out and puts
            their previous mute states back when ring-out ends, stops, or is undone. SAFE-STOP pulls the monitor bus down.
          </li>
          <li>
            <strong>Scan Console Labels:</strong> reads channel names and fills in instruments and channels. Unclear labels
            go to a confirm list and are never processed automatically.
          </li>
          <li>
            <strong>Demo / Practice Mode:</strong> if no console answers, the wizard runs as a simulation.
          </li>
          <li>
            <strong>Setup Wizard:</strong> five steps covering the network and IP check, event type and sources, PA and
            zones, wedges, IEMs and recording, and a cable checklist with a patch sheet you can save.
          </li>
          <li>
            <strong>Routing Wizard:</strong> plan names, colors, send tap points, matrix sends and DCA assignments for
            buses, matrices, aux inputs and DCAs, with a dry-run preview and a routing sheet export.
          </li>
          <li>
            <strong>Soundcheck Wizard and Test Band Player:</strong> an original built-in 8-stem test band generated by the
            app (no audio files bundled), or your own local multitrack WAV folder. It can play a stereo mix or send up to
            16 channels as stereo pairs to Dante Virtual Soundcard in WDM mode.
          </li>
          <li>
            <strong>Desktop assistant and MCP server:</strong> an optional chat window that uses a local Ollama model, and
            a local MCP server for use with Claude Code. Dry-Run Preview is on by default in the chat window.
          </li>
          <li>
            <strong>StageFX link:</strong> shows the status of StageFX, the companion insert effects rack, over a localhost
            connection.
          </li>
          <li>
            <strong>Instrument, voice and microphone profiles</strong> as starting points for channel settings.
          </li>
          <li>
            <strong>Bounded Auto-EQ and frequency goalposts:</strong> Auto-EQ stays within -6 to +4.5 dB, and goalposts
            show suggested ranges on the analyzer.
          </li>
          <li>
            <strong>Interactive 4-band EQ editor</strong> with draggable handles and sliders. Drags and sliders send on
            release, the mouse wheel sends shortly after scrolling stops, and the EQ, low-cut and band-type buttons send
            immediately.
          </li>
          <li>
            <strong>Save, Home and Resume</strong> for soundcheck sessions. Sessions store no console address.
          </li>
          <li>
            <strong>Electric Kit drum mode</strong> (mono, stereo L/R, or E-Kick + stereo), with e-drum label detection.
          </li>
        </ul>

        <h2>Requirements</h2>
        <ul>
          <li>Windows 10 or Windows 11.</li>
          <li>Python 3.10 or newer.</li>
          <li>
            Python packages: PyQt6, numpy and sounddevice. The launcher does not install dependencies.
          </li>
          <li>
            A Behringer X32 on the same wired network, reachable over OSC (UDP port 10023). Know the console&apos;s IP
            address.
          </li>
          <li>Optional: Dante Virtual Soundcard for multichannel test-band playback; Ollama for offline AI chat; Claude Code for the MCP server.</li>
        </ul>

        <h2>Quick start</h2>
        <ol>
          <li>Download the zip and extract it to a folder on the PC.</li>
          <li>
            In that folder, run <code>py -m pip install -r requirements.txt</code>.
          </li>
          <li>
            Run <code>start_chat.bat</code>.
          </li>
          <li>
            <strong>Save your current scene</strong> on the console or to a USB drive, and give the copy a clear name.
          </li>
          <li>
            Enter the console&apos;s IP address and check the connection. If no console answers, Guided Soundcheck runs in
            Demo / Practice Mode.
          </li>
          <li>
            Open <strong>Soundcheck Wizard</strong> and click <strong>Start Guided Soundcheck</strong>. Choose who&apos;s
            on stage.
          </li>
          <li>
            Use <strong>Preview OSC</strong> to see what a step will change, then <strong>Apply to Console</strong> or{" "}
            <strong>NEXT</strong>. Use <strong>Undo Step</strong> to go back.
          </li>
          <li>When you&apos;re done, check the result on the console and save the scene again under a new name.</li>
        </ol>

        <h2>Download</h2>
        <p>
          {ready ? (
            <>
              <a href={ZIP} download>
                console-assistant.zip
              </a>{" "}
              ({VERSION}, {SIZE}) contains:
            </>
          ) : (
            <>
              When the release is published, <code>console-assistant.zip</code> will contain:
            </>
          )}
        </p>
        <ul>
          <li><code>LICENSE.txt</code></li>
          <li><code>README.md</code></li>
          <li><code>requirements.txt</code></li>
          <li><code>start_chat.bat</code></li>
          <li><code>guided_soundcheck.py</code></li>
          <li><code>guided_soundcheck_ui.html</code></li>
          <li><code>routing_wizard.py</code></li>
          <li><code>setup_wizard.py</code></li>
          <li><code>soundcheck_wizard.py</code></li>
          <li><code>stagefx_client.py</code></li>
          <li><code>test_band_player.py</code></li>
          <li><code>test_x32_ai.py</code></li>
          <li><code>x32_best_practices.md</code></li>
          <li><code>x32_chat_ui.py</code></li>
          <li><code>x32_mcp.py</code></li>
          <li><code>x32_osc.py</code></li>
        </ul>
        <DownloadVerify release={release} fileName="console-assistant.zip" />

        <h2>Before you use it on a live console</h2>
        <p>
          Console Assistant can change console settings: EQ, filters, dynamics, sends, mutes and routing, depending on the
          tool you use. Save your scene on the console or to USB before you start. Before a change is written, the app
          saves the settings that change touches so you can undo it. That saved copy is not a full backup of the console,
          routing or scenes. Preview changes first, keep monitors and mains at safe levels while you work, and check +48V
          phantom power yourself. Treat AI suggestions as suggestions, and review them before applying. Test on your own
          setup before a show.
        </p>

        <h2>Free and open</h2>
        <p>
          Console Assistant is free under the MIT License. Review the source before you run it, as you should with any
          tool that can change a live console.
        </p>

        <h2>Disclaimer</h2>
        <p>
          AgentOnStage Console Assistant is an independent tool by AgentOnStage. It is not affiliated with, endorsed by,
          or sponsored by Behringer, Midas, Music Tribe, Audinate, Anthropic or Ollama. Behringer, X32, Midas, M32, Dante
          and other product names are trademarks of their respective owners and are used only to describe compatibility.
        </p>
        <p>
          Also free: <a href="/downloads/stagefx">StageFX</a>, a live insert effects rack for Windows,{" "}
          <a href="/downloads/x32-sniffer">X32-Sniffer</a>, <a href="/downloads/dante-quickstart">AgentOnStage Dante QuickStart</a>{" "}
          and <a href="/downloads/switcharoo">Switcharoo</a>.
        </p>
        <p>
          <em>Built by AgentOnStage.</em>
        </p>
      </article>
    </>
  );
}
