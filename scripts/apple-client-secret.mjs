#!/usr/bin/env node
// Makes the "Secret Key" that Supabase needs for Sign in with Apple (Authentication > Providers > Apple).
// Apple lets this secret live at most 6 months, so run this again before it expires and paste the new one.
//
//   node scripts/apple-client-secret.mjs --team <Team ID> --key <Key ID> --client <Services ID> --p8 <path to AuthKey_XXXX.p8>
//
// The .p8 file never leaves this computer; keep it out of the repository.
import { createPrivateKey, sign } from "node:crypto";
import { readFileSync } from "node:fs";

const arg = name => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const team = arg("team"), keyId = arg("key"), client = arg("client"), p8 = arg("p8");
if (!team || !keyId || !client || !p8) {
  console.error("usage: node scripts/apple-client-secret.mjs --team <Team ID> --key <Key ID> --client <Services ID> --p8 <AuthKey.p8>");
  process.exit(1);
}

const b64 = value => Buffer.from(typeof value === "string" ? value : JSON.stringify(value)).toString("base64url");
const now = Math.floor(Date.now() / 1000);
const expires = now + 180 * 24 * 3600 - 3600; // just under Apple's 6-month limit
const header = b64({ alg: "ES256", kid: keyId, typ: "JWT" });
const payload = b64({ iss: team, iat: now, exp: expires, aud: "https://appleid.apple.com", sub: client });
const key = createPrivateKey(readFileSync(p8, "utf8"));
const signature = sign("sha256", Buffer.from(`${header}.${payload}`), { key, dsaEncoding: "ieee-p1363" }).toString("base64url");

console.log(`${header}.${payload}.${signature}`);
console.error(`\nValid until ${new Date(expires * 1000).toISOString().slice(0, 10)}. Make a new one before then.`);
