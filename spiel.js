// Onnis Heimweg: Ablauf, Physik, Bildschirme, Ton und Spielstand
const VERSION = '2.8.0';
const CHANGELOG = [
  ['2.8.0', '01.01.2027', ['Mützen: neue Sternschwellen (Blau 50, Tanne 100, Pink 150, Regenbogen 250, Gold 400), die lila Mütze ist jetzt pink']],
  ['2.7.2', '01.01.2027', ['Landkarte: Der Name des Kindes steht jetzt unten links, oben ist Platz für „Weg zeigen“']],
  ['2.7.1', '01.01.2027', ['Landkarte: Der Name wird auf dem Handy wieder ganz angezeigt, die Taste daneben heißt dort kurz „Weg“']],
  ['2.7.0', '01.01.2027', ['Oben gibt es nur noch eine Ton-Taste: Sie öffnet die Auswahl für Musik und Geräusche, und alles passt in eine Reihe']],
  ['2.6.4', '01.01.2027', ['Die Anzeigen oben werden nicht mehr zusammengequetscht: Zahlen und Bilder bleiben immer im Rahmen']],
  ['2.6.3', '01.01.2027', ['Die Knöpfe und Anzeigen oben überlappen nicht mehr: Auf schmalen Bildschirmen stehen sie jetzt ordentlich in zwei Reihen']],
  ['2.6.2', '01.01.2027', ['Vorschule: Die Geschenke in Taunus kann Onni auch wieder im Sprung einsammeln', 'Labyrinth: Die Gans läuft immer dieselbe viereckige Runde, sodass man sie abpassen kann']],
  ['2.6.1', '01.01.2027', ['Anleitung um Ton-Tasten, Labyrinth-Steuerung, Gans, Plattform-Geschenke und Herzen ergänzt']],
  ['2.6.0', '01.01.2027', ['Musik und Geräusche schaltet man jetzt direkt oben im Spiel und auf der Landkarte an und aus, nicht mehr im Elternbereich', 'Taunus: mehr Schneemonster zum Drüberspringen', 'Taunus: Die Geschenke bekommt man nur noch, wenn Onni auf der Plattform steht', '2. Klasse: Ein Geschenk bringt ein verlorenes Herz zurück', 'Labyrinth: Die Gans watschelt jetzt durchs ganze Dorf, läuft geradeaus und biegt an Kreuzungen ab, ohne Nickerchen', 'Labyrinth: kein roter Kreis mehr beim Tippen']],
  ['2.5.1', '01.01.2027', ['Labyrinth: Steuerkreuz mit vier Pfeilen. Wer auf einen Weg tippt, dem läuft Onni selbst dorthin (2. Klasse höchstens sechs Felder weit)', 'Labyrinth: nur noch eine Gans. Sie läuft eine feste Strecke hin und her und macht zwischendurch ein Nickerchen, dann kommt Onni vorbei', 'iPad: Nach dem Drehen ins Querformat sitzt die Berührung wieder an der richtigen Stelle', 'Zahlen ab zehn werden als ganzes Wort gesprochen (zum Beispiel „zweiundfünfzig“)']],
  ['2.5.0', '30.12.2026', ['Anleitung auf der Startseite: Installation, Ersteinrichtung, Spielanleitung und Hilfe, durchsuchbar und mit Changelog', 'Für Eltern: Beim Wechsel der Fassung stellen sich Vorlesen, „Onni läuft allein“ und Zeitmessung passend ein', 'Copyright-Hinweis ergänzt']],
  ['2.4.0', '30.12.2026', ['Bilder-Sudoku: Nur das gesuchte Feld hat ein großes Fragezeichen und einen roten Rahmen, Reihe und Spalte sind hinterlegt', 'Nordsee: Die Aufgabe steht am Anfang groß in der Mitte und bleibt danach als Schild oben stehen', 'Tipp-Taste bei allen Rätseln. Jedes Worträtsel der 2. Klasse hat einen eigenen Tipp, beim zweiten Tippen hilft Onni ein Stück weiter', 'Landkarte: Onni wandert jetzt auch dann zur nächsten Station, wenn die Wegvorführung noch lief. Die Karte ist dabei näher dran, und er hinterlässt Fußspuren', 'Landkarte: Sind alle Stationen geschafft, läuft Onni nach einer Wiederholung zur jeweils nächsten Station']],
  ['2.3.0', '29.12.2026', ['2. Klasse: keine Malaufgaben mehr, dafür größere Zahlen bei Plus und Minus bis 100, auch als Kettenaufgaben', '2. Klasse: 15 verschiedene Textaufgaben, etwa jede dritte Rechenaufgabe ist eine Geschichte', '2. Klasse: Bilder-Sudoku mit 4 mal 4 Feldern, es wird im Lauf der Reise schwieriger', '2. Klasse: Sind alle Herzen weg, beginnt die Station von vorn. Unter „Für Eltern“ lässt sich „Ab letztem Abschnitt“ wählen. Bei Brummel geht es immer mit der aktuellen Runde weiter', '2. Klasse: Brummel wirft schneller und auf vier Bahnen', '2. Klasse: In der Nordsee gibt es keine Fünfer- und Viererreihe mehr', 'Zeitmessung mit Bestzeit in den Stationen 1, 4 und 5, je Kind einstellbar', 'Vorschule: Beim Klettern steuert das Kind selbst. Es tippt auf einen Stein, dann springt Onni dorthin', 'Vorschule: acht kleine Geschichten mit Bildern, Bilder-Sudoku mit 3 mal 3 Feldern, Zahlen bis 12', 'Vorschule: Die Warnfarbe der Bahn bleibt, bis der Schneeball vorbei ist. Die Bälle sind etwas schneller', 'Vorschule: Spielen mit Herzen ist unter „Für Eltern“ einschaltbar', 'Onni wandert nach jeder Station auf der Landkarte zum nächsten Feld, auch im Testmodus', 'Alle neuen Sätze sind mit Erzähler und Wichtel aufgenommen']],
  ['2.2.3', '29.12.2026', ['Die goldenen Buchstaben am Ende jeder Station sind jetzt wirklich golden, auch beim Zauberwort am Schluss', 'Der neu gewonnene Buchstabe springt groß ins Bild']],
  ['2.2.2', '29.12.2026', ['Web-Fassung: läuft ohne Claude unter eigener Adresse, der Spielstand bleibt auf dem Gerät', 'Zwei aufgenommene Stimmen: Erzähler und Wichtel', 'Neutrale Startnamen „Stern“ und „Flocke“, änderbar unter „Für Eltern“', 'Vorgelesene Begrüßung und Dank ohne Namen']],
  ['2.2.1', '29.12.2026', ['iPhone: Die Knöpfe oben auf der Landkarte („Weg zeigen“) ragen nicht mehr aus ihrem Rahmen']],
  ['2.2.0', '29.12.2026', ['Station 7: Onni weicht jetzt nach oben und unten auf drei Schneewegen aus, statt zu laufen und zu springen', 'Brummel rollt seinen Schneeball erst groß, hebt ihn hoch und wirft ihn dann']],
  ['2.1.0', '29.12.2026', ['Laptop-Version: Steuerung mit Maus und Tastatur, passende Ansagen, Vollbild-Knopf', 'Rätsel mit den Zifferntasten beantworten, Eingabetaste für „Weiter“, Esc für Pause', 'Zusätzlich als einzelne Datei, die ohne Internet läuft']],
  ['2.0.1', '29.12.2026', ['Ton auf iPhone und iPad repariert: Musik und Stimmen laufen auch im Lautlos-Modus', 'Ton startet nach einer Unterbrechung (Anruf, App-Wechsel) von selbst neu', 'Tontest im Elternbereich']],
  ['2.0.0', '29.12.2026', ['Jede Station ist jetzt ein eigenes Spiel: Springen, Fische fangen, Labyrinth, Klettern, Schlittenflug, Eisrutschen und Schneeballduell', 'Neue, viel längere Musik: jede Station hat Tonart und Tempo für sich, mit jedem Abschnitt steigt die Melodie, bei Rätseln wird sie ruhiger', 'Eigenes App-Symbol']],
  ['1.3.0', '29.12.2026', ['Neue Vorlesestimmen: alle Sätze sind fest aufgenommen und klingen auf jedem Gerät gleich', 'Drei Stimmen zur Wahl (Erzähler, Wichtel, Erzählerin) statt nur der Gerätestimme', 'Symbol-Rechnen: Stern und Herz haben jetzt immer verschiedene Werte']],
  ['1.2.0', '29.12.2026', ['Vorlesestimme und Tempo sind im Elternbereich wählbar, mit Hörprobe und je Gerät gemerkt', 'Automatische Auswahl nimmt die beste deutsche Stimme und meidet Blechstimmen']],
  ['1.1.1', '29.12.2026', ['Das Ziel am Nordpol heißt jetzt „Werkstatt des Weihnachtsmanns“, auf der Karte, in allen Texten und in der Schlussszene mit Schild und Geschenken']],
  ['1.1.0', '29.12.2026', ['Onni kommt jetzt beim Weihnachtsmann an: neue Figur und neue Schlussszene am Nordpol', 'Zum Einstieg wandert Onni über die Landkarte und stellt alle sieben Stationen vor (über „Weg zeigen“ jederzeit wieder)', 'Elternbereich mit vierstelliger PIN geschützt', 'Ohne Herzen geht es am letzten geschafften Tor mit drei neuen Herzen weiter, so oft man möchte. Sterne und gelöste Rätsel bleiben erhalten', 'Testmodus für Eltern: alle Level offen, Level überspringen, Schluss ansehen, ohne die Spielstände der Kinder zu ändern']],
  ['1.0.0', '29.12.2026', ['Erste Fassung: sieben Level auf Onnis Wichtel-Landkarte, vom Taunus bis zum Nordpol', 'Zwei Fassungen in einem Spiel: spielerisch für die Vorschule (Vorlesen, Füttern, Memory, Onni läuft allein) und anspruchsvoll für die 2. Klasse (Einmaleins, Wörter legen, Zahlen ordnen, Herzen)', 'Schlittenflug in Lappland und Begegnung mit dem Eisriesen Brummel', 'Eigene Spielstände, Medaillen, sechs Mützen, Urkunde am Ende']],
];
const LEVELS = [
  { n: 'Winterwald', place: 'Taunus', at: [289, 880], f: 'Pino', map: 'FFLFPFGFBEFPGFTFULDFPGEFBFZ', intro: 'Die Weihnachtszeit ist vorbei und Onni will nach Hause zur Werkstatt des Weihnachtsmanns am Nordpol. Eichhörnchen Pino kennt den Weg aus dem Wald. Hilfst du mit?', out: 'Du bist ja flink! Nimm diesen goldenen Buchstaben mit. Am Nordpol wirst du ihn brauchen.' },
  { n: 'Nordseeküste', place: 'Nordsee', at: [330, 738], f: 'Fiete', game: 'fang', intro: 'Moin! Ich bin Möwe Fiete. Ich lasse Fische fallen und du fängst sie mit dem Boot. Hör gut zu, welche ich haben will!', out: 'Moin, moin, das war stark! Hier ist ein Buchstabe, den hab ich aus dem Wasser gefischt.' },
  { n: 'Nisses Dorf', place: 'Dänemark', at: [462, 790], f: 'Nisse', game: 'maze', intro: 'Hej Onni! Hier ist Nisse, dein dänischer Cousin. Ich will Milchreis kochen. Finde im Dorf die Milch, den Reis und den Zimt!', out: 'Schön, dass du da bist! Unter meinem Milchreis lag dieser goldene Buchstabe.' },
  { n: 'Trollfjord', place: 'Norwegen', at: [508, 640], f: 'Moki', game: 'climb', intro: 'Hoho! Ich bin Troll Moki und sitze ganz oben auf dem Berg. Hüpf von Stein zu Stein zu mir herauf!', out: 'Potz Troll, du bist ein Kletterprofi! Den Buchstaben hatte ich im Ohr.' },
  { n: 'Rentierflug', place: 'Lappland', at: [789, 690], f: 'Lumi', fly: 1, intro: 'Ich bin Lumi, das Rentier. Steig in den Schlitten, wir fliegen! Halten heißt steigen, loslassen heißt sinken.', out: 'Was für ein Flug! Dieser Buchstabe hing an einem Stern.' },
  { n: 'Eismeer', place: 'Eismeer', at: [934, 420], f: 'Bo', game: 'slide', intro: 'Brrr, hier ist es rutschig! Ich bin Eisbär Bo. Auf dem Eis rutscht Onni, bis ihn etwas aufhält. Findest du den Weg zu mir?', out: 'Bärenstark! Der Buchstabe war im Eis eingefroren. Ich habe ihn für dich aufgetaut.' },
  { n: 'Werkstatt des Weihnachtsmanns', place: 'Nordpol', at: [1130, 130], f: 'Brummel', map: 'X', intro: 'Gleich bist du an der Werkstatt des Weihnachtsmanns! Aber vor der Tür sitzt Brummel, der Eisriese. Er ist schlecht gelaunt. Ob du ihn zum Lachen bringst?', out: 'So nett war noch nie jemand zu mir. Hier, der letzte Buchstabe. Wollen wir Freunde sein?' },
];
const GOAL = 'FREUNDE';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ico = { tipp: '<svg viewBox="0 0 24 24"><path fill="#FFE08A" stroke="#3B2A1A" stroke-width="2" stroke-linejoin="round" d="M12 2.500a6.500 6.500 0 0 0-4 11.600c.8.700 1 1.400 1 2.400h6c0-1 .2-1.700 1-2.400a6.500 6.500 0 0 0-4-11.600z"/><path stroke="#3B2A1A" stroke-width="2.200" stroke-linecap="round" d="M9.500 19.500h5M10.500 22h3"/></svg>', star: '<svg viewBox="0 0 24 24"><path fill="#F9C83C" stroke="#3B2A1A" stroke-width="1.8" stroke-linejoin="round" d="M12 2l3 6.7 7 .8-5.200 4.900 1.400 7.100L12 18l-6.200 3.500 1.400-7.100L2 9.500l7-.8z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path fill="#E0566B" stroke="#3B2A1A" stroke-width="1.8" d="M12 21C1 13 3 4 8 4c2 0 4 2 4 4 0-2 2-4 4-4 5 0 7 9-4 17z"/></svg>',
  gift: '<svg viewBox="0 0 24 24"><g stroke="#3B2A1A" stroke-width="1.8" stroke-linejoin="round"><path fill="#4DB870" d="M3 9h18v12H3z"/><path fill="#C8302C" d="M10 9h4v12h-4zM12 9C5 9 6 2 12 9c6-7 7 0 0 0z"/></g></svg>',
  hat: '<svg viewBox="0 0 24 24"><g stroke="#3B2A1A" stroke-width="1.8" stroke-linejoin="round"><path fill="#C8302C" d="M4 18C5 8 9 3 14 3c4 0 6 3 7 6-3-2-4-1-3 9z"/><path fill="#fff" d="M2 17h18v4H2z"/></g></svg>',
  L: '<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#3B2A1A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  R: '<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" fill="none" stroke="#3B2A1A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  D: '<svg viewBox="0 0 24 24"><path d="M4 10l8 8 8-8M12 17V4" fill="none" stroke="#3B2A1A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  U: '<svg viewBox="0 0 24 24"><path d="M4 14l8-8 8 8M12 7v13" fill="none" stroke="#3B2A1A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke="#3B2A1A" stroke-width="4.500" stroke-linecap="round"/></svg>',
  say: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#3B2A1A"/><path d="M16 9c1.500 2 1.500 4 0 6M19 6c3 4 3 8 0 12" fill="none" stroke="#3B2A1A" stroke-width="2.200" stroke-linecap="round"/></svg>' };
const medal = (i) => `<svg viewBox="0 0 48 48"><path d="M15 3l9 17 9-17" fill="none" stroke="#C8302C" stroke-width="7"/><circle cx="24" cy="30" r="14" fill="${['#F2B632', '#7fd6a0', '#8fc3f0'][i]}" stroke="#3B2A1A" stroke-width="2.500"/><path d="${['M17 30l5 5 9-10', 'M17 25h14v11H17zM24 25v11', 'M20 27c0-6 9-5 8 0-1 3-4 2-4 6M24 37v.1'][i]}" fill="none" stroke="#3B2A1A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ===== Spielstand ===== */
const KEY = 'onnis-heimweg';
const fresh = (name, stufe) => ({ name, stufe, voice: stufe === 'klein', auto: stufe === 'klein', hat: 0, skill: stufe === 'klein' ? { Rechnen: 1, Wörter: 1, Knobeln: 1 } : { Rechnen: 2, Wörter: 2, Knobeln: 2 }, lv: {}, gen: 0, ts: 0 });
let S = { ps: { a: fresh('Stern', 'klein'), b: fresh('Flocke', 'gross') }, music: true, sound: true };
let cur = 'a', cloud = null, saveT = 0;
let TP = null; // Testprofil, wird nie gespeichert
const prof = () => (cur === 't' ? TP : S.ps[cur]);
const starsOf = (p) => Object.values(p.lv).reduce((s, l) => s + (l.stars || 0), 0);
function mergeSave(o) { // Fortschritt geht nie verloren: von jedem Gerät zählt das Beste
  if (!o?.ps) return;
  if ((o.pinTs || 0) > (S.pinTs || 0)) { S.pin = o.pin; S.pinTs = o.pinTs; }
  for (const k of ['a', 'b']) {
    const A = S.ps[k], B = o.ps[k]; if (!B) continue;
    if ((B.gen || 0) > A.gen) { S.ps[k] = { ...fresh(B.name, B.stufe), ...B }; continue; }
    if ((B.gen || 0) < A.gen) continue;
    const lv = { ...A.lv }; for (const i in B.lv || {}) { const a = lv[i] || { m: [0, 0, 0], stars: 0 }, b = B.lv[i]; lv[i] = { m: a.m.map((v, j) => (v || b.m[j] ? 1 : 0)), stars: Math.max(a.stars, b.stars), ...(a.z || b.z ? { z: Math.min(a.z || 1e9, b.z || 1e9) } : {}) }; }
    S.ps[k] = { ...A, ...((B.ts || 0) > A.ts ? B : {}), lv };
  }
}
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { mergeSave(o); S.music = o.music !== false; S.sound = o.sound !== false; } } catch {}
function save(touch) {
  if (touch) prof().ts = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  clearTimeout(saveT); if (cloud) saveT = setTimeout(() => cloud.set(JSON.parse(JSON.stringify(S))).catch(() => {}), 1200);
}
(async () => { try {
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
  const id = await user.id(); if (!id) return;
  const doc = db.doc(`data/users/${id}/onni`), snap = await doc.get(); if (snap.metadata?.fromCache) return;
  if (snap.exists) mergeSave(JSON.parse(JSON.stringify(snap.data())));
  cloud = doc; save(); if (scr === 'title') showTitle(); if (scr === 'map') showMap();
} catch {} })();

/* ===== Ton ===== */
let ac, mg; let speaking = false;
// iPhone und iPad schalten Web-Ton im Lautlos-Modus stumm. Ein laufendes (unhörbares) Tonstück
// und audioSession "playback" sorgen dafür, dass das Spiel wie eine Musik-App behandelt wird.
let still = null, acUhr = 0;
function stilles() {
  if (still) return still; const n = 8000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), t = (o, x) => [...x].forEach((c, i) => { b[o + i] = c.charCodeAt(0); });
  t(0, 'RIFF'); v.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44);
  still = document.createElement('audio'); still.src = 'data:audio/wav;base64,' + btoa(String.fromCharCode(...b)); still.loop = true; still.setAttribute('playsinline', ''); still.setAttribute('x-webkit-airplay', 'deny'); return still;
}
function audio() {
  try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch {}
  try { const s = stilles(); if (s.paused) s.play()?.catch(() => {}); } catch {}
  if (ac && (ac.state === 'closed' || ac.tot)) { try { ac.close().catch(() => {}); } catch {} ac = null; }
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); mg = ac.createGain(); mg.connect(ac.destination); nextNote = ac.currentTime + .1; } catch { return; } }
  if (ac.state !== 'running') ac.resume?.().catch(() => {});
  // Steht die Uhr trotz Antippen still, wird der Ton beim nächsten Antippen neu aufgebaut
  const c = ac, t0 = c.currentTime; clearTimeout(acUhr); acUhr = setTimeout(() => { if (c === ac && !document.hidden && c.currentTime === t0) c.tot = true; }, 1200);
}
for (const ev of ['touchend', 'click', 'keydown']) document.addEventListener(ev, () => audio(), { capture: true, passive: true });
const tonBereit = async () => { for (let i = 0; i < 15; i++) { if (ac?.state === 'running') return true; await new Promise((ok) => setTimeout(ok, 100)); } return false; };
function tone(f, t = 0, d = .15, v = .12, type = 'triangle', to) { if (!ac || !S.sound) return; const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d + .02); }
const sfx = { jump: () => tone(300, 0, .18, .09, 'triangle', 620), star: () => { tone(988, 0, .09, .07); tone(1319, .06, .16, .07); }, gift: () => [659, 784, 988, 1319].forEach((f, i) => tone(f, i * .07, .2, .1)), ok: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .08, .25, .11)), no: () => { tone(233, 0, .2, .1); tone(196, .14, .25, .1); }, hit: () => tone(220, 0, .25, .12, 'square', 90), boing: () => tone(180, 0, .3, .13, 'sine', 760), fall: () => tone(700, 0, .5, .08, 'sine', 160), win: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .3, .12)), tap: () => tone(660, 0, .06, .06), crack: () => [900, 700, 500].forEach((f, i) => tone(f, i * .05, .08, .06, 'square')) };
/* Vorlesen: aufgenommene Sätze aus den Stimmpaketen, sonst die Stimme des Geräts */
let sayId = 0;
function hush() { sayId++; try { quelle?.stop(); } catch {} quelle = null; speaking = false; try { speechSynthesis.cancel(); } catch {} }
// Stimme wird je Gerät gemerkt, weil jedes Gerät andere Stimmen hat
const VKEY = 'onnis-heimweg-stimme'; let VO = { src: 'auto', rate: 1 };
try { VO = { ...VO, ...JSON.parse(localStorage.getItem(VKEY)) }; } catch {}
const saveVO = () => { try { localStorage.setItem(VKEY, JSON.stringify(VO)); } catch {} };
// Manche Geräte melden Spaß- und Blechstimmen zuerst: gute nach vorn, schlechte nach hinten
const guete = (v) => (/premium|siri|natural|neural/i.test(v.name + v.voiceURI) ? 6 : /enhanced|erweitert|google|online/i.test(v.name + v.voiceURI) ? 4 : /petra|helena|markus|viktor|martin|anna|katja|conrad/i.test(v.name) ? 2 : 0) - (/eddy|flo|grandma|grandpa|oma|opa|reed|rocko|sandy|shelley|espeak|compact/i.test(v.name + v.voiceURI) ? 5 : 0) + (/^de[-_]DE/i.test(v.lang) ? 1 : 0);
const deStimmen = () => { try { return speechSynthesis.getVoices().filter((v) => /^de/i.test(v.lang)).sort((x, y) => guete(y) - guete(x)); } catch { return []; } };
// Jeder Satz ist einzeln aufgenommen. So wird aus dem Text der Schlüssel der Aufnahme:
const saetze = (t) => (Array.isArray(t) ? t : [t]).flatMap((x) => String(x).replace(/·/g, 'mal').replace(/−/g, 'minus').replace(/ km\b/g, ' Kilometer').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(/(?<=[.!?…])\s+/)).filter(Boolean);
const STIMMEN = [['thorsten', 'Erzähler', 'ruhig und klar'], ['onni', 'Wichtel', 'hoch und fröhlich']];
if (window.ONNI_PAKET) STIMMEN.splice(0, 9, ...STIMMEN.filter((s) => window.ONNI_PAKET.includes(s[0])));
const packs = {}; let quelle = null;
const intern = window.ONNI_PAKET; // nur in der Laptop-Datei: Stimmen stecken in der Seite selbst
const ausText = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0)).buffer;
function ladeStimme(n) { // Verzeichnis und Tonpakete holen, Pakete enthalten viele kurze MP3 hintereinander
  return (packs[n] ??= (async () => { const ix = intern ? JSON.parse($(`stimme-${n}`).textContent) : await (await fetch(`stimme-${n}.json?v=${VERSION}`)).json(); const teile = {}; return { hat: (k) => k in ix, hol: async (k) => { const [t, von, len] = ix[k]; teile[t] ??= intern ? Promise.resolve().then(() => ausText($(`stimme-${n}-${t}`).textContent.trim())) : fetch(`stimme-${n}-${t}.mp3?v=${VERSION}`).then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); }); let buf; try { buf = await teile[t]; } catch (e) { delete teile[t]; throw e; } return ac.decodeAudioData(buf.slice(von, von + len)); } }; })().catch((e) => { delete packs[n]; throw e; }));
}
const welche = () => (VO.src.startsWith('rec:') ? VO.src.slice(4) : STIMMEN[0][0]);
function say(text, force, src = VO.src) {
  if (!force && !prof().voice) return; hush(); const id = sayId; speaking = true; const done = () => { if (id === sayId) speaking = false; }, teile = saetze(text);
  const device = () => { if (id !== sayId) return; try { const u = new SpeechSynthesisUtterance(teile.join(' ')), vs = deStimmen(); u.lang = 'de-DE'; u.rate = .95 * VO.rate; const v = vs.find((v) => 'dev:' + v.voiceURI === src) || vs[0]; if (v) u.voice = v; u.onend = u.onerror = done; speechSynthesis.speak(u); } catch { done(); } };
  if (src.startsWith('dev:')) return device();
  audio(); (async () => {
    const wahl = src.slice(4), p = await ladeStimme(src.startsWith('rec:') && STIMMEN.some((s) => s[0] === wahl) ? wahl : STIMMEN[0][0]); const ks = teile.map((k) => (p.hat(k) ? k : p.hat(k.replace(/^(Hallo|Danke),? .*!$/, '$1!')) ? k.replace(/^(Hallo|Danke),? .*!$/, '$1!') : k));
    const fehlt = ks.filter((k) => !p.hat(k)); if (fehlt.length) { (window.__fehlt ??= []).push(...fehlt); return device(); }
    if (!await tonBereit()) return device(); if (id !== sayId) return;
    const bufs = ks.map((k) => p.hol(k)); bufs.forEach((b) => b.catch(() => {}));
    for (const b of bufs) { const x = await b; if (id !== sayId) return; await new Promise((ok) => { const q = ac.createBufferSource(); q.buffer = x; q.playbackRate.value = 1; q.connect(ac.destination); q.onended = ok; quelle = q; q.start(); setTimeout(ok, x.duration * 1000 + 1500); }); if (id !== sayId) return; }
    done();
  })().catch(device);
}
const PROBE = 'Hallo! Ich bin Onni. Hilfst du mir nach Hause zum Weihnachtsmann?';
function voiceCard() {
  const vs = deStimmen(), opt = [...STIMMEN.map(([k, n, t]) => ['rec:' + k, n, t]), ...vs.map((v) => ['dev:' + v.voiceURI, v.name.replace(/\s*\(.*(Germany|Deutschland).*\)/i, ''), 'Gerätestimme'])], jetzt = VO.src === 'auto' ? 'rec:' + STIMMEN[0][0] : VO.src;
  const c = card(`<h2>Stimme</h2><p>Tippe zum Anhören. Die zuletzt gewählte Stimme gilt auf diesem Gerät.</p><div class="stimmen">${opt.map((o, i) => `<button data-a="v" data-i="${i}" class="${jetzt === o[0] ? 'gold' : ''}">${esc(o[1])}<small>${o[2]}</small></button>`).join('')}</div><div class="btns"><button class="red" data-a="x">Fertig</button></div>`, {
    x: () => { hush(); parentCard(); }, v: (b) => { VO.src = opt[+b.dataset.i][0]; saveVO(); neu(); say(PROBE, true); } });
  const neu = () => { const y = $('modal').firstChild.scrollTop; voiceCard(); $('modal').firstChild.scrollTop = y; }; c.dataset.stimmen = 1;
}
try { speechSynthesis.getVoices(); speechSynthesis.addEventListener('voiceschanged', () => { if ($('modal').firstChild?.dataset?.stimmen) voiceCard(); }); } catch {}

/* ===== Bildschirme ===== */
let scr = 'title', W = null, paused = false;
function go(n) { tonZu(); scr = n; for (const s of ['title', 'map', 'hud']) $(s).hidden = s !== n; closeCard(); }
function closeCard() { $('modal').hidden = true; $('modal').innerHTML = ''; }
function card(html, acts = {}) { const m = $('modal'); m.innerHTML = `<div class="card">${html}</div>`; m.hidden = false; for (const b of m.querySelectorAll('[data-a]')) b.onclick = () => { audio(); sfx.tap(); acts[b.dataset.a]?.(b); }; return m.firstChild; }
function portrait(cv, who, o = {}) { const d = 3; cv.width = cv.height = 150 * d; const c = cv.getContext('2d'); c.scale(d, d); const big = who === 'Brummel'; c.translate(75, 138); const k = who === 'onni' || who === 'Nisse' ? 1.55 : big ? .62 : who === 'Lumi' ? 1.2 : who === 'Bo' ? 1.35 : 1.7; c.scale(k, k); if (who === 'Lumi' || who === 'Bo') c.translate(-9, 0); who === 'onni' ? onni(c, { t: 1, happy: o.happy, hat: o.hat ?? prof().hat }) : FR[who](c, 1, o.mood ?? 3); }

function showTitle() {
  endTour(); W = null; go('title'); cur = cur === 't' ? 'a' : cur; $('ver').innerHTML = `Version ${VERSION}<br>${COPYRIGHT}`;
  $('who').innerHTML = ['a', 'b'].map((k) => { const p = S.ps[k], n = Object.keys(p.lv).length; return `<button data-k="${k}" class="${k === 'a' ? 'gold' : 'red'}">${esc(p.name)}<small>${n ? (n === 7 ? 'Onni ist zu Hause!' : `Level ${n + 1} von 7`) : 'Neues Abenteuer'}</small><small>${p.stufe === 'klein' ? 'Vorschule' : '2. Klasse'}</small></button>`; }).join('');
  for (const b of $('who').children) b.onclick = () => { cur = b.dataset.k; audio(); sfx.ok(); showMap(true); };
}
// Einstellungen je Kind mit Standardwerten
const mitHerz = (p) => p.stufe !== 'klein' || !!p.herzen;
const mitUhr = (p) => p.uhr ?? p.stufe !== 'klein';
const UHR = [0, 3, 4]; // Stationen mit Zeitmessung
const zeit = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let gehId = 0;
// Onni wandert auf der Karte von einer Station zur anderen
function wandern(von, nach, fertig) {
  const id = ++gehId, d = Math.sign(nach - von), P = []; for (let k = von; k !== nach + d; k += d) P.push(LEVELS[k].at); const dauer = Math.min(5, 2.2 * (P.length - 1)); let t0 = 0, schritt = 0;
  const tick = (ts) => { if (id !== gehId || scr !== 'map') return; t0 ||= ts + 500; const q = Math.max(0, Math.min(1, (ts - t0) / 1000 / dauer)), e = q * q * (3 - 2 * q) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(e)), f = e - i, a = P[i], b = P[i + 1], at = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; placeOnni(at, q > 0 && q < 1 ? 1 : 0, ts / 1000, b[0] < a[0] ? -1 : 1); mapTo(at);
    const n = Math.floor(e * 9); if (q > 0 && n > schritt) { schritt = n; const w = Math.atan2(b[1] - a[1], b[0] - a[0]), s = n % 2 ? 4 : -4, f2 = document.createElement('i'); f2.style.cssText = `left:${(at[0] - Math.sin(w) * s) / 13.8}%;top:${(at[1] + Math.cos(w) * s) / 9.7}%;rotate:${w}rad`; $('spur').append(f2); }
    if (q < 1) requestAnimationFrame(tick); else fertig?.(); };
  requestAnimationFrame(tick);
}
function showMap(greet, von) {
  gehId++; endTour(); $('spur').innerHTML = '';
  W = null; go('map'); const p = prof(), done = LEVELS.findIndex((_, i) => !p.lv[i]), now = done < 0 || cur === 't' ? 99 : done, hier = cur === 't' ? TP.at || 0 : done < 0 && von != null ? Math.min(6, von + 1) : Math.min(now, 6), los = von != null && von !== hier;
  $('mName').textContent = p.name; $('mHats').innerHTML = ico.hat + ico.star + starsOf(p);
  $('nodes').innerHTML = LEVELS.map((l, i) => { const r = p.lv[i]; return `<button class="node ${i > now ? 'lock' : i === hier && !los && (now < 99 || cur === 't') ? 'now' : ''}" style="left:${l.at[0] / 13.8}%;top:${l.at[1] / 9.7}%" data-i="${i}" aria-label="Level ${i + 1}: ${l.n}">${i + 1}${r ? `<div class="med">${r.m.map((m) => `<div class="${m ? '' : 'off'}">${ico.star}</div>`).join('')}</div>` : ''}<span>${i === 6 ? 'Werkstatt des<br>Weihnachtsmanns' : l.place}</span></button>`; }).join('');
  for (const b of $('nodes').children) b.onclick = () => { const i = +b.dataset.i; audio(); if (i > now) { sfx.no(); say('Hier war Onni noch nicht. Tippe auf die goldene Zahl!'); return; } sfx.tap(); intro(i); };
  sizeMap(los ? von : hier, los ? 1.7 : 1); placeOnni(LEVELS[los ? von : hier].at);
  if (los) { mapFocus = hier; wandern(von, hier, () => { if (now < 99 || cur === 't') $('nodes').children[hier]?.classList.add('now'); sfx.star(); say('Tippe auf die goldene Zahl.'); }); return; }
  if (greet && hier === 0 && (now === 0 || cur === 't')) return tour();
  if (greet) say(now === 99 ? `Hallo! Onni ist zu Hause. Du kannst jedes Level noch einmal spielen.` : `Hallo! Tippe auf die goldene Zahl.`);
}
/* Onnis Reise über alle Stationen */
const WER = ['Hier wartet Eichhörnchen Pino.', 'Hier fliegt Möwe Fiete.', 'Hier wohnt Nisse, Onnis Cousin.', 'Hier haust Troll Moki.', 'Hier steht Rentier Lumi mit dem Schlitten.', 'Hier lebt Eisbär Bo unter dem Polarlicht.', 'Hier ist die Werkstatt des Weihnachtsmanns. Das ist Onnis Zuhause!'];
let tourId = 0;
function placeOnni(at, run = 0, t = 1, face = 1) { const el = $('mOnni'); el.style.left = (at[0] / 13.8) + '%'; el.style.top = (at[1] / 9.7) + '%'; el.width = el.height = 200; const c = el.getContext('2d'); c.scale(2, 2); c.translate(50, 94); c.scale(face, 1); onni(c, { t, run, hat: prof().hat, happy: !run && tourOn }); }
let tourOn = false;
function endTour() { tourId++; tourOn = false; $('tour').hidden = true; for (const n of $('nodes').children) n.classList.remove('hier'); }
function mapTo(at) { const w = $('mapIn').offsetWidth, s = $('mapScroll'); s.scrollLeft = at[0] / 1380 * w - innerWidth / 2; s.scrollTop = at[1] / 1380 * w - innerHeight * .38; }
function tour() {
  gehId++; hush(); endTour(); const id = ++tourId; tourOn = true; $('tour').hidden = false; let i = 0, phase = 'da', t0 = performance.now(); const p0 = LEVELS.map((l) => l.at);
  const zeig = () => { const l = LEVELS[i]; $('tourT').innerHTML = `<b>${i + 1}. ${l.place}</b> ${i === 6 ? '' : l.n + '. '}${WER[i]}`; for (const n of $('nodes').children) n.classList.toggle('hier', +n.dataset.i === i); sfx.star(); say(`Station ${i + 1}, ${l.place}. ${WER[i]}`); };
  mapTo(p0[0]); placeOnni(p0[0]); zeig();
  const tick = (now) => {
    if (id !== tourId || scr !== 'map') return; requestAnimationFrame(tick); const d = (now - t0) / 1000;
    if (phase === 'da') { placeOnni(p0[i], 0, now / 1000); if (d > (i === 6 ? 3.6 : 2.4) && (!speaking || d > 8)) { if (i === 6) { fertig(); return; } phase = 'geh'; t0 = now; } }
    else { const q = Math.min(1, d / 1.3), e = q * q * (3 - 2 * q), a = p0[i], b = p0[i + 1], at = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]; placeOnni(at, 1, now / 1000, b[0] < a[0] ? -1 : 1); mapTo(at); if (q >= 1) { i++; phase = 'da'; t0 = now; zeig(); } }
  };
  const fertig = () => { endTour(); showMap(); say('Tippe auf die goldene Zahl, dann geht es los!'); };
  $('tourX').onclick = () => { hush(); sfx.tap(); fertig(); }; requestAnimationFrame(tick);
}
$('mTour').onclick = () => { audio(); tour(); };
let mapFocus = 0;
function sizeMap(f = mapFocus, nah = 1) { mapFocus = f; const w = Math.max(innerWidth, innerHeight * 1380 / 970, 860) * nah; $('mapIn').style.width = w + 'px'; const s = $('mapScroll'), a = LEVELS[f].at; s.scrollLeft = a[0] / 1380 * w - innerWidth / 2; s.scrollTop = a[1] / 1380 * w - innerHeight * .5; }
function intro(i) {
  endTour();
  const l = LEVELS[i]; card(`<canvas class="portrait"></canvas><h2>${l.n}</h2><p>${l.intro}</p>${UHR.includes(i) && mitUhr(prof()) && prof().lv[i]?.z ? `<p class="best">Bestzeit: ${zeit(prof().lv[i].z)}</p>` : ''}<div class="btns"><button data-a="x">Zurück</button><button class="round" data-a="s" aria-label="Vorlesen">${ico.say}</button><button class="red" data-a="go">Los geht’s!</button></div>`, { x: () => { hush(); closeCard(); }, s: () => say(l.intro, true), go: () => { hush(); startLevel(i); } });
  portrait($('modal').querySelector('canvas'), l.f, { mood: 0 }); say(l.intro);
}
$('mBack').innerHTML = ico.L; $('mBack').onclick = () => { hush(); showTitle(); };
$('mHats').onclick = () => { audio(); hatsCard(); };
function hatsCard() {
  const p = prof(), st = starsOf(p);
  card(`<h2>Mützen für Onni</h2><p>Sammle Sterne, dann bekommt Onni neue Mützen.</p><div class="hats">${HATS.map((h, i) => `<button data-a="h" data-i="${i}" class="${p.hat === i ? 'on' : ''}"><canvas class="${st < h.cost ? 'off' : ''}"></canvas>${st < h.cost ? `ab ${h.cost} Sternen` : h.n}</button>`).join('')}</div><div class="btns"><button class="red" data-a="x">Fertig</button></div>`, { x: () => { closeCard(); showMap(); }, h: (b) => { const i = +b.dataset.i; if (st < HATS[i].cost) { sfx.no(); say(`Dafür brauchst du ${HATS[i].cost} Sterne.`); return; } p.hat = i; save(true); sfx.gift(); hatsCard(); } });
  $('modal').querySelectorAll('.hats canvas').forEach((c, i) => portrait(c, 'onni', { hat: i }));
}
/* Eltern-PIN: hält Kinder fern, ist aber kein echter Datenschutz */
const pinHash = (p) => { let h = 7; for (const c of 'onni' + p) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
function pinCard(title, text, cb, extra = '') {
  let v = ''; const c = card(`<h2>${title}</h2><p>${text}</p><div class="pin">${'<i></i>'.repeat(4)}</div><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map((n) => (n === '' ? '<span></span>' : `<button data-a="n" data-n="${n}" ${n === 'del' ? 'aria-label="Löschen"' : ''}>${n === 'del' ? ico.L : n}</button>`)).join('')}</div><p id="msg" role="status"></p><div class="btns"><button data-a="x">Zurück</button>${extra}</div>`, {
    x: () => closeCard(), weg: () => forgot(), n: (b) => { v = b.dataset.n === 'del' ? v.slice(0, -1) : (v + b.dataset.n).slice(0, 4); const show = () => c.querySelectorAll('.pin i').forEach((e, i) => e.classList.toggle('on', i < v.length)); show(); if (v.length === 4) { const w = v; v = ''; setTimeout(() => { if (cb(w) === false) { sfx.no(); $('msg').textContent = 'Das stimmt nicht.'; show(); } }, 150); } } });
}
function setPin() { pinCard('Neue PIN', 'Wähle vier Ziffern für den Elternbereich.', (a) => pinCard('PIN wiederholen', 'Gib die vier Ziffern noch einmal ein.', (b) => { if (a !== b) return false; S.pin = pinHash(a); S.pinTs = Date.now(); save(); parentCard(); })); }
function forgot() { const a = R.int(13, 19), b = R.int(12, 18), c = R.int(21, 89), n = a * b + c; card(`<h2>PIN vergessen?</h2><p>Löse diese Aufgabe, dann kannst du eine neue PIN wählen.</p><div class="big">${a} · ${b} + ${c}</div><div class="set"><label for="weg">Ergebnis</label><input id="weg" inputmode="numeric" maxlength="4"></div><p id="msg" role="status"></p><div class="btns"><button data-a="x">Zurück</button><button class="red" data-a="ok">Prüfen</button></div>`, { x: () => closeCard(), ok: () => { if (+$('weg').value === n) setPin(); else { sfx.no(); $('msg').textContent = 'Das stimmt nicht.'; } } }); }
if (document.fullscreenEnabled) { const v = $('voll'); v.hidden = false; v.onclick = () => { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { v.hidden = true; }); }; document.addEventListener('fullscreenchange', () => { v.textContent = document.fullscreenElement ? 'Fenster' : 'Vollbild'; }); }
$('anl').onclick = () => { audio(); sfx.tap(); anleitungCard(); };
$('parents').onclick = () => { audio(); if (S.pin == null) setPin(); else pinCard('Für Eltern', 'Bitte PIN eingeben.', (v) => { if (pinHash(v) !== S.pin) return false; parentCard(); }, '<button data-a="weg">PIN vergessen</button>'); };
function startTest(stufe) { TP = fresh('Test', stufe); cur = 't'; showMap(true); }
function parentCard() {
  const tg = (on) => (on ? 'An' : 'Aus');
  card(`<h2>Für Eltern</h2><div class="set">${['a', 'b'].map((k) => { const p = S.ps[k]; return `<h3>Spielstand ${k === 'a' ? 1 : 2}</h3><label for="nm${k}">Name</label><input id="nm${k}" maxlength="14" value="${esc(p.name)}"><span>Fassung<small>Vorschule ist kürzer und spielerischer. Vorlesen und Laufen stellen sich passend ein</small></span><button data-a="stufe" data-k="${k}">${p.stufe === 'klein' ? 'Vorschule' : '2. Klasse'}</button><span>Vorlesen</span><button data-a="voice" data-k="${k}">${tg(p.voice)}</button><span>Onni läuft allein<small>Tippen heißt springen, vor Löchern wartet er</small></span><button data-a="auto" data-k="${k}">${tg(p.auto)}</button>${p.stufe === 'klein' ? `<span>Mit Herzen spielen<small>Ohne Herzen kosten Fehler nichts</small></span><button data-a="herzen" data-k="${k}">${tg(!!p.herzen)}</button>` : `<span>Wenn alle Herzen weg sind<small>Bei Brummel geht es immer mit der aktuellen Runde weiter</small></span><button data-a="regel" data-k="${k}">${p.regel === 'tor' ? 'Ab letztem Abschnitt' : 'Station von vorn'}</button>`}<span>Zeit messen<small>In den Stationen 1, 4 und 5</small></span><button data-a="uhr" data-k="${k}">${tg(mitUhr(p))}</button><span>Fortschritt löschen</span><button data-a="reset" data-k="${k}">Löschen</button>`; }).join('')}<h3>Testen</h3><span>Vorschule<small>Alle Level offen, nichts wird gespeichert</small></span><button data-a="tk">Testen</button><span>2. Klasse<small>Alle Level offen, nichts wird gespeichert</small></span><button data-a="tg">Testen</button><span>Schlussszene</span><button data-a="te">Ansehen</button><h3>Sicherheit</h3><span>Eltern-PIN</span><button data-a="pin">Ändern</button><h3>Ton</h3><span id="tonInfo">Tontest<small>Drei Töne, dann spricht Onni</small></span><button data-a="tt">Testen</button><span>Vorlesestimme<small>Anhören und auswählen</small></span><button data-a="stimme">Wählen</button></div>
  <claude-share></claude-share><div class="btns" style="margin-bottom:16px"><button class="red" data-a="x">Fertig</button></div>
  <div class="log"><h3>Was ist neu</h3>${CHANGELOG.map((v) => `<b>Version ${v[0]}, ${v[1]}</b><ul>${v[2].map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}<button data-a="copy">Changelog kopieren</button></div><p class="ver">Onnis Heimweg, Version ${VERSION}</p>`, {
    tt: async () => { audio(); const z = $('tonInfo').querySelector('small'); z.textContent = 'Startet …'; if (!await tonBereit()) { z.textContent = 'Der Ton ist blockiert. Bitte noch einmal tippen oder die Seite neu laden.'; return; } [523, 659, 784].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + i * .3; o.frequency.value = f; g.gain.setValueAtTime(.25, n); g.gain.exponentialRampToValueAtTime(.001, n + .28); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + .3); }); z.textContent = 'Der Ton läuft. Hörst du nichts, prüfe Lautstärke und verbundene Bluetooth-Geräte.'; setTimeout(() => say(PROBE, true), 1000); },
    stimme: () => { names(); voiceCard(); },
    tk: () => { names(); startTest('klein'); }, tg: () => { names(); startTest('gross'); }, te: () => { names(); TP = fresh('Test', 'klein'); cur = 't'; party(); }, pin: () => { names(); setPin(); },
    x: () => { names(); showTitle(); }, 
    stufe: (b) => { const p = S.ps[b.dataset.k]; p.stufe = p.stufe === 'klein' ? 'gross' : 'klein'; p.voice = p.auto = p.stufe === 'klein'; delete p.uhr; p.ts = Date.now(); re(); }, voice: (b) => flip(b, 'voice'), auto: (b) => flip(b, 'auto'), herzen: (b) => flip(b, 'herzen'),
    regel: (b) => { const p = S.ps[b.dataset.k]; p.regel = p.regel === 'tor' ? 'vorn' : 'tor'; p.ts = Date.now(); re(); }, uhr: (b) => { const p = S.ps[b.dataset.k]; p.uhr = !mitUhr(p); p.ts = Date.now(); re(); },
    reset: (b) => { if (b.dataset.sure) { const p = S.ps[b.dataset.k]; Object.assign(p, { lv: {}, hat: 0, skill: fresh('', p.stufe).skill, gen: p.gen + 1, ts: Date.now() }); re(); } else { b.dataset.sure = 1; b.textContent = 'Wirklich löschen?'; b.classList.add('red'); } },
    copy: (b) => { const t = 'Onnis Heimweg – Changelog\n\n' + CHANGELOG.map((v) => `Version ${v[0]} (${v[1]})\n` + v[2].map((x) => '- ' + x).join('\n')).join('\n\n'); navigator.clipboard.writeText(t).then(() => { b.textContent = 'Kopiert'; }, () => { b.textContent = 'Bitte Text markieren'; }); },
  });
  const names = () => { for (const k of ['a', 'b']) { const v = $('nm' + k)?.value.trim(); if (v && v !== S.ps[k].name) { S.ps[k].name = v; S.ps[k].ts = Date.now(); } } save(); };
  const re = () => { const y = $('modal').firstChild.scrollTop; names(); parentCard(); $('modal').firstChild.scrollTop = y; };
  const flip = (b, f) => { const p = S.ps[b.dataset.k]; p[f] = !p[f]; p.ts = Date.now(); re(); };
}

