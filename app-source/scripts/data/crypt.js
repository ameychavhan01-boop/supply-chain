// Shared lock helpers (Node). The app unlocks with the same maths in the browser (WebCrypto).
// Password -> PBKDF2-SHA256 -> 32-byte P-256 private key. Only the PUBLIC key is stored (lock.json),
// so data can be locked on any machine without knowing the password, and only the password opens it.
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const LOCK = path.join(__dirname, "lock.json");
const b64u = (b) => Buffer.from(b).toString("base64url");
// Forgiving password: small/capital letters, spaces and any dash all count the same ("Cedar Comet" = "cedar-comet").
// The app uses the SAME rule (src/datatab/ui.js norm()).
const norm = (p) => p.normalize("NFKC").toLowerCase().replace(/[\s\u2010-\u2015\u2212_-]+/g, "-").replace(/^-+|-+$/g, "");
function keyFromPassword(pass, saltB64, iter) {
  return crypto.pbkdf2Sync(Buffer.from(norm(pass), "utf8"), Buffer.from(saltB64, "base64"), iter, 32, "sha256");
}
function aesKey(shared) { return crypto.createHash("sha256").update(Buffer.concat([shared, Buffer.from("jsr-data-v1")])).digest(); }
// Lock bytes for the owner: [65-byte one-time public key][12-byte iv][cipher+16-byte tag]
function lockBytes(plain, lock) {
  const pub = Buffer.concat([Buffer.from([4]), Buffer.from(lock.x, "base64url"), Buffer.from(lock.y, "base64url")]);
  const eph = crypto.createECDH("prime256v1"); eph.generateKeys();
  const k = aesKey(eph.computeSecret(pub));
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", k, iv);
  const out = Buffer.concat([c.update(plain), c.final(), c.getAuthTag()]);
  return Buffer.concat([eph.getPublicKey(), iv, out]);
}
function unlockBytes(buf, d) {
  const e = crypto.createECDH("prime256v1"); e.setPrivateKey(d);
  const k = aesKey(e.computeSecret(buf.subarray(0, 65)));
  const iv = buf.subarray(65, 77), body = buf.subarray(77, buf.length - 16), tag = buf.subarray(buf.length - 16);
  const dc = crypto.createDecipheriv("aes-256-gcm", k, iv); dc.setAuthTag(tag);
  return Buffer.concat([dc.update(body), dc.final()]);
}
module.exports = { norm, LOCK, b64u, keyFromPassword, lockBytes, unlockBytes };
