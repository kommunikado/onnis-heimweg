// Alles Gezeichnete: Onni, Freunde, Gegner und die Winterlandschaften.
const OL = '#3B2A1A';
const HATS = [
  { n: 'Rot', c: ['#D8362F', '#A5231F'], cost: 0 },
  { n: 'Blau', c: ['#3E7BD6', '#28539B'], cost: 50 },
  { n: 'Tanne', c: ['#2F9A63', '#1E6B43'], cost: 100 },
  { n: 'Pink', c: ['#E8599A', '#A93468'], cost: 150 },
  { n: 'Regenbogen', c: ['rainbow', '#7a3a7a'], cost: 250 },
  { n: 'Gold', c: ['#FFD24A', '#D09A1C'], cost: 400 },
];
const RB = ['#E5484D', '#F2933A', '#F9D648', '#4DB870', '#3E8EDE', '#9A5BD0'];

function shape(c, d, fill, lw = 2.2) { const p = typeof d === 'string' ? new Path2D(d) : d; if (fill) { c.fillStyle = fill; c.fill(p); } if (lw) { c.strokeStyle = OL; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } }
function el(c, x, y, rx, ry, fill, lw = 2.2, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = OL; c.lineWidth = lw; c.stroke(); } }
function dot(c, x, y, r, col = OL) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

// Onni steht mit den Füßen auf (0,0), etwa 62 hoch
function onni(c, o) {
  const { t = 0, run = 0, air = false, glide = false, hat = 0, happy = false, vy = 0 } = o;
  const [h1, h2] = HATS[hat].c, s = Math.sin(t * 14) * run, bob = Math.abs(Math.cos(t * 14)) * 2 * run;
  c.save(); c.translate(0, -bob);
  // Beine
  for (const k of [1, -1]) { const sw = air ? k * 5 : k * s * 8; c.save(); c.translate(k * 5, -13); c.strokeStyle = OL; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(sw * .7, 7); c.stroke(); el(c, sw + 3, 11 + bob * .5 - (air ? 2 : Math.max(0, k * s) * 4), 7.5, 4.6, '#6b432b', 2); c.restore(); }
  // Kittel
  shape(c, 'M-10 -36C-16 -26 -17 -16 -16 -10C-6 -6 8 -6 16 -10C17 -18 15 -28 10 -36Z', '#8D99A8');
  shape(c, 'M4 -36C8 -26 8 -14 7 -8C12 -8 14 -9 16 -10C17 -18 15 -28 10 -36Z', '#75808F', 0);
  shape(c, 'M-16.5 -18C-6 -14 8 -14 16.5 -18', null, 5); dot(c, 3, -15.5, 3.4, '#F2B632');
  // Arme
  const up = air || happy;
  for (const k of [-1, 1]) { const ax = k * 13, ay = up ? -44 - (happy ? Math.sin(t * 9 + k) * 4 : 0) : -20 + k * s * 4, ex = up ? k * 22 : ax + k * 4 - s * k * 3; c.strokeStyle = OL; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(k * 9, -30); c.lineTo(ex, ay); c.stroke(); c.strokeStyle = '#8D99A8'; c.lineWidth = 5.4; c.stroke(); el(c, ex, ay, 4.4, 4.4, '#C8302C', 2); }
  // Kopf und Bart
  el(c, 0, -42, 14, 13, '#F7CDA8');
  shape(c, 'M-14 -41C-18 -26 -8 -17 1 -15C10 -18 18 -27 14 -41C10 -35 5 -37 1 -35C-4 -37 -9 -35 -14 -41Z', '#FFFFFF');
  dot(c, -9, -39, 3, '#F3A49A'); dot(c, 11, -39, 3, '#F3A49A');
  const bl = (t % 3.4) < .12;
  if (bl) shape(c, 'M-6 -44h4M5 -44h4', null, 2); else { dot(c, -3.5, -44, 2.3); dot(c, 7, -44, 2.3); dot(c, -2.8, -44.8, .8, '#fff'); dot(c, 7.7, -44.8, .8, '#fff'); }
  el(c, 2.4, -39, 4.2, 3.6, '#F0A98A', 1.8);
  shape(c, happy || air ? 'M-2 -33C0 -28 5 -28 7 -33Z' : 'M-1 -32C1 -30 4 -30 6 -32', happy || air ? '#8E2F2A' : null, 1.6);
  // Zipfelmütze, wird beim Gleiten zum Schirm
  let g = h1; if (h1 === 'rainbow') { g = c.createLinearGradient(-18, -50, 0, -88); RB.forEach((x, i) => g.addColorStop(i / 5, x)); }
  if (glide) { shape(c, 'M-26 -52C-28 -84 28 -84 26 -52C14 -58 -14 -58 -26 -52Z', g); shape(c, 'M-9 -56C-9 -68 -4 -74 0 -76M9 -56C9 -68 4 -74 0 -76', null, 1.6); el(c, 0, -78, 5.5, 5.5, '#fff'); }
  else { const w = -s * 3 - vy * .012; shape(c, `M-16 -49C-13 -66 -6 -78 ${-8 + w} -84C${-20 + w} -86 ${-24 + w} -78 ${-25 + w} -72C${-16 + w} -79 -2 -84 6 -72C12 -64 15 -56 16 -49Z`, g); shape(c, `M6 -72C12 -64 15 -56 16 -49L8 -49C8 -58 6 -66 1 -74Z`, h2, 0); el(c, -26 + w, -69, 5.6, 5.6, '#fff'); }
  c.beginPath(); c.roundRect(-18, -55, 36, 9, 4.5); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 2.2; c.strokeStyle = OL; c.stroke();
  c.restore();
}