/* ===== Rätselfenster ===== */
function ask(q, cb, title) {
  let tries = 0, tipps = 0; paused = true; ptr.down = ptr.tipp = false; ptr.wisch = null; keys.L = keys.R = keys.J = false;
  const spoken = [q.say || q.q, ...(q.names || [])];
  const el = card(`${title ? `<h2>${title}</h2>` : ''}<div class="qhead"><p>${q.q}</p><button class="round" data-a="s" aria-label="Vorlesen">${ico.say}</button></div><div class="fig">${q.fig || ''}</div>${q.type ? `<div class="slots ${q.teile ? 'breit' : q.word === GOAL ? 'goldig' : ''}"></div><div class="tiles ${q.type}"></div>` : `<div class="opts">${q.opts.map((o, i) => `<button data-a="o" data-i="${i}" class="${!o.includes('<') && o.length > 8 ? 'long' : ''}" ${q.names ? `aria-label="${q.names[i]}"` : ''}>${o}</button>`).join('')}</div>`}<div class="fuss"><p id="msg" role="status"></p><button class="tippb" data-a="t">${ico.tipp}Tipp</button></div>`, { s: () => say(spoken, true), o: pick, t: () => tippen() });
  // Erst ein Hinweis, ab dem zweiten Tippen eine Hilfe zum Weiterkommen
  let hilf = () => { const f = [...el.querySelectorAll('.opts button')].filter((b) => +b.dataset.i !== q.ok && !b.disabled); if (f.length < 2) return ''; const b = R.pick(f); b.disabled = true; b.classList.add('bad'); return 'Eine falsche Antwort ist weg.'; };
  const tippen = () => { if (locked) return; tipps++; const h = tipps > 1 ? hilf() : ''; if (locked) return; msg.textContent = h || q.hint; say(h || (q.names && q.kind === 'Wörter' ? [q.hint, ...q.names] : q.hint), true); };
  const msg = $('msg'); let locked = false;
  const win = () => { if (locked) return; locked = true; sfx.ok(); const m = R.pick(['Super!', 'Richtig!', 'Klasse!', 'Genau!', 'Toll gemacht!']); msg.textContent = m; say(m); setTimeout(() => { closeCard(); paused = false; last = 0; cb(tries === 0, tipps > 0); }, prof().voice ? 1300 : 850); };
  const fail = (b) => { tries++; sfx.no(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); const m = tries > 1 || !q.hint ? `Tipp! ${q.hint}` : 'Fast! Probier es noch einmal.'; msg.textContent = m; say(m); };
  function pick(b) { if (locked) return; if (+b.dataset.i === q.ok) { b.classList.add('good'); win(); } else { b.classList.add('bad'); b.disabled = true; fail(b); } }
  if (q.type === 'build') {
    const sl = el.querySelector('.slots'), ti = el.querySelector('.tiles'); let pos = 0; const w = q.teile || [...q.word];
    let mix = R.mix(w); while (mix.join() === w.join()) mix = R.mix(w);
    sl.innerHTML = w.map((l) => `<b class="${q.vor ? 'vor' : ''}">${q.vor ? l : ''}</b>`).join(''); ti.innerHTML = mix.map((l) => `<button>${l}</button>`).join('');
    hilf = () => { if (pos >= w.length - 1) return ''; [...ti.children].find((b) => !b.disabled && b.textContent === w[pos]).onclick(); return 'Das nächste habe ich dir hingelegt.'; };
    for (const b of ti.children) b.onclick = () => { if (locked || b.disabled) return; if (b.textContent === w[pos]) { const s = sl.children[pos++]; s.textContent = b.textContent; s.className = ''; b.disabled = true; b.classList.add('used'); sfx.star(); if (pos === w.length) win(); } else fail(b); };
  }
  if (q.type === 'futter') { // so viele Bilder geben, wie das Tier möchte
    const sl = el.querySelector('.slots'), ti = el.querySelector('.tiles'); sl.innerHTML = '<canvas class="portrait"></canvas><div class="napf"></div>'; portrait(sl.firstChild, q.tier);
    let n = 0; const napf = sl.lastChild, total = q.n + R.int(2, 3); ti.innerHTML = `<button>${pic(q.was)}</button>`.repeat(total) + '<button class="red fertig">Fertig</button>';
    const zahl = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn'];
    for (const b of ti.children) b.onclick = () => { if (locked) return; if (b.classList.contains('fertig')) { if (n === q.n) win(); else { fail(b); const m = n < q.n ? `${q.tier} hat noch Hunger!` : `Ups, das sind zu viele. Nimm wieder etwas weg.`; msg.textContent = m; say(m); } return; } const on = b.classList.toggle('used'); n += on ? 1 : -1; napf.innerHTML = pic(q.was).repeat(n); sfx.star(); msg.textContent = n; say(zahl[n]); };
  }
  if (q.type === 'memo') {
    const ti = el.querySelector('.tiles'), names = R.mix([...q.paare, ...q.paare]); let open = null, busy = false, found = 0; ti.style.maxWidth = names.length > 6 ? '330px' : '246px'; ti.innerHTML = names.map(() => `<button aria-label="Verdeckte Karte"><b>?</b></button>`).join('');
    hilf = () => { if (busy || open) return ''; busy = true; const zu = [...ti.children].filter((b) => !b.classList.contains('good')); zu.forEach((b) => { b.innerHTML = pic(names[[...ti.children].indexOf(b)]); }); setTimeout(() => { zu.forEach((b) => { b.innerHTML = '<b>?</b>'; }); busy = false; }, 1800); return 'Schau schnell, gleich sind sie wieder weg!'; };
    [...ti.children].forEach((b, i) => { b.onclick = () => { if (locked || busy || b === open || b.classList.contains('good')) return; b.innerHTML = pic(names[i]); b.dataset.n = names[i]; sfx.tap(); if (!open) { open = b; return; } const a = open; open = null; if (a.dataset.n === names[i]) { a.classList.add('good'); b.classList.add('good'); sfx.star(); if (++found === q.paare.length) win(); } else { busy = true; setTimeout(() => { a.innerHTML = b.innerHTML = '<b>?</b>'; busy = false; }, 900); } }; });
  }
  if (q.type === 'sudoku') { // leeres Feld wählen, dann das passende Bild antippen
    const sl = el.querySelector('.slots'), ti = el.querySelector('.tiles'), g = q.g.slice(); let da = -1; ti.className = 'tiles wahl'; sl.className = 'slots sudoku n' + q.n; ti.insertAdjacentHTML('beforebegin', '<p class="frage">Welches Bild gehört in das rote Feld?</p>'); spoken.push('Welches Bild gehört in das rote Feld?');
    const leicht = () => { let b = null; g.forEach((v, k) => { if (v == null) { const m = moeglich(g, q.n, k).length; if (!b || m < b.m) b = { k, m }; } }); return b?.k ?? -1; };
    sl.innerHTML = g.map((v) => (v == null ? '<button aria-label="Leeres Feld"></button>' : `<b>${pic(q.bilder[v])}</b>`)).join(''); ti.innerHTML = q.bilder.map((n) => `<button aria-label="${n}">${pic(n)}</button>`).join('');
    const wahl = (k) => { da = k; const n = q.n; [...sl.children].forEach((c, i) => { c.classList.toggle('an', i === k); c.classList.toggle('linie', k >= 0 && i !== k && (i % n === k % n || Math.floor(i / n) === Math.floor(k / n))); if (g[i] == null) c.innerHTML = i === k ? '<i>?</i>' : ''; }); for (const b of ti.children) { b.disabled = false; b.classList.remove('used'); } };
    hilf = () => { if (da < 0) return ''; const m = moeglich(g, q.n, da), f = [...ti.children].filter((b, v) => v !== q.sol[da] && !b.disabled); f.sort((a, b) => m.includes([...ti.children].indexOf(a)) - m.includes([...ti.children].indexOf(b))); if (f.length < 2) return ''; f[0].disabled = true; f[0].classList.add('used'); return 'Eine falsche Antwort ist weg.'; };
    [...sl.children].forEach((c, k) => { if (g[k] == null) c.onclick = () => { if (locked || g[k] != null) return; sfx.tap(); wahl(k); }; });
    [...ti.children].forEach((b, v) => { b.onclick = () => { if (locked || da < 0) return; if (q.sol[da] !== v) { fail(b); if (tries > 1) wahl(leicht()); return; } g[da] = v; const c = sl.children[da]; c.innerHTML = pic(q.bilder[v]); msg.textContent = ''; c.classList.add('voll'); c.setAttribute('aria-label', q.bilder[v]); if (g.every((x) => x != null)) { wahl(-1); win(); } else { sfx.star(); wahl(g.findIndex((x) => x == null)); } }; });
    wahl(g.findIndex((x) => x == null));
  }
  say(spoken);
}
function askKind(kind, cb, title) { const p = prof(), sk = p.skill; ask(makeQuestion(p.stufe, kind, sk[kind]), (first, hilfe) => { sk[kind] = Math.max(0, Math.min(4, sk[kind] + (first ? (hilfe ? 0 : .5) : -.5))); save(true); cb(first); }, title); }

