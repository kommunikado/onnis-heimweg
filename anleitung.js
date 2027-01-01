// Anleitung im Spiel. Bei jeder Änderung am Spiel hier mit anpassen.
// Abschnitte: [Überschrift, HTML]. Durchsuchbar sind die einzelnen Absätze und Listenpunkte.
const ANLEITUNG = [
  ['Installieren', `
    <p>Das Spiel läuft im Browser, ohne App Store und ohne Konto. Dafür braucht es eine Internetverbindung.</p>
    <p><b>Adresse:</b> kommunikado.github.io/onnis-heimweg</p>
    <h4>iOS (iPhone und iPad)</h4><ol><li>Die Adresse in <b>Safari</b> öffnen.</li><li>Auf <b>Teilen</b> tippen. Ist die Taste nicht zu sehen, zuerst das Seitenmenü neben der Adresse öffnen.</li><li><b>Zum Home-Bildschirm</b> wählen. Fehlt der Eintrag, vorher auf <b>Mehr anzeigen</b> tippen.</li><li><b>Als Web-App öffnen</b> einschalten und auf <b>Hinzufügen</b> tippen.</li></ol>
    <h4>Android (Chrome)</h4><ol><li>Die Adresse in <b>Chrome</b> öffnen.</li><li>Oben rechts auf die <b>drei Punkte</b> tippen.</li><li><b>Zum Startbildschirm hinzufügen</b> wählen.</li><li>Mit <b>Installieren</b> oder <b>Hinzufügen</b> bestätigen.</li></ol>
    <h4>Laptop</h4><p>Die Adresse im Browser öffnen und als Lesezeichen speichern.</p>
    <p>Danach das Spiel immer über das neue Symbol starten. Browser und Symbol können getrennte Spielstände haben.</p>`],
  ['Ersteinrichtung', `
    <p>Die Einrichtung ist auf jedem Gerät einmal nötig.</p>
    <ol><li>Auf dem Startbildschirm <b>Für Eltern</b> antippen und eine vierstellige PIN festlegen.</li><li>Bei Spielstand 1 und 2 den <b>Namen</b> des Kindes eintragen. Er bleibt nur auf diesem Gerät.</li><li>Für jedes Kind die <b>Fassung</b> wählen: Vorschule oder 2. Klasse. Die übrigen Einstellungen passen sich daran an.</li><li>Den <b>Tontest</b> starten und unter <b>Vorlesestimme</b> Erzähler, Wichtel oder eine Gerätestimme aussuchen.</li><li>Zum Schluss auf <b>Speichern</b> tippen.</li></ol>`],
  ['Einstellungen', `
    <h4>Für jedes Kind (unter „Für Eltern“)</h4>
    <ul><li><b>Vorlesen:</b> In der Vorschule an, in der 2. Klasse aus. Die Lautsprecher-Taste neben einer Aufgabe liest immer vor.</li><li><b>Onni läuft allein:</b> In der Vorschule an. Zum Springen wird getippt, vor Löchern wartet Onni.</li><li><b>Mit Herzen spielen (Vorschule):</b> Zu Beginn aus, Fehler kosten dann nichts. Wenn eingeschaltet und alle Herzen weg sind, geht es ab dem letzten Abschnitt weiter.</li><li><b>Wenn alle Herzen weg sind (2. Klasse):</b> „Station von vorn“ oder „Ab letztem Abschnitt“. Bei Brummel geht es immer mit der laufenden Runde weiter.</li><li><b>Zeit messen:</b> In den Stationen 1, 4 und 5. In der 2. Klasse zu Beginn an. Bei Rätseln, in der Pause und beim Vorlesen steht die Uhr.</li><li><b>Fortschritt löschen:</b> Setzt den Spielstand dieses Kindes zurück.</li></ul>
    <h4>Für das ganze Spiel</h4>
    <ul><li><b>Musik und Geräusche:</b> Die Lautsprecher-Taste oben im Spiel und auf der Landkarte öffnet die Auswahl. Beides lässt sich getrennt an- und ausschalten, das Spiel wartet solange. Ein roter Strich auf der Taste heißt: beides aus.</li><li><b>Testen:</b> Unter „Für Eltern“ sind alle Stationen offen, und es wird nichts gespeichert.</li></ul>`],
  ['So wird gespielt', `
    <p>Wichtel Onni wandert in sieben Stationen vom Taunus zur Werkstatt des Weihnachtsmanns am Nordpol. Jede Station bringt einen goldenen Buchstaben. Alle sieben zusammen ergeben das Zauberwort für die Tür.</p>
    <ol><li>Auf dem Startbildschirm den eigenen Namen antippen.</li><li>Auf der Landkarte die <b>goldene Zahl</b> antippen, dann <b>Los geht’s!</b></li><li>Sterne und Geschenke sammeln und unterwegs die Rätsel lösen.</li><li>Am Ende auf <b>Weiter</b> tippen. Onni wandert zur nächsten Station.</li></ol>
    <h4>Die sieben Stationen</h4>
    <ul class="stat"><li><b>1 Taunus:</b> Durch den Winterwald laufen und springen. Vorschule: zum Springen tippen. 2. Klasse: Mit den Tasten auf dem Bildschirm spielen, in der Luft gedrückt halten zum Gleiten. Über die Schneemonster springen oder ihnen auf den Kopf hüpfen. Geschenke hoch oben erreicht Onni in der 2. Klasse nur von der Plattform aus, in der Vorschule auch im Sprung.</li><li><b>2 Nordsee:</b> Die richtigen Fische fangen. Die Aufgabe steht am Anfang groß da und danach auf dem Schild oben. Das Boot mit dem Finger ziehen.</li><li><b>3 Dänemark:</b> Milch, Reis und Zimt im Dorf finden. Mit den vier Pfeiltasten laufen oder auf einen Weg tippen, dann läuft Onni selbst hin (2. Klasse höchstens sechs Felder weit). 2. Klasse: Im Dunkeln watschelt eine Gans immer dieselbe Runde. Wer sie berührt, verliert ein Herz.</li><li><b>4 Norwegen:</b> Auf den Trollberg klettern. Vorschule: einen leuchtenden Stein antippen. 2. Klasse: nach links und rechts ziehen.</li><li><b>5 Lappland:</b> Mit dem Schlitten fliegen. Halten zum Steigen, loslassen zum Sinken.</li><li><b>6 Eismeer:</b> Über das Eis zu Eisbär Bo rutschen. In die gewünschte Richtung wischen.</li><li><b>7 Nordpol:</b> Den Schneebällen von Brummel ausweichen. Nach oben oder unten tippen. Leuchtet eine Bahn gelb, heißt es: weg da!</li></ul>
    <p><b>Laptop:</b> Gespielt wird mit den Pfeiltasten und der Leertaste, in Station 4 mit der Maus.</p>
    <h4>Herzen, Rätsel, Medaillen und Mützen</h4>
    <ul><li><b>Herzen und Geschenke:</b> Mehr als drei Herzen gibt es nicht. In der 2. Klasse bringt ein Geschenk ein verlorenes Herz zurück.</li><li><b>Rätsel:</b> Es gibt Rechnen, Wörter und Knobeln. Die Aufgaben werden schwerer oder leichter, je nachdem, wie gut es klappt.</li><li><b>Tipp:</b> Die Taste mit der Glühbirne gibt einen Hinweis. Beim zweiten Tippen hilft Onni meist ein Stück weiter. Tipps kosten nichts.</li><li><b>Bilder-Sudoku:</b> Gesucht ist immer das Bild für das rote Feld mit dem Fragezeichen.</li><li><b>Medaillen:</b> Je Station bis zu drei: angekommen, alle drei Geschenke gefunden und jedes Rätsel ohne Fehler gelöst.</li><li><b>Mützen:</b> Die Taste mit Mütze und Stern oben auf der Landkarte zeigt alle Mützen. Neue gibt es ab 50, 100, 150, 250 und 400 Sternen. Die Sterne werden dabei nicht verbraucht.</li><li><b>Wiederholen:</b> Jede geschaffte Station kann beliebig oft noch einmal gespielt werden.</li></ul>`],
  ['Hilfe bei Problemen', `
    <ul><li><b>Kein Ton:</b> Zuerst die Lautsprecher-Taste oben prüfen, dann Lautstärke, Stummschaltung und Bluetooth. Danach den Tontest unter „Für Eltern“ starten.</li><li><b>Neue Version fehlt:</b> Das Spiel ganz schließen und neu öffnen, sonst zehn Minuten warten. Die Version steht unten auf dem Startbildschirm.</li><li><b>PIN vergessen:</b> Bei der PIN-Abfrage „PIN vergessen“ antippen und die Rechenaufgabe lösen.</li><li><b>Spielstand fehlt:</b> Prüfen, ob das Spiel über dasselbe Symbol auf demselben Gerät gestartet wurde. Spielstände werden nicht zwischen Geräten übertragen.</li><li><b>Spielstand behalten:</b> Er geht verloren, wenn die Website-Daten im Browser gelöscht werden, und kann auch beim Löschen des Symbols verloren gehen.</li><li><b>Von vorn beginnen:</b> „Für Eltern“ öffnen und beim Kind „Fortschritt löschen“ wählen.</li></ul>`],
];
const COPYRIGHT = '© 2026 Kommunikado';

