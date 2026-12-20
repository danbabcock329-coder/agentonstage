import type { Metadata } from "next";

const title = "Accessibility Statement";
const description = "AgentOnStage's commitment to WCAG 2.1 Level AA accessibility, the measures in place, and how to report an accessibility barrier.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/accessibility" }, openGraph: { type: "website", siteName: "AgentOnStage", url: "/accessibility", title, description }, twitter: { card: "summary_large_image", title, description } };

export default function Accessibility() {
  return (
    <article className="legal">
      <header className="page-hero">
        <p className="kicker">Accessibility</p>
        <h1>Accessibility Statement</h1>
        <p className="legal-updated">Last updated: December 20, 2026</p>
        <p>AgentOnStage wants <a href="https://agentonstage.com">agentonstage.com</a> to be usable by everyone, including people who use keyboards, screen readers, screen magnification, or other assistive technology.</p>
      </header>
      <div className="prose">
        <h2>Our commitment</h2>
        <p>We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA.</p>

        <h2>What we do</h2>
        <ul>
          <li><strong>Keyboard navigation:</strong> a &quot;Skip to content&quot; link appears when you press Tab, and every interactive element can be reached and used with the keyboard.</li>
          <li><strong>Visible focus:</strong> focused links, buttons, and form fields show a clear outline.</li>
          <li><strong>Semantic HTML:</strong> pages use landmarks such as header, navigation, main, and footer, plus a logical heading structure and a declared page language.</li>
          <li><strong>Image alt text:</strong> meaningful images have descriptive alternative text, and decorative artwork is hidden from screen readers.</li>
          <li><strong>Form labels:</strong> search and newsletter fields have labels or accessible names.</li>
          <li><strong>Readable color contrast:</strong> text colors are checked against their backgrounds to meet WCAG AA contrast (at least 4.5:1 for normal text), and form-field borders meet the 3:1 non-text contrast requirement.</li>
        </ul>

        <h2>Feedback</h2>
        <p>If you run into an accessibility barrier on this site, please tell us at <a href="mailto:newsletter@agentonstage.com">newsletter@agentonstage.com</a>. Include the page address and a short description of the problem, and we will work to fix it.</p>
      </div>
    </article>
  );
}
