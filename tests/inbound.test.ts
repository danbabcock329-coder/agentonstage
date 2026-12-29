import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { after, before, beforeEach, test } from "node:test";
import { CONTACT_ADDRESS, handleInbound } from "../lib/inbound.ts";

const WEBHOOK_SECRET = `whsec_${Buffer.from("agentonstage-inbound-test-secret").toString("base64")}`;
const FORWARD_TO = "owner-inbox@example.com";
const EMAIL_ID = "recv_test_123";

type CapturedSend = {
  body: Record<string, unknown>;
  idempotencyKey: string | undefined;
};

const captured: { sends: CapturedSend[]; gets: string[] } = { sends: [], gets: [] };
let failSend = false;
let inboundTo = [CONTACT_ADDRESS];
let inboundFrom = "Visitor <visitor@example.net>";
let inboundHeaders: Record<string, string> = {};

function readBody(req: IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(chunk as Buffer));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url || "";
  if (req.method === "GET" && url.startsWith(`/emails/receiving/${EMAIL_ID}/attachments`)) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      object: "list",
      has_more: false,
      data: [{
        id: "att_1",
        filename: "notes.txt",
        size: 5,
        content_type: "text/plain",
        content_disposition: "attachment",
        download_url: `http://localhost:${port}/attachment/notes.txt`,
        expires_at: "2099-01-01T00:00:00.000Z",
      }],
    }));
    return;
  }
  if (req.method === "GET" && url.startsWith(`/emails/receiving/${EMAIL_ID}`)) {
    captured.gets.push(url);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      object: "email",
      id: EMAIL_ID,
      to: inboundTo,
      from: inboundFrom,
      created_at: "2026-12-29T00:00:00.000Z",
      subject: "Need a reply",
      bcc: [],
      cc: [],
      reply_to: null,
      received_for: inboundTo,
      html: "<p>Hello from the form</p>",
      text: "Hello from the form",
      headers: inboundHeaders,
      message_id: "<msg@example.net>",
      attachments: [],
    }));
    return;
  }
  if (req.method === "GET" && url === "/attachment/notes.txt") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("notes");
    return;
  }
  if (req.method === "POST" && url === "/emails") {
    if (failSend) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "upstream unavailable", name: "application_error" }));
      return;
    }
    const body = JSON.parse(await readBody(req)) as Record<string, unknown>;
    captured.sends.push({
      body,
      idempotencyKey: typeof req.headers["idempotency-key"] === "string" ? req.headers["idempotency-key"] : undefined,
    });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ id: "sent_1" }));
    return;
  }
  res.writeHead(404);
  res.end("missing");
});

let port = 0;

function env(overrides: Record<string, string | undefined> = {}) {
  return {
    RESEND_API_KEY: "re_test_key",
    RESEND_WEBHOOK_SECRET: WEBHOOK_SECRET,
    CONTACT_FORWARD_TO: FORWARD_TO,
    RESEND_BASE_URL: `http://localhost:${port}`,
    ...overrides,
  };
}

function signPayload(secret: string, id: string, timestamp: number, body: string) {
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const digest = createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest("base64");
  return `v1,${digest}`;
}

function signedRequest(payload: unknown, secret = WEBHOOK_SECRET) {
  const body = typeof payload === "string" ? payload : JSON.stringify(payload);
  const id = "msg_test_1";
  const timestamp = Math.floor(Date.now() / 1000);
  return new Request("http://localhost/api/inbound", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "svix-id": id,
      "svix-timestamp": String(timestamp),
      "svix-signature": signPayload(secret, id, timestamp, body),
    },
    body,
  });
}

function receivedEvent(to: string[] = [CONTACT_ADDRESS]) {
  return {
    type: "email.received",
    created_at: "2026-12-29T00:00:00.000Z",
    data: {
      email_id: EMAIL_ID,
      from: inboundFrom,
      to,
      cc: [],
      bcc: [],
      received_for: to,
      subject: "Need a reply",
    },
  };
}

