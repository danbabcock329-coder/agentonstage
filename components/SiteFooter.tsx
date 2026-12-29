export default function SiteFooter({ hubs }: { hubs: { slug: string; name: string }[] }) {
  return (
    <footer className="site-footer">
      <div className="inner">
        <div>
          <strong className="brand-name">AgentOnStage</strong>
          <p>Practical ways to let an assistant drive consoles, media servers, and show control.</p>
        </div>
        <nav aria-label="Footer">
          <a href="/">Home</a>
          <a href="/use-cases">All use cases</a>
          <a href="/tested">Tested on a real rig</a>
          <a href="/rig">Rig</a>
          <a href="/downloads/x32-sniffer">X32-Sniffer</a>
          <a href="/downloads/switcharoo">Switcharoo</a>
          <a href="/downloads/dante-quickstart">Dante QuickStart</a>
          <a href="/submit">Submit</a>
          <a href="/sponsor">Sponsor</a>
          {hubs.map((hub) => <a href={`/${hub.slug}`} key={hub.slug}>{hub.name}</a>)}
        </nav>
        <nav className="footer-legal" aria-label="Legal and contact">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Use</a>
          <a href="/accessibility">Accessibility</a>
          <a href="mailto:newsletter@agentonstage.com">Contact</a>
        </nav>
        <small>© AgentOnStage. Each entry links to its original source. Labels mark commercial products and experimental tools.</small>
      </div>
    </footer>
  );
}