/* Freunde, Füße auf (0,0) */
const FR = {
  Pino(c, t) { shape(c, `M-14 -4C-40 -6 -44 -44 -24 -52C-12 -56 -8 -44 -18 -40C-28 -34 -20 -20 -8 -14Z`, '#C9682F'); el(c, 0, -17, 13, 17, '#D97B3C'); el(c, 3, -14, 8, 12, '#FBE3C2', 0); el(c, 5, -39, 12, 11, '#D97B3C'); shape(c, 'M-4 -47L-4 -59L3 -50ZM8 -50L14 -60L15 -46Z', '#D97B3C'); dot(c, 9, -41, 2.4); dot(c, 17, -37, 2.6); el(c, 14, -20 + Math.sin(t * 6) * 2, 5, 6, '#8A5A3B'); el(c, -4, -2, 8, 4, '#C9682F'); el(c, 8, -2, 8, 4, '#C9682F'); },
  Fiete(c, t) { shape(c, 'M-4 -10v10M6 -10v10M-8 0h8M2 0h9', null, 3); shape(c, 'M-34 -26C-20 -34 -4 -36 8 -30C22 -26 18 -8 2 -8C-14 -8 -24 -18 -34 -26Z', '#fff'); shape(c, `M-26 ${-28 - Math.sin(t * 5) * 3}C-12 -34 4 -30 8 -22C-4 -14 -18 -18 -26 -28Z`, '#9FB2C0'); el(c, 11, -40, 11, 10.5, '#fff'); shape(c, 'M20 -41L36 -36L20 -33Z', '#F2A132'); dot(c, 14, -42, 2.4); shape(c, 'M1 -47C4 -56 18 -56 21 -47Z', '#28539B'); },
  Nisse(c, t) { c.save(); c.scale(-1, 1); onni(c, { t: t + 1, hat: 1 }); c.restore(); },
  Moki(c, t) { el(c, -9, -3, 9, 5, '#5C7F5A'); el(c, 9, -3, 9, 5, '#5C7F5A'); shape(c, 'M-22 -8C-26 -44 -14 -56 0 -56C14 -56 26 -44 22 -8C10 -2 -10 -2 -22 -8Z', '#7DA673'); el(c, 0, -18, 13, 11, '#A9C99A', 0); el(c, -27, -40, 8, 6, '#7DA673', 2.2, -.4); el(c, 27, -40, 8, 6, '#7DA673', 2.2, .4); shape(c, 'M-16 -52C-12 -70 -6 -62 -3 -72C2 -62 8 -72 16 -52Z', '#4A3B30'); el(c, -7, -42, 5, 5.6, '#fff'); el(c, 8, -42, 5, 5.6, '#fff'); dot(c, -6, -41, 2.4); dot(c, 9, -41, 2.4); el(c, 1, -33, 7, 5.6, '#C99A78'); shape(c, 'M-9 -26C-3 -20 6 -20 11 -26', null, 2.4); shape(c, 'M-5 -23l2 -4l2 5', '#fff', 1.6); },
  Lumi(c, t) { shape(c, 'M-22 -20v20M-12 -18v18M12 -18v18M20 -20v20', null, 6); el(c, -2, -28, 27, 14, '#9C6B45'); el(c, -24, -32, 5, 4, '#fff'); shape(c, 'M14 -34C18 -44 20 -52 24 -56L36 -50C34 -40 30 -28 22 -22Z', '#9C6B45'); el(c, 35, -56, 14, 9.5, '#A9774E', 2.2, .15); shape(c, 'M24 -62C16 -74 22 -84 20 -92M19 -78C12 -80 10 -86 10 -90M32 -64C34 -76 42 -80 42 -90M37 -78C44 -78 48 -82 50 -86', null, 4); dot(c, 34, -58, 2.4); el(c, 48, -54, 5, 4.4, '#E0403A'); shape(c, 'M17 -40C22 -34 28 -32 34 -32', '#C8302C', 5); dot(c, 27, -30, 4, '#F2B632'); },
  Bo(c, t) { for (const x of [-26, -10, 12, 26]) { c.beginPath(); c.roundRect(x - 7, -18, 14, 18, 6); c.fillStyle = '#E4EEF4'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.2; c.stroke(); } shape(c, 'M-38 -18C-44 -52 -14 -62 14 -54C34 -50 38 -34 34 -16C14 -8 -20 -8 -38 -18Z', '#fff'); el(c, 24, -66, 6, 6, '#fff'); el(c, 44, -66, 6, 6, '#fff'); el(c, 35, -54, 18, 15, '#fff'); el(c, 44, -48, 10, 7.5, '#F1F6F9', 2); el(c, 50, -51, 4, 3, OL, 0); dot(c, 34, -57, 2.4); dot(c, 45, -58, 2.2); shape(c, 'M18 -42C28 -32 40 -32 50 -38L48 -32C38 -26 26 -26 16 -36Z', '#3E7BD6', 2); },
  Santa(c, t) {
    const w = Math.sin(t * 6) * 5; for (const k of [-1, 1]) { c.beginPath(); c.roundRect(k * 12 - 11, -14, 22, 14, 6); c.fillStyle = '#3f2a20'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); }
    shape(c, 'M-24 -74C-42 -56 -44 -24 -36 -10C-16 -4 16 -4 36 -10C44 -24 42 -56 24 -74Z', '#D8362F', 2.6); shape(c, 'M14 -74C28 -52 30 -26 22 -7C28 -8 32 -9 36 -10C44 -24 42 -56 24 -74Z', '#A5231F', 0);
    shape(c, 'M-37 -17C-16 -10 16 -10 37 -17L36 -5C16 2 -16 2 -36 -5Z', '#fff'); shape(c, 'M-41 -36C-16 -28 16 -28 41 -36', null, 9); c.beginPath(); c.roundRect(-9, -40, 18, 15, 3); c.fillStyle = '#F2B632'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke();
    for (const k of [-1, 1]) { const x = k * 48, y = k > 0 ? -100 + w : -44; c.lineCap = 'round'; c.strokeStyle = OL; c.lineWidth = 19; c.beginPath(); c.moveTo(k * 24, -64); c.quadraticCurveTo(k * 44, -68, x, y); c.stroke(); c.strokeStyle = '#D8362F'; c.lineWidth = 14; c.stroke(); el(c, x, y, 9, 8, '#fff'); el(c, x + k * 2, y + (k > 0 ? -11 : 11), 7.5, 7.5, '#3f7f58'); }
    el(c, 0, -88, 22, 20, '#F7CDA8'); shape(c, 'M-22 -90C-32 -62 -18 -42 1 -38C20 -42 32 -62 22 -90C16 -80 8 -82 0 -80C-8 -82 -16 -80 -22 -90Z', '#fff'); dot(c, -14, -85, 4.4, '#F3A49A'); dot(c, 14, -85, 4.4, '#F3A49A');
    if (t % 3.1 < .13) shape(c, 'M-11 -94h6M5 -94h6', null, 2.4); else { dot(c, -8, -94, 2.9); dot(c, 8, -94, 2.9); } shape(c, 'M-13 -102q5 -4 9 -1M13 -102q-5 -4 -9 -1', null, 0); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(new Path2D('M-13 -101q5 -4 9 -1M13 -101q-5 -4 -9 -1'));
    shape(c, 'M-8 -73C-4 -63 6 -63 10 -73Z', '#8E2F2A', 2); shape(c, 'M1 -80C-6 -84 -16 -78 -18 -71C-10 -70 -4 -73 1 -77C6 -73 12 -70 20 -71C18 -78 8 -84 1 -80Z', '#fff', 2); el(c, 1, -85, 6, 5, '#F0A98A', 2);
    shape(c, 'M-23 -104C-20 -130 -4 -142 14 -140C30 -138 36 -126 38 -114C28 -122 22 -118 23 -104Z', '#D8362F', 2.4); el(c, 39, -110, 7.5, 7.5, '#fff'); c.beginPath(); c.roundRect(-27, -111, 54, 13, 6.5); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke();
  },
  // Brummel, der Eisriese: mood 0 (grummelig) bis 3 (froh)
  Brummel(c, t, mood = 3) {
    const w = mood / 3, ice = ['#7FA9D6', '#8FC0DE', '#A8D8E4', '#C6EDE6'][mood], dk = ['#5B84B5', '#6A9DC0', '#83BACB', '#9CD0CB'][mood], br = Math.sin(t * 2.2) * 2;
    el(c, -30, -6, 26, 10, dk, 3); el(c, 30, -6, 26, 10, dk, 3);
    shape(c, `M-62 -14C-78 -90 -56 ${-150 + br} 0 ${-154 + br}C56 ${-150 + br} 78 -90 62 -14C30 0 -30 0 -62 -14Z`, ice, 3.4);
    shape(c, `M30 ${-148 + br}C70 -130 76 -70 62 -14C50 -8 40 -6 30 -5C52 -50 50 -110 30 ${-148 + br}Z`, dk, 0);
    shape(c, `M-50 ${-128 + br}L-58 -176L-32 ${-146 + br}L-20 -196L-4 ${-154 + br}L16 -200L28 ${-148 + br}L56 -178L50 ${-126 + br}`, '#EAF8FC', 3);
    const ay = mood === 3 ? -170 + Math.sin(t * 8) * 8 : -50; for (const k of [-1, 1]) { c.strokeStyle = OL; c.lineCap = 'round'; c.lineWidth = 30; c.beginPath(); c.moveTo(k * 62, -96); c.quadraticCurveTo(k * 100, -90, k * 96, ay); c.stroke(); c.strokeStyle = ice; c.lineWidth = 23; c.stroke(); el(c, k * 96, ay, 17, 16, ice, 3); }
    for (const k of [-1, 1]) { el(c, k * 24, -104 + br, 15, 17, '#fff', 2.6); dot(c, k * 24 - 4, -102 + br, 7); dot(c, k * 24 - 6.5, -105 + br, 2.4, '#fff'); if (mood < 3) { c.save(); c.translate(k * 24, -124 + br); c.rotate(k * (-.45 + w * .5)); c.fillStyle = OL; c.fillRect(-17, -4, 34, 8); c.restore(); } else dot(c, k * 42, -82, 9, '#F3A49A'); }
    el(c, -2, -82 + br, 14, 11, '#E77F7F', 2.6);
    shape(c, ['M-24 -48C-10 -62 12 -62 24 -48', 'M-22 -52C-8 -56 10 -56 22 -52', 'M-22 -56C-8 -48 10 -48 22 -56', 'M-28 -62C-14 -34 16 -34 28 -62Z'][mood], mood === 3 ? '#8E2F2A' : null, 4);
    if (mood > 0) shape(c, 'M-54 -34C-20 -16 24 -16 54 -34L56 -22C24 -4 -22 -4 -56 -22Z', '#C8302C', 2.6);
  },
};

