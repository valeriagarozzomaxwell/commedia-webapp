function elemento(tag, testo) {
  const nodo = document.createElement(tag);
  nodo.textContent = testo;
  return nodo;
}

function link(testo, destinazione) {
  const nodo = elemento('a', testo);
  nodo.href = '#' + destinazione;
  return nodo;
}

function fontiOnline(chiavi) {
  const elenco = elemento('p', 'Fonti online. ');
  elenco.className = 'fonti-analisi';
  for (const [indice, chiave] of chiavi.entries()) {
    const [titolo, url] = canto.fonti[chiave];
    const fonte = elemento('a', titolo);
    fonte.href = url;
    if (indice > 0) elenco.append(' · ');
    elenco.append(fonte);
  }
  return elenco;
}

for (const [titolo, punti] of canto.sintesi) {
  const voce = document.createElement('div');
  const contenuto = document.createElement('dd');
  const lista = document.createElement('ul');
  lista.append(...punti.map(punto => elemento('li', punto)));
  contenuto.append(lista);
  voce.append(elemento('dt', titolo), contenuto);
  document.querySelector('#summary').append(voce);
}

const titoloCanto = 'Inferno ' + (canto.numero || 'I');

for (const [inizio, fine, titolo, parti, fonte] of canto.teoria) {
  const voce = document.createElement('article');
  voce.id = 'analisi-v' + inizio;
  const rimando = link(titoloCanto + ', ' + riferimentoVersi(inizio, fine), 'v' + inizio);
  rimando.className = 'versi-analisi';
  voce.append(elemento('h3', titolo), rimando);
  for (const [argomento, ...paragrafi] of parti) {
    voce.append(elemento('h4', argomento),
      ...paragrafi.map(paragrafo => elemento('p', paragrafo)));
  }
  voce.append(fontiOnline(fonte));
  document.querySelector('#approfondimenti').append(voce);
}

function riferimentoVersi(inizio, fine) {
  return inizio === fine ? 'v. ' + inizio : 'vv. ' + inizio + '–' + fine;
}

const figurePerVerso = new Map(canto.figure.map(figura => [figura[0], figura]));
const poema = document.querySelector('#testo-canto');
const letturaAffiancata = poema.classList.contains('lettura-affiancata');
const listeVersi = [];

for (const [inizio, fine, titolo, parafrasi] of canto.blocchi) {
  const blocco = document.createElement('details');
  const riferimento = riferimentoVersi(inizio, fine);
  if (letturaAffiancata) {
    const gruppo = document.createElement('div');
    gruppo.className = 'gruppo-lettura';
    const lista = document.createElement('ol');
    lista.className = 'poem';
    lista.start = inizio;
    lista.setAttribute('aria-label', titoloCanto + ', ' + riferimento);
    listeVersi.push({ inizio, fine, lista });
    const comando = elemento('summary', 'Mostra parafrasi · ' + riferimento);
    blocco.addEventListener('toggle', () => {
      comando.textContent = (blocco.open ? 'Nascondi' : 'Mostra') + ' parafrasi · ' + riferimento;
    });
    blocco.append(comando, elemento('p', parafrasi));
    gruppo.append(lista, blocco);
    poema.append(gruppo);
  } else {
    blocco.open = inizio === 1;
    blocco.append(elemento('summary', 'Vv. ' + inizio + '–' + fine + ' · ' + titolo),
      elemento('p', parafrasi), link('Torna al v. ' + inizio, 'v' + inizio));
    document.querySelector('#blocchi').append(blocco);
  }
}

for (const [posizione, verso] of versi.entries()) {
  const numero = posizione + 1;
  const riga = document.createElement('li');
  const lista = letturaAffiancata
    ? listeVersi.find(({ inizio, fine }) => inizio <= numero && numero <= fine).lista
    : poema;
  riga.id = 'v' + numero;
  riga.tabIndex = -1;
  if (letturaAffiancata && numero > lista.start && (numero - 1) % 3 === 0) {
    riga.className = 'inizio-terzina';
  }
  const indice = elemento('span', numero);
  indice.className = 'number';
  const testo = elemento('div', verso);
  const figura = figurePerVerso.get(numero);
  if (figura) {
    const [, fine, parole, nome, spiegazione, fonte] = figura;
    const inizio = verso.indexOf(parole);
    const nota = elemento('button', parole);
    nota.type = 'button';
    nota.className = 'note';
    nota.setAttribute('popovertarget', 'nota-v' + numero);
    nota.setAttribute('aria-label', parole + ' (mostra nota)');
    testo.textContent = verso.slice(0, inizio);
    testo.append(nota, verso.slice(inizio + parole.length));

    const riquadro = document.createElement('aside');
    riquadro.id = 'nota-v' + numero;
    riquadro.className = 'nota-verso';
    riquadro.setAttribute('popover', 'auto');
    const titolo = elemento('h4', nome);
    titolo.id = 'titolo-nota-v' + numero;
    riquadro.setAttribute('aria-labelledby', titolo.id);
    const chiudi = elemento('button', 'Chiudi nota');
    chiudi.type = 'button';
    chiudi.setAttribute('popovertarget', riquadro.id);
    chiudi.setAttribute('popovertargetaction', 'hide');
    chiudi.setAttribute('autofocus', '');
    riquadro.append(titolo, elemento('p', titoloCanto + ', ' + riferimentoVersi(numero, fine)),
      elemento('p', spiegazione), fontiOnline(fonte), chiudi);
    poema.after(riquadro);
  }
  riga.append(indice, testo);
  lista.append(riga);
}

