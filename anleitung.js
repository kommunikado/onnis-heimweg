// Anleitung im Spiel. Bei jeder Änderung am Spiel hier mit anpassen.
// Abschnitte: [Überschrift, HTML]. Durchsuchbar sind die einzelnen Absätze und Listenpunkte.
const ANLEITUNG = [
  ['Installieren', `
    <p>Das Spiel läuft im Browser, ohne App Store und ohne Konto. Es braucht eine Internetverbindung.</p>
    <p><b>Adresse:</b> kommunikado.github.io/onnis-heimweg</p>
    <h4>iPad</h4><ol><li>Die Adresse in <b>Safari</b> öffnen.</li><li>Auf <b>Teilen</b> tippen, dann auf <b>Mehr anzeigen</b> und <b>Zum Home-Bildschirm</b>.</li><li><b>Als Web-App öffnen</b> einschalten und auf <b>Hinzufügen</b> tippen.</li></ol>
    <h4>iPhone</h4><ol><li>Die Adresse in <b>Safari</b> öffnen.</li><li>Auf <b>Teilen</b> tippen. Fehlt die Taste, zuerst das Seitenmenü neben der Adresse öffnen.</li><li><b>Zu Home-Bildschirm hinzufügen</b> wählen, <b>Als Web-App öffnen</b> einschalten und auf <b>Hinzufügen</b> tippen.</li></ol>
    <p><b>Laptop:</b> Die Adresse im Browser öffnen und als Lesezeichen speichern.</p>
    <p>Das Spiel danach immer über das neue Symbol starten. Safari und das Symbol können getrennte Spielstände haben.</p>`],
  ['Ersteinrichtung', `
    <p>Die Einrichtung ist auf jedem Gerät einmal nötig.</p>
    <ol><li>Auf dem Startbildschirm <b>Für Eltern</b> antippen und eine vierstellige PIN festlegen.</li><li>Bei Spielstand 1 und 2 den <b>Namen</b> eintragen. Er bleibt nur auf diesem Gerät.</li><li>Je Kind die <b>Fassung</b> wählen: Vorschule oder 2. Klasse. Vorlesen, „Onni läuft allein“ und Zeitmessung stellen sich passend dazu ein.</li><li>Den <b>Tontest</b> starten und unter <b>Vorlesestimme</b> Erzähler, Wichtel oder eine Gerätestimme aussuchen.</li><li>Zum Schluss auf <b>Fertig</b> tippen.</li></ol>
    <h4>Einstellungen je Kind</h4>
    <ul><li><b>Vorlesen:</b> in der Vorschule an, in der 2. Klasse aus. Die Lautsprecher-Taste liest immer vor.</li><li><b>Onni läuft allein:</b> in der Vorschule an. Tippen heißt dann springen, vor Löchern wartet Onni.</li><li><b>Mit Herzen spielen (Vorschule):</b> am Anfang aus, Fehler kosten nichts. Eingeschaltet geht es ohne Herzen ab dem letzten Abschnitt weiter.</li><li><b>Wenn alle Herzen weg sind (2. Klasse):</b> „Station von vorn“ oder „Ab letztem Abschnitt“. Bei Brummel geht es immer mit der aktuellen Runde weiter.</li><li><b>Zeit messen:</b> in den Stationen 1, 4 und 5, in der 2. Klasse am Anfang an. Bei Rätseln, in der Pause und beim Vorlesen hält die Uhr an.</li></ul>
    <h4>Für das ganze Spiel</h4>
    <ul><li><b>Musik und Geräusche:</b> Nicht im Elternbereich, sondern oben im Spiel und auf der Landkarte: Die Taste mit dem Lautsprecher öffnet die Auswahl. Dort lassen sich Musik und Geräusche getrennt an- und ausschalten, das Spiel wartet solange. Ein roter Strich heißt aus. Das Vorlesen hat eine eigene Einstellung je Kind.</li><li><b>Testen:</b> Alle Stationen sind offen, und es wird nichts gespeichert.</li></ul>`],
  ['So wird gespielt', `
    <p>Wichtel Onni wandert in sieben Stationen vom Taunus zur Werkstatt des Weihnachtsmanns am Nordpol. Jede Station bringt einen goldenen Buchstaben. Alle sieben ergeben das Zauberwort für die Tür.</p>
    <ol><li>Auf dem Startbildschirm den eigenen Namen antippen.</li><li>Auf der Landkarte die <b>goldene Zahl</b> antippen, dann <b>Los geht’s!</b></li><li>Sterne und Geschenke sammeln und unterwegs die Rätsel lösen.</li><li>Am Ende auf <b>Weiter</b> tippen. Onni wandert zur nächsten Station.</li></ol>
    <h4>Die sieben Stationen</h4>
    <ul class="stat"><li><b>1 Taunus:</b> Durch den Winterwald laufen und springen. Vorschule: tippen zum Springen. 2. Klasse: Tasten auf dem Bildschirm, in der Luft gedrückt halten zum Gleiten. Über die Schneemonster springen oder obendrauf hüpfen. Geschenke hoch oben gibt es in der 2. Klasse nur, wenn Onni auf der Plattform steht. In der Vorschule reicht ein Sprung.</li><li><b>2 Nordsee:</b> Die richtigen Fische fangen. Die Aufgabe steht am Anfang groß da und danach auf dem Schild oben. Das Boot mit dem Finger ziehen.</li><li><b>3 Dänemark:</b> Milch, Reis und Zimt im Dorf finden. Mit den vier Pfeiltasten laufen oder auf einen Weg tippen, dann läuft Onni selbst hin (2. Klasse höchstens sechs Felder weit). 2. Klasse: Im Dunkeln watschelt eine Gans immer dieselbe Runde. Wer sie berührt, verliert ein Herz.</li><li><b>4 Norwegen:</b> Auf den Trollberg klettern. Vorschule: einen leuchtenden Stein antippen. 2. Klasse: nach links und rechts ziehen.</li><li><b>5 Lappland:</b> Mit dem Schlitten fliegen. Halten zum Steigen, loslassen zum Sinken.</li><li><b>6 Eismeer:</b> Über das Eis zu Eisbär Bo rutschen. In die gewünschte Richtung wischen.</li><li><b>7 Nordpol:</b> Den Schneebällen von Brummel ausweichen. Nach oben oder unten tippen. Eine gelbe Bahn heißt: weg da!</li></ul>
    <p><b>Laptop:</b> Gespielt wird mit den Pfeiltasten und der Leertaste, in Station 4 mit der Maus.</p>
    <h4>Rätsel, Medaillen und Mützen</h4>
    <ul><li><b>Geschenke und Herzen:</b> In der 2. Klasse bringt jedes Geschenk ein verlorenes Herz zurück. Mehr als drei Herzen gibt es nicht.</li><li><b>Rätsel:</b> Es gibt Rechnen, Wörter und Knobeln. Die Aufgaben werden schwerer oder leichter, je nachdem, wie gut es klappt.</li><li><b>Tipp:</b> Die Taste mit der Glühbirne gibt einen Hinweis. Beim zweiten Tippen hilft Onni meist ein Stück weiter. Tipps kosten nichts.</li><li><b>Bilder-Sudoku:</b> Gesucht ist immer das Bild für das rote Feld mit dem Fragezeichen.</li><li><b>Medaillen:</b> Je Station bis zu drei: angekommen, alle drei Geschenke gefunden und jedes Rätsel ohne Fehler gelöst.</li><li><b>Mützen:</b> Mit genug Sternen bekommt Onni neue Mützen, oben rechts auf der Landkarte. Die Sterne bleiben dabei erhalten.</li><li><b>Wiederholen:</b> Jede geschaffte Station kann beliebig oft noch einmal gespielt werden.</li></ul>`],
  ['Hilfe bei Problemen', `
    <ul><li><b>Kein Ton:</b> Lautstärke, Stummschaltung und Bluetooth prüfen, dann den Tontest unter „Für Eltern“ starten.</li><li><b>Neue Version fehlt:</b> Das Spiel ganz schließen und neu öffnen, sonst zehn Minuten warten. Die Version steht unten auf dem Startbildschirm.</li><li><b>PIN vergessen:</b> Bei der PIN-Abfrage „PIN vergessen“ antippen und die Rechenaufgabe lösen.</li><li><b>Spielstand fehlt:</b> Prüfen, ob das Spiel über dasselbe Symbol auf demselben Gerät gestartet wurde. Spielstände werden nicht zwischen Geräten übertragen.</li><li><b>Spielstand behalten:</b> Er geht verloren, wenn die Website-Daten in Safari gelöscht werden, und kann beim Löschen des Symbols verloren gehen.</li><li><b>Von vorn beginnen:</b> „Für Eltern“ öffnen und beim Kind „Fortschritt löschen“ wählen.</li></ul>`],
];
const COPYRIGHT = '© 2026 Kommunikado';