/* Gegner */
function foe(c, k, t, dir) {
  c.save(); c.scale(-dir, 1); const s = Math.sin(t * 9);
  if (k === 'krabbe') { shape(c, `M-14 -8l-8 ${8 + s}M-10 -5l-4 ${5 - s}M14 -8l8 ${8 - s}M10 -5l4 ${5 + s}`, null, 3); el(c, 0, -14, 18, 11, '#E8663C'); el(c, -22, -24 + s * 2, 7, 6, '#E8663C'); el(c, 22, -24 - s * 2, 7, 6, '#E8663C'); el(c, -6, -28, 4.5, 5, '#fff'); el(c, 6, -28, 4.5, 5, '#fff'); dot(c, -7, -27, 2); dot(c, 5, -27, 2); }
  else if (k === 'ball') { c.rotate(t * 5); el(c, 0, 0, 20, 20, '#F4FAFD'); shape(c, 'M-12 -6C-6 -14 4 -14 9 -8M-4 10C4 12 10 6 12 2', null, 2); }
  else if (k === 'wolke') { shape(c, 'M-34 8C-50 6 -46 -18 -28 -16C-24 -34 6 -36 12 -20C30 -28 48 -8 34 6C20 14 -20 14 -34 8Z', '#6E7796'); dot(c, -10, -8, 3); dot(c, 8, -8, 3); shape(c, 'M-16 -16l9 4M14 -16l-9 4M-8 4C-3 -1 3 -1 7 4', null, 2.6); }
  else { el(c, -8, -2, 7, 4, '#5B84B5'); el(c, 8, -2, 7, 4, '#5B84B5'); shape(c, `M-20 -8C-26 -18 -20 -26 -22 -32C-14 -30 -12 -40 -4 -40C2 -46 8 -38 14 -38C16 -32 24 -30 21 -22C26 -14 22 -6 16 -4C6 0 -10 0 -20 -8Z`, k === 'dunkel' ? '#9FB7DD' : '#DCEBF7'); dot(c, -9, -22, 2.8); dot(c, 5, -22, 2.8); shape(c, 'M-15 -30l9 4M11 -30l-9 4M-8 -10C-4 -14 0 -14 4 -10', null, 2.4); el(c, -2, -17, 4, 3.4, '#E77F7F', 1.6); }
  c.restore();
}
function sleigh(c, t) { // Rentier vorne, Onni im Schlitten
  shape(c, 'M20 -14L72 -20', null, 2.4); c.save(); c.translate(98, 14 + Math.sin(t * 6) * 3); c.scale(.86, .86); FR.Lumi(c, t); c.restore();
}
function sleighBody(c) { shape(c, 'M-36 14h66c12 0 14 -10 10 -16M-24 2v12M18 2v12', null, 4); shape(c, 'M-40 -26C-34 -10 -10 -14 14 -14C20 -14 24 -22 32 -22C36 -8 28 6 18 6H-28C-42 4 -48 -16 -40 -26Z', '#C8302C', 2.6); shape(c, 'M-34 -4C-14 0 10 -2 26 -6', null, 0); c.strokeStyle = '#F2B632'; c.lineWidth = 3; c.stroke(new Path2D('M-36 -6C-16 -2 8 -4 27 -8')); }