function mostraVerso() {
  const id = location.hash.slice(1);
  if (!/^v\d+$/.test(id)) return;
  const verso = document.getElementById(id);
  if (!verso) return;
  verso.focus({ preventScroll: true });
  verso.scrollIntoView();
}

window.addEventListener('hashchange', mostraVerso);
mostraVerso();
if (!location.hash) {
  document.querySelector('#analisi').scrollIntoView();
}

let scheda = 0;
const risposta = document.querySelector('#risposta');
const rivela = document.querySelector('#rivela');
function mostraRisposta(visibile) {
  risposta.hidden = !visibile;
  rivela.setAttribute('aria-expanded', String(visibile));
  rivela.textContent = visibile ? 'Nascondi risposta' : 'Mostra risposta';
}
function aggiornaScheda() {
  const [domanda, testo] = canto.schede[scheda];
  mostraRisposta(false);
  document.querySelector('#progresso').textContent = 'Scheda ' + (scheda + 1) + ' di ' + canto.schede.length;
  document.querySelector('#domanda').textContent = domanda;
  risposta.textContent = testo;
}
rivela.addEventListener('click', () => mostraRisposta(risposta.hidden));
document.querySelector('#avanti').addEventListener('click', () => {
  scheda = (scheda + 1) % canto.schede.length;
  aggiornaScheda();
});
aggiornaScheda();

function aggiungiCorrezione(form, comando, correggi) {
  const pulsante = elemento('button', comando);
  pulsante.type = 'submit';
  const esito = document.createElement('div');
  esito.className = 'feedback';
  esito.setAttribute('role', 'status');
  form.append(pulsante, esito);
  form.addEventListener('submit', evento => {
    evento.preventDefault();
    const tentativo = new FormData(form).get('risposta').trim();
    const messaggi = tentativo ? correggi(tentativo) : ['Scrivi una risposta per continuare.'];
    esito.replaceChildren(...messaggi.map(testo => elemento('p', testo)));
  });
  form.addEventListener('input', () => esito.replaceChildren());
}

for (const [domanda, opzioni, corretta, spiegazione] of canto.sceltaMultipla) {
  const form = document.createElement('form');
  const gruppo = document.createElement('fieldset');
  gruppo.append(elemento('legend', domanda));
  for (const [indice, opzione] of opzioni.entries()) {
    const etichetta = document.createElement('label');
    const scelta = document.createElement('input');
    scelta.type = 'radio';
    scelta.name = 'risposta';
    scelta.value = indice;
    scelta.required = true;
    etichetta.append(scelta, ' ' + opzione);
    gruppo.append(etichetta);
  }
  form.append(gruppo);
  aggiungiCorrezione(form, 'Controlla la risposta', tentativo => [
    Number(tentativo) === corretta ? 'Esatto.' : 'Risposta corretta: ' + opzioni[corretta],
    spiegazione,
  ]);
  document.querySelector('#domande-multiple').append(form);
}

function normalizzaRisposta(testo) {
  return testo.normalize('NFC').trim().toLocaleLowerCase('it').replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trimEnd();
}

for (const [indice, [domanda, varianti, spiegazione]] of canto.completamento.entries()) {
  const form = document.createElement('form');
  const campo = document.createElement('input');
  campo.type = 'text';
  campo.id = 'completamento-' + (indice + 1);
  campo.name = 'risposta';
  campo.required = true;
  const etichetta = elemento('label', domanda);
  etichetta.htmlFor = campo.id;
  etichetta.className = 'prompt';
  form.append(etichetta, campo);
  const accettate = varianti.map(normalizzaRisposta);
  aggiungiCorrezione(form, 'Controlla il completamento', tentativo => [
    accettate.includes(normalizzaRisposta(tentativo)) ? 'Esatto.' : 'Una risposta possibile è «' + varianti[0] + '».',
    spiegazione,
  ]);
  document.querySelector('#domande-completamento').append(form);
}

for (const [inizio, fine, soluzione, criteri, interpretazione] of canto.proveParafrasi) {
  const form = document.createElement('form');
  const campo = document.createElement('textarea');
  campo.id = 'parafrasi-v' + inizio;
  campo.name = 'risposta';
  campo.rows = 3;
  campo.required = true;
  const riferimento = link(titoloCanto + ', ' + riferimentoVersi(inizio, fine), 'v' + inizio);
  const passo = document.createElement('blockquote');
  for (const verso of versi.slice(inizio - 1, fine)) {
    passo.append(elemento('div', verso));
  }
  const etichetta = elemento('label', 'Riscrivi il passo in italiano corrente.');
  etichetta.htmlFor = campo.id;
  etichetta.className = 'prompt';
  form.append(riferimento, passo, etichetta, campo);
  aggiungiCorrezione(form, 'Confronta con la soluzione', () => {
    const commento = ['Parafrasi possibile. ' + soluzione, 'Che cosa controllare. ' + criteri];
    if (interpretazione) commento.push('Interpretazione. ' + interpretazione);
    return commento;
  });
  document.querySelector('#prove-parafrasi').append(form);
}
