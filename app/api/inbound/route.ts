import { handleInbound } from "@/lib/inbound";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handleInbound(req);
}
