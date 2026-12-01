/* Turns on-screen caption text into words the Kokoro voice says properly.
   Numbers (Indian commas, decimals, %, x), years, dates, ratios and acronyms are spelled out. */
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const ORD = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth" };
function u100(n) { if (n < 20) return ONES[n]; return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : ""); }
function u1000(n) { const h = Math.floor(n / 100), r = n % 100; return (h ? ONES[h] + " hundred" + (r ? " and " : "") : "") + (r || !h ? u100(r) : ""); }
function words(n) { // Indian system
  n = Math.round(n);
  if (n < 0) return "minus " + words(-n);
  if (n < 1000) return u1000(n);
  const parts = [];
  const cr = Math.floor(n / 1e7); n %= 1e7;
  const lk = Math.floor(n / 1e5); n %= 1e5;
  const th = Math.floor(n / 1000); n %= 1000;
  if (cr) parts.push(words(cr) + " crore");
  if (lk) parts.push(u100(lk) + " lakh");
  if (th) parts.push(u100(th) + " thousand");
  if (n) parts.push(u1000(n));
  return parts.join(" ");
}
function decimal(s) { const [a, b] = s.split("."); return words(+a) + (b ? " point " + b.split("").map(d => ONES[+d]).join(" ") : ""); }
function year(y) {
  y = +y;
  if (y >= 2000 && y < 2010) return "two thousand " + (y % 10 ? "and " + ONES[y % 10] : "");
  return u100(Math.floor(y / 100)) + " " + (y % 100 < 10 ? "oh " + ONES[y % 100] : u100(y % 100));
}
function ordinal(n) { const w = words(n), last = w.split(/[ -]/).pop(); const o = ORD[last] || (last.endsWith("y") ? last.slice(0, -1) + "ieth" : last + "th"); return w.slice(0, w.length - last.length) + o; }
const MONTHS = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
const ACR = [
  [/\bIL&FS\b/g, "I L and F S"], [/\bP&L\b/g, "P and L"], [/\bInd AS 116\b/g, "Ind A S one sixteen"], [/\bD\/E\b/g, "debt to equity"],
  [/\bROE\b/g, "R O E"], [/\bROA\b/g, "R O A"], [/\bCWIP\b/g, "C W I P"], [/\bNBFCs\b/g, "N B F Cs"], [/\bNBFC\b/g, "N B F C"], [/\bHDFC\b/g, "H D F C"],
  [/\bTCS\b/g, "T C S"], [/\bSBI\b/g, "S B I"], [/\bCFO\b/g, "C F O"], [/\bGNPA\b/g, "gross N P A"], [/\bNNPA\b/g, "net N P A"], [/\bNPAs?\b/g, m => m === "NPAs" ? "N P As" : "N P A"],
  [/\bRBI\b/g, "R B I"], [/\bFMCG\b/g, "F M C G"], [/\bIT\b/g, "I T"], [/\bEMI\b/g, "E M I"], [/\bIPO\b/g, "I P O"], [/\bCRAR\b/g, "C R A R"], [/\bPCR\b/g, "P C R"],
  [/\bJSR\b/g, "J S R"], [/\bNSE\b/g, "N S E"], [/\bROCE\b/g, "R O C E"], [/\bvs\b/g, "versus"], [/\bcr\b/g, "crore"], [/\bIRDAI\b/g, "I R D A I"],
];
function speak(s) {
  s = String(s).replace(/\*\*/g, "");
  ACR.forEach(([re, r]) => { s = s.replace(re, r); });
  s = s.replace(/₹\s?/g, "").replace(/−/g, "minus ").replace(/&/g, " and ").replace(/÷/g, " divided by ").replace(/ = /g, " equals ").replace(/ \+ /g, " plus ").replace(/ × /g, " times ").replace(/→/g, " to ").replace(/≈/g, " about ").replace(/…/g, ".");
  s = s.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})\b/g, (m, a, y) => MONTHS[a] + " " + year(y));
  s = s.replace(/\b(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m, d, mo) => "the " + ordinal(+d) + " of " + (MONTHS[mo] || mo));
  s = s.replace(/\b(\d+):(\d+)\b/g, (m, a, b) => words(+a) + " to " + words(+b));
  s = s.replace(/\b(19|20)(\d{2})\b(?![,.]\d)/g, (m) => year(m));
  s = s.replace(/(\d[\d,]*(?:\.\d+)?)\s?%/g, (m, n) => decimal(n.replace(/,/g, "")) + " percent");
  s = s.replace(/(\d[\d,]*(?:\.\d+)?)\s?[x×]\b/g, (m, n) => decimal(n.replace(/,/g, "")) + " times");
  s = s.replace(/(\d[\d,]*(?:\.\d+)?)×/g, (m, n) => decimal(n.replace(/,/g, "")) + " times");
  s = s.replace(/\d[\d,]*\.\d+/g, m => decimal(m.replace(/,/g, "")));
  s = s.replace(/\d[\d,]*/g, m => words(+m.replace(/,/g, "")));
  return s.replace(/\s+/g, " ").replace(/ ([,.?!])/g, "$1").trim();
}
module.exports = { speak, words };
if (require.main === module) {
  ["Maruti's total was ₹1,48,880 crore in Mar 2026.", "Debt / Equity 0.11x, ROE 14.4%, leverage 8.4×.", "From 1 April 2019, Ind AS 116 — TCS 62 → 8,174 cr.", "A 1:1 bonus and 4:1 bonus with 1:2 split. 2008 and 2023.", "HDFC Bank's CWIP; NBFCs and P&L; −65,790."].forEach(x => console.log(speak(x)));
}
