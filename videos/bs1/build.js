/* script.js -> <out>/script.json (beats with caption text + spoken text). Usage: node build.js <outdir> [chapter numbers, e.g. 0,1] */
const fs = require("fs"), path = require("path");
const { speak } = require("./speak.js");
const { chapters, scenes } = require("./script.js");
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const only = process.argv[3] ? process.argv[3].split(",").map(Number) : null;
let words = 0, warn = 0;
const sc = scenes.filter(s => !only || only.includes(s.ch)).map(s => {
  const { say, ...rest } = s;
  const beats = say.map(b => {
    if (typeof b === "string") b = { text: b };
    if (b.pause) return { pause: b.pause, text: "" };
    const cap = b.cap != null ? b.cap : b.text;
    if (cap.length > 250) { warn++; console.log("LONG CAPTION (" + cap.length + "):", cap.slice(0, 80)); }
    if (/\d/.test(speak(b.text))) { warn++; console.log("DIGITS LEFT:", speak(b.text)); }
    words += speak(b.text).split(" ").length;
    return { text: cap, tts: speak(b.text) };
  });
  return { ...rest, beats };
});
let chs = chapters;
if (only) { const map = {}; chs = chapters.filter((c, i) => only.includes(i)); only.forEach((c, j) => map[c] = j); sc.forEach(s => s.ch = map[s.ch]); }
fs.writeFileSync(path.join(out, "script.json"), JSON.stringify({ chapters: chs, scenes: sc }, null, 1));
console.log(sc.length, "scenes,", words, "spoken words (~" + (words / 155).toFixed(1) + " min),", warn, "warnings");
