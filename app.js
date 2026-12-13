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
const legenda = elemento('div', '');
legenda.className = 'legenda-note';
for (const [tipo, titolo] of [['retorica','Figure retoriche'], ['commento','Note d’analisi']]) {
  const esempio = elemento('span', titolo);
  esempio.className = tipo;
  legenda.append(esempio);
}
document.querySelector('#versi').after(legenda);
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
    const analisi = canto.noteAnalisi.includes(numero);
    const tipo = analisi ? 'commento' : 'retorica';
    const etichetta = analisi ? 'Nota d’analisi' : 'Figura retorica';
    nota.className = 'note ' + tipo;
    nota.setAttribute('popovertarget', 'nota-v' + numero);
    nota.setAttribute('aria-label', parole + ' · ' + etichetta);
    testo.textContent = verso.slice(0, inizio);
    testo.append(nota, verso.slice(inizio + parole.length));

    const riquadro = document.createElement('aside');
    riquadro.id = 'nota-v' + numero;
    riquadro.className = 'nota-verso ' + tipo;
    const categoria = elemento('p', etichetta);
    categoria.className = 'label';
    riquadro.setAttribute('popover', 'auto');
    const titolo = elemento('h4', nome);
    titolo.id = 'titolo-nota-v' + numero;
    riquadro.setAttribute('aria-label', etichetta + ' · ' + nome);
    const chiudi = elemento('button', 'Chiudi nota');
    chiudi.type = 'button';
    chiudi.setAttribute('popovertarget', riquadro.id);
    chiudi.setAttribute('popovertargetaction', 'hide');
    chiudi.setAttribute('autofocus', '');
    riquadro.append(chiudi, categoria, titolo, elemento('p', titoloCanto + ', ' + riferimentoVersi(numero, fine)));
    if (!analisi) riquadro.append(spiegaFigure(nome));
    riquadro.append(elemento('p', spiegazione), fontiOnline(fonte));
    riquadro.addEventListener('beforetoggle', () => { riquadro.scrollTop = 0; });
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

const chiaveCarte = 'carte.' + titoloCanto;
const difficili = new Set(leggiLocale(chiaveCarte, []));
const tutte = canto.schede.map((_,i)=>i);
let mazzo = tutte;
let scheda = 0;
const risposta = document.querySelector('#risposta');
const rivela = document.querySelector('#rivela');
const avanti = document.querySelector('#avanti');
const avanzamento = document.createElement('progress');
avanzamento.setAttribute('aria-label','Avanzamento nelle flashcard');
document.querySelector('#progresso').after(avanzamento);
const valutazione = elemento('div','');
valutazione.className='actions';
const ripeti = elemento('button','');
const ricomincia = elemento('button','Tutte le schede');
ricomincia.className='secondary';
avanti.after(ripeti,ricomincia);
rivela.parentElement.before(valutazione);
function mostraRisposta(visibile) {
  valutazione.hidden = risposta.hidden = !visibile;
  rivela.setAttribute('aria-expanded', String(visibile));
  rivela.textContent = visibile ? 'Nascondi risposta' : 'Mostra risposta';
}
function aggiornaScheda() {
  const fine = scheda>=mazzo.length;
  avanzamento.max = mazzo.length;
  avanzamento.value = Math.min(scheda+1,mazzo.length);
  const [domanda,testo] = fine ? ['Ripasso concluso',''] : canto.schede[mazzo[scheda]];
  mostraRisposta(false);
  avanti.hidden = rivela.hidden = fine;
  ricomincia.hidden = !fine && mazzo===tutte;
  ripeti.hidden = !difficili.size || (mazzo!==tutte && !fine);
  ripeti.textContent = 'Ripassa solo le difficili ('+difficili.size+')';
  document.querySelector('#progresso').textContent = fine ? 'Da ripassare: '+difficili.size : 'Scheda '+(scheda+1)+' di '+mazzo.length;
  document.querySelector('#domanda').textContent = domanda;
  risposta.textContent = testo;
}
function cambiaCarta(i) {
  scheda=i;
  aggiornaScheda();
  (rivela.hidden ? ripeti.hidden ? ricomincia : ripeti : rivela).focus({preventScroll:true});
  document.querySelector('#flashcard').scrollIntoView();
}
for (const testo of ['La sapevo','Da ripassare']) {
  const b = elemento('button',testo);
  b.onclick=()=>{
    if (testo==='La sapevo') difficili.delete(mazzo[scheda]);
    else difficili.add(mazzo[scheda]);
    salvaLocale(chiaveCarte,[...difficili]);
    cambiaCarta(scheda+1);
  };
  valutazione.append(b);
}
ripeti.onclick=()=>{ mazzo=[...difficili]; cambiaCarta(0); };
ricomincia.onclick=()=>{ mazzo=tutte; cambiaCarta(0); };
rivela.onclick=()=>{ mostraRisposta(risposta.hidden); if (!risposta.hidden) valutazione.firstChild.focus(); };
avanti.onclick=()=>cambiaCarta(scheda+1);
aggiornaScheda();
function aggiungiCorrezione(form, comando, correggi, giusta) {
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
    esito.dataset.esito = !tentativo ? 'rivedi' : !giusta ? 'confronta' : giusta(tentativo) ? 'esatto' : 'rivedi';
    if (giusta && tentativo) { form.dataset.errore = String(!giusta(tentativo)); form.dispatchEvent(new Event('corretto',{bubbles:true})); }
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
  ], tentativo => Number(tentativo) === corretta);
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
  ], tentativo => accettate.includes(normalizzaRisposta(tentativo)));
  document.querySelector('#domande-completamento').append(form);
}

