import { Resend } from "resend";

export const CONTACT_ADDRESS = "contact@agentonstage.com";
const CONTACT_FROM = `AgentOnStage <${CONTACT_ADDRESS}>`;
const FORWARD_HEADER = "X-AgentOnStage-Forwarded";

type Env = Record<string, string | undefined>;

type ReceivedEvent = {
  type: string;
  data?: {
    email_id?: string;
    from?: string;
    to?: string[];
    cc?: string[];
    bcc?: string[];
    received_for?: string[];
  };
};

function json(status: number, body: Record<string, string>) {
  return Response.json(body, { status });
}

function requiredEnv(env: Env) {
  const apiKey = env.RESEND_API_KEY?.trim();
  const webhookSecret = env.RESEND_WEBHOOK_SECRET?.trim();
  const forwardTo = env.CONTACT_FORWARD_TO?.trim();
  if (!apiKey || !webhookSecret || !forwardTo) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forwardTo)) return null;
  return { apiKey, webhookSecret, forwardTo };
}

export function extractEmail(value: string | undefined | null): string {
  if (!value) return "";
  const angled = value.match(/<([^>]+)>/);
  return (angled ? angled[1] : value).trim().toLowerCase();
}

function addressedToContact(addresses: Array<string | undefined> | undefined) {
  return (addresses ?? []).some((address) => extractEmail(address) === CONTACT_ADDRESS);
}

function headerValue(headers: Record<string, string> | null | undefined, name: string) {
  if (!headers) return "";
  const match = Object.entries(headers).find(([key]) => key.toLowerCase() === name.toLowerCase());
  return match?.[1] ?? "";
}

function isForwardingLoop(from: string, forwardTo: string, headers: Record<string, string> | null | undefined) {
  const sender = extractEmail(from);
  if (!sender) return true;
  if (sender === CONTACT_ADDRESS || sender === extractEmail(forwardTo)) return true;
  return Boolean(headerValue(headers, FORWARD_HEADER));
}

async function downloadAttachment(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("attachment download failed");
  return Buffer.from(await response.arrayBuffer()).toString("base64");
}

export async function handleInbound(req: Request, env: Env = process.env): Promise<Response> {
  const config = requiredEnv(env);
  if (!config) return json(500, { error: "Inbound mail is not configured" });

  const payload = await req.text();
  const id = req.headers.get("svix-id");
  const timestamp = req.headers.get("svix-timestamp");
  const signature = req.headers.get("svix-signature");
  if (!id || !timestamp || !signature) return json(400, { error: "Invalid webhook" });

  const resend = new Resend(config.apiKey);
  let event: ReceivedEvent;
  try {
    event = resend.webhooks.verify({
      payload,
      headers: { id, timestamp, signature },
      webhookSecret: config.webhookSecret,
    }) as ReceivedEvent;
  } catch {
    return json(400, { error: "Invalid webhook" });
  }

  if (event.type !== "email.received") return json(200, { status: "ignored" });

  const emailId = event.data?.email_id;
  const recipients = [
    ...(event.data?.to ?? []),
    ...(event.data?.cc ?? []),
    ...(event.data?.bcc ?? []),
    ...(event.data?.received_for ?? []),
  ];
  if (!emailId || !addressedToContact(recipients)) return json(200, { status: "ignored" });

  try {
    const { data: email, error: emailError } = await resend.emails.receiving.get(emailId, { html_format: "cid" });
    if (emailError || !email) {
      console.error("inbound retrieve failed", { emailId });
      return json(500, { error: "Temporary failure" });
    }

    if (isForwardingLoop(email.from || event.data?.from || "", config.forwardTo, email.headers)) {
      return json(200, { status: "ignored" });
    }

    const { data: attachmentList, error: attachmentError } = await resend.emails.receiving.attachments.list({ emailId });
    if (attachmentError) {
      console.error("inbound attachments failed", { emailId });
      return json(500, { error: "Temporary failure" });
    }

    const attachments = await Promise.all((attachmentList?.data ?? []).map(async (attachment) => ({
      filename: attachment.filename,
      content: await downloadAttachment(attachment.download_url),
      contentType: attachment.content_type,
      contentId: attachment.content_id,
    })));

    const replyTo = extractEmail(email.from || event.data?.from);
    const { error: sendError } = await resend.emails.send({
      from: CONTACT_FROM,
      to: [config.forwardTo],
      replyTo,
      subject: email.subject || "(no subject)",
      html: email.html || undefined,
      text: email.text || "(no body)",
      attachments: attachments.length ? attachments : undefined,
      headers: { [FORWARD_HEADER]: emailId },
    }, { idempotencyKey: `contact-forward/${emailId}` });

    if (sendError) {
      console.error("inbound forward failed", { emailId });
      return json(500, { error: "Temporary failure" });
    }

    return json(200, { status: "forwarded" });
  } catch {
    console.error("inbound forward failed", { emailId });
    return json(500, { error: "Temporary failure" });
  }
}
