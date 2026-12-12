const gruppoComandi = document.createElement('div');
gruppoComandi.className = 'comandi-consultazione';
apriIndice.before(gruppoComandi);

const apriRicerca = document.createElement('button');
apriRicerca.type = 'button';
apriRicerca.className = 'secondary';
apriRicerca.textContent = 'Cerca';
apriRicerca.setAttribute('aria-haspopup', 'dialog');
apriRicerca.setAttribute('aria-controls', 'ricerca-comune');
gruppoComandi.append(apriIndice, apriRicerca);

const pannelloRicerca = document.createElement('dialog');
pannelloRicerca.id = 'ricerca-comune';
pannelloRicerca.setAttribute('aria-labelledby', 'titolo-ricerca');
pannelloRicerca.innerHTML = `
  <header class="indice-testata">
    <h2 id="titolo-ricerca">Cerca nel sito</h2>
    <form method="dialog"><button class="secondary">Chiudi</button></form>
  </header>
  <div class="contenuto-ricerca">
    <label for="parola-ricerca">Parola o espressione</label>
    <input id="parola-ricerca" type="search" placeholder="Es. Ciacco" autocomplete="off" aria-controls="risultati-ricerca">
    <p id="stato-ricerca" role="status">Scrivi almeno due caratteri.</p>
    <ol id="risultati-ricerca"></ol>
  </div>`;
document.body.append(pannelloRicerca);

const campoRicerca = pannelloRicerca.querySelector('input');
const statoRicerca = pannelloRicerca.querySelector('[role="status"]');
const risultatiRicerca = pannelloRicerca.querySelector('ol');

function normalizzaRicerca(testo) {
  return testo.toLocaleLowerCase('it').normalize('NFD').replace(/\p{M}/gu, '');
}

const vociRicerca = contenutiRicerca.map(voce => {
  const [, titolo, sezione, , testo] = voce;
  const paroleTesto = normalizzaRicerca(testo).match(/[\p{L}\p{N}]+/gu) || [];
  const paroleSezione = normalizzaRicerca(sezione).match(/[\p{L}\p{N}]+/gu) || [];
  const paroleTitoli = normalizzaRicerca(titolo + ' ' + sezione).match(/[\p{L}\p{N}]+/gu) || [];
  return { voce, parole: [...paroleTitoli, ...paroleTesto], paroleTesto, paroleSezione };
});

function estrattoRicerca(testo, termini) {
  const parole = [...normalizzaRicerca(testo).matchAll(/[\p{L}\p{N}]+/gu)];
  const trovata = parole.find(parola => termini.includes(parola[0]));
  const posizione = trovata?.index ?? 0;
  let inizio = Math.max(0, posizione - 65);
  if (inizio) {
    const spazio = testo.indexOf(' ', inizio);
    if (spazio >= inizio && spazio < posizione) inizio = spazio + 1;
  }
  let fine = Math.min(testo.length, Math.max(inizio + 175, posizione + (trovata?.[0].length ?? 0)));
  if (fine < testo.length) {
    const spazio = testo.lastIndexOf(' ', fine);
    if (spazio > posizione) fine = spazio;
  }
  return (inizio ? '…' : '') + testo.slice(inizio, fine) + (fine < testo.length ? '…' : '');
}

function aggiornaRicerca() {
  risultatiRicerca.replaceChildren();
  const termini = normalizzaRicerca(campoRicerca.value).match(/[\p{L}\p{N}]+/gu) || [];
  if (termini.join('').length < 2) {
    statoRicerca.textContent = 'Scrivi almeno due caratteri.';
    return;
  }
  const utili = new Map();
  for (const { voce, parole, paroleTesto, paroleSezione } of vociRicerca) {
    if (!termini.every(termine => parole.includes(termine))) continue;
    const [pagina, , , id] = voce;
    const punteggio = 2 * termini.filter(termine => paroleTesto.includes(termine)).length
      + termini.filter(termine => paroleSezione.includes(termine)).length;
    const chiave = pagina + '#' + id;
    if (!utili.has(chiave) || utili.get(chiave).punteggio < punteggio) {
      utili.set(chiave, { voce, punteggio });
    }
  }
  const risultati = [...utili.values()].sort((a, b) => b.punteggio - a.punteggio);
  if (!risultati.length) {
    statoRicerca.textContent = 'Nessun risultato. Prova con un’altra parola.';
    return;
  }
  const limite = 30;
  statoRicerca.textContent = risultati.length === 1 ? '1 risultato'
    : risultati.length > limite ? 'Primi ' + limite + ' risultati su ' + risultati.length : risultati.length + ' risultati';
  for (const { voce } of risultati.slice(0, limite)) {
    const [pagina, titolo, sezione, id, testo] = voce;
    const riga = document.createElement('li');
    const destinazione = document.createElement('a');
    const url = new URL(pagina, document.baseURI);
    url.searchParams.set('vista', document.documentElement.dataset.view);
    url.hash = id;
    destinazione.href = url.href;
    destinazione.textContent = titolo === sezione ? titolo : titolo + ' · ' + sezione;
    destinazione.addEventListener('click', () => pannelloRicerca.close());
    const contesto = document.createElement('p');
    contesto.textContent = estrattoRicerca(testo, termini);
    riga.append(destinazione, contesto);
    risultatiRicerca.append(riga);
  }
}

apriRicerca.addEventListener('click', () => {
  pannelloRicerca.showModal();
  campoRicerca.focus();
});
campoRicerca.addEventListener('input', aggiornaRicerca);

function mostraPannelloTrovato() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.tagName !== 'DETAILS' || target.open) return;
  target.open = true;
  target.scrollIntoView();
}

mostraPannelloTrovato();
window.addEventListener('hashchange', mostraPannelloTrovato);
