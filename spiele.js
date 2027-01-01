// Die eigenen Spiele der Stationen: Fische fangen, Labyrinth, Klettern, Eisrutschen.
// Jedes Spiel hat init (aufbauen), step (ein Zeitschritt) und draw (zeichnen).
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn'];
const ptr = { x: 0, y: 0, down: false, sx: 0, sy: 0, wisch: null, tipp: false };
const DIRS = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] };
// Herz verlieren. Sind alle weg, entscheidet die Regel aus dem Elternbereich, wie es weitergeht.
function verliere(w, zurueck) { sfx.hit(); herzWeg(w, zurueck); }
const raetsel = (w, weiter) => askKind(w.kinds[w.kn++ % 3], (first) => { if (!first) w.wrong++; w.got += 3; w.tgt = null; if (w.hz && w.hearts < 3) w.hearts++; hud(); weiter(); });
const nimmStern = (w, x, y) => { w.got++; sfx.star(); puff(x, y, 5, '#F9C83C', 90); hud(); };
const nimmGeschenk = (w, x, y) => { w.gg++; w.got += 5; sfx.gift(); puff(x, y, 16, '#4DB870'); hud(); };
function funken(w, c) { for (const f of w.fx) { c.globalAlpha = Math.min(1, Math.max(0, f.l * 1.6)); dot(c, f.x, f.y, 4.5, f.c); } c.globalAlpha = 1; }
function fisch(c, col, num, t = 0) { c.save(); c.rotate(Math.sin(t * 5) * .16); shape(c, 'M20 0L42 -17C38 -6 38 6 42 17Z', col, 2.4); el(c, 0, 0, 29, 19, col, 2.4); shape(c, 'M-4 -18C2 -29 12 -27 14 -15Z', col, 2.2); c.globalAlpha = .28; el(c, 2, 8, 21, 8, '#fff', 0); c.globalAlpha = 1; el(c, -17, -5, 4.6, 4.6, '#fff', 1.6); dot(c, -18, -5, 2.2); if (num != null) { c.fillStyle = '#fff'; c.strokeStyle = OL; c.lineWidth = 5; c.lineJoin = 'round'; c.font = '900 24px Nunito,sans-serif'; c.textAlign = 'center'; c.strokeText(num, 7, 9); c.fillText(num, 7, 9); } c.restore(); }