function star(c, r, col = '#F9C83C') { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.strokeStyle = OL; c.lineJoin = 'round'; c.stroke(); }
function gift(c) { c.beginPath(); c.roundRect(-15, -13, 30, 26, 4); c.fillStyle = '#4DB870'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.2; c.stroke(); c.fillStyle = '#C8302C'; c.fillRect(-4, -13, 8, 26); shape(c, 'M0 -13C-14 -28 -16 -12 0 -13C14 -28 16 -12 0 -13Z', '#C8302C', 2); }

/* Landschaften */
const THEMES = [
  { sky: ['#2b2f6b', '#7a5fa3', '#f3a886'], hills: ['#5d568f', '#443f78', '#2f3262'], snow: '#EAF1FB', earth: '#6E5560', deco: 'wald', foe: 'schnee', moon: 1 },
  { sky: ['#5ba9cf', '#a9d9e0', '#ffe3bd'], hills: ['#8fc3cf', '#5fa6bd', '#3d86a5'], snow: '#F7ECCB', earth: '#C9A668', deco: 'meer', foe: 'krabbe', water: '#2f7ea3' },
  { sky: ['#f0a35e', '#f8cf8e', '#fff0cf'], hills: ['#e0ad7c', '#c98665', '#a86458'], snow: '#FFFDF7', earth: '#8b5a4a', deco: 'dorf', foe: 'schnee' },
  { sky: ['#1f6f86', '#66b3b5', '#d6eedd'], hills: ['#6fa9ab', '#437f88', '#2b5d69'], snow: '#F4FBFA', earth: '#4c5f66', deco: 'fjord', foe: 'dunkel', water: '#1d5a70' },
  { sky: ['#141a4a', '#2c3b86', '#7d6fc0'], hills: ['#39438a', '#2a3371', '#1d2557'], snow: '#DCE6FA', earth: '#3d4576', deco: 'lapp', foe: 'wolke', moon: 1, stars: 1 },
  { sky: ['#071a3a', '#0f3b5c', '#2f7f8c'], hills: ['#2a6580', '#1f4d6a', '#163a56'], snow: '#E3F6FB', earth: '#4d8fb0', deco: 'eis', foe: 'dunkel', aurora: 1, stars: 1, water: '#0b2c48' },
  { sky: ['#120f3a', '#3a2468', '#9b4f86'], hills: ['#4d3a7c', '#392c66', '#281f50'], snow: '#F1EEFF', earth: '#5b4a85', deco: 'pol', foe: 'schnee', stars: 1, aurora: 1 },
];
const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
function tree(c, x, y, h, col, snow) { c.fillStyle = col; for (let i = 0; i < 3; i++) { const w = h * (.2 + i * .09), ty = y - h + i * h * .25; c.beginPath(); c.moveTo(x, ty); c.quadraticCurveTo(x + w * .5, ty + h * .28, x + w, ty + h * .4); c.quadraticCurveTo(x, ty + h * .47, x - w, ty + h * .4); c.quadraticCurveTo(x - w * .5, ty + h * .28, x, ty); c.fill(); } c.fillRect(x - h * .03, y - h * .15, h * .06, h * .16); if (snow) { c.fillStyle = snow; for (let i = 0; i < 3; i++) { const w = h * (.2 + i * .09) * .55, ty = y - h + i * h * .25; c.beginPath(); c.moveTo(x, ty); c.quadraticCurveTo(x + w * .5, ty + h * .16, x + w, ty + h * .22); c.quadraticCurveTo(x, ty + h * .15, x - w * .7, ty + h * .2); c.fill(); } } }
function house(c, x, y, s, wall, roof) { c.fillStyle = wall; c.fillRect(x - 24 * s, y - 34 * s, 48 * s, 36 * s); c.fillStyle = roof; c.beginPath(); c.moveTo(x - 31 * s, y - 32 * s); c.lineTo(x, y - 62 * s); c.lineTo(x + 31 * s, y - 32 * s); c.fill(); c.fillStyle = '#ffffffe0'; c.beginPath(); c.moveTo(x - 31 * s, y - 32 * s); c.lineTo(x, y - 62 * s); c.lineTo(x + 31 * s, y - 32 * s); c.lineTo(x, y - 53 * s); c.fill(); c.fillStyle = '#FFD978'; c.fillRect(x - 15 * s, y - 25 * s, 11 * s, 12 * s); c.fillRect(x + 5 * s, y - 25 * s, 11 * s, 12 * s); }

