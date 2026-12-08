import { ImageResponse } from "next/og";
import { getOne } from "@/lib/content";
import { OgCard } from "@/lib/og-card";
import { portsIn, protocolsFor } from "@/lib/visual";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const useCase = getOne((await context.params).slug);
  if (!useCase) return new Response("Not found", { status: 404 });
  const protocols = protocolsFor(useCase.tools);
  const ports = portsIn(`${useCase.summary}\n${useCase.body}`);
  const foot = [useCase.category, ...protocols.slice(0, 2), ports[0] ? `port ${ports[0]}` : ""].filter(Boolean).join(" · ");
  return new ImageResponse(
    <OgCard kicker={useCase.category.toUpperCase()} title={useCase.title} subtitle={useCase.summary} foot={foot} />,
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" },
    },
  );
}