const proveParafrasi = document.querySelector('#prove-parafrasi');
proveParafrasi.before(elemento('p','Controlla la tua versione e usa i suggerimenti per migliorarla. Puoi riprovare più volte prima di aprire il modello. Il livello da 1 a 5 indica quanti elementi sono stati riconosciuti.'));

function mostraValutazione(esito, risultato, campo) {
  const {livello, riconosciuti, mancanti, consigli, copiato} = risultato;
  const livelli = ['Da riscrivere','Primi elementi','Parafrasi parziale','Quasi completa','Tutti gli elementi riconosciuti'];
  esito.replaceChildren();
  esito.hidden = false;
  const titolo = elemento('strong',livello + '/5 · ' + livelli[livello-1]);
  titolo.className = 'livello-parafrasi';
  const avviso = elemento('p','La correzione è automatica e può commettere errori. Il livello è indicativo e non è un voto.');
  avviso.className = 'avviso-parafrasi';
  esito.append(titolo,avviso);
  if (!copiato) {
    for (const [nome,voci] of [['Elementi riconosciuti',riconosciuti],['Elementi mancanti o da verificare',mancanti]]) {
      if (!voci.length) continue;
      const lista = documentoElenco(voci);
      lista.className = voci===riconosciuti ? 'riconosciuti' : 'da-verificare';
      esito.append(elemento('strong',nome),lista);
    }
  }
  for (const consiglio of consigli) esito.append(elemento('p',consiglio));
  const riprova = elemento('button','Riprova');
  riprova.type = 'button';
  riprova.className = 'secondary';
  riprova.onclick = () => {
    campo.focus();
    campo.scrollIntoView({block:'center'});
  };
  esito.append(riprova);
  esito.focus();
  esito.scrollIntoView({block:'start'});
}

function documentoElenco(voci) {
  const lista = document.createElement('ul');
  for (const voce of voci) lista.append(elemento('li',voce));
  return lista;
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
  const verifica = elemento('button','Controlla la parafrasi');
  verifica.type = 'submit';
  const esito = document.createElement('div');
  esito.className = 'esito-parafrasi';
  esito.tabIndex = -1;
  esito.hidden = true;
  esito.setAttribute('role','region');
  esito.setAttribute('aria-label','Autovalutazione della parafrasi');
  const modello = document.createElement('details');
  modello.hidden = true;
  modello.append(elemento('summary','Mostra la parafrasi modello'), elemento('p',soluzione),
    elemento('strong','Che cosa controllare'),elemento('p',criteri));
  if (interpretazione) modello.append(elemento('strong','Interpretazione'),elemento('p',interpretazione));
  modello.ontoggle = () => {
    modello.querySelector('summary').textContent = (modello.open?'Nascondi':'Mostra')+' la parafrasi modello';
  };
  form.append(verifica,esito,modello);
  campo.addEventListener('input',()=>{
    campo.setCustomValidity('');
    esito.hidden = modello.hidden = true;
    modello.open = false;
  });
  form.addEventListener('submit',evento=>{
    evento.preventDefault();
    if (!paroleParafrasi(campo.value).length) {
      campo.setCustomValidity('Scrivi la tua parafrasi prima di controllarla.');
      campo.reportValidity();
      return;
    }
    const id = (canto.numero || 'I') + '-' + inizio;
    const risultato = valutaParafrasi(id,campo.value,versi.slice(inizio-1,fine),soluzione);
    modello.open = false;
    modello.hidden = false;
    mostraValutazione(esito,risultato,campo);
  });
  proveParafrasi.append(form);
}

for (const area of document.querySelectorAll('#domande-multiple, #domande-completamento')) {
  const filtro = elemento('button','Rifai solo gli esercizi sbagliati');
  filtro.hidden = true;
  area.before(filtro);
  let filtrati = false;
  function aggiornaFiltro() {
    filtro.hidden = !filtrati && !area.querySelector('[data-errore="true"]');
    filtro.textContent = filtrati ? 'Mostra tutti gli esercizi' : 'Rifai solo gli esercizi sbagliati';
  }
  area.addEventListener('corretto',aggiornaFiltro);
  filtro.onclick=()=>{
    filtrati=!filtrati;
    for (const form of area.querySelectorAll('form')) {
      form.hidden = filtrati && form.dataset.errore!=='true';
      if (filtrati && !form.hidden) {
        form.reset();
        form.querySelector('.feedback').replaceChildren();
      }
    }
    aggiornaFiltro();
    area.closest('section').scrollIntoView();
  };
}
