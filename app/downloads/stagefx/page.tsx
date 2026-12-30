import { SITE_URL, FEED_PATH } from "@/lib/content";
import { isReleaseReady } from "@/lib/download-release";
import { DownloadHeroAction, DownloadReleaseMeta, DownloadVerify } from "@/components/DownloadRelease";

const title = "StageFX by AgentOnStage: free live insert effects rack for Windows";
const description =
  "Free Windows live insert effects rack with eight slots, pitch correction, a 16-band vocoder, tape-style warmth and a de-esser, plus panic bypass. Works with Dante Virtual Soundcard or any audio interface.";

// Fill VERSION, SIZE and SHA256 when the release zip is published.
// Leave them empty to keep the non-clickable "Download coming soon" state.
const ZIP = "/downloads/stagefx.zip";
const VERSION = "";
const SIZE = "";
const SHA256 = "";
const release = { zip: ZIP, version: VERSION, size: SIZE, sha256: SHA256 };

export const metadata = {
  title,
  description,
  alternates: { canonical: "/downloads/stagefx", types: { "application/feed+json": FEED_PATH } },
  openGraph: { type: "website", siteName: "AgentOnStage", url: "/downloads/stagefx", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function StageFX() {
  const url = `${SITE_URL}/downloads/stagefx`;
  const ready = isReleaseReady(release);
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StageFX by AgentOnStage",
    ...(ready ? { softwareVersion: VERSION, downloadUrl: `${SITE_URL}${ZIP}` } : {}),
    description,
    url,
    operatingSystem: "Windows 11",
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
        <h1>StageFX by AgentOnStage</h1>
        <p className="kicker">Live insert effects rack for Dante networks and audio interfaces</p>
        <p>
          A standalone live effects rack for Windows with eight mono insert slots. Use it as a parallel send/return effect
          from your console over Dante Virtual Soundcard, or with any audio interface. It includes pitch correction, a
          vocoder, tape-style warmth and a de-esser, plus a large panic bypass.
        </p>
        <div className="hero-actions">
          <DownloadHeroAction release={release} readyLabel="Download StageFX" />
        </div>
        <DownloadReleaseMeta release={release} />
      </header>

      <article className="prose">
        <h2>Who it&apos;s for</h2>
        <p>
          Live engineers who want computer-based vocal effects on a send/return, with a quick way back to dry if something
          goes wrong.
        </p>

        <h2>What it does</h2>
        <ul>
          <li>
            <strong>Eight mono insert slots,</strong> each with its own input and output channel, meters, bypass, and a
            mode switch: SEND 100% WET (parallel) or INLINE (wet/dry).
          </li>
          <li>
            <strong>Pitch Corrector:</strong> real-time pitch correction with key, scale (Chromatic, Major, Minor,
            Pentatonic Major/Minor), retune speed from a hard snap to a natural correction, and mix.
          </li>
          <li>
            <strong>16-band Vocoder:</strong> an internal carrier with selectable key, chord and octave, or an external
            carrier from another input channel. A consonant bypass helps keep lyrics intelligible.
          </li>
          <li>
            <strong>Tape Warmth:</strong> saturation with automatic level compensation.
          </li>
          <li>
            <strong>De-Esser:</strong> reduces sibilance in the highs only.
          </li>
          <li>
            <strong>Live-safety controls:</strong> click-free bypass ramps, <strong>PANIC BYPASS ALL</strong>, and a
            watchdog that switches to Safe Bypass after repeated audio dropouts.
          </li>
          <li>
            <strong>Presets:</strong> Lead Vocal Polish, Hard Pitch Correction, and Talkbox Vocoder. You can save your own
            presets.
          </li>
          <li>
            <strong>Demo mode:</strong> plays a built-in vocal phrase so you can try the effects on headphones without a
            console.
          </li>
          <li>
            <strong>Local link:</strong> a localhost-only connection lets Console Assistant show StageFX status and
            control it.
          </li>
        </ul>

        <h2>Requirements</h2>
        <ul>
          <li>Windows 11.</li>
          <li>
            Python 3. <code>start.bat</code> installs dependencies with pip on first run.
          </li>
          <li>
            An audio device. For Dante, that means Dante Virtual Soundcard (or a Dante-enabled interface) installed and
            licensed from Audinate, with routing set up in Dante Controller. Any other audio interface also works.
          </li>
          <li>
            The included native DSP library is a 64-bit Windows DLL. If it can&apos;t load, StageFX falls back to a slower
            NumPy version.
          </li>
        </ul>

        <h2>Quick start</h2>
        <ol>
          <li>
            Download the zip and extract it to a folder, for example <code>C:\StageFX</code>.
          </li>
          <li>
            Double-click <code>start.bat</code>.
          </li>
          <li>
            Pick the host API, input device, output device, sample rate (48000) and block size, then click{" "}
            <strong>Start Audio</strong>. Or tick <strong>Demo</strong> to audition the effects first.
          </li>
          <li>
            For a parallel setup, send a console mix bus to the computer, set the slot to <strong>SEND 100% WET</strong>,
            and bring the processed return back on a spare channel or aux input. Keep the dry channel in the console so
            the vocal stays there if the laptop stops.
          </li>
          <li>
            Press <strong>PANIC BYPASS ALL</strong> once before doors so everyone knows where it is.
          </li>
        </ol>

        <h2>Download</h2>
        <p>
          {ready ? (
            <>
              <a href={ZIP} download>
                stagefx.zip
              </a>{" "}
              ({VERSION}, {SIZE}) contains:
            </>
          ) : (
            <>
              When the release is published, <code>stagefx.zip</code> will contain:
            </>
          )}
        </p>
        <ul>
          <li><code>main.py</code></li>
          <li><code>stagefx_bridge.py</code></li>
          <li><code>audio_engine.py</code></li>
          <li><code>dsp_native.py</code></li>
          <li><code>dsp_fallback.py</code></li>
          <li><code>presets.json</code></li>
          <li><code>requirements.txt</code></li>
          <li><code>start.bat</code></li>
          <li><code>README.md</code></li>
          <li><code>LICENSE.txt</code></li>
          <li><code>build_dsp.sh</code></li>
          <li><code>test_stagefx.py</code></li>
          <li><code>dsp/stagefx_dsp.cpp</code></li>
          <li><code>dsp/stagefx_dsp.dll</code></li>
          <li><code>dsp/stagefx_dsp.so</code></li>
        </ul>
        <DownloadVerify release={release} fileName="stagefx.zip" />

        <h2>Latency and live use</h2>
        <p>
          Pitch correction adds processing delay on top of the audio buffer and driver latency, and the top bar shows an
          estimate. That suits a parallel return at front of house. For singers on in-ears, keep pitch-shifted or vocoded
          returns low, or use Warmth and De-Esser only. Test bypass and returns before the show.
        </p>

        <h2>Free and open</h2>
        <p>
          StageFX is free under the MIT License, with a request to keep the AgentOnStage.com credit. Review the source
          before you run it, as you should with any software used on live audio.
        </p>

        <h2>Disclaimer</h2>
        <p>
          StageFX is an independent tool by AgentOnStage. It is not affiliated with, endorsed by, or sponsored by
          Audinate, and it is not a Dante-certified or &quot;Dante Ready&quot; product. It uses standard audio devices,
          including Dante Virtual Soundcard in WDM mode. Dante, Audinate, and other product names are trademarks of their
          respective owners and are used only to describe compatibility.
        </p>
        <p>
          Also free: <a href="/downloads/console-assistant">AgentOnStage Console Assistant</a>, a guided soundcheck
          assistant for Behringer X32, <a href="/downloads/x32-sniffer">X32-Sniffer</a>,{" "}
          <a href="/downloads/dante-quickstart">AgentOnStage Dante QuickStart</a> and{" "}
          <a href="/downloads/switcharoo">Switcharoo</a>.
        </p>
        <p>
          <em>Built by AgentOnStage.</em>
        </p>
      </article>
    </>
  );
}
