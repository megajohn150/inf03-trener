'use strict';
// INF.03 – trener: router i widoki. Sprawdzarki zadań i api() są w zadania.js, dane w dane/*.js.

const app = document.getElementById('app');
const miesza = t => { t = [...t]; for (let i = t.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [t[i], t[j]] = [t[j], t[i]]; } return t; };
const procent = (a, b) => b ? Math.round(100 * a / b) : 0;
const data = ms => new Date(ms).toLocaleDateString('pl-PL');
// Serwer na laptopie (nie 127.0.0.1): bez arkuszy próbnych i grafiki, bo te potrzebują plików w praca/ na Macu.
const ZDALNIE = !['127.0.0.1', 'localhost'].includes(location.hostname);
// Pliki z praca/ sprawdza tylko Mac. Na laptopie treść jest ta sama, a zamiast przycisku stoi ta informacja.
const NA_MACU = co => `<p class="prose"><strong>${co} na MacBooku.</strong> Kliknij tam dwukrotnie <code>start.command</code> w folderze <code>Coding/projects/web/inf03-trainer</code>, strona otworzy się sama.</p>`;
const BLAD_POL = ZDALNIE ? 'Brak połączenia z laptopem. Sprawdź, czy jest włączony.' : 'Brak połączenia z aplikacją. Uruchom start.command.';
const icon = id => `<svg class="ic" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const TONE = { sql: 'var(--t-blue)', php: 'var(--t-pink)', html: 'var(--t-yellow)', css: 'var(--t-sage)', js: 'var(--t-kraft)' };
const odmiana = (n, jeden, kilka, wiele) => n === 1 ? jeden : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? kilka : wiele;
const tematow = n => odmiana(n, 'temat', 'tematy', 'tematów');

// ---- postęp: plik na dysku, a localStorage jako zapas (Safari potrafi je wyczyścić) ----
const PUSTY = () => ({ czas: 0, abcd: {}, sql: {}, egz: [], ark: {}, szkic: {}, podglad: {}, zal: {}, egzData: '2027-06-01' });
let P = PUSTY();
async function wczytaj() {
  let lokalny = null, plik = null;
  try { lokalny = JSON.parse(localStorage.getItem('inf03')); } catch {}
  try { plik = await (await fetch('api.php?co=postep')).json(); } catch {}
  for (const x of [lokalny, plik]) if (x && x.czas > P.czas) P = { ...P, ...x };
}
// Zapisy idą po kolei z kopią stanu: odpowiedź na starszy zapis nie nadpisze nowszego na dysku.
let zapisy = Promise.resolve();
function zapisz() {
  P.czas = Date.now();
  try { localStorage.setItem('inf03', JSON.stringify(P)); } catch {}
  const kopia = structuredClone(P);
  return zapisy = zapisy.then(() => api('postep', kopia)).then(() => uwaga(''),
    () => uwaga(ZDALNIE ? 'Postęp jest zapisany tylko w przeglądarce, bo laptop nie odpowiada.' : 'Postęp jest zapisany tylko w przeglądarce. Uruchom start.command, żeby zapisywał się też na dysku.'));
}
function eksportuj() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(P, null, 1)], { type: 'application/json' }));
  a.download = `inf03-postep-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}
async function importuj(plik) {
  let x;
  try { x = JSON.parse(await plik.text()); } catch { x = null; }
  // Plik z zewnątrz: przyjmujemy tylko obiekt o kształcie postępu.
  if (!x || typeof x !== 'object' || Array.isArray(x) || typeof x.sql !== 'object' || typeof x.abcd !== 'object' || !Array.isArray(x.egz ?? []))
    return alert('To nie jest plik postępu z trenera INF.03.');
  if (!confirm('Wczytać postęp z pliku? Obecny postęp zostanie zastąpiony.')) return;
  P = { ...PUSTY(), ...x };
  await zapisz(); trasa();
}
async function resetuj() {
  if (!confirm('Usunąć cały postęp: zadania, teorię, egzaminy, arkusze i szkice? Tego nie da się cofnąć, chyba że masz kopię.')) return;
  P = { ...PUSTY(), egzData: P.egzData };
  await zapisz(); trasa();
}
function uwaga(t) { const u = document.getElementById('sysmsg'); u.querySelector('span').textContent = t; u.hidden = !t; }

// ---- rejestr zadań i liczniki (P.sql przechowuje wyniki zadań ze wszystkich kursów, 1 = zaliczone) ----
const ZADANIE = {};
for (const k of KURSY) for (const t of k.tematy) t.zadania.forEach((z, i) => { ZADANIE[z.id] = { z, k, t, n: i + 1 }; });
const zrobione = t => t.zadania.filter(z => P.sql[z.id] === 1).length;
const wKursie = k => k.tematy.reduce((s, t) => [s[0] + zrobione(t), s[1] + t.zadania.length], [0, 0]);
// Pytanie jest opanowane po UMIE dobrych odpowiedziach z rzędu; n to bieżąca seria (stary zapis bez n: ok liczy się jako 1).
const UMIE = 2;
const seriaDobrych = q => P.abcd[q.id]?.n ?? P.abcd[q.id]?.ok ?? 0;
const umie = q => seriaDobrych(q) >= UMIE;
const zapiszOdp = (q, ok, czas) => { P.abcd[q.id] = { ok: +ok, n: ok ? seriaDobrych(q) + 1 : 0, czas }; };
const kurs = id => KURSY.find(k => k.id === id);
const DZ = Object.keys(DZIALY).map(d => ({ d, nazwa: DZIALY[d], q: ABCD.filter(q => q.d == d) }));

// ---- następna porcja: na zmianę teoria → SQL/PHP/JS → HTML/CSS, gdy wszystko zrobione: powtórka ----
function nastepne() {
  const grupy = [['abcd'], ['sql', 'php', 'js'], ['html', 'css']];
  const cel = g => {
    if (g[0] === 'abcd') return ABCD.some(q => !umie(q)) ? { href: '#/abcd/wszystkie', label: 'Teoria · seria 10 pytań' } : null;
    for (const id of g) { const k = kurs(id), t = k.tematy.find(t => zrobione(t) < t.zadania.length); if (t) return { href: `#/kurs/${id}/${t.id}`, label: `${k.nazwa} · ${t.tytul}` }; }
    return null;
  };
  const teraz = grupy.findIndex(g => g.includes(P.ost));
  for (let i = 1; i <= 3; i++) { const c = cel(grupy[(teraz + i) % 3]); if (c) return c; }
  return { href: '#/powtorka', label: 'Powtórka' };
}
function idzDalej() { const { href } = nastepne(); if (location.hash === href) trasa(); else location.hash = href; }

