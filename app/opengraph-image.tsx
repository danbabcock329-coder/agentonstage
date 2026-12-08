import { OgCard } from "@/lib/og-card";
import { ImageResponse } from "next/og";

export const alt = "AgentOnStage: AI agent use cases for live events";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <OgCard kicker="LIVE EVENTS" title="AI agent use cases for live events" subtitle="Show control, lighting, audio, LED and video, TouchDesigner, and production ops." foot="agentonstage.com" />,
    { ...size },
  );
}