/* ===== Level bauen ===== */
const GY = 430;
function build(i) {
  const L = LEVELS[i], p = prof(), easy = p.stufe === 'klein', w = { i, L, easy, solids: [], stars: [], gifts: [], foes: [], gates: [], tramps: [], fx: [], t: 0, got: 0, gg: 0, wrong: 0, hearts: mitHerz(p) ? 3 : 0, hz: mitHerz(p), vorn: !easy && p.regel !== 'tor', uhr: UHR.includes(i) && mitUhr(p), zeit: 0, theme: THEMES[i], ice: L.ice, cam: 0, camY: 0 };
  if (L.game) { w.game = L.game; w.kinds = R.mix(['Rechnen', 'Wörter', 'Knobeln']); w.kn = 0; w.p = { x: 0, y: 0 }; const alt = W; W = w; GAMES[L.game].init(w); W = alt; return w; }
  let x = 0, gy = GY; const kinds = R.mix(['Rechnen', 'Wörter', 'Knobeln']); let g = 0;
  const st = (sx, sy) => w.stars.push({ x: sx, y: sy });
  if (L.fly) {
    w.len = easy ? 4900 : 5600; w.fly = { v: easy ? 185 : 235 };
    for (let k = 0; k < (easy ? 2 : 3); k++) w.gates.push({ x: 1500 + k * 1450, kind: kinds[k], fly: 1 });
    for (let sx = 600; sx < w.len - 400; sx += 62) if (!w.gates.some((q) => Math.abs(q.x - sx) < 130) && Math.floor(sx / 310) % 3) st(sx, 235 + Math.sin(sx / 260) * 120);
    for (let sx = 900, k = 0; sx < w.len - 500; sx += easy ? 560 : 390, k++) if (!w.gates.some((q) => Math.abs(q.x - sx) < 230)) w.foes.push({ k: 'wolke', x: sx, y: 235 - Math.sin(sx / 260) * 125, y0: 235 - Math.sin(sx / 260) * 125, dir: 1, a: easy ? 0 : 26, r: 26 });
    for (const [gx, gy2] of [[1130, 110], [2650, 370], [4050, 120]]) w.gifts.push({ x: gx, y: gy2 });
    w.goal = easy ? 4550 : 5250; w.p = { x: 130, y: 260, vx: 0, vy: 0, inv: 0, face: 1 }; w.check = { x: 130 }; w.nS = w.stars.length; return w;
  }
  const seg = (n) => { const l = w.solids.findLast((s) => s.k === 'g'); if (l && l.x + l.w === x && l.y === gy) l.w += n; else w.solids.push({ x, y: gy, w: n, h: 900, k: 'g' }); x += n; };
  const plat = (px, py, pw, o = {}) => { const s = { x: px, y: py, w: pw, h: 18, k: 'p', x0: px, y0: py, ...o }; w.solids.push(s); return s; };
  const pit = easy ? 82 : 108 + i * 3;
  seg(260);
  // Vorschul-Fassung: kürzer, ein Rätsel und ein Gegner weniger
  const plan = easy ? L.map.replace(/G(?=[^G]*$)/, '').replace(/E(?=[^E]*$)/, '').replace(/F(?=[^F]*$)/, '') : L.map;
  for (const c of plan) {
    const X = x;
    if (c === 'F') { seg(400); const nF = (w.nF = (w.nF || 0) + 1); if (i === 0 && nF > 2 && nF % (easy ? 3 : 2) === 0) w.foes.push({ k: w.theme.foe, x: X + 340, y: gy, a0: X + 250, a1: X + 370, dir: -1, v: easy ? 24 : 50, r: 20 }); for (let k = 0; k < 5; k++) st(X + 90 + k * 48, gy - 34); }
    if (c === 'L') { seg(400); w.solids.push({ x: X + 180, y: gy - 44, w: 62, h: 44, k: 'b' }); for (let k = 0; k < 3; k++) st(X + 166 + k * 45, gy - 128 + Math.abs(k - 1) * 22); }
    if (c === 'P') { seg(170); x += pit; seg(170); for (let k = 0; k < 3; k++) st(X + 170 + pit * (k * .5), gy - 100 + Math.abs(k - 1) * 26); }
    if (c === 'U' && gy > 290) { seg(120); gy -= 70; seg(200); st(X + 200, gy - 34); st(X + 250, gy - 34); }
    if (c === 'D' && gy < GY) { seg(120); gy += 70; seg(200); st(X + 210, gy - 34); }
    if (c === 'E') { seg(520); w.foes.push({ k: w.theme.foe, x: X + 330, y: gy, a0: X + 220, a1: X + 460, dir: -1, v: easy ? 28 : 52 + i * 4, r: 20 }); if (!easy && i > 0) w.foes.push({ k: w.theme.foe, x: X + 250, y: gy, a0: X + 220, a1: X + 460, dir: 1, v: 58 + i * 4, r: 20 }); }
    if (c === 'B') { seg(520); plat(X + 110, gy - 92, 120); const oben = plat(X + 275, gy - 176, 120); w.gifts.push({ x: X + 340, y: gy - 206, auf: i === 0 && !easy ? oben : null }); st(X + 150, gy - 122); st(X + 190, gy - 122); }
    if (c === 'M') { seg(120); const wd = easy ? 320 : 390; plat(X + 128, gy, easy ? 150 : 120, { mv: wd - (easy ? 166 : 136), sp: easy ? .75 : .95 }); x += wd; seg(140); for (let k = 0; k < 4; k++) st(X + 180 + k * (wd - 90) / 4, gy - 60); }
    if (c === 'C') { seg(120); const n = 3, pw = easy ? 92 : 76, gp = easy ? 48 : 66; for (let k = 0; k < n; k++) { plat(X + 120 + gp + k * (pw + gp), gy - (k % 2) * 24, pw, easy ? {} : { cr: 0 }); st(X + 120 + gp + k * (pw + gp) + pw / 2, gy - 54 - (k % 2) * 24); } x += n * (pw + gp) + gp; seg(140); }
    if (c === 'T') { seg(560); w.tramps.push({ x: X + 170, y: gy, t: 9 }); const hoch = plat(X + 235, gy - 215, 190); w.gifts.push({ x: X + 330, y: gy - 245, auf: i === 0 && !easy ? hoch : null }); for (let k = 0; k < 3; k++) st(X + 178, gy - 100 - k * 45); }
    if (c === 'G') { seg(440); w.gates.push({ x: X + 260, y: gy, kind: kinds[g++ % 3] }); }
    if (c === 'Z') { seg(900); w.goal = X + 300; w.gy = gy; }
    if (c === 'X') { while (gy < GY) { gy += 70; seg(160); } const A = x; seg(1500); w.arena = { x: A, on: false }; w.gy = gy; w.goal = 1e9; }
  }
  w.len = x; w.nS = w.stars.length; w.p = { x: 90, y: GY, vx: 0, vy: 0, inv: 0, face: 1, on: null, coy: 0, buf: 0, run: 0 }; w.check = { x: 90, y: GY }; w.safe = { x: 90, y: GY }; return w;
}
// 2. Klasse: ein Geschenk bringt ein verlorenes Herz zurück
function geschenkHerz(w) { if (!w.easy && w.hz && w.hearts < 3) { w.hearts++; tip('Im Geschenk war ein Herz!', 2.5); } }
const keys = { L: false, R: false, J: false };
function startLevel(i) {
  if (cur === 't') TP.at = i; W = build(i); if (W.arena) { W.p.x = W.arena.x + 150; W.p.lane = 1; W.cam = W.arena.x; } go('hud'); ptr.down = ptr.maus = false; ptr.wisch = null; ptr.tipp = false; $('touch').hidden = !!W.game; tasten(); keys.U = keys.D = false; paused = false; last = 0; keys.L = keys.R = keys.J = false; const p = prof(), au = p.auto || LEVELS[i].fly;
  if (W.game) { hud(); GAMES[W.game].start(W); return; }
  const bahn = !!W.arena; $('touch').classList.toggle('bahn', bahn); $('bJ').hidden = bahn; $('bL').innerHTML = bahn ? ico.U : ico.L; $('bR').innerHTML = bahn ? ico.D : ico.R; $('bL').setAttribute('aria-label', bahn ? 'Nach oben' : 'Nach links'); $('bR').setAttribute('aria-label', bahn ? 'Nach unten' : 'Nach rechts');
  $('bL').hidden = $('bR').hidden = !!au && !bahn; hud();
  tip(LEVELS[i].fly ? jeNach('Halten: steigen. Loslassen: sinken.', 'Leertaste halten zum Steigen, loslassen zum Sinken!') : i < 1 ? (p.auto ? jeNach('Tippe, dann springt Onni!', 'Drück die Leertaste, dann springt Onni!') : jeNach('Laufen, springen und in der Luft gedrückt halten zum Gleiten!', 'Lauf mit den Pfeiltasten und spring mit der Leertaste!')) : null);
}
// Laptop oder Touch? Startwert vom Gerät, danach zählt die zuletzt benutzte Eingabe (Surface kann beides)
let laptop = matchMedia('(hover: hover) and (pointer: fine)').matches;
const jeNach = (finger, taste) => (laptop ? taste : finger);
document.addEventListener('pointerdown', (e) => { const l = e.pointerType === 'mouse'; if (l !== laptop) { laptop = l; tasten(); } }, true);
function tasten() { $('touch').classList.toggle('aus', laptop); kreuz(); }
// Steuerkreuz im Labyrinth
function kreuz() { $('dpad').hidden = laptop || W?.game !== 'maze'; }
for (const b of document.querySelectorAll('#dpad button')) { const k = b.dataset.k; b.addEventListener('pointerdown', (e) => { e.preventDefault(); audio(); try { b.setPointerCapture(e.pointerId); } catch {} keys[k] = true; if (W) W.tgt = null; }); for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, () => { keys[k] = false; }); }
let tipT = 0; function tip(t, s = 5) { $('tip').hidden = !t; if (t) { $('tip').textContent = t; tipT = s; say(t); } }
function hud() { kreuz(); $('hStars').innerHTML = ico.star + W.got; $('hGifts').innerHTML = ico.gift + W.gg + '/3'; const fang = W.game === 'fang'; $('auftrag').hidden = !fang; if (fang) GAMES.fang.schild(W); $('hZiel').hidden = !W.ziel || fang; $('hZiel').innerHTML = W.ziel ? `<span>${{ fang: 'Fische', maze: 'Zutaten', climb: 'Höhe', slide: 'Eisfeld' }[W.game]}</span> ${W.ziel}` : ''; $('hZeit').hidden = !W.uhr; $('hZeit').textContent = zeit(W.zeit); $('hHearts').hidden = !W.hz; $('hHearts').innerHTML = ico.heart.repeat(Math.max(0, W.hearts)); }

