// Make (or change) the app password lock. Run ONCE:  SC_PASS='the password' node app-source/scripts/data/mklock.js
// Writes lock.json (public key only — safe to commit). The password itself is never saved anywhere.
// After changing the password, every dataset must be made again with mkdata.py (old ones will not open).
const crypto = require("crypto"), fs = require("fs");
const { LOCK, b64u, keyFromPassword, lockBytes, unlockBytes } = require("./crypt.js");
const pass = process.env.SC_PASS;
if (!pass || pass.length < 6) { console.error("Set SC_PASS (6+ characters)"); process.exit(1); }
// Amey chose a 6-digit number, so make every guess slow: 2,000,000 rounds (about 1-2 s on the iPad, once).
const iter = 2000000, salt = crypto.randomBytes(16).toString("base64");
const d = keyFromPassword(pass, salt, iter);
const e = crypto.createECDH("prime256v1"); e.setPrivateKey(d);
const pub = e.getPublicKey();
const lock = { v: 1, iter, salt, x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33, 65)) };
lock.check = lockBytes(Buffer.from("JSR-OK"), lock).toString("base64");
if (unlockBytes(Buffer.from(lock.check, "base64"), d).toString() !== "JSR-OK") throw new Error("self-test failed");
fs.writeFileSync(LOCK, JSON.stringify(lock, null, 1) + "\n");
console.log("lock.json written");