// ---- wspólne kawałki ----
const pasek = (a, b) => `<span class="bar" aria-hidden="true"><i style="--p:${procent(a, b)}%"></i></span>`;
const wstecz = (href, label) => `<a class="back" href="${href}">${icon('back')}${esc(label)}</a>`;
const kod = s => `<pre><code>${esc(s)}</code></pre>`;
const tabela = (kolumny, wiersze) => `<div class="rtable"><table><thead><tr>${kolumny.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${wiersze.map(w => `<tr>${w.map(v => v === null ? '<td class="null">NULL</td>' : `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const bladTekst = err => err instanceof TypeError || err instanceof SyntaxError ? BLAD_POL : err.message;
let zegary = [];
const co = (fn, ms) => { fn(); zegary.push(setInterval(fn, ms)); };
const stopZegary = () => { zegary.forEach(clearInterval); zegary = []; };
const mmss = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
const hms = s => `${s / 3600 | 0}:${String((s / 60 | 0) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// ---- start ----
function start() {
  // Ostatnie 4 tygodnie liczone w dniach.
  const dni = Math.max(0, Math.ceil((new Date(P.egzData + 'T00:00') - Date.now()) / 864e5));
  const [ile, jedn] = dni < 28 ? [dni, dni === 1 ? 'dzień' : 'dni'] : [Math.ceil(dni / 7), 'tyg.'];
  const dataEgz = new Date(P.egzData + 'T00:00').toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
  const n = nastepne();
  const nieudane = Object.keys(P.sql).filter(id => P.sql[id] === 0 && ZADANIE[id]).map(id => ZADANIE[id]);
  const zleQ = ABCD.filter(q => P.abcd[q.id] && !P.abcd[q.id].ok).length;
  const kartki = [
    P.egzTrwa ? `<a class="note note--kraft" href="#/egzamin">Egzamin ABCD w toku. Zegar biegnie dalej, dokończ go.</a>` : '',
    ...nieudane.slice(0, 2).map(x => `<a class="note note--pink" href="#/powtorka">${esc(x.k.nazwa)} · zadanie ${x.n}<br><span class="note__sub">${esc(x.t.tytul)}</span></a>`),
    zleQ ? `<a class="note note--blue" href="#/abcd/wszystkie">Teoria: pytania z błędem: ${zleQ}. Wrócą po przerwie, najwcześniej pojutrze.</a>` : '',
  ].filter(Boolean);
  if (nieudane.length > 2) kartki.push(`<a class="note" href="#/powtorka">i jeszcze ${nieudane.length - 2} w powtórce</a>`);
  const egz = P.egz.at(-1), ark = Object.entries(P.ark).filter(([, a]) => a.max);
  const tytulArk = id => ARKUSZE.find(x => x.id === id)?.tytul ?? 'INF.03 ' + (SESJE.find(s => 's-' + s.id === id)?.nazwa ?? id.replace('s-', '').replace('-', ' '));
  app.innerHTML = `
  <section class="today">
    <div class="sheet taped today__main">
      <p class="dateline">${esc(new Date().toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</p>
      <h1 class="title" tabindex="-1">Co dziś ćwiczymy?</h1>
      <p class="lead">Jedna porcja zajmuje około 15–20 minut. Najpierw wracają Twoje błędy, potem nowe rzeczy.</p>
      <div class="actions">
        <a class="btn btn--primary" href="${n.href}">Ucz się dalej</a>
        <a class="btn" href="#/powtorka">Powtórka</a>
      </div>
      <p class="upnext">Następna porcja: <strong>${esc(n.label)}</strong></p>
    </div>
    <aside class="today__side" aria-label="Twój stan">
      <p class="countdown">do egzaminu: <button class="ring ring--btn" data-act="data-egz" title="Egzamin: ${esc(dataEgz)}. Kliknij, żeby zmienić datę." aria-label="${ile} ${jedn} do egzaminu (${esc(dataEgz)}). Zmień datę egzaminu"><strong>${ile}</strong><svg aria-hidden="true"><use href="#i-ring"/></svg></button> ${jedn}</p>
      <label class="countdown__data" hidden>Data egzaminu <input type="date" id="egzData" value="${esc(P.egzData)}"></label>
      <div class="notes">${kartki.join('') || '<div class="note">Tu przyklejają się Twoje błędy. Wracają jako pierwsze.</div>'}</div>
    </aside>
  </section>
  <section class="board">
    <div class="sheet">
      <svg class="clip" aria-hidden="true"><use href="#i-clip"/></svg>
      <h2 class="h2">Praktyka</h2>
      ${KURSY.map(k => { const [d, w] = wKursie(k); return `<a class="prow" href="#/kurs/${k.id}"><span class="prow__name"><span class="swatch" style="--tape:${TONE[k.id]}"></span>${esc(k.nazwa)}</span><span class="prow__val">${d} z ${w}</span>${pasek(d, w)}</a>`; }).join('')}
      <a class="board__more" href="#/poradniki">Poradniki: egzamin, grafika, phpMyAdmin ${icon('chev')}</a>
    </div>
    <div class="sheet taped taped--r" style="--tape:var(--t-blue)">
      <h2 class="h2">Teoria</h2>
      <p class="muted board__note">Pytanie jest opanowane po ${UMIE} dobrych odpowiedziach z rzędu.</p>
      ${DZ.map(({ d, nazwa, q }) => { const u = q.filter(umie).length; return `<a class="prow" href="#/abcd/${d}"><span class="prow__name">${esc(nazwa)}</span><span class="prow__val">${u} z ${q.length}</span>${pasek(u, q.length)}</a>`; }).join('')}
    </div>
    <div class="sheet sheet--kraft">
      <svg class="pin" aria-hidden="true"><use href="#i-pin"/></svg>
      <h2 class="h2">Wyniki</h2>
      <p class="res">${egz ? `Egzamin ABCD: <strong>${procent(egz.pkt, egz.max)}%</strong> (${data(egz.czas)}), cel 80%` : 'Egzamin ABCD: jeszcze nie rozwiązany'}
        ${P.egz.length > 1 ? `<small class="res__hist">Wcześniej: ${P.egz.slice(-5, -1).reverse().map(e => `${procent(e.pkt, e.max)}%`).join(' · ')}</small>` : ''}</p>
      ${ark.map(([id, a]) => `<p class="res">${esc(tytulArk(id))}: <strong>${procent(a.pkt, a.max)}%</strong> (${data(a.czas)}), cel 85%</p>`).join('') || '<p class="res">Arkusz praktyczny: jeszcze nie oceniony</p>'}
      <div class="tools">
        <button class="btn btn--quiet" data-act="eksport">Pobierz kopię postępu</button>
        <button class="btn btn--quiet" data-act="import">Wczytaj kopię</button>
        <button class="btn btn--quiet" data-act="reset-postep">Zacznij od nowa</button>
        <input type="file" id="importPlik" accept=".json,application/json" hidden>
      </div>
    </div>
  </section>`;
}

// ---- kursy i tematy ----
function kursy() {
  app.innerHTML = `
  <div class="pagehead"><h1 class="title" tabindex="-1">Praktyka</h1><p class="muted">Kursy z zadaniami sprawdzanymi od razu.</p></div>
  <div class="sheet notebook">
    ${KURSY.map((k, i) => { const [d, w] = wKursie(k); return `<a class="nrow is-big" href="#/kurs/${k.id}"><span class="nrow__num">${i + 1}</span><span class="nrow__name">${esc(k.nazwa)}<small>${k.tematy.length} ${tematow(k.tematy.length)}</small></span>${pasek(d, w)}<span class="nrow__val">${d} z ${w}</span></a>`; }).join('')}
  </div>`;
}
function kursLista(id) {
  const k = kurs(id);
  if (!k) return kursy();
  const [d, w] = wKursie(k);
  app.innerHTML = `
  ${wstecz('#/kurs', 'Praktyka')}
  <div class="pagehead"><h1 class="title" tabindex="-1">${esc(k.nazwa)}</h1><p class="muted">${k.tematy.length} ${tematow(k.tematy.length)} · ${d} z ${w} zadań</p></div>
  <div class="sheet notebook">
    ${k.tematy.map((t, i) => { const z = zrobione(t), n = t.zadania.length; return `<a class="nrow" href="#/kurs/${k.id}/${t.id}"><span class="nrow__num">${i + 1}</span><span class="nrow__name">${esc(t.tytul)}</span>${pasek(z, n)}<span class="nrow__val">${z === n ? `${icon('tick')}<span class="sr">${z} z ${n}</span>` : `${z} z ${n}`}</span></a>`; }).join('')}
  </div>`;
}
const TABELE = `klienci   (id, imie, nazwisko, miasto, rok_urodzenia)
produkty  (id, nazwa, kategoria, cena, ilosc)
zamowienia(id, klient_id → klienci.id, data_zam, status)
pozycje   (id, zamowienie_id → zamowienia.id, produkt_id → produkty.id, sztuk)`;

// „Z podglądem”: rozwiązanie było odkryte; znika po zaliczeniu bez odkrywania, a do tego czasu zadanie wraca w powtórce.
const ODZNAKA = '<span class="badge" title="Rozwiązanie było podejrzane. Zrób to zadanie jeszcze raz samodzielnie.">z podglądem</span>';
function odznacz(art) {
  const head = art.querySelector('.task__head');
  head.querySelector('.badge')?.remove();
  if (P.podglad[art.dataset.id]) head.insertAdjacentHTML('beforeend', ODZNAKA);
}
function zadanieHtml({ z, k, n }, i) {
  return `
  <article class="task sheet taped" data-id="${z.id}" style="--tape:${TONE[k.id]}">
    <div class="task__head"><h2 class="task__title">${esc(k.nazwa)} · zadanie ${n}</h2>${P.sql[z.id] === 1 ? `${icon('tick')}<span class="sr">zaliczone</span>` : ''}${P.podglad[z.id] ? ODZNAKA : ''}</div>
    <p class="task__prompt">${esc(z.t)}</p>
    ${z.html && k.id !== 'html' ? `<details class="folder"><summary>${icon('chev')}Kod HTML, na którym działasz</summary>${kod(z.html)}</details>` : ''}
    <label class="sr" for="ta-${i}-${z.id}">Twoje rozwiązanie</label>
    <textarea class="code-input" id="ta-${i}-${z.id}" rows="${k.id === 'sql' ? 3 : 7}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" data-gramm="false">${esc(P.szkic[z.id] ?? z.start ?? '')}</textarea>
    <div class="actions">
      <button class="btn btn--primary" data-act="sprawdz">Sprawdź</button>
      <button class="btn" data-act="pod">Podpowiedź</button>
      <button class="btn btn--quiet" data-act="odp">Pokaż rozwiązanie</button>
      <button class="btn btn--quiet" data-act="reset-kod">Od nowa</button>
      <kbd class="shortcut">⌘ / Ctrl + Enter</kbd>
    </div>
    <div class="task__result" role="status" aria-live="polite"></div>
    <div class="task__extra"></div>
    <div class="task__aids"></div>
    <div class="task__preview"></div>
  </article>`;
}
function temat(kId, tId) {
  const k = kurs(kId), t = k?.tematy.find(x => x.id === tId);
  if (!t) return kursLista(kId);
  const nast = k.tematy[k.tematy.indexOf(t) + 1];
  app.innerHTML = `
  <div class="topic">
    <div>${wstecz(`#/kurs/${k.id}`, k.nazwa)}<h1 class="title" tabindex="-1">${esc(t.tytul)}</h1></div>
    <article class="sheet prose">${t.lekcja}</article>
    ${['sql', 'php'].includes(k.id) ? `<details class="folder"><summary>${icon('chev')}Tabele, na których ćwiczysz</summary>${kod(TABELE)}
      <div class="folder__in dbview">
        <div class="actions">${['klienci', 'produkty', 'zamowienia', 'pozycje'].map(t => `<button class="btn" data-act="tabela" data-t="${t}">Pokaż ${t}</button>`).join('')}</div>
        <label class="label" for="konsola">Konsola bez oceniania. Każde uruchomienie startuje od świeżej bazy.</label>
        <textarea class="konsola" id="konsola" rows="2" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" data-gramm="false"></textarea>
        <div class="actions"><button class="btn btn--primary" data-act="uruchom">Uruchom</button><kbd class="shortcut">⌘ / Ctrl + Enter</kbd></div>
        <div class="dbview__out" role="status" aria-live="polite"></div>
      </div></details>` : ''}
    ${t.zadania.map((z, i) => zadanieHtml(ZADANIE[z.id], i)).join('')}
    <div>${nast ? `<a class="btn btn--primary" href="#/kurs/${k.id}/${nast.id}">Następny temat: ${esc(nast.tytul)}</a>` : '<button class="btn btn--primary" data-act="dalej">Dalej</button>'}</div>
  </div>`;
}
function powtorka(pomin = []) {
  const pula = [...new Set([...Object.keys(P.sql), ...Object.keys(P.podglad)])].filter(id => ZADANIE[id]);
  // Najpierw nieudane, potem z podglądem rozwiązania, potem zaliczone najdawniej (bez daty = stary zapis, czyli najdawniej).
  const grupa = id => P.sql[id] === 0 ? 0 : P.podglad[id] ? 1 : 2;
  const kolejka = [0, 1].flatMap(g => miesza(pula.filter(id => grupa(id) === g)))
    .concat(miesza(pula.filter(id => grupa(id) === 2)).sort((a, b) => (P.zal[a] ?? 0) - (P.zal[b] ?? 0)));
  // „Inne zadania” pomija te, które były na ekranie; gdy nic nie zostaje, zaczyna od początku kolejki.
  const reszta = kolejka.filter(id => !pomin.includes(id));
  const lista = (reszta.length ? reszta : kolejka).slice(0, 5);
  app.innerHTML = lista.length ? `
  <div class="topic">
    <div class="pagehead"><h1 class="title" tabindex="-1">Powtórka</h1></div>
    <p class="lead">Pięć zadań, które już robiłeś/aś: najpierw te nieudane, potem te z podglądem rozwiązania, na końcu zaliczone najdawniej.</p>
    ${lista.map((id, i) => zadanieHtml(ZADANIE[id], i)).join('')}
    <div><button class="btn" data-act="inne">Inne zadania</button></div>
  </div>` : `
  <div class="topic">
    <h1 class="title" tabindex="-1">Powtórka</h1>
    <div class="note stub pop"><p>Najpierw zrób kilka zadań.</p><p><button class="btn btn--primary" data-act="dalej">Ucz się dalej</button></p></div>
  </div>`;
}

// ---- sprawdzanie zadania ----
async function sprawdz(art) {
  const { z, k } = ZADANIE[art.dataset.id];
  const wynik = art.querySelector('.task__result'), extra = art.querySelector('.task__extra'), podglad = art.querySelector('.task__preview');
  wynik.className = 'task__result'; wynik.textContent = 'Sprawdzam…'; extra.innerHTML = '';
  podglad.innerHTML = '<p class="label frame-label">Podgląd strony · <span>700</span> px</p><div class="frame" data-w="700" data-h="420"></div>';
  const ramkaBox = podglad.querySelector('.frame');
  try {
    const kodUcznia = art.querySelector('textarea').value;
    const o = await sprawdzZadanie(k.id, z, kodUcznia, ramkaBox);
    const widoczna = ramkaBox.querySelector('iframe:not(.ukryta)');
    if (widoczna) { ramkaBox.dataset.w = parseInt(widoczna.style.width) || 700; podglad.querySelector('.frame-label span').textContent = ramkaBox.dataset.w; dopasujRamki(); }
    else podglad.innerHTML = '';
    wynik.classList.add(o.ok ? 'is-ok' : 'is-bad');
    wynik.innerHTML = `${icon(o.ok ? 'tick' : 'cross')}<span>${o.ok ? 'Dobrze!' : esc(o.powod)}</span>`;
    const co = z.sprawdz ? 'stan bazy' : 'wynik';
    if (o.kolumny?.length) extra.innerHTML = (o.ok ? '' : `<p class="label">Twój ${co}</p>`) + tabela(o.kolumny, o.wiersze);
    if (!o.ok && o.oczekiwane?.kolumny) extra.innerHTML += `<details class="folder expect"><summary>${icon('chev')}Pokaż oczekiwany ${co}</summary><div class="folder__in">${tabela(o.oczekiwane.kolumny, o.oczekiwane.wiersze)}</div></details>`;
    if (o.wyjscie !== undefined && !o.ok) extra.innerHTML += `${o.dane ? `<p class="test-data">Dane testu: <code>${esc(o.dane)}</code></p>` : ''}<div class="cmp"><figure><figcaption class="label">Twój wynik</figcaption>${kod(o.wyjscie || '(pusto)')}</figure><figure><figcaption class="label">Oczekiwany</figcaption>${kod(o.oczekiwane || '(pusto)')}</figure></div>`;
    if (o.log?.length) extra.innerHTML += `<figure class="console"><figcaption class="label">Konsola (console.log)</figcaption>${kod(o.log.join('\n'))}</figure>`;
    if (!o.ok && kodUcznia.trim()) {
      extra.insertAdjacentHTML('afterbegin', '<div class="why"><button class="btn">Dlaczego źle?</button><div role="status" aria-live="polite"></div></div>');
      extra.querySelector('.why button').onclick = e => dlaczego(e.currentTarget, { typ: k.nazwa, zadanie: z.t, wzor: z.wzor, kod: kodUcznia, wynik: JSON.stringify(o),
        kontekst: [['sql', 'php'].includes(k.id) ? TABELE : '', k.id !== 'html' && z.html || ''].join('\n') });
    }
    if (o.ok && !art.querySelector('.task__head .ic')) art.querySelector('.task__head').insertAdjacentHTML('beforeend', `${icon('tick')}<span class="sr">zaliczone</span>`);
    if (P.sql[z.id] !== 1) P.sql[z.id] = o.ok ? 1 : 0; // raz zaliczone zostaje zaliczone
    if (o.ok) P.zal[z.id] = Date.now(); // ostatnie zaliczenie: powtórka zaczyna od najdawniejszych
    if (o.ok && !art.querySelector('[data-aid="odp"]')) delete P.podglad[z.id];
    odznacz(art);
    P.ost = k.id; zapisz();
  } catch (err) {
    if (!ramkaBox.querySelector('iframe:not(.ukryta)')) podglad.innerHTML = '';
    wynik.classList.add('is-bad');
    wynik.innerHTML = `${icon('cross')}<span>${esc(bladTekst(err))}</span>`;
  }
}
// AI tłumaczy błąd w kodzie, który był sprawdzany. Nie liczy się jako podgląd rozwiązania.
async function dlaczego(b, dane) {
  const gdzie = b.nextElementSibling;
  b.disabled = true;
  gdzie.innerHTML = '<p class="label">Czytam Twój kod, zwykle kilka sekund…</p>';
  try {
    gdzie.innerHTML = `<div class="note pop">${esc((await api('dlaczego', dane)).dlaczego)}</div><p class="label">Wyjaśnienie pisze AI i może się pomylić.</p>`;
    b.remove();
  } catch (err) {
    gdzie.innerHTML = `<p class="task__result is-bad">${icon('cross')}<span>${esc(bladTekst(err))}</span></p>`;
    b.disabled = false;
  }
}
async function uruchomSql(box) {
  const out = box.querySelector('.dbview__out');
  out.innerHTML = '<p class="label">Uruchamiam…</p>';
  try {
    const o = await api('uruchom', { sql: box.querySelector('.konsola').value });
    out.innerHTML = o.powod ? `<p class="task__result is-bad">${icon('cross')}<span>${esc(o.powod)}</span></p>`
      : o.kolumny ? tabela(o.kolumny, o.wiersze) + (o.wiersze.length >= 100 ? '<p class="label">Pokazano pierwsze 100 wierszy.</p>' : '')
      : `<p class="label">Polecenie wykonane, zmienione wiersze: ${o.zmienione}. Następne uruchomienie znów zacznie od świeżej bazy.</p>`;
  } catch (err) {
    out.innerHTML = `<p class="task__result is-bad">${icon('cross')}<span>${esc(bladTekst(err))}</span></p>`;
  }
}
function pomoc(art, rodzaj) {
  const { z } = ZADANIE[art.dataset.id], gdzie = art.querySelector('.task__aids');
  if (gdzie.querySelector(`[data-aid="${rodzaj}"]`)) return;
  if (rodzaj === 'odp') { P.podglad[z.id] = 1; odznacz(art); zapisz(); }
  gdzie.insertAdjacentHTML(rodzaj === 'pod' ? 'afterbegin' : 'beforeend', rodzaj === 'pod'
    ? `<div class="note pop" data-aid="pod" role="note" aria-label="Podpowiedź">${esc(z.pod)}</div>`
    : `<div class="solution" data-aid="odp"><p class="label">Rozwiązanie wzorcowe</p>${kod(z.wzor)}</div>`);
}

// ---- teoria: lista działów (jak kursy w Praktyce), potem seria 10 pytań ----
function teoria() {
  app.innerHTML = `
  <div class="pagehead"><h1 class="title" tabindex="-1">Teoria</h1><p class="muted">Serie po 10 pytań: najpierw Twoje błędy, potem nowe. Odpowiedziane pytania wracają najwcześniej pojutrze; opanowane po ${UMIE} dobrych z rzędu.</p></div>
  <div class="actions series-all"><a class="btn btn--primary" href="#/abcd/wszystkie">Seria ze wszystkich działów</a></div>
  <div class="sheet notebook">
    ${DZ.map(({ d, nazwa, q }, i) => { const u = q.filter(umie).length; return `<a class="nrow" href="#/abcd/${d}"><span class="nrow__num">${i + 1}</span><span class="nrow__name">${esc(nazwa)}<small>${q.length} ${odmiana(q.length, 'pytanie', 'pytania', 'pytań')}</small></span>${pasek(u, q.length)}<span class="nrow__val">${u === q.length ? `${icon('tick')}<span class="sr">${u} z ${q.length}</span>` : `${u} z ${q.length}`}</span></a>`; }).join('')}
  </div>`;
}
let SER = null;
// Pytanie po odpowiedzi wraca najwcześniej pojutrze (kalendarzowo, nie po 48 h).
const dzien = t => { const d = new Date(t); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000; };
const poPrzerwie = q => { const a = P.abcd[q.id]; return !a || !a.czas || dzien(Date.now()) - dzien(a.czas) >= 2; };
function abcd(dzial) {
  const pula = miesza(ABCD.filter(q => !dzial || q.d == dzial));
  // Najpierw błędy, potem raz trafione (do utrwalenia), potem nowe, na końcu opanowane, najdawniej widziane jako pierwsze.
  const waga = q => { const a = P.abcd[q.id]; return !a ? 2 : !a.ok ? 0 : !umie(q) ? 1 : 3 + a.czas; };
  const kolejnosc = t => t.sort((a, b) => waga(a) - waga(b));
  // Przy braku pytań po przerwie seria dopełnia się świeżymi.
  const seria = [...kolejnosc(pula.filter(poPrzerwie)), ...kolejnosc(pula.filter(q => !poPrzerwie(q)))].slice(0, 10);
  if (!seria.length) { location.hash = '#/abcd'; return; } // nieistniejący dział
  SER = { dzial, seria: seria.map(q => ({ q, o: miesza(q.o) })), i: 0, pkt: 0, gotowe: false };
  pytanie();
}
function pytanie() {
  const { q, o } = SER.seria[SER.i], ile = SER.seria.length;
  SER.gotowe = false;
  app.innerHTML = `
  <div class="series">
    ${wstecz('#/abcd', 'Teoria')}
    <div class="qmeta"><span>Pytanie ${SER.i + 1} z ${ile} · ${esc(DZIALY[q.d])} · klawisze 1–4</span>
      <span class="pips" aria-hidden="true">${SER.seria.map((_, n) => `<i class="${n < SER.i ? 'is-done' : n === SER.i ? 'is-now' : ''}"></i>`).join('')}</span></div>
    <div class="sheet taped" style="--tape:var(--t-blue)">
      <h1 class="q" tabindex="-1">${esc(q.p)}</h1>
      ${q.kod ? kod(q.kod) : ''}
      <ol class="answers">${o.map((x, n) => `<li><button class="answer" data-act="odpowiedz" data-n="${n}"><span class="answer__key">${'ABCD'[n]}</span><span>${esc(x)}</span><span class="answer__mark"></span></button></li>`).join('')}<li class="answers__nie-wiem"><button class="answer answer--nie-wiem" data-act="odpowiedz" data-n="4"><span class="answer__key">?</span><span>Nie wiem</span><span class="answer__mark"></span></button></li></ol>
      <div class="feedback" role="status" aria-live="polite"></div>
    </div>
  </div>`;
}
function odpowiedz(n) {
  if (!SER || SER.gotowe) return;
  SER.gotowe = true;
  const { q, o } = SER.seria[SER.i], ok = o[n] === q.o[0];
  SER.pkt += ok;
  zapiszOdp(q, ok, Date.now()); P.ost = 'abcd'; zapisz();
  app.querySelectorAll('.answer').forEach((b, m) => {
    b.disabled = true;
    const znak = b.querySelector('.answer__mark');
    if (m === n) b.querySelector('.answer__key').insertAdjacentHTML('beforeend', '<svg class="keyring" aria-hidden="true"><use href="#i-ring"/></svg>');
    if (o[m] === q.o[0]) { b.classList.add('is-correct'); znak.innerHTML = `${icon('tick')}<span class="sr">poprawna</span>`; }
    else if (m === n) { b.classList.add('is-wrong'); znak.innerHTML = `${icon('cross')}<span class="sr">Twoja odpowiedź, błędna</span>`; }
  });
  const fb = app.querySelector('.feedback');
  fb.innerHTML = `<div class="note note--${ok ? 'sage' : 'pink'} pop"><p class="verdict">${icon(ok ? 'tick' : 'cross')} ${ok ? (seriaDobrych(q) === UMIE ? 'Dobrze, opanowane' : 'Dobrze') : `Poprawna: ${esc(q.o[0])}`}</p><p>${esc(q.w)}</p></div>
    <button class="btn btn--primary" data-act="nastepne-pytanie">Dalej</button>`;
  fb.querySelector('button').focus();
}
function nastepnePytanie() {
  if (++SER.i < SER.seria.length) return pytanie(), fokus();
  const ile = SER.seria.length;
  app.innerHTML = `
  <div class="series">
    <div class="sheet taped endcard">
      <h1 class="title" tabindex="-1">${SER.pkt === ile ? 'Wzorowo!' : 'Błędy wrócą najwcześniej pojutrze.'}</h1>
      <p class="score">${SER.pkt} z ${ile}</p>
      <div class="actions"><button class="btn btn--primary" data-act="dalej">Ucz się dalej</button><button class="btn" data-act="seria">Jeszcze jedna seria</button></div>
    </div>
  </div>`;
  fokus();
}

// ---- egzamin ABCD ----
// Trwający egzamin siedzi w P.egzTrwa (id pytań, kolejność odpowiedzi, zaznaczenia), więc przeżyje wyjście i odświeżenie.
let EGZ = null;
const PYT = Object.fromEntries(ABCD.map(q => [q.id, q]));
function egzamin() {
  EGZ = null;
  if (P.egzTrwa) return egzaminRysuj();
  app.innerHTML = `
  <div class="topic">
    <div class="sheet taped today__main">
      <h1 class="title" tabindex="-1">Egzamin ABCD</h1>
      <p class="lead">40 losowych pytań, 60 minut, próg 50% (Twój cel: 80%). Jak na egzaminie: wynik dopiero na końcu.</p>
      <div class="actions"><button class="btn btn--primary" data-act="egzamin-start">Start</button></div>
    </div>
  </div>`;
}
function egzaminStart() {
  const pytania = miesza(ABCD).slice(0, 40);
  P.egzTrwa = { q: pytania.map(q => q.id), o: pytania.map(q => miesza(q.o.map((_, i) => i))), odp: {}, koniec: Date.now() + 36e5 };
  zapisz();
  egzaminRysuj();
}
function egzaminRysuj() {
  const t = P.egzTrwa;
  EGZ = { pytania: t.q.map((id, n) => ({ q: PYT[id], o: t.o[n].map(i => PYT[id]?.o[i]) })).filter(x => x.q), koniec: t.koniec };
  app.innerHTML = `
  <div class="exam">
    <form class="sheet" id="test" aria-labelledby="exT">
      <h1 class="title" id="exT" tabindex="-1">Egzamin ABCD</h1>
      ${EGZ.pytania.map(({ q, o }, n) => `
      <fieldset class="eq"><legend><span class="eq__n">${n + 1}.</span><span>${esc(q.p)}</span></legend>
        ${q.kod ? kod(q.kod) : ''}
        <div class="opts">${o.map((x, m) => `<label class="opt"><input type="radio" name="${esc(q.id)}" value="${m}"${t.odp[q.id] == m ? ' checked' : ''}><span>${esc(x)}</span></label>`).join('')}</div>
      </fieldset>`).join('')}
      <div class="exam__end"><button class="btn btn--primary">Zakończ</button></div>
    </form>
    <aside class="note timer" aria-label="Czas egzaminu">Zostało <strong id="zegar">60:00</strong></aside>
  </div>`;
  const f = document.getElementById('test');
  f.onchange = e => { t.odp[e.target.name] = e.target.value; zapisz(); };
  f.onsubmit = e => {
    e.preventDefault();
    const puste = EGZ.pytania.length - new Set([...new FormData(f).keys()]).size;
    if (!puste || confirm(`Bez odpowiedzi: ${puste}. Zakończyć?`)) egzaminKoniec();
  };
  co(() => {
    const s = Math.max(0, Math.round((EGZ.koniec - Date.now()) / 1000));
    const el = document.getElementById('zegar');
    if (el) el.textContent = mmss(s);
    if (!s) egzaminKoniec();
  }, 1000);
  fokus();
}
function egzaminKoniec() {
  if (!EGZ || EGZ.wynik) return;
  EGZ.wynik = true;
  stopZegary();
  const odp = new FormData(document.getElementById('test')), czas = Date.now(), pytania = EGZ.pytania;
  const zle = pytania.filter(({ q, o }) => {
    const ok = odp.has(q.id) && o[odp.get(q.id)] === q.o[0];
    zapiszOdp(q, ok, czas);
    return !ok;
  });
  const pkt = pytania.length - zle.length;
  // Wynik w każdym dziale, od najsłabszego.
  const dzialy = Object.keys(DZIALY).map(d => {
    const p = pytania.filter(x => x.q.d == d);
    return { d, n: p.length, ok: p.filter(x => !zle.includes(x)).length };
  }).filter(x => x.n).sort((a, b) => a.ok / a.n - b.ok / b.n);
  delete P.egzTrwa;
  P.egz.push({ czas, pkt, max: pytania.length }); zapisz();
  app.innerHTML = `
  <div class="topic">
    <div class="sheet taped">
      <h1 class="title" tabindex="-1">${pkt * 2 >= pytania.length ? 'Zdane!' : 'Jeszcze nie tym razem.'}</h1>
      <p class="score">${pkt} z ${pytania.length} (${procent(pkt, pytania.length)}%)</p>
      <a class="btn btn--primary" href="#/">Na start</a>
    </div>
    <div class="sheet">
      <h2 class="h2">Według działów</h2>
      ${dzialy.map(x => `<a class="prow" href="#/abcd/${x.d}"><span class="prow__name">${esc(DZIALY[x.d])}</span><span class="prow__val">${x.ok} z ${x.n} · ćwicz ten dział ${icon('chev')}</span>${pasek(x.ok, x.n)}</a>`).join('')}
    </div>
    ${zle.length ? `<h2 class="h2">Błędne odpowiedzi</h2><div class="wrongs">${zle.map(({ q, o }) => `
      <div class="sheet"><p><strong>${esc(q.p)}</strong></p>${q.kod ? kod(q.kod) : ''}
        <p class="yours">Twoja odpowiedź: ${odp.has(q.id) ? esc(o[odp.get(q.id)]) : 'brak'}</p>
        <p class="right">Poprawna: ${esc(q.o[0])}</p><p class="muted">${esc(q.w)}</p></div>`).join('')}</div>` : ''}
  </div>`;
  scrollTo(0, 0);
  fokus();
}

// ---- arkusze ----
function arkusze() {
  const wynik = id => P.ark[id]?.max ? procent(P.ark[id].pkt, P.ark[id].max) + '%' : '';
  app.innerHTML = `
  <div class="pagehead"><h1 class="title" tabindex="-1">Arkusze praktyczne</h1></div>
  <p class="lead" style="margin-bottom:40px">Najpierw arkusze próbne z automatyczną oceną, potem prawdziwe sesje jako próba generalna. Próg: 75%, Twój cel: 85%.</p>
  <h2 class="h2 section-h">Próbne, oceniane automatycznie</h2>
  <div class="mocks">
    ${ARKUSZE.map((a, i) => `<a class="sheet taped mock ${i % 2 ? 'taped--r' : ''}" href="#/arkusz/${a.id}" style="--tape:var(${i % 2 ? '--t-sage' : '--t-blue'})">
      <h3 class="h2">${esc(a.tytul)}</h3><p class="muted">${esc(a.rodzaj)} · ${a.minuty} min</p>
      ${wynik(a.id) ? `<p class="mock__res">${wynik(a.id)}</p>` : ''}</a>`).join('')}
  </div>
  <h2 class="h2 section-h">Prawdziwe sesje CKE</h2>
  <div class="sheet notebook sessions">
    ${SESJE.map((s, i) => `<a class="nrow" href="#/sesja/${s.id}"><span class="nrow__num">${i + 1}</span><span class="nrow__name">${esc(s.nazwa)}<small>${s.zalaczniki ? 'arkusz, zasady oceniania, załączniki' : 'arkusz, zasady oceniania'}</small></span><span class="nrow__val">${wynik('s-' + s.id)}</span></a>`).join('')}
  </div>
  <p class="older">Starsze testy teoretyczne EE.09 i E.14 (poprzedniczki INF.03): <a href="https://plociennik.info/index.php/informatyka/egzamin-zawodowy/arkusze-z-lat-poprzednich?view=questions" target="_blank" rel="noopener">plociennik.info ${icon('ext')}<span class="sr">(otwiera się w nowej karcie)</span></a></p>`;
}

// Odliczanie arkusza: start zapisany w P.ark[klucz].start, więc trwa też po zamknięciu strony.
function zegarHtml(klucz, minuty) {
  const s = P.ark[klucz]?.start;
  return `<aside class="note timer" aria-label="Odliczanie" data-timer="${klucz}" data-min="${minuty}">
    ${s ? `Zostało <strong data-clock>${hms(minuty * 60)}</strong><span class="timer__msg" data-alert role="status"></span><button class="btn btn--quiet" data-act="zegar-od-nowa">Zacznij czas od nowa</button>`
      : `<button class="btn btn--primary" data-act="zegar-start">Start: ${minuty} minut</button>`}</aside>`;
}
function uruchomZegar() {
  const box = app.querySelector('[data-timer]'), el = box?.querySelector('[data-clock]');
  if (!el) return;
  const koniec = P.ark[box.dataset.timer].start + box.dataset.min * 6e4;
  let przed; // poprzedni odczyt: sygnał tylko przy przekroczeniu progu, nie po wejściu na stronę
  co(() => {
    const s = Math.max(0, Math.round((koniec - Date.now()) / 1000));
    el.textContent = hms(s);
    box.classList.toggle('is-low', s <= 600);
    box.classList.toggle('is-end', !s);
    const prog = [1800, 600, 0].find(p => przed > p && s <= p);
    if (prog !== undefined) sygnal(box, prog ? `Zostało ${prog / 60} minut.` : 'Koniec czasu! Zapisz wszystkie pliki.');
    przed = s;
  }, 1000);
}
// Dźwięk, bo podczas arkusza pracujesz w edytorze, a nie na tej karcie. Bez wcześniejszego kliknięcia na stronie przeglądarka go wyciszy.
function sygnal(box, tekst) {
  box.querySelector('[data-alert]').textContent = tekst;
  document.title = '⏰ ' + tekst;
  try { const a = new AudioContext(), o = a.createOscillator(); o.frequency.value = 880; o.connect(a.destination); o.start(); o.stop(a.currentTime + 0.6); } catch {}
}
function zegarStart(box, odNowa) {
  if (odNowa && !confirm('Zacząć odliczanie od nowa?')) return;
  const klucz = box.dataset.timer;
  P.ark[klucz] = { ...P.ark[klucz], start: Date.now() }; zapisz();
  stopZegary();
  box.outerHTML = zegarHtml(klucz, +box.dataset.min);
  uruchomZegar();
}

function arkusz(id) {
  const a = ARKUSZE.find(x => x.id === id);
  if (!a) return arkusze();
  app.innerHTML = `
  ${wstecz('#/arkusze', 'Arkusze')}
  <div class="sheetpage">
    <div>
      <h1 class="title" tabindex="-1">${esc(a.tytul)}</h1>
      <article class="sheet prose taped">${a.tresc}</article>
      <section class="grade sheet sheet--grid" aria-labelledby="ocenaH">
        <h2 class="h2" id="ocenaH">Ocena</h2>
        ${ZDALNIE ? NA_MACU('Pracę ocenisz') : `<p class="prose">Pracuj w <code>praca/${a.id}</code>. XAMPP musi mieć włączony MySQL, a baza musi być zaimportowana. Ocena otwiera Twoją stronę${a.post ? ' i wysyła formularz' : a.get ? ', także z parametrami w adresie' : ' i klika w nią jak egzaminator'}. Wzorcowe rozwiązanie: <code>arkusze/${a.id}/wzor</code> (zajrzyj dopiero po ocenie).</p>
        <button class="btn btn--primary" data-act="ocen" data-id="${a.id}">Oceń moją pracę</button>
        <div class="gradeout" role="status" aria-live="polite"></div>`}
      </section>
    </div>
    ${zegarHtml(a.id, a.minuty)}
  </div>`;
  uruchomZegar();
}
async function ocenArkusz(a, gdzie) {
  gdzie.innerHTML = '<p class="label" style="margin-top:20px">Sprawdzam…</p>';
  try {
    const pliki = await (await fetch('api.php?co=praca&arkusz=' + a.id)).json();
    if (!(a.strona in pliki)) throw new Error(`Nie ma pliku praca/${a.id}/${a.strona}.`);
    // Każde polecenie zaczyna się od pierwszego słowa kluczowego (pomija numerację i komentarze przed nim). GRANT przed SELECT, bo „GRANT SELECT …”.
    const moje = (pliki['kwerendy.txt'] || '').split(';').map(x => x.slice(Math.max(0, x.search(/\b(SELECT|UPDATE|INSERT|DELETE|CREATE|ALTER|DROP|GRANT|REVOKE)\b/i))).trim()).filter(Boolean);
    const kw = [];
    for (const z of a.kwerendy) {
      let ok = false;
      for (const sql of moje) if ((ok = (await api('sql', { arkusz: a.id, sql, wzor: z.wzor, sprawdz: z.sprawdz ?? null, kolejnosc: z.kolejnosc })).ok)) break;
      kw.push(ok);
    }
    const url = `praca/${a.id}/${a.strona}`;
    gdzie.innerHTML = `<p class="label frame-label" style="margin-top:28px">Podgląd strony · 1200 px</p>
      <div class="frame" data-w="1200" data-h="760"><iframe title="Podgląd Twojej strony" height="760"></iframe></div>
      <ol class="criteria"></ol><p class="sum" aria-live="polite"></p>`;
    const ramka = gdzie.querySelector('iframe');
    ramka.style.width = '1200px';
    await new Promise(r => { ramka.onload = r; ramka.src = url + '?t=' + Date.now(); });
    const doc = ramka.contentDocument, win = ramka.contentWindow;
    const styl = sel => win.getComputedStyle(doc.querySelector(sel));
    const pomiar = async px => {
      ramka.style.width = px + 'px';
      await new Promise(r => setTimeout(r, 80));
      const b = a.bloki.map(s => doc.querySelector(s)?.getBoundingClientRect() ?? {});
      const r = [...doc.querySelectorAll(a.obokSiebie || '.brak')].map(e => e.getBoundingClientRect().left);
      return { top: b.map(x => x.top), left: b.map(x => x.left), width: b.map(x => x.width), obok: r.length > 1 && Math.abs(r[0] - r[1]) > 3 };
    };
    const wasko = await pomiar(a.wasko || 700), szeroko = await pomiar(1200);
    dopasujRamki();
    let opis = '';
    if (a.post) {
      const form = doc.querySelector(a.post.form), pole = form?.querySelector('input[name]');
      const dane = new URLSearchParams(new FormData(form ?? undefined));
      if (pole) { dane.set(pole.name, a.post.wartosc); opis = await (await fetch(url, { method: 'POST', body: dane })).text(); }
    }
    // get: ta sama strona z parametrami w adresie albo inny plik (film.php?id=1), jako osobne dokumenty do sprawdzenia
    const get = await Promise.all((a.get || []).map(async q => new DOMParser().parseFromString(await (await fetch(/^\w+\.php/.test(q) ? `praca/${a.id}/${q}` : `${url}?${q}`)).text(), 'text/html')));
    const k = { pliki, kw, doc, win, styl, szeroko, wasko, opis, get, php: pliki[a.strona], css: pliki['styl.css'] || '' };
    const wyniki = a.kryteria.map(([, , f]) => { if (!f) return null; try { return !!f(k); } catch { return false; } });
    gdzie.querySelector('.criteria').innerHTML = a.kryteria.map(([r, t], n) => wyniki[n] === null
      ? `<li class="crit is-manual"><label><input type="checkbox" data-n="${n}"><span><strong>${esc(r)}</strong> ${esc(t)}<small>do samodzielnej oceny</small></span></label></li>`
      : `<li class="crit ${wyniki[n] ? 'crit--ok' : 'crit--no'}">${icon(wyniki[n] ? 'tick' : 'cross')}<span><span class="sr">${wyniki[n] ? 'spełnione' : 'niespełnione'}: </span><strong>${esc(r)}</strong> ${esc(t)}</span></li>`).join('');
    const licz = () => {
      const reczne = [...gdzie.querySelectorAll('input:checked')].map(x => +x.dataset.n);
      const pkt = wyniki.filter(x => x === true).length + reczne.length, max = wyniki.length;
      gdzie.querySelector('.sum').innerHTML = `<strong>${pkt} z ${max} (${procent(pkt, max)}%)</strong>, próg 75%, Twój cel 85%`;
      P.ark[a.id] = { ...P.ark[a.id], pkt, max, reczne, czas: Date.now() }; zapisz();
    };
    const reczne = P.ark[a.id]?.reczne || [];
    gdzie.querySelectorAll('input').forEach(x => { x.checked = reczne.includes(+x.dataset.n); x.onchange = licz; });
    licz();
  } catch (e) {
    gdzie.innerHTML = `<p class="task__result is-bad">${icon('cross')}<span>${esc(e instanceof SyntaxError || (e instanceof TypeError && /fetch|load/i.test(e.message)) ? BLAD_POL : e.message)}</span></p>`;
  }
}

function sesja(id) {
  const s = SESJE.find(x => x.id === id);
  if (!s) return arkusze();
  const klucz = 's-' + id, a = P.ark[klucz] || {}, plik = r => `https://arkusze.pl/zawodowy/inf03-${id}-egzamin-zawodowy-praktyczny${r}`;
  app.innerHTML = `
  ${wstecz('#/arkusze', 'Arkusze')}
  <div class="sheetpage">
    <div class="topic">
      <h1 class="title" tabindex="-1">INF.03 · ${esc(s.nazwa)}</h1>
      <div class="sheet taped">
        <ol class="steps">
          <li><span>${s.zalaczniki ? `Otwórz <a href="${plik('.pdf')}" target="_blank" rel="noopener">arkusz</a> i pobierz <a href="${plik('-zalaczniki.zip')}">załączniki</a>.` : `Otwórz <a href="${plik('.pdf')}" target="_blank" rel="noopener">arkusz</a> (załączników brak na stronie: utwórz bazę i obrazy według treści).`}</span></li>
          <li><span>Pracuj jak na egzaminie: bez podpowiedzi, z dokumentacją offline.</span></li>
          <li><span>Po czasie ${ZDALNIE ? '' : 'sprawdź pracę z AI albo '}otwórz <a href="${plik('-zasady-oceniania.pdf')}" target="_blank" rel="noopener">zasady oceniania</a> i uczciwie policz spełnione kryteria.</span></li>
        </ol>
        <p class="muted" style="margin:0">Pliki pochodzą z arkusze.pl, nie bezpośrednio z CKE.</p>
      </div>
      <form class="sheet sheet--kraft" id="pkt" novalidate>
        <fieldset class="plain"><legend class="h2">Wynik</legend>
          <div class="scoreform">
            <label>Spełnione kryteria<input type="number" name="pkt" min="0" required inputmode="numeric" value="${a.pkt ?? ''}"></label>
            <label>Wszystkie kryteria<input type="number" name="max" min="1" required inputmode="numeric" value="${a.max ?? ''}"></label>
            <button class="btn btn--primary">Zapisz</button>
          </div>
        </fieldset>
        <p class="formmsg" id="ocena" role="status" aria-live="polite">${a.max ? `${procent(a.pkt, a.max)}% (${data(a.czas)})` : ''}</p>
      </form>
      <section class="grade sheet sheet--grid" aria-labelledby="aiH">
        <h2 class="h2" id="aiH">Ocena z AI</h2>
        ${ZDALNIE ? NA_MACU('Pracę ocenisz') : `<p class="prose">Zapisz pliki w <code>praca/${klucz}</code>, bez podfolderów: strony, <code>styl.css</code>, <code>kwerendy.txt</code>, zrzuty i grafikę. AI porówna je z zasadami oceniania tej sesji. Pliki trafiają do OpenRoutera (numer z 11 cyfr jest zasłaniany), a jedna ocena kosztuje około centa.</p>
        <button class="btn btn--primary" data-act="ocen-ai" data-id="${id}">Sprawdź z AI</button>
        <div class="gradeout" id="aiWynik" role="status" aria-live="polite"></div>`}
      </section>
    </div>
    ${zegarHtml(klucz, 150)}
  </div>`;
  uruchomZegar();
  if (!ZDALNIE) fetch('api.php?co=egzaminator&sesja=' + id).then(r => r.json()).then(o => { if (o?.kryteria && document.getElementById('aiWynik')) pokazOceneAi(id, o); }).catch(() => {});
  document.getElementById('pkt').onsubmit = e => {
    e.preventDefault();
    const f = e.target, msg = document.getElementById('ocena');
    if (!f.reportValidity()) return;
    const pkt = +f.pkt.value, max = +f.max.value;
    msg.className = 'formmsg';
    if (pkt > max) { msg.classList.add('is-bad'); msg.textContent = 'Spełnionych nie może być więcej niż wszystkich.'; return; }
    P.ark[klucz] = { ...P.ark[klucz], pkt, max, czas: Date.now() }; zapisz();
    const p = procent(pkt, max);
    msg.classList.add(p >= 75 ? 'is-ok' : 'is-bad');
    msg.textContent = `${p}%: ${p >= 75 ? 'zdane' : 'poniżej progu 75%'}`;
  };
}

// ---- ocena prawdziwej sesji z AI: egzaminator.php daje werdykt, treść kryterium z klucza i wiersze z Twoich plików ----
async function ocenAi(b) {
  const id = b.dataset.id, gdzie = document.getElementById('aiWynik');
  b.disabled = true;
  gdzie.innerHTML = '<p class="label" style="margin-top:20px">Sprawdzam, zwykle pół minuty do dwóch…</p>';
  try {
    const pliki = await (await fetch('api.php?co=egzaminator-pliki&sesja=' + id)).json();
    if (pliki.blad) throw new Error(pliki.blad);
    // Strony otwarte jak w przeglądarce: AI widzi też błędy PHP i to, co naprawdę zwróciła baza.
    const strony = Object.fromEntries(await Promise.all(pliki.filter(p => /\.(php|html?)$/i.test(p)).map(async p => {
      const r = await fetch(`praca/s-${id}/${encodeURIComponent(p)}`);
      return [p, r.status === 500 ? 'Fatal error: strona zatrzymuje się na błędzie PHP (np. brak bazy albo literówka). Dokładną treść widać w oknie start.command.' : await r.text()];
    })));
    const o = await (await fetch('api.php?co=egzaminator&sesja=' + id, { method: 'POST', headers: { 'X-INF03': '1' }, body: JSON.stringify({ strony }) })).json();
    if (o.blad) throw new Error(o.blad);
    P.ark['s-' + id] = { ...P.ark['s-' + id], reczneAi: {} }; zapisz();
    if (gdzie.isConnected) pokazOceneAi(id, o);
  } catch (e) {
    gdzie.innerHTML = `<p class="task__result is-bad">${icon('cross')}<span>${esc(bladTekst(e))}</span></p>`;
  }
  b.disabled = false;
}
function pokazOceneAi(id, o) {
  const gdzie = document.getElementById('aiWynik'), klucz = 's-' + id, form = document.getElementById('pkt');
  const opis = { tak: 'spełnione', nie: 'niespełnione', sprawdz: 'sprawdź sam' };
  const reczne = () => P.ark[klucz]?.reczneAi || {};
  const zalicz = k => reczne()[k.nr] ?? k.ocena === 'tak';
  const cytat = c => {
    const adres = `praca/${klucz}/${encodeURIComponent(c.plik)}`;
    if (c.obraz) return `<figure class="cyt"><figcaption><a href="${adres}" target="_blank" rel="noopener">${esc(c.plik)}</a></figcaption><a href="${adres}" target="_blank" rel="noopener"><img src="${adres}" alt="Twój plik ${esc(c.plik)}" loading="lazy"></a></figure>`;
    const w = c.kod.map((x, i) => { const n = c.pierwszy + i; return `<span class="${n >= c.od && n <= c.do ? 'is-hit' : ''}"><i>${n}</i>${esc(x) || ' '}</span>`; }).join('');
    return `<figure class="cyt"><figcaption><a href="vscode://file${encodeURI(o.folder + '/' + c.plik)}:${c.od}" title="Otwórz w VS Code">${esc(c.plik)}, wiersz ${c.od}</a></figcaption><pre>${w}</pre></figure>`;
  };
  let dzial = '';
  gdzie.innerHTML = `
    <p class="sum" aria-live="polite"></p>
    <p class="muted">Ocena z ${esc(new Date(o.czas).toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' }))}. AI może się pomylić: rozwiń punkt, porównaj klucz ze swoim kodem i w razie czego zmień zaznaczenie.</p>
    <p>Twoje strony: ${o.strony.map(p => `<a href="praca/${klucz}/${encodeURIComponent(p)}" target="_blank" rel="noopener">${esc(p)}</a>`).join(', ')} · <a href="dane/cke/${id}.pdf" target="_blank" rel="noopener">arkusz z ilustracjami</a></p>
    ${Object.entries(o.bledy).map(([p, b]) => `<p class="task__result is-bad">${icon('cross')}<span>${esc(p)} nie działa: ${esc(b)}</span></p>`).join('')}
    ${o.kryteria.map(k => {
      const [tytul, ...uwaga] = k.uwaga.split('\n'), nowy = tytul !== dzial; dzial = tytul;
      return `${nowy ? `<h3 class="h3 ai__dzial">${esc(tytul)}</h3>${uwaga.length ? `<details class="ai__uwaga"><summary>Uwagi z klucza do tego działu</summary><p>${esc(uwaga.join(' '))}</p></details>` : ''}` : ''}
      <article class="ai ai--${k.ocena}">
        <label class="ai__zalicz"><input type="checkbox" data-nr="${k.nr}"><span class="sr">Zaliczam ${k.nr}</span></label>
        <details ${k.ocena === 'tak' ? '' : 'open'}>
          <summary><strong>${k.nr}</strong> <span class="ai__werdykt">${opis[k.ocena]}</span> ${esc(k.dlaczego)}</summary>
          <div class="ai__dowod">
            <div><h4>Klucz CKE</h4><blockquote>${esc(k.tekst)}</blockquote><a href="dane/cke/${id}-zasady-oceniania.pdf#page=${k.strona}" target="_blank" rel="noopener">Otwórz klucz, strona ${k.strona}</a></div>
            <div><h4>Twoja praca</h4>${k.cytaty.map(cytat).join('') || '<p class="muted">Brak miejsca do pokazania: tego nie ma w Twoich plikach.</p>'}</div>
          </div>
        </details>
      </article>`;
    }).join('')}`;
  const licz = () => {
    const pkt = o.kryteria.filter(zalicz).length, max = o.kryteria.length, sam = o.kryteria.filter(k => k.ocena === 'sprawdz' && !(k.nr in reczne())).length;
    gdzie.querySelector('.sum').innerHTML = `<strong>${pkt} z ${max} (${procent(pkt, max)}%)</strong>, próg 75%, Twój cel 85%${sam ? `. Do sprawdzenia przez Ciebie: ${sam}` : ''}`;
    form.pkt.value = pkt; form.max.value = max;
  };
  gdzie.querySelectorAll('[data-nr]').forEach(x => {
    x.checked = zalicz(o.kryteria.find(k => k.nr === x.dataset.nr));
    x.onchange = () => { P.ark[klucz] = { ...P.ark[klucz], reczneAi: { ...reczne(), [x.dataset.nr]: x.checked } }; zapisz(); licz(); };
  });
  licz();
}

// ---- poradniki ----
function poradniki(id) {
  const p = PORADNIKI.find(x => x.id === id);
  if (p) return void (app.innerHTML = `<div class="topic">${wstecz('#/poradniki', 'Poradniki')}<h1 class="title" tabindex="-1">${esc(p.tytul)}</h1><article class="sheet prose taped" style="--tape:var(--t-pink)">${p.tresc}</article>${p.id === 'grafika' ? grafikaHtml() : ''}</div>`);
  const wyglad = ['sheet taped', 'sheet sheet--grid taped taped--r', 'sheet sheet--kraft', 'note note--blue'];
  app.innerHTML = `
  <div class="pagehead"><h1 class="title" tabindex="-1">Poradniki</h1></div>
  <div class="guides">${PORADNIKI.map((p, i) => `<a class="guide ${wyglad[i % 4]}" href="#/poradniki/${p.id}" style="--tape:var(--t-pink)">${i % 4 === 2 ? '<svg class="clip" aria-hidden="true"><use href="#i-clip"/></svg>' : ''}<h2 class="h2">${esc(p.tytul)}</h2><p>${esc(p.opis)}</p></a>`).join('')}</div>`;
}

// ---- ćwiczenia z grafiki: pliki z praca/grafika sprawdzane przez getimagesize ----
function grafikaHtml() {
  return `<section class="sheet sheet--grid" aria-labelledby="grafH">
    <h2 class="h2" id="grafH">Ćwiczenia</h2>
    <p>Pobierz plik, zrób ćwiczenie w GIMP-ie${ZDALNIE ? '.' : ' i zapisz wynik w folderze <code>praca/grafika</code>, potem kliknij „Sprawdź pliki”.'}</p>
    <ol class="steps">${GRAFIKA.map((g, i) => `<li data-g="${i}"><span>${esc(g.t)} <a href="${g.zrodlo}" download>Pobierz plik</a><small class="gfx__cel">Cel: ${esc(g.cel)}</small><span class="gfx__wynik" role="status"></span></span></li>`).join('')}</ol>
    ${ZDALNIE ? NA_MACU('Wyniki sprawdzisz') : '<button class="btn btn--primary" data-act="grafika">Sprawdź pliki</button>'}
    <p class="gfx__blad task__result is-bad" role="status"></p>
  </section>`;
}
async function sprawdzGrafike() {
  const blad = app.querySelector('.gfx__blad');
  blad.innerHTML = '';
  let pliki;
  try { pliki = await (await fetch('api.php?co=praca&arkusz=grafika')).json(); }
  catch (err) { blad.innerHTML = `${icon('cross')}<span>${esc(bladTekst(err))}</span>`; return; }
  GRAFIKA.forEach((g, i) => {
    const el = app.querySelector(`[data-g="${i}"] .gfx__wynik`), x = pliki[g.plik], ok = !!x && g.spr(x);
    el.className = 'gfx__wynik ' + (ok ? 'is-ok' : 'is-bad');
    el.innerHTML = `${icon(ok ? 'tick' : 'cross')} ${ok ? 'Dobrze' : !x ? `Brak pliku praca/grafika/${esc(g.plik)}`
      : `Jest: ${x[0]} × ${x[1]} px, ${esc(x.mime)}${x.mime === 'image/png' ? (x.alfa ? ', z przezroczystością' : ', bez przezroczystości') : ''}`}`;
  });
}

// ---- podglądy: ramka o stałej szerokości (700 lub 1200 px) skalowana do miejsca na ekranie ----
function dopasujRamki() {
  app.querySelectorAll('.frame').forEach(fr => {
    const f = fr.querySelector('iframe:not(.ukryta)');
    if (!f) return;
    const w = +fr.dataset.w, h = +fr.dataset.h, s = Math.min(1, fr.clientWidth / w);
    f.style.transform = `scale(${s})`;
    fr.style.height = `${Math.round(h * s)}px`;
  });
}
addEventListener('resize', dopasujRamki);

// ---- zdarzenia ----
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const akcja = b.dataset.act, art = b.closest('.task');
  if (akcja === 'dalej') idzDalej();
  else if (akcja === 'sprawdz') sprawdz(art);
  else if (akcja === 'pod' || akcja === 'odp') pomoc(art, akcja);
  else if (akcja === 'uruchom') uruchomSql(b.closest('.dbview'));
  else if (akcja === 'grafika') sprawdzGrafike();
  else if (akcja === 'data-egz') {
    // Kliknięcie liczby pokazuje albo chowa pole daty; po wyborze daty strona startowa rysuje się od nowa i też je chowa.
    const pole = app.querySelector('.countdown__data');
    pole.hidden = !pole.hidden;
    if (pole.hidden) return;
    const wybor = pole.querySelector('input');
    wybor.focus();
    try { wybor.showPicker(); } catch {}
  }
  else if (akcja === 'eksport') eksportuj();
  else if (akcja === 'import') app.querySelector('#importPlik').click();
  else if (akcja === 'reset-postep') resetuj();
  else if (akcja === 'tabela') { const box = b.closest('.dbview'); box.querySelector('.konsola').value = 'SELECT * FROM ' + b.dataset.t; uruchomSql(box); }
  else if (akcja === 'reset-kod') {
    const ta = art.querySelector('textarea'), z = ZADANIE[art.dataset.id].z, start = z.start ?? '';
    if (ta.value !== start && !confirm('Usunąć Twój kod i wrócić do kodu startowego?')) return;
    ta.value = start; rosnij(ta); delete P.szkic[z.id]; zapisz();
  }
  else if (akcja === 'inne') { powtorka([...app.querySelectorAll('.task')].map(a => a.dataset.id)); rosnijWszystkie(); fokus(); }
  else if (akcja === 'odpowiedz') odpowiedz(+b.dataset.n);
  else if (akcja === 'nastepne-pytanie') nastepnePytanie();
  else if (akcja === 'seria') { abcd(SER.dzial); fokus(); }
  else if (akcja === 'egzamin-start') egzaminStart();
  else if (akcja === 'ocen') ocenArkusz(ARKUSZE.find(x => x.id === b.dataset.id), app.querySelector('.gradeout'));
  else if (akcja === 'ocen-ai') ocenAi(b);
  else if (akcja === 'zegar-start' || akcja === 'zegar-od-nowa') zegarStart(b.closest('[data-timer]'), akcja === 'zegar-od-nowa');
});
app.addEventListener('change', e => {
  if (e.target.id === 'importPlik' && e.target.files[0]) importuj(e.target.files[0]);
  else if (e.target.id === 'egzData' && /^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) { P.egzData = e.target.value; zapisz(); start(); }
});
// Szkic kodu trafia do P od razu, a na dysk z opóźnieniem, żeby nie zapisywać przy każdym znaku.
let szkicZapis;
// Pole rośnie z kodem; atrybut rows zostaje minimalną wysokością. +3 to obramowanie (border-box).
const rosnij = ta => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 3 + 'px'; };
const rosnijWszystkie = () => app.querySelectorAll('.code-input').forEach(rosnij);
app.addEventListener('input', e => {
  if (!e.target.matches('.code-input')) return;
  rosnij(e.target);
  const z = ZADANIE[e.target.closest('.task').dataset.id].z;
  if (e.target.value === (z.start ?? '')) delete P.szkic[z.id]; else P.szkic[z.id] = e.target.value;
  clearTimeout(szkicZapis); szkicZapis = setTimeout(zapisz, 600);
});
app.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !(e.metaKey || e.ctrlKey)) return;
  if (e.target.matches('.code-input')) { e.preventDefault(); sprawdz(e.target.closest('.task')); }
  else if (e.target.matches('.konsola')) { e.preventDefault(); uruchomSql(e.target.closest('.dbview')); }
});
addEventListener('keydown', e => {
  if (!/^[1-4]$/.test(e.key) || e.metaKey || e.ctrlKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || !SER || SER.gotowe || !app.querySelector('.answer')) return;
  odpowiedz(+e.key - 1);
});