before(async () => {
  await new Promise<void>((resolve) => server.listen(0, "localhost", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("mock server failed to bind");
  port = address.port;
});

after(async () => {
  await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

beforeEach(() => {
  captured.sends = [];
  captured.gets = [];
  failSend = false;
  inboundTo = [CONTACT_ADDRESS];
  inboundFrom = "Visitor <visitor@example.net>";
  inboundHeaders = {};
  process.env.RESEND_BASE_URL = `http://localhost:${port}`;
});

test("rejects unsigned webhook requests", async () => {
  const response = await handleInbound(new Request("http://localhost/api/inbound", {
    method: "POST",
    body: JSON.stringify(receivedEvent()),
  }), env());
  assert.equal(response.status, 400);
  assert.equal(captured.sends.length, 0);
});

test("rejects invalid webhook signatures", async () => {
  const otherSecret = `whsec_${Buffer.from("different-webhook-secret-value").toString("base64")}`;
  const response = await handleInbound(signedRequest(receivedEvent(), otherSecret), env());
  assert.equal(response.status, 400);
  assert.equal(captured.sends.length, 0);
});

test("fails closed when a required env var is missing", async () => {
  for (const missing of ["RESEND_API_KEY", "RESEND_WEBHOOK_SECRET", "CONTACT_FORWARD_TO"] as const) {
    const response = await handleInbound(signedRequest(receivedEvent()), env({ [missing]: "" }));
    assert.equal(response.status, 500);
  }
  assert.equal(captured.sends.length, 0);
});

test("ignores mail addressed to other recipients", async () => {
  inboundTo = ["newsletter@agentonstage.com"];
  const response = await handleInbound(signedRequest(receivedEvent(["newsletter@agentonstage.com"])), env());
  assert.equal(response.status, 200);
  assert.equal(captured.sends.length, 0);
  assert.equal(captured.gets.length, 0);
});

test("forwards contact mail with reply-to, attachments, and idempotency", async () => {
  const response = await handleInbound(signedRequest({
    ...receivedEvent(),
    forward_to: "attacker@example.com",
    data: { ...receivedEvent().data, to: [CONTACT_ADDRESS] },
  }), env());
  assert.equal(response.status, 200);
  assert.equal(captured.sends.length, 1);
  const sent = captured.sends[0];
  assert.equal(sent.body.from, `AgentOnStage <${CONTACT_ADDRESS}>`);
  assert.deepEqual(sent.body.to, [FORWARD_TO]);
  assert.equal(sent.body.reply_to, "visitor@example.net");
  assert.equal(sent.body.subject, "Need a reply");
  assert.equal(sent.body.text, "Hello from the form");
  assert.equal(sent.body.html, "<p>Hello from the form</p>");
  assert.equal(sent.idempotencyKey, `contact-forward/${EMAIL_ID}`);
  const attachments = sent.body.attachments as Array<{ filename: string; content: string }>;
  assert.equal(attachments[0]?.filename, "notes.txt");
  assert.equal(Buffer.from(attachments[0]?.content ?? "", "base64").toString("utf8"), "notes");
  assert.equal((sent.body.headers as Record<string, string>)["X-AgentOnStage-Forwarded"], EMAIL_ID);
});

test("does not take the forward destination from the request", async () => {
  await handleInbound(signedRequest({
    ...receivedEvent(),
    to: "attacker@example.com",
    CONTACT_FORWARD_TO: "attacker@example.com",
  }), env());
  assert.deepEqual(captured.sends[0]?.body.to, [FORWARD_TO]);
});

test("skips forwarding loops", async () => {
  inboundFrom = CONTACT_ADDRESS;
  let response = await handleInbound(signedRequest(receivedEvent()), env());
  assert.equal(response.status, 200);
  assert.equal(captured.sends.length, 0);

  inboundFrom = FORWARD_TO;
  response = await handleInbound(signedRequest(receivedEvent()), env());
  assert.equal(response.status, 200);
  assert.equal(captured.sends.length, 0);

  inboundFrom = "Visitor <visitor@example.net>";
  inboundHeaders = { "X-AgentOnStage-Forwarded": EMAIL_ID };
  response = await handleInbound(signedRequest(receivedEvent()), env());
  assert.equal(response.status, 200);
  assert.equal(captured.sends.length, 0);
});

test("returns an error on transient send failure so Resend retries", async () => {
  failSend = true;
  const response = await handleInbound(signedRequest(receivedEvent()), env());
  assert.equal(response.status, 500);
});
