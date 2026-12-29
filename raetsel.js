// Bilder und Rätsel. Zwei Stufen: "klein" (Vorschule, alles mit Bildern) und "gross" (2. Klasse).
const INK = '#3B2A1A';
const P = (inner) => `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
const PIC = {
  Stern: '<path fill="#F2B632" d="M32 6l8 17 18 2-13 13 3 19-16-9-16 9 3-19L6 25l18-2z"/>',
  Tanne: '<path fill="#8A5A3B" d="M28 50h8v9h-8z"/><path fill="#2F8A5B" d="M32 5l13 17h-6l11 14h-7l11 15H10l11-15h-7l11-14h-6z"/>',
  Haus: '<path fill="#FFF3D6" d="M13 30h38v27H13z"/><path fill="#C8302C" d="M6 32L32 9l26 23z"/><path fill="#8A5A3B" d="M27 41h11v16H27z"/><circle cx="35" cy="50" r="1" fill="#3B2A1A"/>',
  Maus: '<path d="M50 44c10 0 8-12 3-14" fill="none"/><circle cx="22" cy="24" r="8" fill="#E9A8A8"/><path fill="#A9B0B8" d="M5 42c4-14 16-18 27-16 14 2 20 12 19 25H16C9 51 6 47 5 42z"/><circle cx="17" cy="38" r="2" fill="#3B2A1A"/><circle cx="5" cy="42" r="2.6" fill="#E77"/>',
  Fisch: '<path fill="#3F9FC4" d="M6 33c8-15 27-18 40-2l12-10v24L46 35C33 50 14 48 6 33z"/><circle cx="17" cy="30" r="2.4" fill="#3B2A1A"/><path d="M28 25c5 5 5 11 0 16" fill="none"/>',
  Tisch: '<path fill="#B87A4B" d="M5 20h54v9H5zM11 29h7v27h-7zM46 29h7v27h-7z"/>',
  Kanne: '<path d="M46 26c14-3 14 19 0 17" fill="none"/><path fill="#6F8FD0" d="M18 20h28l3 34H15zM18 32L5 24l3 14 9 8"/><path fill="#8FABE4" d="M20 20c0-9 24-9 24 0z"/><circle cx="32" cy="10" r="3" fill="#C8302C"/>',
  Hose: '<path fill="#3E6BB5" d="M15 8h34l4 48H38L32 26l-6 30H11z"/><path d="M15 16h34" fill="none"/>',
  Dose: '<path fill="#D6DCE2" d="M14 14v36c0 9 36 9 36 0V14"/><path fill="#C8302C" d="M14 24c6 6 30 6 36 0v18c-6 6-30 6-36 0z"/><ellipse cx="32" cy="14" rx="18" ry="6" fill="#EEF2F5"/>',
  Apfel: '<path fill="#D8413B" d="M32 20c-9-7-24-2-22 15 1 13 11 24 22 20 11 4 21-7 22-20 2-17-13-22-22-15z"/><path d="M32 20c0-6 2-9 5-12" fill="none"/><path fill="#4FA96B" d="M36 12c5-7 12-6 15-4-3 6-9 8-15 4z"/>',
  Ball: '<circle cx="32" cy="33" r="24" fill="#F2B632"/><path fill="#C8302C" d="M32 9c-12 10-12 38 0 48 12-10 12-38 0-48z"/><path d="M8 33h48" fill="none"/>',
  Sonne: '<path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6" fill="none"/><circle cx="32" cy="32" r="14" fill="#F9C83C"/>',
  Mond: '<path fill="#F6DE8D" d="M42 8A26 26 0 1 0 56 44 22 22 0 0 1 42 8z"/>',
  Igel: '<path fill="#7A5538" d="M12 46C8 26 22 14 28 20l4-8 4 9 7-5 1 9 8-1-3 8 8 3-5 6 5 6H16z"/><path fill="#EBC79A" d="M4 44c5-9 12-12 18-9l4 13H9z"/><circle cx="16" cy="40" r="2" fill="#3B2A1A"/><circle cx="4" cy="44" r="2.6" fill="#3B2A1A"/><path d="M20 48v5M44 48v5" fill="none"/>',
  Pilz: '<path fill="#FFF3D6" d="M25 32h14l3 24H22z"/><path fill="#C8302C" d="M5 34c0-34 54-34 54 0z"/><g fill="#fff" stroke="none"><circle cx="20" cy="24" r="4"/><circle cx="35" cy="16" r="4"/><circle cx="46" cy="27" r="4"/></g>',
  Herz: '<path fill="#E0566B" d="M32 56C2 34 8 10 21 10c6 0 10 4 11 9 1-5 5-9 11-9 13 0 19 24-11 46z"/>',
  Brief: '<path fill="#FFFDF7" d="M6 16h52v34H6z"/><path d="M6 16l26 20 26-20" fill="none"/><circle cx="32" cy="37" r="5" fill="#C8302C"/>',
  Glocke: '<circle cx="32" cy="53" r="5" fill="#8A5A3B"/><path fill="#F2B632" d="M32 8c-14 0-14 16-16 28-1 7-5 8-6 13h44c-1-5-5-6-6-13C46 24 46 8 32 8z"/>',
  Kerze: '<path fill="#C8302C" d="M22 28h20v30H22z"/><path d="M32 28v-5" fill="none"/><path fill="#F9A83C" d="M32 4c7 9 8 19 0 19s-7-10 0-19z"/>',
  Hut: '<ellipse cx="32" cy="48" rx="27" ry="7" fill="#4C4A78"/><path fill="#4C4A78" d="M17 46l3-32c6-5 18-5 24 0l3 32c-8 4-22 4-30 0z"/><path d="M18 38c8 4 20 4 28 0" stroke="#C8302C" stroke-width="5" fill="none"/>',
  Zapfen: '<path fill="#9A6A42" d="M32 58c-14-8-18-24-12-38h24c6 14 2 30-12 38z"/><path d="M17 30l15 9 15-9M18 41l14 8 14-8M20 20l12 8 12-8M32 20v-9" fill="none"/>',
  Schlitten: '<path fill="#C8302C" d="M10 30h42v8H10z"/><path d="M5 50h46c9 0 9-14 2-14M16 38v12M44 38v12" fill="none"/>',
};
const pic = (n) => `<span class="pic">${P(PIC[n])}</span>`;

const R = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: (a) => a[Math.floor(Math.random() * a.length)],
  mix: (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R.int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; },
};
// Zieht reihum aus einer Liste, damit sich Aufgaben nicht sofort wiederholen
const decks = {};
const draw = (key, list) => { if (!decks[key]?.length) decks[key] = R.mix(list); return decks[key].pop(); };

const choice = (kind, q, fig, right, wrong, extra = {}) => {
  const o = R.mix([right, ...wrong]);
  return { kind, q, fig, opts: o, ok: o.indexOf(right), ...extra };
};
let WRONG = 2; // Die 2. Klasse bekommt drei falsche Antworten statt zwei
const near = (n, min = 0, max = 999, steps = [1, -1, 2, -2]) => {
  const s = new Set();
  for (const d of R.mix(steps)) if (n + d >= min && n + d <= max && n + d !== n) s.add(n + d);
  let k = 1; while (s.size < WRONG) { if (!s.has(n + k)) s.add(n + k); k++; }
  return [...s].slice(0, WRONG).map(String);
};
const row = (name, n) => `<div class="row">${pic(name).repeat(n)}</div>`;

/* ---------- Stufe klein ---------- */
const ANL = { A: ['Apfel'], B: ['Ball', 'Brief'], F: ['Fisch'], H: ['Haus', 'Herz', 'Hut', 'Hose'], K: ['Kerze', 'Kanne'], M: ['Maus', 'Mond'], P: ['Pilz'], S: ['Sonne'], T: ['Tanne', 'Tisch'], I: ['Igel'], G: ['Glocke'], D: ['Dose'], Z: ['Zapfen'] };
const PL = { Zapfen: 'Zapfen', Stern: 'Sterne', Pilz: 'Pilze', Apfel: 'Äpfel', Herz: 'Herzen', Kerze: 'Kerzen', Glocke: 'Glocken' };
const EIN = { Zapfen: 'einen', Stern: 'einen', Pilz: 'einen', Apfel: 'einen', Herz: 'eins', Kerze: 'eine', Glocke: 'eine' };
const choicePic = (kind, q, fig, right, wrong, extra) => {
  const names = R.mix([right, ...wrong]);
  return { kind, q, fig, opts: names.map((n) => pic(n)), names, ok: names.indexOf(right), picOpts: true, ...extra };
};

const TIER = [['Pino', 'Zapfen'], ['Moki', 'Pilz'], ['Lumi', 'Apfel'], ['Bo', 'Fisch']];
const klein = {
  Rechnen: [
    (s) => { const [t, w] = R.pick(TIER), n = R.int(2, Math.min(8, 4 + s)); return { kind: 'Rechnen', type: 'futter', tier: t, was: w, n, q: `${t} hat Hunger! Gib genau ${n} ${{ Zapfen: 'Zapfen', Pilz: 'Pilze', Apfel: 'Äpfel', Fisch: 'Fische' }[w]}.`, hint: `Zähl laut mit bis ${n}.` }; },
    (s) => { const t = R.pick(Object.keys(PL)), n = R.int(3, Math.min(10, 5 + s)); return choice('Rechnen', `Wie viele ${PL[t]} sind das?`, row(t, n), String(n), near(n, 1, 12), { hint: 'Tippe beim Zählen mit dem Finger auf jedes Bild.' }); },
    (s) => { const t = R.pick(Object.keys(PL)), a = R.int(1, 3 + Math.min(s, 2)), b = R.int(1, 3 + Math.min(s, 2)); return choice('Rechnen', `Onni hat ${a === 1 ? EIN[t].replace('eins', 'ein') + ' ' + t : a + ' ' + PL[t]} und findet noch ${b === 1 ? EIN[t] : b}. Wie viele sind es zusammen?`, `<div class="sum">${row(t, a)}<b>+</b>${row(t, b)}</div>`, String(a + b), near(a + b, 1, 12), { hint: 'Zähl einfach alle Bilder zusammen.' }); },
    (s) => { const t = R.pick(['Apfel', 'Pilz', 'Stern']), a = R.int(3, 4 + Math.min(s, 3)), b = R.int(1, a - 1); return choice('Rechnen', `Da waren ${a} ${PL[t]}. ${b === 1 ? 'Einer ist weg' : b + ' sind weg'}. Wie viele sind noch da?`, `<div class="row">${pic(t).repeat(a - b)}${`<span class="weg">${pic(t)}</span>`.repeat(b)}</div>`, String(a - b), near(a - b, 0, 10), { hint: 'Die blassen Bilder sind weg. Zähl nur die bunten.' }); },
    (s) => { const n = R.int(2, 6 + s); return choice('Rechnen', 'Welche Zahl fehlt?', `<div class="seq"><i>${n - 1}</i><i class="q">?</i><i>${n + 1}</i><i>${n + 2}</i></div>`, String(n), near(n, 1, 14, [3, -2, 4]), { say: `Erst ${n - 1}, dann fehlt eine, dann ${n + 1}. Welche Zahl fehlt?`, hint: 'Zähl laut mit.' }); },
    () => { const a = R.int(2, 7); let b = R.int(2, 7); if (b === a) b = a + 1; const q = 'Auf welchem Teller liegen mehr Äpfel?'; const big = Math.max(a, b); const o = [a, b].map((n) => `<span class="teller">${pic('Apfel').repeat(n)}</span>`); return { kind: 'Rechnen', q, fig: '', opts: o, ok: [a, b].indexOf(big), hint: 'Zähl auf jedem Teller nach.' }; },
  ],
  Wörter: [
    () => { const L = draw('anl', Object.keys(ANL)), r = R.pick(ANL[L]); const w = R.mix(Object.keys(ANL).filter((k) => k !== L)).slice(0, 2).map((k) => R.pick(ANL[k])); return choicePic('Wörter', `Welches Wort fängt mit ${L} an?`, `<div class="letter">${L}</div>`, r, w, { hint: `Sprich die Wörter langsam. Was hörst du ganz am Anfang?` }); },
    () => { const [a, b] = R.mix(draw('reim', [['Haus', 'Maus'], ['Fisch', 'Tisch'], ['Tanne', 'Kanne'], ['Hose', 'Dose']])); const w = R.mix(Object.keys(PIC).filter((n) => n !== a && n !== b && !['Schlitten'].includes(n))).slice(0, 2); return choicePic('Wörter', `Was reimt sich auf ${a}?`, pic(a), b, w, { hint: `Hör auf das Ende von ${a}.` }); },
    () => { const L = draw('anl2', Object.keys(ANL)), r = R.pick(ANL[L]); const w = R.mix(Object.keys(ANL).filter((k) => k !== L)).slice(0, 2); return choice('Wörter', `Mit welchem Buchstaben fängt ${r} an?`, pic(r), L, w, { hint: `Sprich ganz langsam: ${r}.` }); },
    () => { const L = draw('gl', 'ABDEFGHKLMNRST'.split('')); const w = R.mix('ABDEFGHKLMNRST'.split('').filter((x) => x !== L)).slice(0, 3); return choice('Wörter', 'Finde den gleichen Buchstaben!', `<div class="letter">${L}</div>`, L, w, { say: `Finde den Buchstaben ${L}!`, hint: 'Schau dir die Striche genau an.' }); },
  ],
  Knobeln: [
    (s) => ({ kind: 'Knobeln', type: 'memo', paare: R.mix(['Stern', 'Tanne', 'Herz', 'Maus', 'Fisch', 'Sonne', 'Igel', 'Glocke', 'Haus']).slice(0, s > 2 ? 4 : 3), q: 'Finde die gleichen Bilder!', hint: 'Merk dir, wo die Bilder liegen.' }),
    (s) => { const [a, b, c] = R.mix(['Stern', 'Tanne', 'Herz', 'Mond', 'Pilz', 'Sonne']); const unit = s > 1 ? R.pick([[a, b, b], [a, b, c], [a, a, b]]) : [a, b]; const n = unit.length === 2 ? 5 : 5; const seq = Array.from({ length: n }, (_, i) => unit[i % unit.length]); const r = unit[n % unit.length]; const w = [a, b, c].filter((x) => x !== r); return choicePic('Knobeln', 'Was kommt als Nächstes?', `<div class="seq">${seq.map(pic).join('')}<i class="q">?</i></div>`, r, w, { hint: 'Sag die Reihe laut auf, dann hörst du das Muster.' }); },
    () => { const g = draw('raus', [[['Maus', 'Fisch', 'Igel'], 'Haus', 'Tiere'], [['Hut', 'Hose'], 'Apfel', 'Sachen zum Anziehen'], [['Sonne', 'Mond', 'Stern'], 'Kanne', 'Sachen am Himmel'], [['Maus', 'Igel', 'Fisch'], 'Kerze', 'Tiere'], [['Tanne', 'Pilz', 'Zapfen'], 'Tisch', 'Sachen aus dem Wald']]); return choicePic('Knobeln', 'Was passt nicht dazu?', '', g[1], g[0], { hint: `Die anderen sind ${g[2]}.` }); },
    () => { const n = R.pick(['Tanne', 'Haus', 'Glocke', 'Pilz']); const big = R.pick([true, false]); const sz = R.mix([34, 54, 76]); const o = sz.map((x) => `<span class="pic" style="width:${x}px;height:${x}px">${P(PIC[n])}</span>`); return { kind: 'Knobeln', q: `Tippe auf ${{ Tanne: 'die', Haus: 'das', Glocke: 'die', Pilz: 'den' }[n]} ${big ? (n === 'Pilz' ? 'größten' : 'größte') : (n === 'Pilz' ? 'kleinsten' : 'kleinste')} ${n}!`, fig: '', opts: o, ok: sz.indexOf(big ? 76 : 34), hint: 'Vergleiche alle drei.' }; },
    () => { const r = R.pick(['Igel', 'Fisch', 'Tanne', 'Glocke', 'Schlitten', 'Kanne', 'Hut']); const w = R.mix(['Maus', 'Haus', 'Stern', 'Pilz', 'Apfel', 'Herz']).slice(0, 2); return choicePic('Knobeln', 'Wem gehört dieser Schatten?', `<div class="schatten">${pic(r)}</div>`, r, w, { hint: 'Achte auf die Form am Rand.' }); },
  ],
};

/* ---------- Stufe groß ---------- */
const RIDDLES = [
  ['Ich habe ein Geweih und ziehe einen Schlitten. Wer bin ich?', 'ein Rentier', ['ein Pferd', 'ein Hund']],
  ['Ich bin aus Schnee gebaut und habe eine Möhre als Nase. Wer bin ich?', 'ein Schneemann', ['ein Eisbär', 'ein Wichtel']],
  ['Man zieht mich an die Hände, wenn es kalt ist. Was bin ich?', 'Handschuhe', ['Stiefel', 'eine Mütze']],
  ['Ich hänge am Dach, bin spitz und schmelze in der Sonne. Was bin ich?', 'ein Eiszapfen', ['eine Lampe', 'eine Schaufel']],
  ['Ich leuchte nachts bunt am Himmel, aber nur weit im Norden. Was bin ich?', 'das Polarlicht', ['die Sonne', 'ein Regenbogen']],
  ['Ich schlafe fast den ganzen Winter und habe viele Stacheln. Wer bin ich?', 'ein Igel', ['ein Fuchs', 'ein Hase']],
  ['Ich fliege über das Meer und klaue gern Fischbrötchen. Wer bin ich?', 'eine Möwe', ['eine Krabbe', 'ein Seehund']],
  ['Ich habe ein weißes Fell und lebe am Nordpol, nicht am Südpol. Wer bin ich?', 'ein Eisbär', ['ein Pinguin', 'ein Schaf']],
  ['Ich habe eine Nadel, aber ich kann nicht nähen. Ich zeige nach Norden. Was bin ich?', 'ein Kompass', ['eine Tanne', 'eine Uhr']],
  ['Je mehr ich leuchte, desto kleiner werde ich. Was bin ich?', 'eine Kerze', ['ein Stern', 'eine Laterne']],
  ['Ich bin ein schmaler Arm vom Meer zwischen hohen Bergen in Norwegen. Was bin ich?', 'ein Fjord', ['ein Bach', 'ein Teich']],
  ['Ich reise um die ganze Welt und bleibe doch in einer Ecke kleben. Was bin ich?', 'eine Briefmarke', ['ein Koffer', 'ein Schiff']],
];
const SPELL = [['Schl_tten', 'i', ['ie', 'ü']], ['Rent_r', 'ie', ['i', 'ih']], ['Schn_', 'ee', ['eh', 'e']], ['Eisb_r', 'ä', ['e', 'ö']], ['B_me', 'äu', ['eu', 'oi']], ['St_fel', 'ie', ['i', 'ü']], ['Hun_', 'd', ['t', 'b']], ['Ber_', 'g', ['k', 'ch']], ['_ogel', 'V', ['F', 'W']], ['F_nster', 'e', ['ä', 'i']], ['M_tze', 'ü', ['i', 'ö']], ['Gesch_nk', 'e', ['ä', 'i']], ['Fr_nd', 'eu', ['äu', 'oi']], ['W_nachten', 'ei', ['ai', 'ie']]];
const WORDS = [['WICHTEL', 'So nennt man kleine Leute mit Zipfelmütze.'], ['WINTER', 'Diese Jahreszeit ist kalt.'], ['STERN', 'Er funkelt nachts am Himmel.'], ['KERZE', 'Sie leuchtet auf dem Tisch.'], ['STIEFEL', 'Die ziehst du bei Schnee an die Füße.'], ['LATERNE', 'Sie leuchtet im Dunkeln und man kann sie tragen.'], ['RENTIER', 'Es zieht den Schlitten.'], ['SCHNEE', 'Er fällt weiß vom Himmel.'], ['INSEL', 'Land mit Wasser rundherum.'], ['TANNE', 'Ein Baum mit Nadeln.'], ['MÖWE', 'Ein Vogel am Meer.'], ['NORDPOL', 'Da will Onni hin.']];
const gross = {
  Rechnen: [
    (s) => { const m = 40 + s * 15, set = new Set(); while (set.size < 4) set.add(R.int(3, m)); return { kind: 'Rechnen', type: 'build', teile: [...set].sort((a, b) => a - b).map(String), q: 'Ordne die Zahlen von klein nach groß!', hint: 'Schau zuerst auf die Zehner.' }; },
    (s) => { const a = R.int(3, 9), b = R.pick([2, 5, 10]), c = R.int(2, 9), pl = R.pick([1, 0]), n = pl ? a * b + c : a * b - Math.min(c, a * b - 1), cc = pl ? c : Math.min(c, a * b - 1); return choice('Rechnen', 'Erst mal, dann plus oder minus!', `<div class="big">${a} · ${b} ${pl ? '+' : '−'} ${cc}</div>`, String(n), near(n, 0, 110, [b, -b, 1, -1]), { hint: `Rechne zuerst ${a} · ${b}.` }); },
    (s) => { const m = 20 + s * 18, a = R.int(6, m - 8), b = R.int(3, Math.min(m - a, 9 + s * 8)); return choice('Rechnen', 'Wie viel ist das?', `<div class="big">${a} + ${b}</div>`, String(a + b), near(a + b, 0, 100, [10, -10, 1, -1, 2]), { hint: 'Rechne erst bis zum nächsten Zehner.' }); },
    (s) => { const a = R.int(12, 20 + s * 18), b = R.int(3, Math.min(a - 1, 9 + s * 8)); return choice('Rechnen', 'Wie viel ist das?', `<div class="big">${a} − ${b}</div>`, String(a - b), near(a - b, 0, 100, [10, -10, 1, -1]), { hint: 'Geh erst zurück zum Zehner, dann den Rest.' }); },
    (s) => { const a = R.pick(s > 2 ? [2, 5, 10, 3, 4] : [2, 5, 10]), b = R.int(2, 10); return choice('Rechnen', 'Wie viel ist das?', `<div class="big">${b} · ${a}</div>`, String(a * b), near(a * b, 0, 100, [a, -a, 1, a * 2]), { hint: `Zähl in ${{ 2: 'Zweier', 3: 'Dreier', 4: 'Vierer', 5: 'Fünfer', 10: 'Zehner' }[a]}schritten.` }); },
    (s) => { const z = R.pick([10, 20, 50, 100].slice(0, 2 + Math.min(s, 2))), a = R.int(1, z - 1); return choice('Rechnen', 'Welche Zahl fehlt?', `<div class="big">${a} + <i class="q">?</i> = ${z}</div>`, String(z - a), near(z - a, 0, 100, [10, -10, 1, -1]), { hint: `Wie weit ist es von ${a} bis ${z}?` }); },
    (s) => { const t = R.int(0, 3); if (t === 0) { const k = R.int(3, 6 + s), n = R.pick([2, 5, 10]); return choice('Rechnen', `${k} Rentiere bekommen je ${n} Möhren. Wie viele Möhren braucht Onni?`, '', String(k * n), near(k * n, 1, 100, [n, -n, 1]), { hint: `Rechne ${k} · ${n}.` }); } if (t === 1) { const a = R.int(12, 20 + s * 5), b = R.int(3, 9); return choice('Rechnen', `Im Sack sind ${a} Geschenke. Onni verteilt ${b}. Wie viele sind noch im Sack?`, '', String(a - b), near(a - b, 1, 100), { hint: 'Verteilen heißt: Es werden weniger.' }); } if (t === 2) { const h = R.int(2, 9) * 2; return choice('Rechnen', `Onni teilt ${h} Lebkuchen gerecht mit Nisse. Wie viele bekommt jeder?`, '', String(h / 2), near(h / 2, 1, 20), { hint: 'Gesucht ist die Hälfte.' }); } const a = R.int(3, 8), b = R.int(3, 8), c = R.int(2, 6); return choice('Rechnen', `Onni wandert erst ${a} km, dann ${b} km und dann ${c} km. Wie weit ist das zusammen?`, '', `${a + b + c} km`, near(a + b + c, 1, 50).map((x) => x + ' km'), { hint: 'Rechne alle drei Zahlen zusammen.' }); },
  ],
  Wörter: [
    () => { const r = draw('rid', RIDDLES); return choice('Wörter', r[0], '', r[1], r[2], { hint: 'Lies den Satz noch einmal ganz langsam.' }); },
    () => { const r = draw('sp', SPELL); return choice('Wörter', 'Was gehört in die Lücke?', `<div class="big">${r[0].replace('_', '<i class="q">?</i>')}</div>`, r[1], r[2], { sayBad: true, hint: 'Verlängere das Wort oder sprich es deutlich.' }); },
    () => { const r = draw('wo', WORDS); return { kind: 'Wörter', type: 'build', q: r[1], word: r[0], hint: `Das Wort fängt mit ${r[0][0]} an.` }; },
    () => { const r = draw('wo', WORDS); return { kind: 'Wörter', type: 'build', q: r[1], word: r[0], hint: `Das Wort fängt mit ${r[0][0]} an.` }; },
  ],
  Knobeln: [
    (s) => { const d = R.pick(s > 1 ? [3, 4, 5, -3, -2] : [2, 3, 5]), a = d < 0 ? R.int(18, 30) : R.int(1, 12), q = Array.from({ length: 4 }, (_, i) => a + i * d), r = a + 4 * d; return choice('Knobeln', 'Welche Zahl kommt als Nächstes?', `<div class="seq">${q.map((n) => `<i>${n}</i>`).join('')}<i class="q">?</i></div>`, String(r), near(r, 0, 99, [1, -1, 2]), { hint: 'Wie groß ist der Sprung von Zahl zu Zahl?' }); },
    () => { const a = R.int(1, 3), q = [a, a * 2, a * 4, a * 8]; return choice('Knobeln', 'Welche Zahl kommt als Nächstes?', `<div class="seq">${q.map((n) => `<i>${n}</i>`).join('')}<i class="q">?</i></div>`, String(a * 16), near(a * 16, 0, 99, [2, -4, 4]), { hint: 'Jede Zahl ist doppelt so groß wie die davor.' }); },
    () => { const p = R.mix(['Stern', 'Tanne', 'Herz', 'Mond', 'Pilz']).slice(0, 3), sh = R.pick([1, 2]); const g = [0, 1, 2].map((r) => [0, 1, 2].map((c) => p[(c + r * sh) % 3])); const x = R.int(0, 2), y = R.int(0, 2), r = g[y][x]; return choicePic('Knobeln', 'In jeder Reihe und jeder Spalte ist jedes Bild genau einmal. Was fehlt?', `<div class="grid3">${g.flatMap((z, j) => z.map((n, i) => (i === x && j === y ? '<i class="q">?</i>' : pic(n)))).join('')}</div>`, r, p.filter((n) => n !== r), { hint: 'Schau nur auf die Reihe mit dem Fragezeichen.' }); },
    () => { const n = R.mix(['Onni', 'Nisse', 'Fiete', 'Lumi', 'Bo']).slice(0, 3); const small = R.pick([true, false]); return choice('Knobeln', `${n[0]} ist schneller als ${n[1]}. ${n[1]} ist schneller als ${n[2]}. Wer ist am ${small ? 'langsamsten' : 'schnellsten'}?`, '', small ? n[2] : n[0], [n[1], small ? n[0] : n[2]], { hint: 'Stell dir vor, wie die drei im Rennen laufen.' }); },
    () => { const a = R.int(2, 9); let b = R.int(2, 9); while (b === a) b = R.int(2, 9); const s = pic('Stern'), h = pic('Herz'); return choice('Knobeln', 'Welche Zahl ist das Herz?', `<div class="big gl">${s} + ${s} = ${a * 2}<br>${s} + ${h} = ${a + b}</div>`, String(b), [String(a), ...near(b, 1, 20).filter((x) => x !== String(a))].slice(0, WRONG), { say: 'Zwei Sterne sind zusammen ' + a * 2 + '. Ein Stern und ein Herz sind zusammen ' + (a + b) + '. Welche Zahl ist das Herz?', hint: 'Finde zuerst heraus, welche Zahl der Stern ist.' }); },
  ],
};

function makeQuestion(stufe, kind, skill) {
  const list = (stufe === 'klein' ? klein : gross)[kind];
  WRONG = stufe === 'klein' ? 2 : 3;
  const i = draw(stufe + kind, list.map((_, k) => k));
  return list[i](Math.max(0, Math.min(4, skill)));
}
