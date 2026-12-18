/* Checks a case file for broken references and makes sure the case can be solved.
   Usage: node tools/validate.js cases/c03.js [more files...]  (run from app/) */
const fs = require("fs"), vm = require("vm"), path = require("path");
let bad = 0;
function fail(id, msg) { bad++; console.log("  FAIL " + id + ": " + msg); }
function bi(id, where, o) {
  if (o == null) return fail(id, where + " is missing");
  if (typeof o === "string") return;
  if (!o.en || !o.es) fail(id, where + " needs both en and es");
}
for (const f of process.argv.slice(2)) {
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f });
  for (const C of ctx.window.CASES || []) {
    const id = C.id; console.log("Case " + id + " (" + f + ")");
    ["title", "tagline", "briefing", "disclaimer", "length"].forEach(k => bi(id, k, C[k]));
    if (!C.media) fail(id, "media folder missing");
    if (!C.cover) fail(id, "cover missing");
    const E = C.evidence || {}, P = C.people || {}, D = C.deductions || [];
    const last = C.chapters || 1;
    for (const [k, e] of Object.entries(E)) {
      bi(id, k + ".name", e.name); bi(id, k + ".text", e.text);
      if (!e.ch) fail(id, k + " has no chapter");
      if ((e.kind === "image" || e.kind === "audio" || e.kind === "video") && !e.media) fail(id, k + " needs media");
      if (e.hidden) bi(id, k + ".hidden", e.hidden);
      if (e.lab) bi(id, k + ".lab.result", e.lab.result);
    }
    // what can be obtained
    const got = new Set(Object.keys(E).filter(k => E[k].start));
    const secretGives = [];
    for (const p of Object.values(P)) for (const s of p.secrets || []) for (const g of s.gives || []) secretGives.push(g);
    for (const loc of C.locations || []) {
      bi(id, "location " + loc.id, loc.name);
      if (loc.needsLab && !E[loc.needsLab]) fail(id, "location " + loc.id + " needsLab unknown " + loc.needsLab);
      for (const a of loc.actions) { bi(id, "action in " + loc.id, a.label); for (const g of a.gives || []) { if (!E[g]) fail(id, "location " + loc.id + " gives unknown " + g); got.add(g); } for (const n of a.needs || []) if (!E[n]) fail(id, "action needs unknown " + n); }
    }
    for (const d of C.dispatch || []) { bi(id, "dispatch " + d.id, d.text); for (const g of d.gives || []) { if (!E[g]) fail(id, "dispatch gives unknown " + g); got.add(g); } }
    if (C.phone) {
      const ph = C.phone;
      for (const th of ph.threads || []) if (th.clip) { if (!E[th.clip]) fail(id, "phone clip unknown " + th.clip); got.add(th.clip); }
      for (const k of ["calls", "voicemail", "activity"]) if (ph[k] && ph[k].clip) { if (!E[ph[k].clip]) fail(id, "phone clip unknown " + ph[k].clip); got.add(ph[k].clip); }
      for (const p of ph.photos || []) { if (!E[p.clip]) fail(id, "phone photo unknown " + p.clip); got.add(p.clip); }
      for (const w of ph.warrantFrom || []) if (!E[w]) fail(id, "warrantFrom unknown " + w);
      if (!Object.values(E).some(e => e.kind === "device")) fail(id, "phone defined but no evidence of kind device");
    }
    secretGives.forEach(g => { if (!E[g]) fail(id, "secret gives unknown " + g); got.add(g); });
    for (const k of Object.keys(E)) if (!got.has(k)) fail(id, "evidence " + k + " can never be found");
    for (const [k, p] of Object.entries(P)) {
      if (!p.img) fail(id, "person " + k + " needs img");
      bi(id, k + ".role", p.role);
      for (const s of p.secrets || []) { for (const o of s.on) if (!E[o]) fail(id, "secret " + s.id + " on unknown " + o); bi(id, "secret " + s.id + ".line", s.line); }
      for (const q of p.quick || []) { bi(id, k + " quick q", q.q); bi(id, k + " quick a", q.a); }
      if (!(p.quick || []).length) fail(id, "person " + k + " needs suggested questions");
    }
    const ids = new Set();
    for (const d of D) {
      if (ids.has(d.id)) fail(id, "duplicate deduction id " + d.id); ids.add(d.id);
      bi(id, "deduction " + d.id + ".q", d.q); bi(id, "deduction " + d.id + ".concl", d.concl);
      if (!d.hints || d.hints.length !== 3) fail(id, "deduction " + d.id + " needs exactly 3 hints"); else d.hints.forEach((h, i) => bi(id, "hint " + d.id + "." + i, h));
      for (const n of d.needs) { if (!E[n]) fail(id, "deduction " + d.id + " needs unknown " + n); else if (E[n].ch > d.ch && !(C.twist && d.ch === C.twist.ch)) fail(id, "deduction " + d.id + " (ch " + d.ch + ") needs " + n + " from ch " + E[n].ch); }
    }
    for (let c = 1; c <= last; c++) if (!D.some(d => d.ch === c)) fail(id, "chapter " + c + " has no deduction");
    for (const A of [C.accuse, C.accuse2].filter(Boolean)) {
      for (const g of A.guilty || []) if (!A.suspects.some(s => s.id === g)) fail(id, "guilty " + g + " not in suspects");
      if (!A.open && !A.motives.some(m => m.ok)) fail(id, "no correct motive");
      if (A.open && !A.motives.some(m => m.pts)) fail(id, "open file motives need pts");
      if (!A.open && !E[A.weapon]) fail(id, "accuse weapon unknown " + A.weapon);
      for (const x of A.entry || []) if (!E[x]) fail(id, "accuse entry unknown " + x);
      for (const x of A.weaponOk || []) if (!E[x]) fail(id, "accuse weaponOk unknown " + x);
    }
    if (C.twist && !C.accuse2) fail(id, "twist without accuse2");
    if (C.twist && !C.debrief2) fail(id, "twist without debrief2");
    for (const k of ["happened", "real", "fact"]) bi(id, "debrief." + k, C.debrief && C.debrief[k]);
    const mediaDir = path.join(path.dirname(f), "..", C.media || "media/");
    const want = new Set([C.cover]); if (C.intro) want.add(C.intro);
    Object.values(E).forEach(e => e.media && want.add(e.media));
    (C.locations || []).forEach(l => l.img && want.add(l.img));
    Object.values(P).forEach(p => { want.add(p.img); Object.values(p.loops || {}).forEach(x => want.add(x)); });
    const missing = [...want].filter(x => !fs.existsSync(path.join(mediaDir, x)));
    console.log("  media files referenced: " + want.size + (missing.length ? ", not yet present: " + missing.join(", ") : ", all present"));
  }
}
console.log(bad ? bad + " problem(s)" : "OK");
process.exit(bad ? 1 : 0);
