/* Find company ids in a chain.  node app-source/scripts/eqc/find.js <chain> [search words]
   Shows: level, id, NSE ticker, country, name, needs (suppliers), down (customers) */
const vm = require("vm"), fs = require("fs"), path = require("path");
const S = path.resolve(__dirname, "..", "..", "src"); const ctx = { window: {} }; vm.createContext(ctx);
["data.js", "energy.js"].concat(fs.readdirSync(S + "/chains").map(x => "chains/" + x)).forEach(f => vm.runInContext(fs.readFileSync(path.join(S, f), "utf8"), ctx));
const D = ctx.window.SC_CHAINS, [cid, re] = process.argv.slice(2);
if (!D[cid]) { console.log("Chains:", Object.keys(D).map(k => k + " (" + D[k].name + ")").join(", ")); process.exit(0); }
const ch = D[cid], down = {}; ch.nodes.forEach(n => down[n.id] = []); ch.nodes.forEach(n => (n.needs || []).forEach(p => down[p] && down[p].push(n.id)));
ch.nodes.filter(n => !re || new RegExp(re, "i").test(n.id + " " + n.n + " " + (n.nse || "") + " " + n.d)).forEach(n => console.log(n.lv.padEnd(7), n.id.padEnd(15), (n.nse || "-").padEnd(11), n.c, n.n.slice(0, 34).padEnd(34), "needs:", (n.needs || []).join(","), "| down:", down[n.id].join(",")));