// Suche: alle Wörter müssen im selben Absatz (oder in seiner Überschrift) vorkommen, Groß- und Kleinschreibung egal
function anleitungCard() {
  const norm = (t) => t.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const log = CHANGELOG.map((v) => `<h4>Version ${v[0]}, ${v[1]}</h4><ul>${v[2].map((x) => `<li>${x}</li>`).join('')}</ul>`).join('');
  const teile = [...ANLEITUNG, ['Changelog', log]];
  const c = card(`<div class="akopf"><h2>Anleitung</h2><p class="averz">Version ${VERSION}</p><div class="asuche"><input id="asuche" type="search" placeholder="Suchen …" aria-label="Anleitung durchsuchen" autocomplete="off" enterkeyhint="search"><button class="red" data-a="x">Schließen</button></div><p id="atreffer" role="status"></p></div>
    <nav class="anav">${teile.map((t, i) => `<button data-a="zu" data-i="${i}">${t[0]}</button>`).join('')}</nav>
    <div class="atext">${teile.map((t) => `<section><h3>${t[0]}</h3>${t[1]}</section>`).join('')}</div>
    <p class="ver">Onnis Heimweg, Version ${VERSION}<br>${COPYRIGHT} (<a href="https://kommunikado.com" target="_blank" rel="noopener">kommunikado.com</a>)</p>`, {
    x: () => { closeCard(); }, zu: (b) => { const s = c.querySelectorAll('.atext section')[+b.dataset.i]; c.scrollTop = s.offsetTop - c.querySelector('.akopf').offsetHeight - 6; },
  });
  c.classList.add('anleitung'); const text = c.querySelector('.atext'), roh = text.innerHTML, ein = $('asuche');
  const markiere = (el, worte) => { // Fundstellen hervorheben, Position im normalisierten Text auf das Original übertragen
    const W2 = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), L = []; while (W2.nextNode()) L.push(W2.currentNode);
    for (const n of L) { const o = [...n.data], idx = []; let s = ''; o.forEach((z, i) => { const m = norm(z); for (const y of m) { s += y; idx.push(i); } }); const an = new Set(); for (const w of worte) for (let p = s.indexOf(w); p >= 0; p = s.indexOf(w, p + 1)) for (let k = p; k < p + w.length; k++) an.add(idx[k]); if (!an.size) continue; const f = document.createDocumentFragment(); let akt = null, war = null; o.forEach((z, i) => { const m = an.has(i); if (m !== war) { akt = m ? document.createElement('mark') : document.createTextNode(''); f.append(akt); war = m; } if (m) akt.textContent += z; else akt.data += z; }); n.replaceWith(f); }
  };
  const suche = () => {
    const worte = norm(ein.value).split(/\s+/).filter(Boolean); text.innerHTML = roh; c.querySelector('.anav').hidden = worte.length > 0; if (!worte.length) { $('atreffer').textContent = ''; return; }
    let zahl = 0; for (const s of text.children) { let kopf = '', zeige = 0; const h3 = norm(s.firstChild.textContent); for (const b of s.querySelectorAll('h4, p, li')) { if (b.tagName === 'H4') { kopf = norm(b.textContent); b.hidden = true; b.dataset.k = 1; continue; } if (b.tagName === 'P') kopf = ''; const t = norm(b.textContent) + ' ' + kopf + ' ' + h3, ok = worte.every((w) => t.includes(w)); b.hidden = !ok; if (ok) { zahl++; zeige++; markiere(b, worte); const h = b.tagName === 'LI' ? b.parentNode.previousElementSibling : null; if (h?.tagName === 'H4') h.hidden = false; } } s.hidden = !zeige; }
    for (const l of text.querySelectorAll('ol, ul')) l.hidden = ![...l.children].some((x) => !x.hidden);
    $('atreffer').textContent = zahl ? (zahl === 1 ? '1 Treffer' : zahl + ' Treffer') : 'Nichts gefunden. Versuch es mit einem anderen Wort.'; c.scrollTop = 0;
  };
  ein.oninput = suche; return c;
}