const GAMES = {
  /* ---------- Nordsee: Fische fangen ---------- */
  fang: {
    // Ansage, Prüfung, kurzer Text fürs Schild, Beispiele
    regeln: (easy) => easy ? [['Fang die roten Fische!', 0, 'Rote Fische'], ['Fang die gelben Fische!', 1, 'Gelbe Fische'], ['Fang die blauen Fische!', 2, 'Blaue Fische']] : [['Fang nur die geraden Zahlen!', (n) => n % 2 === 0, 'Gerade Zahlen', [4, 18, 72]], ['Fang nur Zahlen, die größer als 50 sind!', (n) => n > 50, 'Größer als 50', [51, 68, 94]], ['Fang nur Zahlen mit einer 5!', (n) => String(n).includes('5'), 'Zahlen mit einer 5', [15, 52, 75]]],
    farben: ['#E5484D', '#F6C433', '#4A90E2', '#5CB874'],
    init(w) { w.x = VW / 2; w.welle = 0; w.need = w.easy ? 5 : 8; this.neu(w); },
    neu(w) { w.gut = 0; w.items = []; w.next = 1.6; w.seit = 0; w.geschenk = false; w.regel = this.regeln(w.easy)[w.welle]; w.ziel = `${w.gut}/${w.need}`; hud(); },
    bild(cv, col, num) { cv.width = 270; cv.height = 180; const c = cv.getContext('2d'); c.scale(3, 3); c.translate(41, 32); fisch(c, col, num); },
    // Die Aufgabe steht erst groß in der Mitte, danach bleibt sie als Schild oben
    start(w) {
      const r = w.regel, nur = w.easy; w.schild = ''; hud(); tip(''); paused = true; ptr.down = false;
      const c = card(`<h2>${r[2]}</h2><div class="fang">${(nur ? [0] : r[3]).map(() => '<canvas></canvas>').join('')}</div><p class="gross">${r[0]}</p><div class="btns"><button class="round" data-a="s" aria-label="Vorlesen">${ico.say}</button><button class="red" data-a="los">Los!</button></div>`, { s: () => say(r[0], true), los: () => { hush(); closeCard(); paused = false; last = 0; ptr.down = ptr.tipp = false; } });
      c.classList.toggle('klein', nur); [...c.querySelectorAll('canvas')].forEach((cv, i) => this.bild(cv, this.farben[nur ? r[1] : i], nur ? null : r[3][i])); say(r[0]);
    },
    schild(w) { const el = $('auftrag'), k = w.welle + '|' + w.easy; if (w.schild !== k) { w.schild = k; el.innerHTML = `${w.easy ? '<canvas></canvas>' : ''}<b>${w.regel[2]}</b><span></span>`; if (w.easy) this.bild(el.firstChild, this.farben[w.regel[1]]); } el.lastChild.textContent = `${w.gut} von ${w.need}`; },
    wurf(w) {
      const x = w.fx0, r = Math.random(); if (!w.geschenk && w.gut >= 2) { w.geschenk = true; return w.items.push({ k: 'g', x, y: 135 }); }
      if (r < .16) return w.items.push({ k: 's', x, y: 135 });
      const gut = r < .62 || w.durst > 2; w.durst = gut ? 0 : (w.durst || 0) + 1; const q = w.regel[1];
      if (w.easy) { const f = gut ? q : R.pick([0, 1, 2, 3].filter((k) => k !== q)); w.items.push({ k: 'f', gut, col: this.farben[f], x, y: 135 }); }
      else { let n; do n = R.int(3, 99); while (q(n) !== gut); w.items.push({ k: 'f', gut, num: n, col: this.farben[R.int(0, 3)], x, y: 135 }); }
    },
    step(w, dt) {
      const k = (keys.R ? 1 : 0) - (keys.L ? 1 : 0), z = ptr.down || (ptr.maus && !k) ? ptr.x : w.x + k * 80; w.vx = (Math.max(50, Math.min(VW - 50, z)) - w.x) * Math.min(1, 11 * dt); w.x += w.vx;
      w.fx0 = VW / 2 + Math.sin(w.t * .9) * (VW / 2 - 70); w.inv = Math.max(0, (w.inv || 0) - dt);
      if ((w.next -= dt) < 0) { w.next = w.easy ? 1.35 : 1.05 - w.welle * .08; this.wurf(w); }
      for (const i of w.items) { i.y += (w.easy ? 105 : 150 + w.welle * 14) * dt; if (i.weg || Math.abs(i.x - w.x) > 56 || i.y < 352 || i.y > 412) continue; i.weg = 1;
        if (i.k === 's') nimmStern(w, i.x, i.y); else if (i.k === 'g') nimmGeschenk(w, i.x, i.y);
        else if (i.gut) { w.gut++; w.got++; sfx.ok(); puff(i.x, i.y, 10, i.col); w.ziel = `${w.gut}/${w.need}`; hud(); if (w.easy) say(ZAHL[w.gut]); if (w.gut >= w.need) return this.fertig(w); }
        else { sfx.no(); puff(i.x, i.y, 8, '#fff'); $('auftrag').classList.remove('shake'); void $('auftrag').offsetWidth; $('auftrag').classList.add('shake'); if (w.easy) say(w.regel[0]); if (w.hz) verliere(w, () => { w.gut = 0; w.items = []; w.next = 2.5; w.ziel = `0/${w.need}`; }); if (!w.items.length) return; } }
      w.items = w.items.filter((i) => !i.weg && i.y < 560);
    },
    fertig(w) { w.items = []; if (!w.geschenk) { w.geschenk = true; nimmGeschenk(w, w.x, 380); } if (w.welle === 2) return finish(); raetsel(w, () => { w.welle++; this.neu(w); this.start(w); }); },
    draw(w, c) {
      backdrop(1, 60 + w.t * 6, w.t); c.save(); c.translate(0, yo);
      c.save(); c.translate(w.fx0 || VW / 2, 136 + Math.sin(w.t * 4) * 5); const d = Math.cos(w.t * .9) > 0 ? 1 : -1; c.scale(d, 1); FR.Fiete(c, w.t); shape(c, `M-10 -24C-24 ${-46 + Math.sin(w.t * 11) * 22} -34 ${-44 + Math.sin(w.t * 11) * 26} -44 ${-34 + Math.sin(w.t * 11) * 30}C-34 -26 -20 -18 4 -20Z`, '#C5D2DB'); c.restore();
      for (const i of w.items) { c.save(); c.translate(i.x, i.y); if (i.k === 's') star(c, 16); else if (i.k === 'g') gift(c); else fisch(c, i.col, i.num, w.t + i.x); c.restore(); }
      const wl = (y, col, ph, a) => { c.fillStyle = col; c.beginPath(); c.moveTo(-5, 2000); for (let x = -5; x <= VW + 20; x += 18) c.lineTo(x, y + Math.sin(x / 46 + w.t * 1.6 + ph) * a); c.lineTo(VW + 20, 2000); c.fill(); };
      wl(404, '#4f9fbf', 0, 7);
      c.save(); c.translate(w.x, 424 + Math.sin(w.t * 2.2) * 4); c.rotate(Math.sin(w.t * 2) * .04 + Math.max(-.12, Math.min(.12, (w.vx || 0) * .02))); c.save(); c.translate(0, 0); onni(c, { t: w.t, hat: prof().hat, happy: !!w.over }); c.restore(); shape(c, 'M-62 -20H62C58 6 44 20 34 20H-34C-46 20 -58 6 -62 -20Z', '#C8302C', 2.8); shape(c, 'M-60 -10C-20 -4 20 -4 60 -10', null, 0); c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke(new Path2D('M-59 -9H59')); c.restore();
      wl(436, '#2f7ea3', 2, 7); wl(474, '#256788', 4, 6); funken(w, c); c.restore();
    },
  },

  /* ---------- Dänemark: Labyrinth im Dorf ---------- */
  maze: {
    zutat: ['Milch', 'Reis', 'Zimt'],
    init(w) {
      const quer = VW >= VH; let [n, m] = w.easy ? [11, 7] : [15, 9]; if (!quer) [n, m] = [m, n]; w.n = n; w.m = m;
      const g = Array.from({ length: m }, () => Array(n).fill(1)), st = [[1, 1]]; g[1][1] = 0;
      while (st.length) { const [x, y] = st.at(-1), o = Object.values(DIRS).map(([a, b]) => [x + a * 2, y + b * 2, x + a, y + b]).filter(([a, b]) => a > 0 && b > 0 && a < n - 1 && b < m - 1 && g[b][a]); if (!o.length) { st.pop(); continue; } const q = R.pick(o); g[q[1]][q[0]] = g[q[3]][q[2]] = 0; st.push([q[0], q[1]]); }
      for (let k = 0; k < (w.easy ? 9 : 10); k++) { const x = R.int(1, n - 2), y = R.int(1, m - 2); if ((x + y) % 2) g[y][x] = 0; }
      w.g = g; w.pos = { x: 1, y: 1, fx: 1, fy: 1, q: 1 }; w.goal2 = { x: n - 2, y: m - 2 };
      const D = this.dist(w, 1, 1), frei = R.mix(Object.keys(D).map((k) => k.split(',').map(Number)).filter(([x, y]) => D[x + ',' + y] > 2 && !(x === n - 2 && y === m - 2)));
      const weit = []; for (const f of frei) if (weit.length < 6 && weit.every((q) => Math.abs(q[0] - f[0]) + Math.abs(q[1] - f[1]) > (w.easy ? 1 : 2))) weit.push(f); for (const f of frei) if (weit.length < 6 && !weit.includes(f)) weit.push(f);
      w.it = weit.map(([x, y], i) => ({ x, y, k: i < 3 ? 'z' : 'g', i })); for (const [x, y] of frei) if (!weit.some((q) => q[0] === x && q[1] === y) && Math.random() < .5) w.it.push({ x, y, k: 's' });
      w.zu = 0; w.ziel = '0/3'; w.inv = 0; w.tgt = null; w.gans = [];
      if (!w.easy) {
        let weg = null;
        for (const len of [5, 4, 3, 2]) { for (const s of frei.filter(([x, y]) => D[x + ',' + y] > 7)) { const E = this.dist(w, ...s), z = Object.keys(E).find((k) => { const [x, y] = k.split(',').map(Number); return E[k] === len && D[k] > 5 && !(x === n - 2 && y === m - 2); }); if (!z) continue; let [x, y] = z.split(',').map(Number); weg = [[x, y]]; while (E[x + ',' + y]) { const d = Object.values(DIRS).find(([a, b]) => E[(x + a) + ',' + (y + b)] === E[x + ',' + y] - 1); x += d[0]; y += d[1]; weg.push([x, y]); } break; } if (weg) break; }
        if (weg) w.gans = [{ weg, i: 0, r: 1, q: 0, wach: 4, schlaf: 0, face: 1, ax: weg[0][0], ay: weg[0][1] }];
      }
    },
    start() { tip(jeNach('Tippe auf den Weg oder nimm die Pfeile!', 'Lauf mit den Pfeiltasten durch das Dorf!'), 5); },
    dist(w, x, y) { const D = { [x + ',' + y]: 0 }, Q = [[x, y]]; for (const [a, b] of Q) for (const [i, j] of Object.values(DIRS)) { const u = a + i, v = b + j; if (!w.g[v]?.[u] && w.g[v] && u >= 0 && u < w.n && !((u + ',' + v) in D)) { D[u + ',' + v] = D[a + ',' + b] + 1; Q.push([u, v]); } } return D; },
    mass(w) { const oben = 70 / sc, kreuz = laptop ? 0 : (innerHeight < 480 || innerWidth < 480 ? 168 : 216) / sc, quer = VW >= VH, bw = VW - (quer ? kreuz : 0), bh = VH - (quer ? 0 : kreuz), T = Math.min((bw - 12) / w.n, (bh - oben - 8) / w.m); return { T, ox: (bw - T * w.n) / 2, oy: oben + (bh - oben - 8 - T * w.m) / 2 }; },
    // Nächstes freies Feld zum Finger; Onni findet den Weg dorthin selbst (2. Klasse höchstens 6 Schritte weit)
    zeige(w, M) { const zx = (ptr.x - M.ox) / M.T, zy = (ptr.y - M.oy) / M.T; if (zx < -1 || zy < -1 || zx > w.n + 1 || zy > w.m + 1) return; let best = null, bd = 1.6; for (let y = 0; y < w.m; y++) for (let x = 0; x < w.n; x++) if (!w.g[y][x]) { const d = Math.hypot(x + .5 - zx, y + .5 - zy); if (d < bd) { bd = d; best = [x, y]; } } if (!best) return; const p = w.pos, D = this.dist(w, ...best); let [x, y] = [p.x, p.y]; for (let k = 0; k < (w.easy ? 99 : 6); k++) { const h = D[x + ',' + y]; if (!h) break; const s = Object.values(DIRS).find(([a, b]) => D[(x + a) + ',' + (y + b)] === h - 1); x += s[0]; y += s[1]; } w.tgt = [x, y]; },
    step(w, dt) {
      const p = w.pos, M = this.mass(w); w.inv = Math.max(0, w.inv - dt);
      const geh = (o, sp) => { o.q = Math.min(1, o.q + sp * dt); };
      geh(p, w.easy ? 4.2 : 5);
      if (ptr.down || ptr.tipp) { this.zeige(w, M); ptr.tipp = false; }
      if (p.q >= 1) {
        let d = keys.L ? DIRS.L : keys.R ? DIRS.R : keys.U ? DIRS.U : keys.D ? DIRS.D : null;
        if (d) w.tgt = null;
        else if (w.tgt) { const D = this.dist(w, ...w.tgt), hier = D[p.x + ',' + p.y]; if (hier > 0) d = Object.values(DIRS).find(([a, b]) => D[(p.x + a) + ',' + (p.y + b)] === hier - 1); else w.tgt = null; }
        w.lauf = !!d; if (d && !w.g[p.y + d[1]]?.[p.x + d[0]]) { p.fx = p.x; p.fy = p.y; p.x += d[0]; p.y += d[1]; p.q = 0; if (d[0]) w.face = d[0]; } else w.lauf = false;
      }
      const ax = p.fx + (p.x - p.fx) * p.q, ay = p.fy + (p.y - p.fy) * p.q; w.ax = ax; w.ay = ay; const px = M.ox + (ax + .5) * M.T, py = M.oy + (ay + .5) * M.T;
      for (const i of w.it) if (!i.weg && Math.hypot(i.x - ax, i.y - ay) < .45) { i.weg = 1; if (i.k === 's') nimmStern(w, px, py); else if (i.k === 'g') nimmGeschenk(w, px, py); else { w.zu++; w.ziel = w.zu + '/3'; sfx.gift(); puff(px, py, 14, '#fff'); hud(); if (w.easy && w.zu === 2) say(this.zutat[i.i] + '!'); else raetsel(w, () => { if (w.zu === 3) tip('Alles da! Lauf schnell zu Nisse!', 4); }); return; } }
      for (const o of w.gans) {
        if (o.schlaf > 0) { o.schlaf -= dt; if (o.schlaf <= 0) o.wach = 4; continue; }
        o.wach -= dt; const j = o.i + o.r, [x0, y0] = o.weg[o.i], [x1, y1] = o.weg[j]; o.q += 1.5 * dt; if (x1 !== x0) o.face = x1 - x0;
        if (o.q >= 1) { o.q = 0; o.i = j; if (j === 0 || j === o.weg.length - 1) o.r = -o.r; [o.ax, o.ay] = o.weg[j]; if (o.wach <= 0) o.schlaf = 3; } else { o.ax = x0 + (x1 - x0) * o.q; o.ay = y0 + (y1 - y0) * o.q; }
        if (!w.inv && Math.hypot(o.ax - ax, o.ay - ay) < .6) { w.inv = 2.4; w.tgt = null; puff(px, py, 10, '#fff'); verliere(w, () => { Object.assign(p, { x: 1, y: 1, fx: 1, fy: 1, q: 1 }); }); }
      }
      if (Math.hypot(w.goal2.x - ax, w.goal2.y - ay) < .3) { if (w.zu === 3) finish(); else if (!w.sagt || w.t - w.sagt > 6) { w.sagt = w.t; tip('Nisse braucht noch Zutaten!', 3); } }
    },
    topf(c, i) { if (i === 0) { shape(c, 'M-9 14V-6L-4 -14V-20H4V-14L9 -6V14Z', '#fff', 2.4); shape(c, 'M-9 -1H9V8H-9Z', '#4A90E2', 2); } else if (i === 1) { shape(c, 'M-14 14C-18 0 -12 -10 -7 -12L-9 -19H9L7 -12C12 -10 18 0 14 14Z', '#E9D3A2', 2.4); for (const [x, y] of [[-5, 0], [3, 3], [-1, 8], [6, -3]]) el(c, x, y, 3.4, 1.8, '#fff', 1.2, .6); } else { for (const x of [-7, 0, 7]) { c.save(); c.rotate(.25); c.beginPath(); c.roundRect(x - 3.4, -18, 6.8, 34, 3); c.fillStyle = '#A55B2A'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); c.restore(); } shape(c, 'M-13 0L13 6', null, 4); } },
    draw(w, c) {
      const { T, ox, oy } = this.mass(w), k = T / 60; backdrop(2, 0, w.t); c.fillStyle = '#f4e3c8'; c.fillRect(0, 0, VW, VH); c.save(); c.translate(ox, oy);
      c.beginPath(); c.roundRect(-5, -5, w.n * T + 10, w.m * T + 10, 16); c.fillStyle = '#FFFDF7'; c.fill(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke();
      c.fillStyle = '#e6eef5'; for (let y = 0; y < w.m; y++) for (let x = 0; x < w.n; x++) if (!w.g[y][x] && (x + y) % 2) { c.beginPath(); c.ellipse((x + .5) * T, (y + .62) * T, T * .3, T * .18, 0, 0, 7); c.fill(); }
      const bei = (x, y, f) => { c.save(); c.translate((x + .5) * T, (y + .5) * T); c.scale(k, k); f(); c.restore(); };
      for (const i of w.it) if (!i.weg) bei(i.x, i.y, () => { if (i.k === 's') { c.scale(.8, .8); star(c, 13); } else { c.translate(0, Math.sin(w.t * 3 + i.x) * 2.5); c.globalAlpha = .3; dot(c, 0, 0, 26, '#FFD978'); c.globalAlpha = 1; if (i.k === 'g') gift(c); else { c.scale(1.15, 1.15); this.topf(c, i.i); } } });
      bei(w.goal2.x, w.goal2.y, () => { c.globalAlpha = .35 + .15 * Math.sin(w.t * 4); dot(c, 0, 0, 30, w.zu === 3 ? '#7fd6a0' : '#FFD978'); c.globalAlpha = 1; c.translate(0, 24); c.scale(.72, .72); FR.Nisse(c, w.t); });
      for (let y = 0; y < w.m; y++) for (let x = 0; x < w.n; x++) if (w.g[y][x]) { const r = hash(x * 7 + y * 31); bei(x, y, () => { if (r < .34 && x && y && x < w.n - 1 && y < w.m - 1) { c.translate(0, 28); house(c, 0, 0, .98, ['#D9604C', '#F2B632', '#6FA8C9'][Math.floor(r * 100) % 3], '#7a4538'); c.strokeStyle = OL; c.lineWidth = 2; c.strokeRect(-23.5, -33, 47, 35); } else { c.beginPath(); c.roundRect(-30, -30, 60, 60, 15); c.fillStyle = '#2f7a56'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); shape(c, 'M-28 -8C-32 -36 32 -36 28 -8C20 0 14 -8 6 -4C-2 2 -10 -6 -16 -2C-22 2 -26 -2 -28 -8Z', '#fff', 1.6); if (r > .7) dot(c, 8, 14, 3.4, '#E5484D'); if (r > .5) dot(c, -10, 12, 3.4, '#F2B632'); } }); }
      for (const o of w.gans) bei(o.ax ?? o.x, o.ay ?? o.y, () => { c.translate(0, 22); c.scale(o.face * .78, .78); if (o.schlaf > 0) { c.save(); c.scale(o.face, 1); c.fillStyle = OL; c.font = '900 22px Nunito,sans-serif'; c.fillText('z z', -6, -68 - Math.sin(w.t * 3) * 3); c.restore(); c.globalAlpha = .75; } shape(c, 'M-6 -8v8M6 -8v8', null, 3); shape(c, 'M-28 -24C-22 -8 14 -2 20 -20C20 -28 14 -44 18 -52L8 -54C4 -44 6 -34 -4 -32C-12 -32 -20 -30 -28 -24Z', '#fff', 2.4); el(c, 14, -54, 9, 8, '#fff', 2.4); shape(c, 'M21 -57L35 -52L21 -49Z', '#F2933A', 2); dot(c, 15, -56, 2); });
      if (!(w.inv > 0 && Math.floor(w.t * 12) % 2)) bei(w.ax ?? 1, w.ay ?? 1, () => { c.translate(0, 24); c.scale((w.face || 1) * .84, .84); onni(c, { t: w.t, run: w.lauf || w.pos.q < 1 ? 1 : 0, hat: prof().hat, happy: !!w.over }); });
      c.restore();
      if (!w.easy && !w.over) { const x = ox + ((w.ax ?? 1) + .5) * T, y = oy + ((w.ay ?? 1) + .5) * T, r = T * (2.7 + w.zu * .55), g = c.createRadialGradient(x, y, r * .45, x, y, r); g.addColorStop(0, 'rgba(18,16,52,0)'); g.addColorStop(.75, 'rgba(18,16,52,.72)'); g.addColorStop(1, 'rgba(18,16,52,.93)'); c.fillStyle = g; c.fillRect(0, 0, VW, VH); const zx = ox + (w.goal2.x + .5) * T, zy = oy + (w.goal2.y + .5) * T; c.globalAlpha = .5 + .3 * Math.sin(w.t * 3); dot(c, zx, zy, T * .13, '#FFD978'); c.globalAlpha = 1; }
      if (w.tgt && !w.over) { c.beginPath(); c.arc(ox + (w.tgt[0] + .5) * T, oy + (w.tgt[1] + .5) * T, T * .3, 0, 7); c.strokeStyle = '#C8302C'; c.lineWidth = 4; c.stroke(); }
      funken(w, c);
    },
  },

  /* ---------- Norwegen: den Berg hinauf hüpfen ---------- */
  climb: {
    V: 830, G: 1700,
    init(w) {
      if (w.easy) return this.initLeicht(w);
      w.B = 540; w.H = 4400; w.pl = []; w.st = []; w.ge = []; w.ab = [0, -w.H / 3, -w.H * 2 / 3, -w.H].map(Math.round);
      w.ab.forEach((y, i) => w.pl.push({ x: 0, y, w: w.B, k: 'fels', i }));
      for (let i = 0; i < 3; i++) { let y = w.ab[i] - 150, lx = w.B / 2, n = 0; const step = 118, pw = 92; const gn = R.int(3, 5);
        while (y > w.ab[i + 1] + 70) { let x; do x = R.int(10, w.B - pw - 10); while (Math.abs(x + pw / 2 - lx) > 230); lx = x + pw / 2; const r = Math.random(); const k = r < .2 ? 'bruch' : r < .42 ? 'fahr' : r > .9 && n > 1 && y > w.ab[i + 1] + 480 ? 'feder' : 'stein'; w.pl.push({ x, y, w: pw, x0: x, k, ph: Math.random() * 6 }); n++; if (n === gn) w.ge.push({ x: lx, y: y - 62 }); else if (Math.random() < .75) w.st.push({ x: lx, y: y - 52 }); y -= step + R.int(-8, 14); } }
      w.ge = w.ge.slice(0, 3); w.pos = { x: w.B / 2, y: 0, vy: -this.V, vx: 0, face: 1 }; w.halt = 0; w.camy = -VH * .8; w.inv = 0; w.ziel = '0 m';
    },
    // Vorschule: Onni wartet auf seinem Stein. Das Kind tippt auf einen Stein über ihm, dann springt er dorthin.
    initLeicht(w) {
      w.B = 540; w.H = 2100; w.pl = []; w.st = []; w.ge = []; w.ab = [0, -700, -1400, -2100]; const pw = 132;
      w.ab.forEach((y, i) => w.pl.push({ x: 0, y, w: w.B, k: 'fels', i }));
      for (let i = 0; i < 3; i++) { const gn = R.int(2, 5); let zwei = R.int(0, 1);
        for (let r = 1; r <= 6; r++) { const y = w.ab[i] - r * 100, paar = r === gn || (r + zwei) % 2 === 0, fahr = !paar && Math.random() < .5; const xs = paar ? [R.int(20, 110), R.int(290, 388)] : [R.int(fahr ? 60 : 30, fahr ? 348 : 378)];
          xs.forEach((x) => w.pl.push({ x, y, w: pw, x0: x, k: fahr ? 'fahr' : 'stein', ph: Math.random() * 6 })); const lohn = R.mix(xs);
          if (r === gn) w.ge.push({ x: lohn[0] + pw / 2, y: y - 40 }); else if (!fahr) w.st.push({ x: lohn[0] + pw / 2, y: y - 40 }); } }
      w.pos = { x: w.B / 2, y: 0, vx: 0, vy: 0, face: 1, auf: w.pl[0], dx: 0 }; w.halt = 0; w.camy = -VH * .8; w.inv = 0; w.ruhe = 0; w.ziel = '0 m';
    },
    nah(w) { const p = w.pos; return w.pl.filter((q) => q.y < p.auf.y - 10 && q.y > p.auf.y - 135); },
    springe(w, q, tx) { const p = w.pos, x = q.k === 'fels' ? Math.max(60, Math.min(w.B - 60, tx ?? p.x)) : null; p.sprung = { q, t: 0, x0: p.x, y0: p.y, x }; w.ruhe = 0; const zx = x ?? q.x + q.w / 2; if (Math.abs(zx - p.x) > 6) p.face = Math.sign(zx - p.x); sfx.jump(); },
    schrittLeicht(w, dt) {
      const p = w.pos, ox = (VW - w.B) / 2; w.ruhe += dt; w.nein = Math.max(0, (w.nein || 0) - dt);
      for (const q of w.pl) { if (q.k === 'fahr') q.x = q.x0 + Math.sin(w.t * .65 + q.ph) * 48; if (q.d) q.d = Math.max(0, q.d - dt * 5); }
      const neu = (ptr.down && !w.war) || ptr.tipp, links = keys.L && !w.kL, rechts = keys.R && !w.kR, hoch = keys.U && !w.kU; w.war = ptr.down; w.kL = keys.L; w.kR = keys.R; w.kU = keys.U; ptr.tipp = false;
      if (p.sprung) { const s = p.sprung; s.t = Math.min(1, s.t + dt / .6); const e = s.t, zx = s.x ?? s.q.x + s.q.w / 2; p.x = s.x0 + (zx - s.x0) * e; p.y = s.y0 + (s.q.y - s.y0) * e - Math.sin(e * Math.PI) * 62; p.vy = e < .5 ? -300 : 200;
        if (e >= 1) { p.sprung = null; p.auf = s.q; p.y = s.q.y; p.dx = p.x - s.q.x; s.q.d = 1; p.vy = 0; puff(p.x + ox, p.y - w.camy, 4, '#fff', 60);
          if (s.q.k === 'fels' && s.q.i > w.halt) { w.halt = s.q.i; if (s.q.i === 3) return finish(); raetsel(w, () => { w.ruhe = 0; }); return; } } }
      else { if (p.auf.k === 'fahr') p.x = p.auf.x + p.dx; const Z = this.nah(w); let z = null, tx = null;
        if (neu) { const mx = ptr.x - ox, my = ptr.y + w.camy; tx = mx; const ab = (q) => (q.k === 'fels' ? Math.max(0, Math.abs(my - q.y) - 30) : Math.hypot(Math.max(0, q.x - mx, mx - q.x - q.w), Math.max(0, Math.abs(my - q.y + 14) - 30))); z = Z.slice().sort((a, b) => ab(a) - ab(b))[0]; if (z && ab(z) > 46) { z = null; if (w.pl.some((q) => q !== p.auf && ab(q) < 24)) { w.nein = .6; sfx.no(); tip('Das ist zu weit weg. Tippe auf einen Stein, der leuchtet!', 3); } } }
        else if (links || rechts || hoch) z = Z.slice().sort((a, b) => (rechts ? b.x - a.x : links ? a.x - b.x : Math.abs(a.x + a.w / 2 - p.x) - Math.abs(b.x + b.w / 2 - p.x)))[0];
        if (z) this.springe(w, z, tx); }
      for (const s of w.st) if (!s.g && Math.hypot(s.x - p.x, s.y - p.y + 28) < 46) { s.g = 1; nimmStern(w, s.x + ox, s.y - w.camy); }
      for (const s of w.ge) if (!s.g && Math.hypot(s.x - p.x, s.y - p.y + 28) < 52) { s.g = 1; nimmGeschenk(w, s.x + ox, s.y - w.camy); }
      w.camy += (p.auf.y - VH * .66 - w.camy) * Math.min(1, 3.5 * dt); const m = Math.max(0, Math.round(-p.auf.y / 45)); if (m > (w.hoch || 0)) { w.hoch = m; w.ziel = m + ' m'; hud(); }
    },
    start(w) { tip(w.easy ? jeNach('Tippe auf einen Stein über Onni, dann springt er dorthin!', 'Klick auf einen Stein über Onni, dann springt er dorthin!') : jeNach('Zieh mit dem Finger nach links und rechts!', 'Beweg die Maus nach links und rechts!'), 5); },
    zurueck(w) { const y = w.ab[w.halt]; Object.assign(w.pos, { x: w.B / 2, y: y - 2, vy: -this.V, vx: 0 }); w.camy = y - VH * .75; w.inv = 1.5; },
    step(w, dt) {
      if (w.easy) return this.schrittLeicht(w, dt);
      const p = w.pos, ox = (VW - w.B) / 2, k = (keys.R ? 1 : 0) - (keys.L ? 1 : 0); w.inv = Math.max(0, w.inv - dt);
      for (const q of w.pl) { if (q.k === 'fahr') q.x = Math.max(0, Math.min(w.B - q.w, q.x0 + Math.sin(w.t * 1.3 + q.ph) * 62)); if (q.weg > 0) q.weg -= dt; if (q.d) q.d = Math.max(0, q.d - dt * 5); }
      let z = ptr.down || (ptr.maus && !k) ? ptr.x - ox : null;
      const vx = z != null ? Math.max(-520, Math.min(520, (z - p.x) * 7)) : k * 340; p.vx += (vx - p.vx) * Math.min(1, 12 * dt); p.x = Math.max(16, Math.min(w.B - 16, p.x + p.vx * dt)); if (Math.abs(p.vx) > 30) p.face = Math.sign(p.vx);
      const oy = p.y; p.vy = Math.min(900, p.vy + this.G * dt); p.y += p.vy * dt;
      if (p.vy > 0) for (const q of w.pl) if (!(q.weg > 0) && oy <= q.y + 3 && p.y >= q.y && p.x > q.x - 12 && p.x < q.x + q.w + 12) {
        p.y = q.y; p.vy = -this.V * (q.k === 'feder' ? 1.5 : 1); q.d = 1; q.k === 'feder' ? sfx.boing() : sfx.jump(); puff(p.x + ox, q.y - w.camy, 3, '#fff', 60); if (q.k === 'bruch') { q.weg = 2.6; sfx.crack(); }
        if (q.k === 'fels' && q.i > w.halt) { w.halt = q.i; if (q.i === 3) return finish(); raetsel(w, () => { w.pos.vy = -this.V; }); return; } break; }
      for (const s of w.st) if (!s.g && Math.hypot(s.x - p.x, s.y - p.y + 28) < 42) { s.g = 1; nimmStern(w, s.x + ox, s.y - w.camy); }
      for (const s of w.ge) if (!s.g && Math.hypot(s.x - p.x, s.y - p.y + 28) < 52) { s.g = 1; nimmGeschenk(w, s.x + ox, s.y - w.camy); }
      w.camy = Math.min(w.camy, p.y - VH * .5); const m = Math.max(0, Math.round(-p.y / 45)); if (m > (w.hoch || 0)) { w.hoch = m; w.ziel = m + ' m'; hud(); }
      if (p.y > w.camy + VH + 70) { sfx.fall(); this.zurueck(w); verliere(w, () => this.zurueck(w)); }
    },
    draw(w, c) {
      const p = w.pos, ox = (VW - w.B) / 2, H = -w.camy, Z = w.easy && !w.over && !p.sprung ? this.nah(w) : []; backdrop(3, 40, w.t); c.save(); c.translate(ox, -w.camy);
      c.fillStyle = '#36525d'; c.fillRect(-14, w.camy, w.B + 28, VH); c.fillStyle = '#2e4751'; for (let y = Math.floor(w.camy / 90) * 90; y < w.camy + VH + 90; y += 90) { const r = hash(y); c.beginPath(); c.moveTo(r * 360, y); c.lineTo(r * 360 + 90, y - 34); c.lineTo(r * 360 + 160, y + 12); c.lineTo(r * 360 + 60, y + 44); c.fill(); } c.strokeStyle = OL; c.lineWidth = 3; for (const x of [-14, w.B + 14]) { c.beginPath(); c.moveTo(x, w.camy); c.lineTo(x, w.camy + VH); c.stroke(); }
      for (const q of w.pl) { if (q.y < w.camy - 60 || q.y > w.camy + VH + 60) continue; c.globalAlpha = q.weg > 0 ? .18 : 1; const d = (q.d || 0) * 5; if (Z.includes(q)) { const wk = w.ruhe > 8 ? Math.sin(w.t * 9) * 5 : 0; c.globalAlpha = .75 + .25 * Math.sin(w.t * 4); c.beginPath(); c.roundRect(q.x - 9, q.y - 8 + wk, q.w + 18, q.k === 'fels' ? 60 : 37, 18); c.fillStyle = '#FFD35A'; c.fill(); c.globalAlpha = 1; }
        if (q.k === 'fels') { c.beginPath(); c.roundRect(-20, q.y, w.B + 40, 44, 10); c.fillStyle = '#6f8790'; c.fill(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-18, q.y + 1, w.B + 36, 13, 6); c.fill(); if (q.i > 0 && q.i < 3) for (const x of [34, w.B - 34]) { shape(c, `M${x} ${q.y}V${q.y - 50}`, null, 5); dot(c, x, q.y - 60, 24, q.i <= w.halt ? '#FFD35A66' : '#ffffff22'); c.beginPath(); c.roundRect(x - 9, q.y - 72, 18, 24, 4); c.fillStyle = q.i <= w.halt ? '#FFD35A' : '#8894a0'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); } }
        else { c.beginPath(); c.roundRect(q.x, q.y + d, q.w, 20, 10); c.fillStyle = { stein: '#8fa3ab', fahr: '#6FA8C9', bruch: '#BFEAF7', feder: '#E5484D' }[q.k]; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(q.x + 3, q.y + 1.5 + d, q.w - 6, 7, 4); c.fill(); if (q.k === 'bruch') shape(c, `M${q.x + q.w * .4} ${q.y + d + 6}l8 6l-6 7M${q.x + q.w * .7} ${q.y + d + 8}l-7 10`, null, 1.8); if (q.k === 'feder') for (const f of [.25, .5, .75]) dot(c, q.x + q.w * f, q.y + d + 14, 3, '#fff'); } c.globalAlpha = 1; }
      for (const s of w.st) if (!s.g) { c.save(); c.translate(s.x, s.y + Math.sin(w.t * 3 + s.x) * 3); star(c, 13); c.restore(); } for (const s of w.ge) if (!s.g) { c.save(); c.translate(s.x, s.y + Math.sin(w.t * 2.4) * 4); gift(c); c.restore(); }
      c.save(); c.translate(w.B * .74, w.ab[3]); c.scale(-1.2, 1.2); FR.Moki(c, w.t); c.restore();
      if (!(w.inv > 0 && Math.floor(w.t * 12) % 2)) { c.save(); c.translate(p.x + (w.nein > 0 ? Math.sin(w.nein * 40) * 5 : 0), p.y); c.scale(p.face * 1.05, 1.05); onni(c, { t: w.t, air: w.easy ? !!p.sprung : !w.over, vy: p.vy, hat: prof().hat, happy: !!w.over }); c.restore(); } c.restore(); funken(w, c); snowfall(w.t, 0);
    },
  },

  /* ---------- Eismeer: rutschen bis zum Hindernis ---------- */
  slide: {
    init(w) { w.br = 0; w.boards = [0, 1, 2].map((i) => this.bau(w.easy, i)); this.lade(w); },
    rutsch(b, x, y, d) { const weg = []; for (;;) { const u = x + d[0], v = y + d[1]; if (u < 0 || v < 0 || u >= b.n || v >= b.m || b.g[v][u] === 1) break; x = u; y = v; weg.push([x, y]); if (b.g[y][x] === 2) return { x, y, weg, loch: 1 }; if (x === b.z[0] && y === b.z[1]) return { x, y, weg, ziel: 1 }; } return { x, y, weg }; },
    loese(b, x, y) { const S = { [x + ',' + y]: null }, Q = [[x, y]]; for (const [a, c] of Q) for (const k in DIRS) { const r = this.rutsch(b, a, c, DIRS[k]); if (!r.weg.length || r.loch) continue; const key = r.x + ',' + r.y; if (key in S) continue; S[key] = [a + ',' + c, k, r.weg]; if (r.ziel) { const P = []; let q = key; while (S[q]) { P.unshift(S[q]); q = S[q][0]; } return P; } Q.push([r.x, r.y]); } return null; },
    bau(easy, i) {
      const [n, m, min, max, bl, lo] = (easy ? [[5, 5, 2, 2, 4, 0], [6, 5, 3, 3, 5, 0], [6, 6, 3, 4, 7, 0]] : [[7, 6, 5, 6, 9, 0], [8, 7, 6, 8, 12, 2], [9, 7, 7, 10, 14, 3]])[i]; let best = null;
      for (let t = 0; t < 6000; t++) { const b = { n, m, g: Array.from({ length: m }, () => Array(n).fill(0)), s: [R.int(0, n - 1), m - 1], z: [R.int(0, n - 1), R.int(0, 1)] }; const f = R.mix(Array.from({ length: n * m }, (_, k) => [k % n, Math.floor(k / n)]).filter(([x, y]) => !(x === b.s[0] && y === b.s[1]) && !(x === b.z[0] && y === b.z[1]))); f.slice(0, bl).forEach(([x, y]) => { b.g[y][x] = 1; }); f.slice(bl, bl + lo).forEach(([x, y]) => { b.g[y][x] = 2; });
        const P = this.loese(b, ...b.s); if (!P) continue; if (!best || Math.abs(P.length - min) < Math.abs(best.P.length - min)) { b.P = P; best = b; } if (P.length >= min && P.length <= max) { b.P = P; best = b; break; } }
      const b = best, pfad = b.P.flatMap((q) => q[2]).filter(([x, y]) => !(x === b.z[0] && y === b.z[1])), eins = [...new Set(pfad.map(String))].map((q) => q.split(',').map(Number));
      let geschenk = R.pick(eins); if (!easy) { const S = new Set([String(b.s)]), Q = [b.s], cand = []; for (const [x, y] of Q) for (const d of Object.values(DIRS)) { const r = this.rutsch(b, x, y, d); if (r.loch || r.ziel || !r.weg.length || !this.loese(b, r.x, r.y)) continue; for (const c of r.weg) if (!eins.some((e) => String(e) === String(c)) && String(c) !== String(b.s)) cand.push(c); if (!S.has(r.x + ',' + r.y)) { S.add(r.x + ',' + r.y); Q.push([r.x, r.y]); } } if (cand.length) geschenk = R.pick(cand); }
      b.it = eins.filter((e) => String(e) !== String(geschenk)).map(([x, y]) => ({ x, y, k: 's' })); b.it.push({ x: geschenk[0], y: geschenk[1], k: 'g' }); return b;
    },
    lade(w) { const b = w.b = w.boards[w.br]; w.pos = { x: b.s[0], y: b.s[1], ax: b.s[0], ay: b.s[1], weg: [] }; w.ruhe = 0; w.zuege = 0; w.ziel = `${w.br + 1}/3`; ptr.wisch = null; hud(); },
    start() { tip(jeNach('Wisch in die Richtung, in die Onni rutschen soll!', 'Drück eine Pfeiltaste, dann rutscht Onni los!'), 6); },
    mass(w) { const o = 72 / sc, T = Math.min((VW - 40) / w.b.n, (VH - o - 26) / w.b.m, 92); return { T, ox: (VW - T * w.b.n) / 2, oy: o + (VH - o - 20 - T * w.b.m) / 2 }; },
    step(w, dt) {
      const p = w.pos, b = w.b, { T, ox, oy } = this.mass(w), px = () => [ox + (p.ax + .5) * T, oy + (p.ay + .5) * T];
      if (p.weg.length) { let s = dt * 8.5; while (s > 0 && p.weg.length) { const [zx, zy] = p.weg[0], d = Math.abs(zx - p.ax) + Math.abs(zy - p.ay); if (d <= s) { s -= d; p.ax = zx; p.ay = zy; p.weg.shift(); const i = b.it.find((i) => !i.weg && i.x === zx && i.y === zy); if (i) { i.weg = 1; i.k === 's' ? nimmStern(w, ...px()) : nimmGeschenk(w, ...px()); } } else { p.ax += Math.sign(zx - p.ax) * s; p.ay += Math.sign(zy - p.ay) * s; s = 0; } }
        if (!p.weg.length) { if (p.r.ziel) { if (w.br === 2) return finish(); return raetsel(w, () => { w.br++; this.lade(w); }); } if (p.r.loch) { sfx.fall(); puff(...px(), 16, '#8fd0e2'); const z = () => Object.assign(p, { x: b.s[0], y: b.s[1], ax: b.s[0], ay: b.s[1], weg: [] }); z(); verliere(w, z); } else tone(120, 0, .08, .1, 'sine', 70); } return; }
      w.ruhe += dt; let d = ptr.wisch || (keys.L ? 'L' : keys.R ? 'R' : keys.U ? 'U' : keys.D ? 'D' : null);
      if (!d && ptr.tipp) { const [x, y] = px(), dx = ptr.x - x, dy = ptr.y - y; if (Math.hypot(dx, dy) > T * .5) d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : dy > 0 ? 'D' : 'U'; } ptr.wisch = null; ptr.tipp = false;
      if (d) { const r = this.rutsch(b, p.x, p.y, DIRS[d]); w.ruhe = 0; if (d === 'L' || d === 'R') w.face = d === 'L' ? -1 : 1; if (r.weg.length) { p.x = r.x; p.y = r.y; p.weg = r.weg; p.r = r; w.zuege++; tone(420, 0, .3, .05, 'sine', 760); } else sfx.tap(); }
    },
    draw(w, c) {
      const b = w.b, { T, ox, oy } = this.mass(w), k = T / 60, p = w.pos; backdrop(5, 200, w.t); c.save(); c.translate(ox, oy);
      c.beginPath(); c.roundRect(-14, -8, b.n * T + 28, b.m * T + 26, 22); c.fillStyle = '#5BA7C6'; c.fill(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); c.beginPath(); c.roundRect(-14, -14, b.n * T + 28, b.m * T + 24, 22); c.fillStyle = '#E3F6FB'; c.fill(); c.stroke();
      const bei = (x, y, f) => { c.save(); c.translate((x + .5) * T, (y + .5) * T); c.scale(k, k); f(); c.restore(); };
      for (let y = 0; y < b.m; y++) for (let x = 0; x < b.n; x++) bei(x, y, () => { c.beginPath(); c.roundRect(-28, -28, 56, 56, 9); c.fillStyle = (x + y) % 2 ? '#C9ECF6' : '#D8F3FA'; c.fill(); if (hash(x * 9 + y * 17) > .6) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-14, 6); c.lineTo(4, -12); c.moveTo(0, 8); c.lineTo(8, 0); c.stroke(); }
        if (b.g[y][x] === 2) { el(c, 0, 2, 25, 21, '#123c5c', 2.6); el(c, 0, 7, 17, 11, '#1f5d83', 0); } if (b.g[y][x] === 1) { c.beginPath(); c.roundRect(-27, -20, 54, 48, 9); c.fillStyle = '#5BA7C6'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); c.beginPath(); c.roundRect(-27, -30, 54, 38, 9); c.fillStyle = '#8FD0E8'; c.fill(); c.stroke(); shape(c, 'M-16 -20L-4 -20', null, 0); c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke(new Path2D('M-17 -20H-2M-17 -11V-9')); } });
      bei(b.z[0], b.z[1], () => { c.globalAlpha = .5; dot(c, 0, 4, 27 + Math.sin(w.t * 4) * 2, '#FFD978'); c.globalAlpha = 1; c.translate(-3, 24); c.scale(.58, .58); FR.Bo(c, w.t); });
      for (const i of b.it) if (!i.weg) bei(i.x, i.y, () => { if (i.k === 's') star(c, 13); else { c.translate(0, Math.sin(w.t * 3) * 3); gift(c); } });
      if (!p.weg.length && w.ruhe > (w.easy ? 7 : 40) && !w.over) { if (!w.tippz || w.tippz.k !== p.x + ',' + p.y) { const P = this.loese(b, p.x, p.y); w.tippz = { k: p.x + ',' + p.y, d: P?.[0]?.[1] }; } const d = DIRS[w.tippz.d]; if (d) bei(p.ax + d[0] * (.85 + .15 * Math.sin(w.t * 6)), p.ay + d[1] * (.85 + .15 * Math.sin(w.t * 6)), () => { c.rotate(Math.atan2(d[1], d[0])); shape(c, 'M-16 -9H0V-20L20 0L0 20V9H-16Z', '#F9C83C', 2.6); }); }
      bei(p.ax, p.ay, () => { c.globalAlpha = .18; el(c, 0, 24, 18, 5, '#000', 0); c.globalAlpha = 1; c.translate(0, 24); if (p.weg.length) c.rotate((p.weg[0][0] - p.ax) * .16); c.scale((w.face || 1) * .92, .92); onni(c, { t: w.t, air: p.weg.length > 0, hat: prof().hat, happy: !!w.over }); });
      c.restore(); funken(w, c); snowfall(w.t, 0);
    },
  },
};

