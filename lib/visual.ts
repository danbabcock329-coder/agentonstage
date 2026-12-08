/** Visual metadata derived from existing tool tags and prose. Not stored on entries. */

const TOOL_PROTOCOL: Record<string, readonly string[]> = {
  OSC: ["OSC"],
  MCP: ["MCP"],
  MIDI: ["MIDI"],
  "MIDI/MSC": ["MIDI", "MSC"],
  MSC: ["MSC"],
  DMX: ["DMX"],
  "Art-Net": ["Art-Net"],
  sACN: ["sACN"],
  HTTP: ["HTTP"],
  HTTPS: ["HTTP"],
  REST: ["REST"],
  "JSON-RPC": ["JSON-RPC"],
  TCP: ["TCP"],
  UDP: ["UDP"],
  AMCP: ["AMCP"],
  NDI: ["NDI"],
  Dante: ["Dante"],
  WebSocket: ["WebSocket"],
  "obs-websocket": ["WebSocket"],
  MQTT: ["MQTT"],
  Telnet: ["Telnet"],
  VISCA: ["VISCA"],
  "Ember+": ["Ember+"],
  QRC: ["QRC"],
  RTTrPM: ["RTTrPM"],
  Timecode: ["Timecode"],
  RossTalk: ["RossTalk"],
  OpenAPI: ["OpenAPI"],
  AppleScript: ["AppleScript"],
  SMPTE: ["SMPTE"],
  MTC: ["MTC"],
  DLM: ["DLM"],
  TIPI: ["TIPI"],
};

export const FEATURED_PROTOCOLS = ["OSC", "MCP", "DMX", "Art-Net", "sACN", "MIDI", "HTTP", "TCP", "UDP", "WebSocket"] as const;

const PORT_RES = [
  /\bport(?:\s+(?:number|to|of))?\s+(\d{2,5})\b/gi,
  /\b(?:TCP|UDP|TLS)\s+(\d{2,5})\b/gi,
  /\b(\d{2,5})\s*\/\s*(?:udp|tcp)\b/gi,
];

export function protocolsFor(tools: string[]): string[] {
  const out: string[] = [];
  for (const tool of tools) {
    for (const name of TOOL_PROTOCOL[tool] ?? []) {
      if (!out.includes(name)) out.push(name);
    }
  }
  return out;
}

export function portsIn(text: string): string[] {
  const out: string[] = [];
  for (const re of PORT_RES) {
    for (const match of text.matchAll(re)) {
      const n = Number(match[1]);
      if (!Number.isInteger(n) || n < 1 || n > 65535) continue;
      const label = String(n);
      if (!out.includes(label)) out.push(label);
      if (out.length >= 3) return out;
    }
  }
  return out;
}

const SKIP_PATH = /^\/(usr|etc|var|home|opt|bin|tmp)\b/;

/** Short command-like spans already written in the entry, for the facts panel. */
export function signalSnippets(markdown: string): string[] {
  const ranked: { text: string; score: number }[] = [];
  const seen = new Set<string>();
  for (const match of markdown.matchAll(/`([^`\n]{2,72})`/g)) {
    const text = match[1].trim();
    if (seen.has(text)) continue;
    let score = 0;
    if (/;$/.test(text) && /[A-Za-z]/.test(text) && text.length <= 42) score = 3;
    else if (/^\/[\w.{}\/-]+$/.test(text) && text.length >= 4 && !SKIP_PATH.test(text)) {
      const parts = text.split("/").filter(Boolean);
      score = parts.length >= 2 ? 2 : 1;
    } else if (/\bport\s+\d{2,5}\b/i.test(text) || /\b\d{2,5}\/(udp|tcp)\b/i.test(text)) score = 2;
    if (!score) continue;
    seen.add(text);
    ranked.push({ text, score });
  }
  const strong = ranked.filter((item) => item.score >= 2);
  return (strong.length ? strong : ranked).slice(0, 3).map((item) => item.text);
}

export function categoryGel(category: string): string {
  switch (category) {
    case "LED/Video": return "magenta";
    case "Audio": return "cyan";
    case "Lighting": return "tungsten";
    case "TouchDesigner": return "violet";
    case "Production Ops": return "mint";
    default: return "amber";
  }
}

export function gelHex(category: string): string {
  switch (categoryGel(category)) {
    case "magenta": return "#ff6b9d";
    case "cyan": return "#67e3ff";
    case "tungsten": return "#ffcf70";
    case "violet": return "#c4b5ff";
    case "mint": return "#8ef0b5";
    default: return "#ffb020";
  }
}

export function protocolGel(name: string): string {
  switch (name) {
    case "OSC": return "cyan";
    case "MCP": return "violet";
    case "DMX":
    case "Art-Net":
    case "sACN": return "tungsten";
    case "MIDI":
    case "MSC": return "amber";
    case "HTTP":
    case "REST":
    case "JSON-RPC":
    case "OpenAPI": return "mint";
    case "NDI":
    case "Dante": return "magenta";
    default: return "magenta";
  }
}

export function protocolIcon(name: string): string {
  switch (name) {
    case "OSC": return "osc";
    case "MCP": return "mcp";
    case "MIDI":
    case "MSC": return "midi";
    case "DMX": return "dmx";
    case "Art-Net":
    case "sACN":
    case "NDI":
    case "Dante": return "net";
    case "HTTP":
    case "REST":
    case "JSON-RPC":
    case "OpenAPI": return "http";
    case "TCP":
    case "UDP":
    case "Telnet":
    case "WebSocket":
    case "MQTT": return "packet";
    default: return "signal";
  }
}

export function groupProtocols(lists: string[][]) {
  const counts = new Map<string, number>();
  for (const list of lists) for (const name of list) counts.set(name, (counts.get(name) ?? 0) + 1);
  const featured: string[] = FEATURED_PROTOCOLS.filter((name) => counts.has(name));
  const tail = [...counts.keys()]
    .filter((name) => !featured.includes(name))
    .sort((a, b) => (counts.get(b)! - counts.get(a)!) || a.localeCompare(b));
  return { head: featured, tail, counts };
}
