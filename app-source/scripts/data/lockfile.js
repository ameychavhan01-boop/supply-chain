// node lockfile.js <in> <out>  — locks a file with the public key in lock.json
const fs = require("fs"); const { LOCK, lockBytes } = require("./crypt.js");
const lock = JSON.parse(fs.readFileSync(LOCK, "utf8"));
fs.writeFileSync(process.argv[3], lockBytes(fs.readFileSync(process.argv[2]), lock));
