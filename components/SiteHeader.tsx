"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import GoButton, { type Cue } from "./GoButton";
import { BrandMark } from "./Icons";
import SiteSearch from "./SiteSearch";

function NavLink({ path, href, children }: { path: string; href: string; children: ReactNode }) {
  const on = path === href;
  return <a href={href} aria-current={on ? "page" : undefined}>{children}</a>;
}

export default function SiteHeader({ cues, hubs }: { cues: Cue[]; hubs: { slug: string; name: string }[] }) {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={open ? "site-header is-open" : "site-header"}>
      <div className="bar">
        <a className="brand" href="/" aria-current={path === "/" ? "page" : undefined}>
          <BrandMark />
          <span className="brand-name">AgentOnStage</span>
        </a>
        <SiteSearch />
        <div className="bar-go"><GoButton cues={cues} /></div>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((value) => !value)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="site-nav" className="site-nav" aria-label="Primary">
        <div className="nav-go"><GoButton cues={cues} /></div>
        <div className="nav-links">
          <a href="/#directory">Directory</a>
          <NavLink path={path} href="/use-cases">Use cases</NavLink>
          <NavLink path={path} href="/tested">Tested on a real rig</NavLink>
          <NavLink path={path} href="/rig">Rig</NavLink>
          <NavLink path={path} href="/downloads/x32-sniffer">X32-Sniffer</NavLink>
          <NavLink path={path} href="/downloads/switcharoo">Switcharoo</NavLink>
          <NavLink path={path} href="/downloads/dante-quickstart">Dante QuickStart</NavLink>
          <NavLink path={path} href="/submit">Submit</NavLink>
          <NavLink path={path} href="/sponsor">Sponsor</NavLink>
        </div>
        <div className="cat-nav">
          {hubs.map((hub) => <NavLink path={path} href={`/${hub.slug}`} key={hub.slug}>{hub.name}</NavLink>)}
        </div>
      </nav>
    </header>
  );
}