/* ===== Ablauf im Level ===== */
const puff = (x, y, n, col, v = 160) => { for (let i = 0; i < n; i++) { const a = Math.random() * 7, s = v * (.3 + Math.random()); W.fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, l: .7 + Math.random() * .4, c: col }); } };
function hurt(dir) {
  const p = W.p; if (p.inv > 0 || W.over) return; p.inv = 1.7; sfx.hit(); puff(p.x, p.y - 30, 8, '#fff'); if (!W.fly && !W.arena) { p.vy = -380; p.kb = dir * 190; p.kbt = .3; p.on = null; }
  herzWeg(W, () => { p.bub = { to: W.check, t: 0, fx: p.x, fy: p.y }; if (W.arena?.on) { W.arena.n = 0; W.arena.balls = []; W.arena.wurf = null; W.arena.next = 2.5; p.lane = 1; } });
}
// Ein Herz weniger. Ohne Herzen: Station von vorn oder ab dem letzten Abschnitt, je nach Regel. Brummel bleibt immer bei der Runde.
function herzWeg(w, weiter) {
  if (!w.hz || w.aus) return; w.hearts--; hud(); if (w.hearts > 0) return;
  if (w.vorn && !w.arena) { w.aus = 1; paused = true; hush(); const t = 'Alle Herzen sind weg. Macht nichts, die Station beginnt noch einmal von vorn!'; card(`<canvas class="portrait"></canvas><h2>Noch einmal!</h2><p>${t}</p><div class="btns"><button data-a="map">Landkarte</button><button class="red" data-a="go">Los geht’s!</button></div>`, { map: () => { hush(); paused = false; showMap(); }, go: () => { hush(); startLevel(w.i); } }); portrait($('modal').querySelector('canvas'), 'onni', { hat: prof().hat }); say(t); return; }
  w.hearts = 3; weiter?.(); tip('Macht nichts! Du hast wieder drei Herzen. Probier es noch einmal!', 4); hud();
}
function step(dt) {
  const w = W, p = w.p; w.t += dt; if (tipT > 0 && (tipT -= dt) <= 0) $('tip').hidden = true;
  for (const f of w.fx) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 420 * dt; f.l -= dt; } w.fx = w.fx.filter((f) => f.l > 0);
  if (w.uhr && !w.over && !speaking) { const alt = Math.floor(w.zeit); w.zeit += dt; if (Math.floor(w.zeit) !== alt) $('hZeit').textContent = zeit(w.zeit); }
  if (w.game && !w.over) return GAMES[w.game].step(w, dt);
  if (w.over) { w.over.t += dt; if (!w.fly) { p.vx = 0; p.run = 0; } return; }
  p.inv = Math.max(0, p.inv - dt);
  for (const s of w.stars) if (!s.g && Math.abs(s.x - p.x - (w.fly ? 10 : 0)) < 34 && Math.abs(s.y - p.y + (w.fly ? 0 : 28)) < 44) { s.g = 1; w.got++; sfx.star(); puff(s.x, s.y, 4, '#F9C83C', 90); hud(); }
  for (const s of w.gifts) if (!s.g && (!s.auf || p.on === s.auf) && Math.abs(s.x - p.x) < 40 && Math.abs(s.y - p.y + (w.fly ? 0 : 28)) < 52) { s.g = 1; w.gg++; geschenkHerz(w); w.got += 5; sfx.gift(); puff(s.x, s.y, 16, '#4DB870'); hud(); }
  if (w.fly) return flyStep(dt);
  // Seifenblase trägt Onni zurück
  if (p.bub) { const b = p.bub; b.t += dt / 1.1; const e = Math.min(1, b.t), q = e * e * (3 - 2 * e); p.x = b.fx + (b.to.x - b.fx) * q; p.y = b.fy + (b.to.y - b.fy) * q - Math.sin(q * Math.PI) * 110; if (e >= 1) { p.bub = null; p.vx = p.vy = p.kbt = 0; p.inv = 1.4; p.y = b.to.y; } return; }
  if (w.arena) return bossStep(dt);
  for (const s of w.solids) { s.dx = 0; if (s.mv) { const nx = s.x0 + s.mv * (.5 - .5 * Math.cos(w.t * s.sp)); s.dx = nx - s.x; s.x = nx; } if (s.cr > 0) { s.cr += dt; if (s.cr > .9) s.y += 500 * dt * (s.cr - .6); if (s.cr > 3.6) { s.cr = 0; s.y = s.y0; } } }
  if (p.on) p.x += p.on.dx || 0;
  const auto = prof().auto, arena = w.arena?.on; let dir = (keys.R ? 1 : 0) - (keys.L ? 1 : 0); const sp = w.easy ? 180 : 220;
  p.halt = false;
  if (auto) { dir = arena ? 0 : 1; if (p.on && dir) { const fx = p.x + 16, below = w.solids.some((s) => fx >= s.x && fx <= s.x + s.w && s.y >= p.y - 4 && s.y < p.y + 80); if (!below) { dir = 0; p.halt = true; p.vx = 0; } } }
  if (p.kbt > 0) { p.kbt -= dt; p.vx = p.kb; } else { const acc = w.ice && p.on && !auto ? 3.2 : 14; p.vx += (dir * sp - p.vx) * Math.min(1, acc * dt); }
  if (dir) p.face = dir; p.run = Math.min(1, Math.abs(p.vx) / 120);
  p.coy = p.on ? .12 : p.coy - dt; p.buf -= dt;
  if (p.buf > 0 && p.coy > 0) { p.vy = -800; p.on = null; p.coy = p.buf = 0; sfx.jump(); if (auto) p.vx = arena ? 0 : sp; puff(p.x, p.y, 3, '#fff', 60); }
  p.glide = keys.J && p.vy > 60 && !p.on; p.vy = Math.min(p.vy + 2100 * dt, p.glide ? 105 : 900);
  // waagerecht
  let nx = p.x + p.vx * dt; nx = Math.max(20, nx);
  for (const s of w.solids) if (s.k !== 'p' && p.y > s.y + 5 && p.y - 50 < s.y + s.h) { if (p.x + 14 <= s.x + 1 && nx + 14 > s.x) { nx = s.x - 14; p.vx = Math.min(0, p.vx); } if (p.x - 14 >= s.x + s.w - 1 && nx - 14 < s.x + s.w) { nx = s.x + s.w + 14; p.vx = Math.max(0, p.vx); } }
  for (const g of w.gates) if (!g.open && nx > g.x - 44) { nx = g.x - 44; p.vx = 0; if (p.on && !g.ask) { g.ask = 1; askKind(g.kind, (first) => { g.open = 1; g.ot = w.t; if (!first) w.wrong++; w.got += 3; hud(); sfx.crack(); puff(g.x, g.y - 60, 26, '#BFEAF7', 260); w.check = { x: g.x - 50, y: g.y }; if (w.hz && w.hearts < 3) { w.hearts++; hud(); } }); } }
  if (arena) nx = Math.max(w.arena.x + 24, Math.min(w.arena.bx - 150, nx));
  p.x = nx;
  // senkrecht
  const oy = p.y; let ny = p.y + p.vy * dt, on = null;
  if (p.vy >= 0) for (const s of w.solids) if (p.x + 11 > s.x && p.x - 11 < s.x + s.w && oy <= s.y + (s.k === 'p' ? 5 : 8) && ny >= s.y - .5 && !(s.cr > .9)) { if (!on || s.y < on.y) on = s; }
  if (on) { ny = on.y; if (p.vy > 500) puff(p.x, ny, 4, '#fff', 70); p.vy = 0; if (on.cr === 0) on.cr = .001; if (on.k === 'g' && p.x > on.x + 34 && p.x < on.x + on.w - 34) w.safe = { x: p.x, y: ny }; }
  p.on = on; p.y = ny;
  for (const r of w.tramps) { r.t += dt; if (p.on && Math.abs(p.x - r.x) < 26 && Math.abs(p.y - r.y) < 4) { p.vy = -1130; p.on = null; p.coy = 0; r.t = 0; sfx.boing(); } }
  if (p.y > w.solids[0].y + 240) { sfx.fall(); herzWeg(w, () => { w.safe = w.check; }); p.bub = { to: { ...w.safe }, t: 0, fx: p.x, fy: p.y }; return; }
  for (const f of w.foes) { if (f.dead) { f.dead += dt; continue; } f.x += f.dir * f.v * dt; if (f.x < f.a0) f.dir = 1; if (f.x > f.a1) f.dir = -1; const dx = p.x - f.x; if (Math.abs(dx) < 31 && p.y > f.y - 38 && p.y < f.y + 12) { if (p.vy > 60 && p.y < f.y - 8) { f.dead = .01; p.vy = -560; sfx.boing(); w.got += 2; hud(); puff(f.x, f.y - 20, 12, '#F9C83C'); } else hurt(Math.sign(dx) || -1); } }
  if (p.x > w.goal && p.on) finish();
}
function flyStep(dt) {
  const w = W, p = w.p, g = w.gates.find((g) => !g.open && p.x > g.x - 190); p.run = 0;
  if (p.bub) { p.bub = null; const to = w.check.x; p.x = to; p.y = 240; p.vy = 0; p.inv = 2.5; }
  if (g) { if (!g.ask) { g.ask = 1; askKind(g.kind, (first) => { g.open = 1; g.ot = w.t; if (!first) w.wrong++; w.got += 3; hud(); sfx.ok(); puff(g.x, 240, 40, '#F9C83C', 300); w.check = { x: g.x - 60 }; if (w.hz && w.hearts < 3) { w.hearts++; hud(); } }); } return; }
  p.x += w.fly.v * dt; p.vy += ((keys.J ? -210 : 190) - p.vy) * Math.min(1, 5 * dt); p.y += p.vy * dt; if (p.y < 60) p.y = 60; if (p.y > 392) p.y = 392;
  if (Math.random() < .5) w.fx.push({ x: p.x - 50, y: p.y, vx: -60, vy: -40, l: .7, c: ['#F9C83C', '#fff'][w.fx.length % 2] });
  for (const f of w.foes) { f.y = f.y0 + Math.sin(w.t * 1.6 + f.x) * f.a; if (Math.hypot(f.x - p.x - 20, f.y - p.y) < 50) hurt(-1); }
  if (p.x > w.goal) finish();
}
// Station 7: drei Schneewege (2. Klasse: vier) übereinander. Brummel rollt den Ball auf einen Weg, hebt ihn hoch und wirft.
const BAHN3 = [-62, 2, 66], BAHN4 = [-88, -37, 14, 65], MITTE = 2;
const bahnen = () => (W?.easy ? BAHN3 : BAHN4);
const bahnY = (l) => W.gy + bahnen()[l];
// Kann Onni noch auf eine freie Bahn, ohne eine gefährliche zu kreuzen?
const ausweg = (voll, neu, da) => { const g = new Set([...voll, neu]), n = bahnen().length; return !g.has(da) || (da > 0 && !g.has(da - 1)) || (da < n - 1 && !g.has(da + 1)); };
// Bahnen, auf denen gleich ein Ball kommt oder noch einer auf Onni zurollt
const gefahr = (a, ab) => new Set([...(a.wurf && a.wurf.t > a.wurf.roll * ab ? [a.wurf.lane] : []), ...(a.balls || []).filter((b) => b.x > W.p.x - 40).map((b) => b.lane)]);
function bahnWechsel(d) { const p = W?.p; if (!W?.arena?.on || W.over || paused || p.bub) return; const l = Math.max(0, Math.min(bahnen().length - 1, p.lane + d)); if (l !== p.lane) { p.lane = l; sfx.jump(); } }
function bossStep(dt) {
  const w = W, a = w.arena, p = w.p;
  p.on = true; p.vx = p.vy = 0; p.face = 1; p.x = a.x + 150;
  const ziel = bahnY(p.lane), weg = ziel - p.y; p.y += Math.sign(weg) * Math.min(Math.abs(weg), 420 * dt); p.run = Math.abs(weg) > 2 ? 1 : 0;
  if (!a.on) { a.on = true; a.bx = a.x + Math.min(VW - 120, 760); a.round = 0; a.n = 0; a.balls = []; a.wurf = null; a.next = 3.5; w.check = { x: a.x + 150, y: bahnY(1) }; w.safe = { ...w.check }; tip(jeNach('Brummel rollt Schneebälle und wirft sie. Tippe nach oben oder unten!', 'Brummel rollt Schneebälle und wirft sie. Weich mit den Pfeiltasten nach oben oder unten aus!'), 5); return; }
  for (const b of a.balls) {
    b.r += dt;
    if (b.flug < 1) { b.flug = Math.min(1, b.flug + dt / .6); const q = b.flug; b.x = b.x0 + (b.x1 - b.x0) * q; b.y = b.y0 + (bahnY(b.lane) - 20 - b.y0) * q - Math.sin(q * Math.PI) * 60; if (q === 1) { puff(b.x, b.y + 18, 6, '#fff', 90); tone(90, 0, .12, .1, 'sine', 50); } }
    else b.x -= b.v * dt;
    if (b.flug > .8 && Math.abs(b.x - p.x) < 32 && Math.abs(b.y - (p.y - 20)) < 34) hurt(-1);
  }
  a.balls = a.balls.filter((b) => b.x > a.x - 60);
  const need = w.easy ? 3 : 5 + a.round * 2;
  const u = a.wurf;
  if (u) { // rollen, hochheben, werfen
    u.t += dt; const hand = a.bx - 100;
    if (u.t < u.roll) { const q = u.t / u.roll; u.r = 7 + 15 * q; u.x = hand - Math.sin(q * Math.PI * 3) * 34; u.y = w.gy + (bahnen()[u.lane] - MITTE) * Math.min(1, q * 1.5) + MITTE - u.r; u.dreh += dt * 9 * Math.cos(q * Math.PI * 3); }
    else { const q = Math.min(1, (u.t - u.roll) / (w.easy ? .45 : .32)); u.hoch = q; u.r = 22; u.x = hand + 40 * q; u.y = bahnY(u.lane) - 22 + (w.gy - 190 - bahnY(u.lane) + 22) * q;
      if (q >= 1) { a.n++; a.throw = w.t; a.balls.push({ x: u.x, y: u.y, x0: u.x, y0: u.y, x1: a.bx - 190, lane: u.lane, flug: 0, r: 0, v: w.easy ? 235 + a.round * 25 : 390 + a.round * 80 }); tone(140, 0, .2, .1, 'sine', 80); a.wurf = null; a.next = w.easy ? .95 - a.round * .1 : .35 - a.round * .12; } }
  }
  else if (a.n < need) { if ((a.next -= dt) < 0) { const n = bahnen().length, voll = gefahr(a, 0); let lane = Math.random() < (w.easy ? .55 : .7) ? p.lane : R.int(0, n - 1); if (!ausweg(voll, lane, p.lane)) lane = R.mix([...Array(n).keys()]).find((l) => ausweg(voll, l, p.lane)) ?? lane; a.wurf = { t: 0, lane, roll: w.easy ? 1.4 - a.round * .1 : .8 - a.round * .14, r: 7, x: a.bx - 100, y: bahnY(1), dreh: 0, hoch: 0 }; } }
  else if (!a.balls.length && !a.ask && p.on) { a.ask = 1; const T = ['Brummel fragt dich etwas', 'Brummel wird neugierig', 'Brummel muss fast lachen'][a.round]; askKind(['Rechnen', 'Knobeln', 'Wörter'][a.round], (first) => { a.ask = 0; if (!first) w.wrong++; a.round++; a.n = 0; a.wurf = null; a.next = 1.8; w.got += 8; w.gg++; sfx.gift(); if (w.hz) w.hearts = 3; hud(); puff(a.bx, w.gy - 100, 40, '#FFB37A', 300); if (a.round === 3) finish(); else tip(['', 'Ihm wird schon wärmer!', 'Gleich lacht er!'][a.round], 2.5); }, T); }
}
function finish() {
  const w = W, p = prof(), i = w.i; if (w.over) return; w.over = { t: 0 }; keys.J = false; sfx.win(); w.game ? puff(VW / 2, VH / 3, 60, '#F9C83C', 380) : puff(w.p.x, w.p.y - 60, 50, '#F9C83C', 380); keys.L = keys.R = false;
  const m = [1, w.gg === 3 ? 1 : 0, w.wrong === 0 ? 1 : 0], old = p.lv[i] || { m: [0, 0, 0], stars: 0 }; p.lv[i] = { m: m.map((v, j) => (v || old.m[j] ? 1 : 0)), stars: Math.max(old.stars, w.got) }; const rekord = w.uhr && (!old.z || w.zeit < old.z); if (old.z || rekord) p.lv[i].z = rekord ? Math.max(.1, Math.round(w.zeit * 10) / 10) : old.z; save(true);
  setTimeout(() => { if (W !== w) return; const l = LEVELS[i]; if (rekord) for (const [x, col] of [[.2, '#F9C83C'], [.5, '#E5484D'], [.8, '#7fd6a0']]) puff((w.fly || !w.game ? w.cam : 0) + VW * x, VH * .25, 26, col, 340);
    card(`<canvas class="portrait"></canvas><h2>Geschafft!</h2><p>${l.out}</p><div class="slots goldig">${[...GOAL].map((c, k) => `<b class="${k === i ? 'neu' : ''}">${p.lv[k] ? c : ''}</b>`).join('')}</div>${w.uhr ? `<p class="best">Deine Zeit: ${zeit(w.zeit)} ${rekord ? '<b>Neue Bestzeit!</b>' : `<span>Bestzeit: ${zeit(old.z)}</span>`}</p>` : ''}<div class="meds">${['Angekommen', 'Alle 3 Geschenke', 'Rätsel sofort gelöst'].map((t, j) => `<div class="${m[j] ? '' : 'off'}">${medal(j)}${t}</div>`).join('')}</div><div class="btns"><button data-a="re">Nochmal</button><button class="round" data-a="s" aria-label="Vorlesen">${ico.say}</button><button class="red" data-a="go">Weiter</button></div>`, { re: () => { hush(); startLevel(i); }, s: () => say(l.out, true), go: () => { hush(); if (cur === 't') TP.at = Math.min(6, i + 1); i === 6 ? lastDoor() : showMap(false, i); } });
    portrait($('modal').querySelector('canvas'), l.f); say(rekord ? [l.out, 'Neue Bestzeit!'] : l.out); }, 1700);
}
function lastDoor() { const p = prof(); ask({ q: 'Die Tür zur Werkstatt des Weihnachtsmanns öffnet sich mit einem Zauberwort. Lege die goldenen Buchstaben!', type: 'build', word: GOAL, vor: p.stufe === 'klein', hint: 'So nennt man Leute, die zusammenhalten.' }, () => party(), 'Das Zauberwort'); }
function party() {
  W = { party: 1, t: 0, i: 6, fx: [] }; $('hud').hidden = true; $('title').hidden = $('map').hidden = true; closeCard(); scr = 'party'; paused = false; sfx.win(); const p = prof(), all = LEVELS.reduce((s, _, i) => s + (p.lv[i]?.m.reduce((a, b) => a + b, 0) || 0), 0);
  say(`Freunde! Das ist das Zauberwort. Danke! Onni ist endlich zu Hause in der Werkstatt des Weihnachtsmanns.`);
  setTimeout(() => { if (scr !== 'party') return; card(`<div class="urk"><h2>Urkunde</h2><p><b style="font-size:1.5em">${esc(p.name)}</b></p><p>hat Wichtel Onni sicher vom Taunus bis zur Werkstatt des Weihnachtsmanns am Nordpol gebracht und sogar den Eisriesen Brummel zum Lachen gebracht.</p><p>${starsOf(p)} Sterne und ${all} von 21 Medaillen</p></div><div class="btns"><button data-a="see">Fest anschauen</button><button class="red" data-a="go">Zur Landkarte</button></div>`, { see: () => { closeCard(); setTimeout(() => { if (scr === 'party') cv.onclick = () => { cv.onclick = null; showMap(); }; }, 300); }, go: () => showMap() }); }, 9000);
}
// Musik und Geräusche: Schalter oben im Spiel und auf der Karte
const NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linecap="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>';
const LAUT = '<svg viewBox="0 0 24 24" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>';
// Eine Ton-Taste oben, sie öffnet die Auswahl für Musik und Geräusche. Im Level ruht das Spiel solange.
let tonPause = false;
function tonKnoepfe() {
  const strich = '<path d="M3 3l18 18" stroke="#C8302C" stroke-width="3"/>', aus = !S.music && !S.sound;
  for (const b of document.querySelectorAll('.tonT')) { b.innerHTML = LAUT + (aus ? strich : '') + '</svg>'; b.classList.toggle('stumm', aus); b.onclick = () => { audio(); sfx.tap(); b.blur(); tonAuf(b); }; }
  for (const [feld, bild, name] of [['music', NOTE, 'Musik'], ['sound', LAUT, 'Geräusche']]) { const b = $('tonwahl').querySelector(`[data-t="${feld}"]`); b.innerHTML = `${bild}${S[feld] ? '' : strich}</svg><span>${name} ${S[feld] ? 'an' : 'aus'}</span>`; b.classList.toggle('stumm', !S[feld]); b.setAttribute('aria-pressed', String(!!S[feld])); b.onclick = () => { audio(); S[feld] = !S[feld]; save(); sfx.tap(); tonKnoepfe(); }; }
}
function tonAuf(knopf) {
  const t = $('tonwahl'), r = knopf.getBoundingClientRect(), box = t.querySelector('.box');
  tonPause = scr === 'hud' && !paused && $('modal').hidden && !!W && !W.over; if (tonPause) { paused = true; keys.L = keys.R = keys.J = false; }
  t.hidden = false; box.style.top = `${r.bottom + 8}px`; box.style.right = `${Math.max(8, innerWidth - r.right)}px`;
}
function tonZu() { if ($('tonwahl').hidden) return; $('tonwahl').hidden = true; if (tonPause) { tonPause = false; paused = false; last = 0; } }
$('tonwahl').addEventListener('click', (e) => { if (e.target === $('tonwahl') || e.target.closest('[data-t="zu"]')) tonZu(); });
tonKnoepfe();
$('pause').innerHTML = ico.pause; $('pause').onclick = () => { if (!$('modal').hidden || W?.over) return; paused = true; card(`<h2>Pause</h2><div class="btns"><button data-a="map">Landkarte</button><button data-a="re">Von vorn</button>${cur === 't' ? '<button data-a="skip">Level überspringen</button>' : ''}<button class="red" data-a="go">Weiter</button></div>`, { skip: () => { closeCard(); paused = false; last = 0; if (W.game) { finish(); return; } if (W.arena) { W.arena.on = true; W.arena.bx ??= W.arena.x + Math.min(VW - 120, 760); W.p.x = W.arena.x + 150; W.p.y = W.gy; } else if (W.goal) { W.p.x = W.goal; if (!W.fly) W.p.y = W.gy; } finish(); }, map: () => { paused = false; showMap(); }, re: () => startLevel(W.i), go: () => { closeCard(); paused = false; last = 0; } }); };

