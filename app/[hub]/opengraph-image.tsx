import { ImageResponse } from "next/og";
import { getAll, hubBySlug } from "@/lib/content";
import { OgCard } from "@/lib/og-card";

export const alt = "AgentOnStage category use cases";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ hub: string }> }) {
  const hub = hubBySlug((await params).hub);
  const name = hub?.name ?? "Use cases";
  const count = hub ? getAll().filter((useCase) => useCase.category === hub.name).length : 0;
  return new ImageResponse(
    <OgCard kicker={name.toUpperCase()} title={`${name} use cases`} subtitle={hub?.intro ?? ""} foot={`${count} use cases`} />,
    { ...size },
  );
}
