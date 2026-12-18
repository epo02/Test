/* Plays a case from start to finish in a phone-sized browser, using only the game UI.
   Usage (from app/, with a static server on :8765): node tools/solve.js c01 [c02 ...]
   Set SHOTS=<folder> to save screenshots. */
const { chromium } = require('playwright');
const shots = process.env.SHOTS;
(async () => {
  const b = await chromium.launch(); let failed = 0;
  for (const cid of process.argv.slice(2)) {
    const p = await (await b.newContext({ viewport: { width: 400, height: 820 } })).newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://localhost:8765/index.html');
    const act = async (a, id) => { await p.evaluate(() => document.querySelectorAll(".push,.toast").forEach(x => x.remove())); const l = p.locator(id == null ? `[data-act="${a}"]` : `[data-act="${a}"][data-id="${id}"]`).first(); try { await l.click({ timeout: 3000 }); } catch (e) { if (shots) await p.screenshot({ path: `${shots}/${cid}-FAIL.png` }); throw new Error("cannot click " + a + " " + (id == null ? "" : id)); } };
    const tryAct = async (a, id) => { try { await act(a, id); return true; } catch (e) { return false; } };
    const C = () => p.evaluate(() => window.__cf.C());
    const S = () => p.evaluate(() => window.__cf.S());
    const fast = () => p.evaluate(() => { const s = window.__cf.S(); Object.keys(s.lab).forEach(k => { if (!s.labDone[k]) s.lab[k] = Date.now() - 1; }); Object.values(s.disp).forEach(d => { if (!d.got) d.due = Date.now() - 1; }); });
    const close = async () => { await p.evaluate(() => { document.querySelectorAll('[data-act="closeTalk"]').forEach(x => x.click()); }); await tryAct('closeModal'); };
    const shot = async n => { if (shots) await p.screenshot({ path: `${shots}/${cid}-${n}.png` }); };
    try {
      await p.fill('#pname', 'Tester'); await p.fill('#birth', '1990'); await act('age');
      await shot('0-library');
      await act('pickCase', cid); await shot('1-home');
      await act('begin'); await shot('1b-opening'); await act('startCase');
      for (let round = 0; round < 40; round++) {
        const c = await C(); let s = await S();
        if (s.result && s.result.done) {
          if (c.twist && !s.reopened) { await fast(); await p.waitForTimeout(1300); await fast(); await p.waitForTimeout(2600); await shot('4-twist'); if (await tryAct('reopen')) continue; }
          break;
        }
        await tryAct('tab', 'scene');
        for (const loc of c.locations) {
          if (loc.ch > s.ch) continue;
          if (!(await tryAct('loc', loc.id))) continue;
          for (let i = 0; i < loc.actions.length; i++) { const btn = p.locator(`[data-act="search"][data-id="${loc.id}:${i}"]`); if (await btn.count() && await btn.isEnabled()) await btn.click(); }
          await close();
        }
        s = await S();
        for (const id of Object.keys(s.found)) { const e = c.evidence[id]; if (e && e.lab && !s.lab[id]) { await tryAct('tab', 'evidence'); await act('ev', id); await tryAct('lab', id); await close(); } }
        const dev = Object.keys(s.found).find(k => c.evidence[k] && c.evidence[k].kind === 'device');
        if (dev && c.phone) {
          await tryAct('tab', 'evidence'); await act('ev', dev); await act('phone');
          s = await S();
          if (!s.warrant) { let n = 0; for (const w of c.phone.warrantFrom) if (s.found[w] && n < c.phone.warrantNeeds) { await act('togWarrant', w); n++; } await act('warrant'); s = await S(); }
          if (s.warrant && !s.unlocked) { for (const k of c.phone.code.split('')) await act('key', k); await act('key', 'ok'); }
          s = await S();
          if (s.unlocked) {
            for (const app of ['messages', 'calls', 'voicemail', 'photos', 'browser', 'activity']) { if (!(await tryAct('app', app))) continue; await tryAct('recover'); while (await p.locator('[data-act="clip"]').count()) await p.locator('[data-act="clip"]').first().click(); await tryAct('app', ''); }
          }
          await close();
        }
        await fast(); await p.waitForTimeout(1300);
        s = await S();
        for (const [k, per] of Object.entries(c.people)) {
          if (per.ch > s.ch || (per.hidden && !s.met[k])) continue;
          const todo = (per.secrets || []).filter(x => !s.secrets[x.id] && (!x.needs || x.needs.every(n => s.secrets[n])) && x.on.filter(o => s.found[o]).length >= (x.count || 1));
          if (!todo.length) continue;
          await tryAct('tab', 'people'); await act('talk', k); await tryAct('quick', '0'); await p.waitForTimeout(150);
          for (const x of todo) for (const o of x.on.filter(o => s.found[o]).slice(0, x.count || 1)) { await act('present'); await act('doPresent', o); await p.waitForTimeout(150); }
          if (round === 0) await shot('2-interview-' + k);
          await close(); s = await S();
        }
        for (const d of c.deductions) {
          s = await S();
          if (d.ch > s.ch || s.solved[d.id] || !d.needs.every(n => s.found[n])) continue;
          await tryAct('tab', 'board'); await act('attach', d.id);
          const sel = (s.attach[d.id] || []); for (const n of d.needs) if (sel.indexOf(n) < 0) await act('togAttach', d.id + ':' + n);
          await act('closeModal'); await act('test', d.id);
        }
        s = await S();
        const twistOn = s.reopened, last = c.chapters;
        const A = twistOn ? c.accuse2 : c.accuse;
        const ready = c.deductions.filter(d => (twistOn ? d.ch === c.twist.ch : d.ch <= last)).every(d => s.solved[d.id]);
        if (ready && s.ch >= (twistOn ? c.twist.ch : last)) {
          await act('tab', 'board'); await shot('3-board' + (twistOn ? '-twist' : ''));
          if (process.env.MEMO && !A.open) {
            const inn = A.suspects.find(x => A.guilty.indexOf(x.id) < 0);
            await act('accuse'); await act('who', inn.id); await p.selectOption('#entry', A.entry[0]); await act('submitAcc'); await p.waitForTimeout(300);
            await shot('4-memo-rejected'); console.log(cid, 'MEMO', (await p.textContent('.memo')).replace(/\s+/g, ' '));
            await act('closeModal'); await act('accuse'); await act('who', inn.id);
            for (const w of A.guilty) await act('who', w);
            await p.selectOption('#why', ''); await p.selectOption('#weapon', ''); await act('submitAcc'); await p.waitForTimeout(300);
            await shot('4-memo-returned'); console.log(cid, 'MEMO', (await p.textContent('.memo')).replace(/\s+/g, ' '));
            await act('closeModal'); await act('accuse'); for (const w of A.guilty) await act('who', w); await act('closeModal');
          }
          await act('accuse');
          const who = A.open ? [A.suspects.slice().sort((x, y) => (y.pts || 0) - (x.pts || 0))[0].id] : A.guilty;
          for (const w of who) await act('who', w);
          const mot = A.open ? A.motives.slice().sort((x, y) => (y.pts || 0) - (x.pts || 0))[0].id : A.motives.find(m => m.ok).id;
          await p.selectOption('#why', mot);
          const wpn = A.open ? (A.weaponOk || [])[0] : A.weapon; if (wpn) await p.selectOption('#weapon', wpn);
          await p.selectOption('#entry', A.entry[0]);
          await act('submitAcc'); await p.waitForTimeout(300);
          await shot('5-debrief' + (twistOn ? '-final' : ''));
        }
      }
      const s = await S(), c = await C();
      const done = s.result && s.result.done && (!c.twist || s.result.final);
      const ox = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      console.log(cid, done ? 'SOLVED' : 'STUCK at chapter ' + s.ch + ' solved=' + JSON.stringify(s.solved) + ' found=' + Object.keys(s.found).length + '/' + Object.keys(c.evidence).length, 'score', s.result && s.result.pts, 'overflowX', ox, 'errors', JSON.stringify(errs));
      if (!done || errs.length) failed++;
    } catch (e) { failed++; console.log(cid, 'FAIL', e.message.split('\n')[0]); }
    await p.close();
  }
  await b.close(); process.exit(failed ? 1 : 0);
})();