// Suche: alle Wörter müssen im selben Absatz (oder in seiner Überschrift) vorkommen, Groß- und Kleinschreibung egal
function anleitungCard() {
  const norm = (t) => t.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const log = CHANGELOG.map((v) => `<h4>Version ${v[0]}, ${v[1]}</h4><ul>${v[2].map((x) => `<li>${x}</li>`).join('')}</ul>`).join('');
  const kopie = '<div class="btns"><button data-a="copy">Changelog kopieren</button></div>';
  const teile = [...ANLEITUNG, ['Changelog', kopie + log]];
  const c = card(`<div class="akopf"><h2>Anleitung</h2><p class="averz">Version ${VERSION}</p><div class="asuche"><input id="asuche" type="search" placeholder="Suchen …" aria-label="Anleitung durchsuchen" autocomplete="off" enterkeyhint="search"><button class="red" data-a="x">Schließen</button></div><p id="atreffer" role="status"></p></div>
    <nav class="anav">${teile.map((t, i) => `<button data-a="zu" data-i="${i}">${t[0]}</button>`).join('')}</nav>
    <div class="atext">${teile.map((t) => `<section><h3>${t[0]}</h3>${t[1]}</section>`).join('')}</div>
    <p class="ver">Onnis Heimweg, Version ${VERSION}<br>${COPYRIGHT} (<a href="https://kommunikado.com" target="_blank" rel="noopener">kommunikado.com</a>)</p>`, {
    x: () => { closeCard(); }, copy: (b) => { const t = 'Onnis Heimweg – Changelog\n\n' + CHANGELOG.map((v) => `Version ${v[0]} (${v[1]})\n` + v[2].map((x) => '- ' + x).join('\n')).join('\n\n'); navigator.clipboard.writeText(t).then(() => { b.textContent = 'Kopiert'; }, () => { b.textContent = 'Bitte Text markieren'; }); }, zu: (b) => { const s = c.querySelectorAll('.atext section')[+b.dataset.i]; c.scrollTop = s.offsetTop - c.querySelector('.akopf').offsetHeight - 6; },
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
