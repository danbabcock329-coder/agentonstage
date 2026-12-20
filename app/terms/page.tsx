import type { Metadata } from "next";

const title = "Terms of Use";
const description = "Terms of Use and software disclaimer for AgentOnStage (agentonstage.com), including downloadable tools such as X32-Sniffer and Switcharoo.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/terms" }, openGraph: { type: "website", siteName: "AgentOnStage", url: "/terms", title, description }, twitter: { card: "summary_large_image", title, description } };

export default function Terms() {
  return (
    <article className="legal">
      <header className="page-hero">
        <p className="kicker">Legal</p>
        <h1>Terms of Use</h1>
        <p className="legal-updated">Last updated: December 20, 2026</p>
        <p>These terms apply to your use of AgentOnStage (<a href="https://agentonstage.com">agentonstage.com</a>) and the free tools it offers. By using the site or downloading a tool, you agree to them.</p>
      </header>
      <div className="prose">
        <h2>Informational content, provided &quot;AS IS&quot;</h2>
        <p>AgentOnStage publishes guides, use cases, scripts, and downloadable utilities, including <a href="/downloads/x32-sniffer">X32-Sniffer</a> and <a href="/downloads/switcharoo">Switcharoo</a>. All of this content and software is provided &quot;AS IS&quot; and &quot;AS AVAILABLE&quot;, without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.</p>

        <h2>Live production and hardware risk</h2>
        <p>Live audio, lighting, video, networking, and show-control environments carry inherent operational risk. Always test tools, OSC connections, scripts, and network settings offline or during rehearsal. Never assume zero risk during a live show.</p>
        <p>You are solely responsible for verifying settings and for keeping backups of your consoles, computers, show files, and network configurations before making changes.</p>

        <h2>Limitation of liability</h2>
        <p>To the maximum extent permitted by law, AgentOnStage and its operator are not liable for show downtime, lost or corrupted show data, equipment damage, misconfigured networks, loss of revenue, or any indirect, incidental, special, or consequential damages arising from your use of the site, its content, or its tools.</p>

        <h2>Open-source licenses and copyright</h2>
        <p>Downloadable tools include their own <code>LICENSE.txt</code> where provided (for example, the MIT license with an attribution notice for X32-Sniffer), and that license governs your use of that tool. Site articles, text, images, and AgentOnStage branding remain copyright AgentOnStage. Linked third-party sources belong to their respective owners.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the State of Nevada, USA.</p>

        <h2>Contact</h2>
        <p>Questions about these terms can be sent to <a href="mailto:newsletter@agentonstage.com">newsletter@agentonstage.com</a>. See also our <a href="/privacy">Privacy Policy</a> and <a href="/accessibility">Accessibility Statement</a>.</p>
      </div>
    </article>
  );
}