/* ===== Steuerung ===== */
const press = () => { audio(); if (W?.arena) return bahnWechsel(-1); if (W?.p) W.p.buf = .16; keys.J = true; };
$('bL').innerHTML = ico.L; $('bR').innerHTML = ico.R; $('bJ').innerHTML = ico.U;
for (const [id, k] of [['bL', 'L'], ['bR', 'R'], ['bJ', 'J']]) { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); k === 'J' ? press() : (audio(), W?.arena ? bahnWechsel(k === 'L' ? -1 : 1) : (keys[k] = true)); }); for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, () => { keys[k] = false; }); }
const cv = $('cv'), cx = cv.getContext('2d');
const zeig = (e) => { const r = cv.getBoundingClientRect(); ptr.x = (e.clientX - r.left) * VW / r.width; ptr.y = (e.clientY - r.top) * VH / r.height; };
cv.addEventListener('pointerdown', (e) => { e.preventDefault(); if (scr !== 'hud') return; if (W?.game) { audio(); zeig(e); if (tipT > 0 && tipT < 3.8) { tipT = 0; $('tip').hidden = true; } ptr.down = true; ptr.sx = ptr.x; ptr.sy = ptr.y; ptr.gew = false; try { cv.setPointerCapture(e.pointerId); } catch {} } else if (W?.arena) { audio(); zeig(e); bahnWechsel(ptr.y < yo + W.p.y - 30 ? -1 : 1); } else press(); });
cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && scr === 'hud' && (W?.game === 'fang' || W?.game === 'climb')) { zeig(e); ptr.maus = true; } if (!ptr.down) return; zeig(e); const dx = ptr.x - ptr.sx, dy = ptr.y - ptr.sy; if (!ptr.gew && Math.hypot(dx, dy) > 26 / sc) { ptr.gew = true; ptr.wisch = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : dy > 0 ? 'D' : 'U'; } });
for (const ev of ['pointerup', 'pointercancel']) cv.addEventListener(ev, () => { keys.J = false; if (ptr.down && !ptr.gew && ev === 'pointerup') ptr.tipp = true; ptr.down = false; });
document.addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
const KM = { ArrowLeft: 'L', a: 'L', ArrowRight: 'R', d: 'R', ' ': 'J', ArrowUp: 'J', w: 'J', ArrowDown: 'D', s: 'D' };
// Tasten in Fenstern: 1 bis 9 wählt eine Antwort, Eingabe drückt den roten Knopf, Esc ist Pause
addEventListener('keydown', (e) => {
  if (!$('tonwahl').hidden) { if (e.key === 'Escape') { e.preventDefault(); tonZu(); } return; }
  if (e.target.matches?.('input')) return; if (!laptop) { laptop = true; tasten(); } const M = $('modal');
  if (e.key === 'Escape') { e.preventDefault(); if (scr === 'hud') M.hidden ? $('pause').click() : M.querySelector('h2')?.textContent === 'Pause' && M.querySelector('.red')?.click(); return; }
  if (e.repeat) return;
  if (!M.hidden) { if (/^[1-9]$/.test(e.key)) { const pad = M.querySelector(`[data-n="${e.key}"]`); (pad || M.querySelectorAll('.opts button, .tiles button')[e.key - 1])?.click(); } else if (M.querySelector('.pad') && (e.key === '0' || e.key === 'Backspace')) M.querySelector(`[data-n="${e.key === '0' ? 0 : 'del'}"]`).click(); else if (M.querySelector('.tiles.build') && e.key.length === 1) [...M.querySelectorAll('.tiles button:not(:disabled)')].find((b) => b.textContent === e.key.toUpperCase())?.click(); else if (e.key === 'Enter' && !e.target.closest?.('button')) M.querySelector('.btns .red, .fertig')?.click(); return; }
  if (e.key === 'Enter' && !e.target.closest?.('button')) { if (scr === 'map') (tourOn ? $('tourX') : document.querySelector('.node.now'))?.click(); }
});
addEventListener('keydown', (e) => { if (scr !== 'hud' || !$('modal').hidden || !KM[e.key]) return; e.preventDefault(); ptr.maus = false; if (W?.arena && (KM[e.key] === 'J' || KM[e.key] === 'D')) { audio(); if (!e.repeat) bahnWechsel(KM[e.key] === 'J' ? -1 : 1); } else if (KM[e.key] === 'J' && W?.game) keys.U = true; else if (KM[e.key] === 'J') { if (!e.repeat) press(); } else keys[KM[e.key]] = true; });
addEventListener('keyup', (e) => { if (KM[e.key]) { keys[KM[e.key]] = false; if (KM[e.key] === 'J') keys.U = false; } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); keys.L = keys.R = keys.J = false; still?.pause(); ac?.suspend?.(); } else { ac?.resume?.().catch(() => {}); last = 0; } });

