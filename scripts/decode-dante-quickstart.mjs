// Decodes the base64-stored Dante QuickStart public zip into public/downloads before the Next.js build.
// The zip is stored as base64 so it can be committed byte-exact through text-only tooling.
import fs from "fs";
import path from "path";
import crypto from "crypto";

const src = path.join(process.cwd(), "tools-src", "dante-quickstart.zip.b64");
const outDir = path.join(process.cwd(), "public", "downloads");
const out = path.join(outDir, "dante-quickstart.zip");
const b64 = fs.readFileSync(src, "utf8").replace(/\s+/g, "");
const buf = Buffer.from(b64, "base64");
if (buf.subarray(0, 2).toString("latin1") !== "PK") throw new Error("Decoded Dante QuickStart zip is not a zip file");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(out, buf);
console.log("Dante QuickStart zip:", buf.length, "bytes, sha256", crypto.createHash("sha256").update(buf).digest("hex"));