/* ===== Musik: eigene Spieluhr-Melodien ===== */
// Jede Phrase: 16 Achtel als Tonleiterstufen (null = Pause) und vier Begleitakkorde
const _ = null, PHRASEN = {
  A: [[4, _, 4, 5, 4, _, 2, _, 3, _, 3, 4, 3, _, 1, _], [0, 0, 4, 4]], a: [[2, _, 2, 3, 4, _, 7, _, 6, 5, 4, 3, 2, _, _, _], [0, 5, 4, 0]],
  B: [[5, _, 7, _, 9, _, 7, _, 8, 7, 5, _, 4, _, _, _], [3, 3, 0, 0]], b: [[5, _, 5, 6, 7, _, 5, _, 4, 3, 2, 3, 1, _, _, _], [3, 0, 1, 4]],
  C: [[7, 4, 2, 4, 7, 4, 2, 4, 8, 5, 3, 5, 8, 5, 3, 5], [0, 0, 1, 1]], c: [[9, 7, 4, 7, 8, 6, 4, 6, 7, _, 4, _, 7, _, _, _], [5, 4, 0, 0]],
  D: [[0, _, 2, _, 4, _, _, 3, 2, _, 1, _, 0, _, _, _], [0, 5, 3, 4]], d: [[9, _, _, 8, 7, _, 5, _, 7, _, _, _, 4, _, _, _], [5, 3, 0, 4]],
};
const DUR = [0, 2, 4, 5, 7, 9, 11], MOLL = [0, 2, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10];
// Je Station: Grundton, Tonart, Tempo, Klang und Ablauf der Phrasen
const MUSIK = [
  { r: 262, m: DUR, t: .25, k: 'sine', f: 'AaAaBbAaCcDdBbAa' }, { r: 294, m: DUR, t: .22, k: 'triangle', f: 'CcAaCcBbDdBbCcAa' }, { r: 349, m: DUR, t: .2, k: 'triangle', f: 'AaBbAaCcAaBbDdAa' }, { r: 220, m: DOR, t: .21, k: 'triangle', f: 'DdAaDdBbCcDdBbAa' },
  { r: 311, m: DUR, t: .26, k: 'sine', f: 'BbCcBbDdCcBbAaDd' }, { r: 247, m: MOLL, t: .29, k: 'sine', f: 'DdBbDdCcAaDdBbCc' }, { r: 220, m: MOLL, t: .185, k: 'triangle', f: 'AaDdAaCcBbAaDdBb' },
];
let nextNote = 0, noteI = 0, musikKey = '', heim = null;
function musicTick() {
  if (!ac || !S.music || ac.state !== 'running' || document.hidden) { if (ac) nextNote = Math.max(nextNote, ac.currentTime + .1); return; }
  const i = W?.i ?? 0, frage = !!W && paused && !$('modal').hidden && !W.party, key = i + (W ? 'l' : 't'); if (key !== musikKey) { musikKey = key; noteI = 0; }
  const M = MUSIK[W?.party ? 4 : i], ziel = speaking ? .22 : frage ? .6 : 1; mg.gain.setTargetAtTime(ziel, ac.currentTime, .15);
  // Fortschritt hebt die Tonart: jeder Abschnitt einen Ganzton höher, Rätsel wechseln in die Quarte
  const teil = !W || W.party ? 0 : W.game === 'fang' ? W.welle : W.game === 'maze' ? W.zu : W.game === 'climb' ? W.halt : W.game === 'slide' ? W.br : W.arena?.on ? W.arena.round : W.gates?.filter((g) => g.open).length || 0;
  const durch = Math.floor(noteI / 256) % 2, dur = W?.arena?.on && W.arena.round >= 2 ? DUR : M.m, r = M.r * 2 ** ((Math.min(3, teil) * 2 + (frage ? 5 : 0) + durch * 2) / 12), len = M.t * (frage ? 1.5 : 1) * (W?.arena?.on ? 1 - teil * .05 : 1);
  const hz = (st) => r * 2 ** ((dur[((st % 7) + 7) % 7] + 12 * Math.floor(st / 7)) / 12);
  while (nextNote < ac.currentTime + .25) {
    const ph = PHRASEN[M.f[Math.floor(noteI / 16) % 16]], q = noteI % 16, n = ph[0][q], ak = ph[1][q >> 2];
    const put = (f, v, d, typ = 'sine') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.value = f; g.gain.setValueAtTime(0, nextNote); g.gain.linearRampToValueAtTime(v, nextNote + .012); g.gain.exponentialRampToValueAtTime(.0006, nextNote + d); o.connect(g).connect(mg); o.start(nextNote); o.stop(nextNote + d + .02); };
    if (n !== null && !(frage && q % 4)) { put(hz(n) * 2, M.k === 'sine' ? .036 : .024, .8, M.k); put(hz(n) * 4, .008, .45); }
    if (q % 4 === 0) put(hz(ak) / 2, .06, len * 3.6); if (q % 4 === 2) { put(hz(ak + 2), .017, len * 2); put(hz(ak + 4), .014, len * 2); }
    if (durch && q % 2) put(hz(ak + [2, 4, 7, 4][(q >> 1) % 4]) * 2, .008, .3); // zweiter Durchgang mit Oberstimme
    nextNote += len; noteI++;
  }
}