const TW = 1600; // Kachelbreite der Ebenen
const layerCache = {};
function layer(ti, li, scale) {
  const key = ti + '|' + li + '|' + scale.toFixed(2); if (layerCache[key]) return layerCache[key];
  for (const k in layerCache) if (!k.startsWith(ti + '|')) delete layerCache[k];
  const cv = document.createElement('canvas'), q = Math.min(scale, 1.5); cv.width = TW * q; cv.height = 540 * q; const c = cv.getContext('2d'); c.scale(q, q);
  const T = THEMES[ti], col = T.hills[li], base = [300, 350, 396][li], amp = [70, 46, 26][li];
  const hy = (x) => base - amp * (.5 * Math.sin(x / TW * Math.PI * 2 * (2 + li) + li * 2) + .5 * Math.sin(x / TW * Math.PI * 2 * (3 + li * 2) + ti));
  const wrap = (x, w, f) => { f(x); if (x + w > TW) f(x - TW); if (x - w < 0) f(x + TW); };
  if (li === 0 && ['fjord', 'eis', 'lapp'].includes(T.deco)) for (let i = 0; i < 7; i++) { const x = i * 230 + hash(i + ti) * 80, h = 150 + hash(i * 3 + ti) * 130; wrap(x, 200, (x) => { c.fillStyle = col; c.beginPath(); c.moveTo(x - 190, 420); c.lineTo(x - 60, 320 - h * .55); c.lineTo(x, 320 - h); c.lineTo(x + 70, 320 - h * .5); c.lineTo(x + 190, 420); c.fill(); c.fillStyle = T.snow + 'cc'; c.beginPath(); c.moveTo(x, 320 - h); c.lineTo(x + 42, 320 - h * .68); c.lineTo(x + 14, 320 - h * .72); c.lineTo(x - 6, 320 - h * .6); c.lineTo(x - 26, 320 - h * .72); c.lineTo(x - 42, 320 - h * .68); c.fill(); }); }
  if (li === 0 && T.deco === 'meer') { c.fillStyle = col; c.fillRect(0, 310, TW, 230); for (let i = 0; i < 4; i++) { const x = 200 + i * 390; c.fillStyle = '#C8302C'; c.beginPath(); c.moveTo(x - 34, 300); c.lineTo(x + 34, 300); c.lineTo(x + 22, 318); c.lineTo(x - 24, 318); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, 236); c.lineTo(x, 294); c.lineTo(x + 32, 294); c.fill(); c.fillStyle = '#FFF3D6'; c.beginPath(); c.moveTo(x - 4, 246); c.lineTo(x - 4, 294); c.lineTo(x - 26, 294); c.fill(); } }
  else { c.fillStyle = col; c.beginPath(); c.moveTo(0, 540); for (let x = 0; x <= TW; x += 10) c.lineTo(x, hy(x)); c.lineTo(TW, 540); c.fill(); }
  const n = [10, 16, 13][li];
  for (let i = 0; i < n; i++) { const x = (i + hash(i * 7 + li * 31 + ti)) * TW / n, r = hash(i * 13 + li + ti * 5), y = hy(x) + 6; wrap(x, 90, (x) => {
    if (T.deco === 'meer') { if (li === 1) { c.strokeStyle = '#fff6'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 420 - r * 40); c.quadraticCurveTo(x + 18, 412 - r * 40, x + 36, 420 - r * 40); c.stroke(); } if (li === 2) { c.strokeStyle = '#d9c078'; c.lineWidth = 3; for (let k = -3; k < 4; k++) { c.beginPath(); c.moveTo(x + k * 3, y + 6); c.quadraticCurveTo(x + k * 5, y - 20, x + k * 9, y - 34 - r * 10); c.stroke(); } if (i === 4) { for (let k = 0; k < 5; k++) { c.fillStyle = k % 2 ? '#fff' : '#C8302C'; c.beginPath(); c.moveTo(x - 22 + k * 2, y - k * 32); c.lineTo(x + 22 - k * 2, y - k * 32); c.lineTo(x + 20 - k * 2, y - k * 32 - 32); c.lineTo(x - 20 + k * 2, y - k * 32 - 32); c.fill(); } c.fillStyle = '#FFE58A'; c.fillRect(x - 9, y - 182, 18, 22); c.fillStyle = OL; c.beginPath(); c.moveTo(x - 14, y - 182); c.lineTo(x, y - 200); c.lineTo(x + 14, y - 182); c.fill(); } } }
    else if (T.deco === 'dorf' && r > .35) { house(c, x, y, .8 + li * .35, ['#F6D9A8', '#D9604C', '#F2B632'][i % 3], ['#8b4a3e', '#6b3a3a', '#7a4538'][li]); if (li === 1 && i % 5 === 0) { c.strokeStyle = '#fff'; c.lineWidth = 5; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x + 60, y - 90); c.lineTo(x + 60 + Math.cos(k * 1.57 + .5) * 48, y - 90 + Math.sin(k * 1.57 + .5) * 48); c.stroke(); } c.fillStyle = '#7a4538'; c.beginPath(); c.moveTo(x + 48, y); c.lineTo(x + 53, y - 98); c.lineTo(x + 67, y - 98); c.lineTo(x + 72, y); c.fill(); } }
    else if (T.deco === 'pol') { if (li === 1 && r > .6) house(c, x, y, 1, '#C8302C', '#5b2b50'); else if (li === 2 && i % 2) { for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#fff' : '#E5484D'; c.fillRect(x - 5, y - 12 - k * 15, 10, 15); } c.strokeStyle = '#E5484D'; c.lineWidth = 10; c.beginPath(); c.arc(x + 14, y - 102, 14, Math.PI, 6.6); c.stroke(); } else tree(c, x, y, 60 + r * 40 + li * 26, T.hills[Math.min(2, li + 1)], T.snow + '99'); }
    else if (T.deco === 'eis') { c.fillStyle = li === 2 ? '#8fd0e2' : T.hills[li]; c.beginPath(); c.moveTo(x - 30, y + 8); c.lineTo(x - 14, y - 40 - r * 46); c.lineTo(x + 8, y - 26); c.lineTo(x + 34, y + 8); c.fill(); if (li === 2) { c.fillStyle = '#d6f3fa'; c.beginPath(); c.moveTo(x - 14, y - 40 - r * 46); c.lineTo(x + 8, y - 26); c.lineTo(x - 4, y + 8); c.fill(); } }
    else if (T.deco !== 'fjord' || li) tree(c, x, y, [44, 78, 124][li] * (.8 + r * .5), li < 2 ? T.hills[li + 1] : '#1f5f56', li === 2 ? T.snow : li ? T.snow + '55' : null);
  }); }
  return (layerCache[key] = cv);
}
