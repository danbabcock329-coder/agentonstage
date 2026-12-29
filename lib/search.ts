import { getAll, CATEGORY_HUBS, categoryPath } from "./content";

import type { SearchRecord } from "./search-match";

export type { SearchRecord, SearchHit } from "./search-match";

export function buildSearchIndex(): SearchRecord[] {
  const entries: SearchRecord[] = getAll().map((useCase) => ({
    t: useCase.title,
    u: `/use-cases/${useCase.slug}`,
    k: useCase.tested_on_rig ? "Rig-tested use case" : "Use case",
    c: useCase.category,
    n: [...(useCase.tools ?? []), ...(useCase.labels ?? [])],
  }));
  const pages: SearchRecord[] = [
    {
      t: "X32-Sniffer / StageCheck",
      u: "/downloads/x32-sniffer",
      k: "Free download",
      c: "Tool",
      n: ["X32-Sniffer", "X32 Sniffer", "StageCheck", "X32", "M32", "download", "hum", "buzz", "dimmer buzz", "60Hz", "gain structure", "Dante", "DVS", "pre-show audit", "AV tool"],
    },
    {
      t: "Switcharoo",
      u: "/downloads/switcharoo",
      k: "Free download",
      c: "Tool",
      n: ["Switcharoo", "download", "network switcher", "IP switcher", "multi-port", "network adapter", "Windows", "AV tool", "presets"],
    },
    {
      t: "AgentOnStage Dante QuickStart",
      u: "/downloads/dante-quickstart",
      k: "Free download",
      c: "Tool",
      n: ["Dante QuickStart", "Dante", "Dante Controller", "Tailscale", "Bonjour", "download", "Windows", "AV tool", "preflight"],
    },
    {
      t: "AgentOnStage Console Assistant",
      u: "/downloads/console-assistant",
      k: "Free download",
      c: "Tool",
      n: ["Console Assistant", "X32", "soundcheck", "OSC", "download", "Windows", "AV tool"],
    },
    {
      t: "StageFX by AgentOnStage",
      u: "/downloads/stagefx",
      k: "Free download",
      c: "Tool",
      n: ["StageFX", "insert effects", "vocoder", "pitch correction", "Dante", "download", "Windows", "AV tool"],
    },
    { t: "Tested on a real rig", u: "/tested", k: "Page", c: "Page", n: ["rig tests", "bench"] },
    { t: "Rig: build a stack", u: "/rig", k: "Page", c: "Page", n: ["stack builder"] },
    { t: "All use cases", u: "/use-cases", k: "Page", c: "Page", n: ["index", "directory"] },
    { t: "Submit a use case", u: "/submit", k: "Page", c: "Page", n: ["submit"] },
    { t: "Sponsor AgentOnStage", u: "/sponsor", k: "Page", c: "Page", n: ["sponsor", "sponsorship"] },
    ...CATEGORY_HUBS.map((hub) => ({ t: hub.name, u: categoryPath(hub.name), k: "Department", c: "Department", n: [hub.name] })),
  ];
  return [...pages, ...entries];
}