/* ===== Zeichnen ===== */
let VW = 960, VH = 540, sc = 1, yo = 0, dpr = 1;
function resize() { const w = innerWidth, h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); cv.width = w * dpr; cv.height = h * dpr; sc = Math.min(h / 540, w / 560); VW = w / sc; VH = h / sc; yo = (VH - 540) * .55; if (scr === 'map') sizeMap(); }
addEventListener('resize', resize);
// iPad/iPhone melden nach dem Drehen manchmal erst die alten Maße
addEventListener('orientationchange', () => { for (const t of [100, 350, 800]) setTimeout(resize, t); });
window.visualViewport?.addEventListener('resize', resize);
new ResizeObserver(() => resize()).observe(cv);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const flakes = Array.from({ length: calm ? 0 : 60 }, (_, i) => ({ x: hash(i) * 2000, y: hash(i * 3) * 1000, r: 1.4 + hash(i * 7) * 2.6, v: 24 + hash(i * 5) * 40 }));
function backdrop(ti, cam, t) {
  const c = cx, T = THEMES[ti]; const g = c.createLinearGradient(0, 0, 0, yo + 420); T.sky.forEach((s, i) => g.addColorStop(i / 2, s)); c.fillStyle = g; c.fillRect(0, 0, VW, VH);
  if (T.stars) for (let i = 0; i < 70; i++) { c.globalAlpha = .4 + .5 * Math.abs(Math.sin(t * .8 + i)); dot(c, hash(i + 5) * VW, hash(i * 2 + 9) * (yo + 280), .8 + hash(i) * 1.5, '#fff'); } c.globalAlpha = 1;
  if (T.moon) { const x = VW * .78, y = yo * .5 + 95; c.globalAlpha = .16; dot(c, x, y, 74, '#FFF3C4'); dot(c, x, y, 58, '#FFF3C4'); c.globalAlpha = 1; dot(c, x, y, 42, '#FFF3C4'); c.globalAlpha = .5; dot(c, x - 12, y - 8, 8, '#EFD98F'); dot(c, x + 13, y + 12, 6, '#EFD98F'); dot(c, x + 10, y - 16, 4, '#EFD98F'); c.globalAlpha = 1; }
  if (T.aurora) for (let k = 0; k < 3; k++) { const col = ['111,230,170', '80,200,230', '190,130,235'][k], a = c.createLinearGradient(0, yo * .4 + 20 + k * 26, 0, yo * .4 + 250 + k * 26); a.addColorStop(0, `rgba(${col},0)`); a.addColorStop(.55, `rgba(${col},.42)`); a.addColorStop(1, `rgba(${col},0)`); c.fillStyle = a; c.beginPath(); const y = (x) => yo * .4 + 90 + k * 26 + Math.sin(x / 170 + t * .35 + k * 2) * 34 + Math.sin(x / 60 + t * .5) * 7; c.moveTo(-10, y(-10) - 80); for (let x = 0; x <= VW + 30; x += 30) c.lineTo(x, y(x) - 80); for (let x = VW + 30; x >= -30; x -= 30) c.lineTo(x, y(x) + 90); c.fill(); }
  for (let l = 0; l < 3; l++) { const im = layer(ti, l, sc * dpr), par = [.12, .3, .55][l]; let x = -((cam * par) % TW); while (x > 0) x -= TW; for (; x < VW; x += TW) c.drawImage(im, x, yo, TW + 1, 540); }
  c.fillStyle = T.hills[2]; c.fillRect(0, yo + 539, VW, VH);
}
function groundBlock(s, T, ice) {
  const c = cx, bot = 2000; c.beginPath(); c.roundRect(s.x, s.y, s.w, bot, 12); c.fillStyle = T.earth; c.fill();
  c.save(); c.clip(); c.fillStyle = '#0000001c'; const a = Math.max(s.x, W ? W.cam - 60 : 0), b = Math.min(s.x + s.w, (W ? W.cam : 0) + VW + 60); for (let x = Math.floor(a / 74) * 74; x < b; x += 74) { const r = hash(x + s.y); c.beginPath(); c.ellipse(x + r * 40, s.y + 64 + r * 90, 16 + r * 12, 9 + r * 6, r, 0, 7); c.fill(); if (r > .5) { c.beginPath(); c.ellipse(x + 30 - r * 20, s.y + 190 + r * 60, 20, 11, 0, 0, 7); c.fill(); } }
  c.beginPath(); c.moveTo(a - 5, s.y - 3); c.lineTo(b + 5, s.y - 3); let x = Math.ceil(b / 37) * 37; c.lineTo(x, s.y + 24); for (; x > a - 37; x -= 37) c.quadraticCurveTo(x - 18, s.y + 24 + hash(x) * 22, x - 37, s.y + 20); c.fillStyle = ice ? '#BDEBF7' : T.snow; c.fill(); if (ice) { c.fillStyle = '#fff'; c.fillRect(a, s.y, b - a, 6); }
  c.restore(); c.strokeStyle = OL; c.lineWidth = 2.6; c.beginPath(); c.roundRect(s.x, s.y, s.w, bot, 12); c.stroke();
}
function snowfall(t, cam) { const T = W ? THEMES[W.i] : THEMES[0]; cx.fillStyle = T.deco === 'meer' ? '#ffffffa0' : '#ffffffe0'; for (const f of flakes) { const x = (((f.x + Math.sin(t + f.r * 9) * 22 - cam * .7 - t * 14) % (VW + 20)) + VW + 20) % (VW + 20) - 10, y = (f.y + t * f.v) % (VH + 20) - 10; cx.beginPath(); cx.arc(x, y, f.r, 0, 7); cx.fill(); } }
function drawGate(g) {
  const c = cx, op = g.open ? Math.min(1, (W.t - g.ot) * 2) : 0; c.save(); c.translate(g.x, g.fly ? 240 : g.y);
  if (g.fly) { c.rotate(W.t * .4); for (let i = 0; i < 10; i++) { c.save(); c.rotate(i * .628); c.translate(0, -(110 + op * 60)); star(c, 15 * (1 - op * .3), g.open ? '#7fd6a0' : '#F9C83C'); c.restore(); } c.restore(); return; }
  c.globalAlpha = 1 - op * .999; if (op < 1) { shape(c, 'M-30 0C-34 -60 -36 -130 -24 -150L-12 -138L-2 -166L10 -140L24 -152C34 -120 34 -50 30 0Z', '#BFEAF7', 3); shape(c, 'M-18 -10C-22 -60 -20 -100 -14 -122M4 -20C8 -60 6 -90 2 -120', null, 0); c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round'; c.stroke(new Path2D('M-18 -16C-22 -60 -20 -100 -15 -118')); el(c, 2, -78, 21, 21, '#F2B632', 2.6); c.fillStyle = OL; c.font = '900 30px Nunito,sans-serif'; c.textAlign = 'center'; c.fillText('?', 2, -67); }
  c.globalAlpha = 1; for (const k of [-46, 46]) { shape(c, `M${k} 0V-58`, null, 5); c.globalAlpha = g.open ? .35 : .15; dot(c, k, -68, 26, '#FFD978'); c.globalAlpha = 1; c.beginPath(); c.roundRect(k - 9, -80, 18, 24, 4); c.fillStyle = g.open ? '#FFD35A' : '#8894a0'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); } c.restore();
}
function drawWorld() {
  if (W.game) return GAMES[W.game].draw(W, cx);
  const w = W, p = w.p, c = cx, T = w.theme; const lead = VW * (w.fly ? .24 : .34);
  let tx = p.x - lead + (w.fly ? 0 : p.face * 30); if (w.arena?.on) tx = w.arena.x; tx = Math.max(0, Math.min(tx, w.len - VW)); w.cam += (tx - w.cam) * (w.fly ? 1 : .1); const ty = w.fly ? 0 : Math.min(0, p.y - 240 + yo * .4); w.camY += (ty - w.camY) * .1; if (Math.abs(tx - w.cam) > 1400) w.cam = tx;
  backdrop(w.i, w.cam, w.t);
  if (T.water && !w.fly) { c.fillStyle = T.water; c.beginPath(); c.moveTo(0, VH); c.lineTo(0, yo + 498); for (let x = 0; x <= VW + 20; x += 20) c.lineTo(x, yo + 498 - w.camY * .6 + Math.sin((x + w.cam) / 34 + w.t * 2) * 5); c.lineTo(VW + 20, VH); c.fill(); }
  c.save(); c.translate(-w.cam, yo - w.camY); const vis = (x, r = 80) => x > w.cam - r && x < w.cam + VW + r;
  if (w.fly) { if (vis(w.goal + 150, 500)) groundBlock({ x: w.goal - 40, y: 440, w: 900 }, T); }
  for (const s of w.solids) { if (s.x > w.cam + VW + 20 || s.x + s.w < w.cam - 20) continue; if (s.k === 'g') groundBlock(s, T, w.ice); else if (s.k === 'b') { c.beginPath(); c.roundRect(s.x, s.y, s.w, s.h + 6, [22, 22, 4, 4]); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); shape(c, `M${s.x + 14} ${s.y + 26}q14 9 32 2`, null, 0); c.strokeStyle = '#b9cbe0'; c.lineWidth = 4; c.stroke(new Path2D(`M${s.x + 14} ${s.y + 28}q16 9 34 1`)); }
    else { const sh = s.cr > .2 && s.cr < .9 ? Math.sin(w.t * 60) * 2 : 0; c.beginPath(); c.roundRect(s.x + sh, s.y, s.w, 20, 9); c.fillStyle = w.ice ? '#8fd6ea' : '#A8693F'; c.fill(); c.save(); c.clip(); c.fillStyle = '#0002'; for (let x = 24; x < s.w; x += 32) c.fillRect(s.x + x + sh, s.y, 3, 20); c.fillStyle = w.i === 1 ? '#F7ECCB' : '#fff'; c.fillRect(s.x, s.y, s.w, 6); c.restore(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); } }
  for (const r of w.tramps) if (vis(r.x)) { const q = r.t < .5 ? Math.sin(r.t * 20) * 6 * (1 - r.t * 2) : 0; shape(c, `M${r.x - 22} ${r.y}l6 -10M${r.x + 22} ${r.y}l-6 -10`, null, 4); el(c, r.x, r.y - 11 + q, 30, 10, '#C8302C', 2.6); for (const k of [-14, 2, 16]) dot(c, r.x + k, r.y - 13 + q, 3, '#fff'); }
  for (const g of w.gates) if (vis(g.x, 160)) drawGate(g);
  for (const s of w.stars) if (!s.g && vis(s.x)) { c.save(); c.translate(s.x, s.y + Math.sin(w.t * 3 + s.x) * 3); c.rotate(Math.sin(w.t * 2 + s.x) * .15); star(c, 12.5); c.restore(); }
  for (const s of w.gifts) if (!s.g && vis(s.x)) { c.save(); c.translate(s.x, s.y + Math.sin(w.t * 2.4) * 4); c.globalAlpha = .3; dot(c, 0, 0, 30, '#FFE9A0'); c.globalAlpha = 1; gift(c); c.restore(); }
  for (const f of w.foes) if (vis(f.x) && !(f.dead > .5)) { c.save(); c.translate(f.x, f.y); if (f.dead) { c.globalAlpha = 1 - f.dead * 2; c.scale(1 + f.dead, 1 - f.dead * 1.6); } foe(c, f.k, w.t, f.dir); c.restore(); }
  if (w.goal < 1e8 && vis(w.goal + 90, 220)) { c.save(); c.translate(w.goal + 95, w.fly ? 440 : w.gy); const j = w.over ? Math.abs(Math.sin(w.t * 6)) * 12 : 0; if (w.L.f !== 'Lumi') { c.translate(0, -j); c.scale(-1.15, 1.15); FR[w.L.f](c, w.t); } else { shape(c, 'M0 0V-70', null, 6); c.beginPath(); c.roundRect(-40, -96, 80, 34, 6); c.fillStyle = '#C8302C'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); c.fillStyle = '#fff'; c.font = '900 20px Nunito,sans-serif'; c.textAlign = 'center'; c.fillText('Ziel', 0, -72); } c.restore(); }
  let vorne = [];
  if (w.arena) { const a = w.arena, bx = a.bx || a.x + Math.min(VW - 120, 760);
    c.fillStyle = '#e4eefa'; c.fillRect(a.x - 300, w.gy - (w.easy ? 96 : 118), w.len - a.x + 600, VH); const BN = bahnen(), bh = w.easy ? 48 : 45;
    BN.forEach((o, l) => { c.fillStyle = l % 2 ? '#c7daf0' : '#dbe8f7'; c.beginPath(); c.roundRect(a.x - 300, w.gy + o - bh / 2, w.len - a.x + 600, bh, 22); c.fill(); });
    const u = a.wurf, schnee = (x, y, r, dreh) => { c.save(); c.translate(x, y); c.scale(r / 20, r / 20); foe(c, 'ball', dreh, -1); c.restore(); };
    if (w.easy) { if (!w.over) for (const l of gefahr(a, .3)) { c.globalAlpha = .75; c.fillStyle = '#F9C83C'; c.beginPath(); c.roundRect(a.x + 60, w.gy + BN[l] - 22, bx - a.x - 170, 44, 21); c.fill(); c.globalAlpha = 1; } }
    else if (u && u.t > u.roll * .4) { c.globalAlpha = .35 + .2 * Math.sin(w.t * 12); c.fillStyle = '#F9C83C'; c.beginPath(); c.roundRect(a.x + 90, w.gy + BN[u.lane] - 20, bx - a.x - 200, 40, 20); c.fill(); c.globalAlpha = 1; }
    if (vis(bx, 260)) { c.save(); c.translate(bx, w.gy + MITTE); const m = w.over ? 3 : a.round || 0; if (a.throw && w.t - a.throw < .3) c.translate(-14, 0); if (u?.hoch) c.translate(10 * u.hoch, -8 * u.hoch); if (w.over) c.translate(0, -Math.abs(Math.sin(w.t * 5)) * 14); const bs = VW < 700 ? .8 : 1.1; c.scale(bs, bs); FR.Brummel(c, w.t, m); c.restore(); }
    for (const b of a.balls || []) { if (b.lane > p.lane) vorne.push(() => schnee(b.x, b.y, 22, -b.r)); else schnee(b.x, b.y, 22, -b.r); }
    if (u && !w.over) schnee(u.x, u.y, u.r, u.dreh); }
  for (const f of w.fx) { c.globalAlpha = Math.min(1, f.l * 1.6); dot(c, f.x, f.y, 4.5, f.c); } c.globalAlpha = 1;
  // Onni
  if (!(p.inv > 0 && Math.floor(w.t * 12) % 2 && !w.over)) { c.save(); c.translate(p.x, p.y);
    if (w.fly) { c.rotate(Math.max(-.2, Math.min(.2, p.vy / 1100))); c.save(); c.translate(-6, 4); onni(c, { t: w.t, hat: prof().hat, happy: w.over }); c.restore(); sleighBody(c); sleigh(c, w.t); }
    else { if (p.on) { c.globalAlpha = .18; el(c, 0, 1, 18, 4, '#000', 0); c.globalAlpha = 1; } c.save(); c.scale(p.face, 1); onni(c, { t: w.t, run: p.on ? p.run : 0, air: !p.on, glide: p.glide || !!p.bub, vy: p.vy, hat: prof().hat, happy: !!w.over }); c.restore();
      if (p.halt && !p.bub) { const b = Math.abs(Math.sin(w.t * 5)) * 9; shape(c, `M-15 ${-108 - b}l15 -16l15 16M0 ${-122 - b}v28`, null, 11); c.strokeStyle = '#F9C83C'; c.lineWidth = 6; c.stroke(new Path2D(`M-15 ${-108 - b}l15 -16l15 16M0 ${-122 - b}v28`)); }
      if (p.bub) { c.globalAlpha = .35; dot(c, 0, -38, 58, '#DDF6FF'); c.globalAlpha = 1; el(c, 0, -38, 58, 58, null, 2.4); el(c, -22, -60, 9, 14, '#ffffffc0', 0, .6); } }
    c.restore(); }
  vorne.forEach((f) => f());
  c.restore(); snowfall(w.t, w.cam);
}
function scene(ti, t) { backdrop(ti, 120, t); const c = cx; c.save(); c.translate(0, yo); const s = W; W = null; groundBlock({ x: -40, y: GY, w: VW + 80 }, THEMES[ti]); W = s; }
function drawTitle(t) {
  const c = cx; scene(0, t); const n = VW < 700, k = n ? 1.7 : 2.1, x1 = n ? VW * .3 : VW * .15, x2 = n ? VW * .76 : VW * .86;
  c.save(); c.translate(x2 + (n ? 0 : -10), GY); c.scale(k * .9, k * .9); c.beginPath(); c.roundRect(-34, -74, 68, 76, [34, 34, 0, 0]); c.fillStyle = '#6b432b'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); c.beginPath(); c.roundRect(-25, -64, 50, 66, [25, 25, 0, 0]); c.fillStyle = '#C8302C'; c.fill(); c.stroke(); el(c, 0, -42, 9, 9, '#FFD978'); shape(c, 'M0 -51v18M-9 -42h18', null, 2); dot(c, 16, -24, 3, '#F2B632'); shape(c, 'M-42 -58C-44 -96 44 -96 42 -58C24 -86 -24 -86 -42 -58Z', '#fff'); c.restore();
  c.save(); c.translate(x1, GY); c.scale(k, k); onni(c, { t, happy: true, hat: 0 }); c.restore();
  c.save(); c.translate(x2 - (n ? 95 : 110), GY); c.scale(1.15, 1.15); FR.Pino(c, t); c.restore(); c.restore(); snowfall(t, 0);
}
function drawParty(t) {
  const c = cx; scene(6, t); const cxm = VW / 2, k = Math.min(1, VW / 900);
  c.save(); c.translate(cxm, GY); c.scale(k * 1.5, k * 1.5); c.fillStyle = '#C8302C'; c.fillRect(-90, -110, 180, 112); c.strokeStyle = OL; c.lineWidth = 2.4; c.strokeRect(-90, -110, 180, 112); shape(c, 'M-112 -104L0 -190L112 -104Z', '#fff', 2.6); c.beginPath(); c.roundRect(-22, -62, 44, 64, [22, 22, 0, 0]); c.fillStyle = '#FFE39A'; c.fill(); c.stroke(); for (const x of [-64, 40]) { c.fillStyle = '#FFE39A'; c.fillRect(x, -78, 26, 28); c.strokeRect(x, -78, 26, 28); shape(c, `M${x + 13} -78v28M${x} -64h26`, null, 2); } c.restore();
  // Schild auf dem Dach und Geschenke vor der Werkstatt
  c.save(); c.translate(cxm, GY); c.scale(k * 1.5, k * 1.5); shape(c, 'M-36 -196V-152M36 -196V-152', null, 5); c.beginPath(); c.roundRect(-60, -226, 120, 34, 7); c.fillStyle = '#F2B632'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); c.fillStyle = OL; c.font = '900 21px Nunito,sans-serif'; c.textAlign = 'center'; c.fillText('Werkstatt', 0, -202); for (const [x, y, r] of [[-104, -13, 0], [-78, -11, .06], [-92, -37, -.08], [82, -13, .04], [108, -12, -.05], [96, -38, .1]]) { c.save(); c.translate(x, y); c.rotate(r); c.scale(.85, .85); gift(c); c.restore(); } c.restore();
  // Tür geht auf, der Weihnachtsmann tritt heraus, Onni läuft ihm entgegen
  const kk = Math.max(.66, k), auf = Math.min(1, Math.max(0, (t - 1.2) / 1.2)), da = t > 3.4;
  const L = [['Brummel', .88, .8], ['Bo', .1, 1.15], ['Moki', .22, 1.15], ['Lumi', .73, 1.1], ['Pino', .3, 1], ['Fiete', .64, 1]]; L.forEach(([f, x, s], i) => { c.save(); c.translate(VW * x, GY - (da ? Math.abs(Math.sin(t * 4 + i)) * 12 : 0) + (i % 2) * 8); s *= kk; c.scale(x > .5 ? -s : s, s); FR[f](c, t, 3); c.restore(); });
  c.save(); c.translate(cxm, GY); c.globalAlpha = .35 * auf; dot(c, 0, -70 * k, 130 * k, '#FFE39A'); c.globalAlpha = 1; c.restore();
  if (auf > 0) { const z = (.55 + .45 * auf) * 1.5 * kk; c.save(); c.globalAlpha = Math.min(1, auf * 3); c.translate(cxm + 16 * kk, GY + auf * 14); c.scale(z, z); FR.Santa(c, t); c.restore(); }
  const lauf = Math.min(1, Math.max(0, (t - .4) / 3)), ox = -40 + (cxm - 78 * kk + 40) * lauf; c.save(); c.translate(ox, GY + 22 - (da ? Math.abs(Math.sin(t * 5)) * 18 : 0)); c.scale(1.45 * kk, 1.45 * kk); onni(c, { t, run: lauf < 1 ? 1 : 0, happy: da, hat: prof().hat }); c.restore();
  if (t > 3.4 && t < 9) { const zeilen = VW < 900 ? ['Ho, ho, ho!', 'Willkommen', 'zu Hause, Onni!'] : ['Ho, ho, ho!', 'Willkommen zu Hause, Onni!'], bw = VW < 900 ? 190 : 340, bh = 24 + zeilen.length * 27, bx = Math.min(VW - bw - 14, cxm + 100 * kk), by = GY - 235 * kk - bh; c.beginPath(); c.roundRect(bx, by, bw, bh, 18); c.fillStyle = '#FFFDF7'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); shape(c, `M${bx + 26} ${by + bh - 1}l-8 20l28 -20`, '#FFFDF7', 2.6); c.fillStyle = '#FFFDF7'; c.fillRect(bx + 25, by + bh - 5, 22, 5); c.fillStyle = OL; c.font = '900 21px Nunito,sans-serif'; c.textAlign = 'center'; zeilen.forEach((z, i) => c.fillText(z, bx + bw / 2, by + 32 + i * 27)); }
  if (!calm && Math.random() < .035) { const x = Math.random() * VW, y = 20 + Math.random() * 130 - yo * .6, col = R.pick(['#F9C83C', '#E5484D', '#7fe0a8', '#8fc3f0', '#d9a0ff']); for (let i = 0; i < 34; i++) { const a = i / 34 * 6.28, s = 100 + (i % 3) * 50; W.fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1.3, c: col }); } tone(500, 0, .3, .03, 'sine', 120); }
  for (const f of W.fx) { c.globalAlpha = Math.min(1, f.l); dot(c, f.x, f.y, 3.6, f.c); } c.globalAlpha = 1; c.restore(); snowfall(t, 0);
}
let last = 0, acc = 0, T0 = 0;
function frame(ts) {
  requestAnimationFrame(frame); const dt = last ? Math.min(.05, (ts - last) / 1000) : 0; last = ts; T0 += dt; musicTick();
  if (scr === 'map') return;
  if (W && !paused) { if (W.party) { W.t += dt; for (const f of W.fx) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 90 * dt; f.l -= dt; } W.fx = W.fx.filter((f) => f.l > 0); } else { acc += dt; while (acc > 1 / 120) { acc -= 1 / 120; if (!paused && W && !W.party) step(1 / 120); } } }
  cx.setTransform(sc * dpr, 0, 0, sc * dpr, 0, 0);
  if (W?.party) drawParty(W.t); else if (W) drawWorld(); else drawTitle(T0);
}
document.fonts?.load?.('900 20px Nunito').catch(() => {});
function boot(d) { if (d?.cur) cur = d.cur; resize(); d?.cur ? showMap() : showTitle(); requestAnimationFrame(frame); }
const hot = window.claude?.hot; hot?.snapshot?.(() => (scr === 'title' || cur === 't' ? {} : { cur }));
hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