// ---- router ----
const TRASY = [
  [/^\/?$/, start], [/^\/kurs$/, kursy], [/^\/kurs\/([\w-]+)$/, kursLista], [/^\/kurs\/([\w-]+)\/([\w-]+)$/, temat],
  [/^\/sql$/, () => kursLista('sql')], [/^\/sql\/([\w-]+)$/, id => temat('sql', id)],
  [/^\/powtorka$/, powtorka], [/^\/abcd$/, teoria], [/^\/abcd\/(\d+|wszystkie)$/, d => abcd(d === 'wszystkie' ? undefined : d)], [/^\/egzamin$/, egzamin], [/^\/arkusze$/, arkusze],
  [/^\/arkusz\/([\w-]+)$/, arkusz], [/^\/sesja\/([\w-]+)$/, sesja], [/^\/poradniki(?:\/([\w-]+))?$/, poradniki],
];
const SEKCJA = { kurs: 'kurs', sql: 'kurs', powtorka: 'kurs', abcd: 'abcd', egzamin: 'egzamin', arkusze: 'arkusze', arkusz: 'arkusze', sesja: 'arkusze', poradniki: 'poradniki' };
function fokus() { app.querySelector('h1')?.focus({ preventScroll: true }); }
let pierwszy = true;
const TYTUL = document.title;
function trasa() {
  stopZegary();
  document.title = TYTUL;
  const sciezka = location.hash.replace(/^#/, '') || '/';
  const hit = TRASY.find(([re]) => re.test(sciezka));
  if (hit) hit[1](...sciezka.match(hit[0]).slice(1)); else start();
  rosnijWszystkie();
  const sek = SEKCJA[sciezka.split('/')[1]];
  document.querySelectorAll('.tabs a').forEach(a => a.dataset.sec === sek ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, 0);
  if (!pierwszy) fokus();
  pierwszy = false;
}
addEventListener('hashchange', trasa);
wczytaj().then(trasa);
