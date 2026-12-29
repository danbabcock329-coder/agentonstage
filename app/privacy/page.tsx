import type { Metadata } from "next";

const title = "Privacy Policy";
const description = "How AgentOnStage (agentonstage.com) handles newsletter sign-ups, cookieless analytics, and downloadable tools. No advertising cookies, no data sales.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/privacy" }, openGraph: { type: "website", siteName: "AgentOnStage", url: "/privacy", title, description }, twitter: { card: "summary_large_image", title, description } };

export default function Privacy() {
  return (
    <article className="legal">
      <header className="page-hero">
        <p className="kicker">Legal</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: December 29, 2026</p>
        <p>This policy explains, in plain English, what information AgentOnStage (<a href="https://agentonstage.com">agentonstage.com</a>) collects and how it is used.</p>
      </header>
      <div className="prose">
        <h2>Newsletter sign-up</h2>
        <p>If you subscribe to the AI on Stage newsletter, we collect the email address you enter. That address is stored and used to deliver the newsletter through <strong>Resend</strong>, our email delivery provider. We use it only to send the newsletter.</p>
        <p>Every newsletter includes a one-click unsubscribe link. You can also email <a href="mailto:contact@agentonstage.com">contact@agentonstage.com</a> at any time to unsubscribe or to ask us to delete your address.</p>

        <h2>Contact messages</h2>
        <p>If you email <a href="mailto:contact@agentonstage.com">contact@agentonstage.com</a>, messages sent to the contact address are received through Resend and forwarded to the site operator&apos;s inbox (Google Gmail) so we can reply. We use those messages only to respond to you.</p>

        <h2>Analytics</h2>
        <p>We use <strong>Vercel Web Analytics</strong>, which is cookieless, to measure aggregate pageviews and referrers (for example, how many visits came from a search engine). It does not identify you personally.</p>
        <p>We do not set advertising cookies, run ad pixels or third-party trackers, or sell personal data.</p>

        <h2>Downloadable tools</h2>
        <p>Our free downloadable tools, including <a href="/downloads/x32-sniffer">X32-Sniffer</a>, <a href="/downloads/switcharoo">Switcharoo</a>, and <a href="/downloads/dante-quickstart">Dante QuickStart</a>, run locally on your own computer. They do not phone home and do not collect telemetry. Like any download, requesting the file from our host (Vercel) creates standard server request logs.</p>

        <h2>Hosting</h2>
        <p>The site is hosted on Vercel, which processes technical request data (such as IP address and browser type) as part of delivering and securing the site.</p>

        <h2>Your choices and deletion requests</h2>
        <p>To see, correct, or delete the email address we hold for you, or to ask any privacy question, contact us at <a href="mailto:contact@agentonstage.com">contact@agentonstage.com</a>.</p>

        <h2>Changes to this policy</h2>
        <p>If this policy changes, we will update this page and the date above.</p>
      </div>
    </article>
  );
}
