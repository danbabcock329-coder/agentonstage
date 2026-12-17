// Decodes the base64-stored X32-Sniffer public zip and hero screenshot before the Next.js build.
// Binary files are stored as base64 so they can be committed byte-exact through text-only tooling.
import fs from "fs";
import path from "path";
import crypto from "crypto";

function decode(srcName, outPath, magic, label) {
  const src = path.join(process.cwd(), "tools-src", srcName);
  const b64 = fs.readFileSync(src, "utf8").replace(/\s+/g, "");
  const buf = Buffer.from(b64, "base64");
  if (!buf.subarray(0, magic.length).equals(Buffer.from(magic, "latin1"))) throw new Error(`Decoded ${label} has the wrong file signature`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buf);
  console.log(`${label}:`, buf.length, "bytes, sha256", crypto.createHash("sha256").update(buf).digest("hex"));
}

decode("x32-sniffer.zip.b64", path.join(process.cwd(), "public", "downloads", "x32-sniffer.zip"), "PK", "X32-Sniffer zip");
decode("x32-sniffer-hero.png.b64", path.join(process.cwd(), "public", "images", "x32-sniffer-hero.png"), "\x89PNG", "X32-Sniffer hero");
