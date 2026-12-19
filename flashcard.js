(() => {
  const box = document.querySelector('#flashcard');
  const trova = id => box.querySelector('#' + id);
  const corrente = box.dataset.canto;
  const selezione = trova('selezione');
  const titoli = {
    Generale: 'Presentazione generale',
    I: 'I · La selva oscura',
    II: 'II · Il dubbio di Dante e le tre donne',
    III: 'III · Gli ignavi e Caronte',
    IV: 'IV · Il Limbo',
    V: 'V · Paolo e Francesca',
    VI: 'VI · Ciacco e i golosi',
    'VII–IX': 'VII–IX · Verso la città di Dite',
    X: 'X · Farinata e Cavalcante'
  };
  box.insertAdjacentHTML('beforeend', `
    <div class="flash" hidden>
      ${selezione ? '<button class="secondary" id="modifica">Modifica selezione</button>'
        : '<a href="ripasso.html">Scegli più sezioni da ripassare</a>'}
      <p>Rispondi a mente, poi scopri la risposta.</p>
      <div aria-live="polite">
        <p id="progresso" class="label"></p>
        <progress aria-label="Avanzamento nelle flashcard"></progress>
        <h4 id="domanda"></h4>
        <p id="risposta" hidden></p>
      </div>
      <div class="actions" id="giudizio" hidden>
        <button id="sapevo">La sapevo</button>
        <button id="ripassa">Da ripassare</button>
      </div>
      <div class="actions">
        <button id="rivela" aria-controls="risposta" aria-expanded="false">Mostra risposta</button>
        <button id="avanti" class="secondary">Scheda successiva</button>
        <button id="difficili" hidden></button>
        <button id="ricomincia" class="secondary" hidden>Ricomincia con tutte le schede</button>
      </div>
    </div>`);
  const pannello = box.querySelector('.flash');
  const risposta = trova('risposta');
  const rivela = trova('rivela');
  const avanti = trova('avanti');
  const ripeti = trova('difficili');
  const ricomincia = trova('ricomincia');
  const giudizio = trova('giudizio');
  const barra = box.querySelector('progress');
  const chiave = numero => 'carte.Inferno ' + numero;
  const difficili = new Map();
  const carte = Object.entries(carteInferno).flatMap(([numero, elenco]) => {
    difficili.set(numero, new Set(leggiLocale(chiave(numero), [])));
    return elenco.map(([domanda, testo], indice) => ({numero, indice, domanda, testo}));
  });

  let tutte, mazzo, posizione;
  function daRipassare() {
    return tutte.filter(carta => difficili.get(carta.numero).has(carta.indice));
  }

  function mostraRisposta(visibile) {
    giudizio.hidden = risposta.hidden = !visibile;
    rivela.setAttribute('aria-expanded', String(visibile));
    rivela.textContent = visibile ? 'Nascondi risposta' : 'Mostra risposta';
  }

  function presenta(i, spostaFocus = true) {
    posizione = i;
    const carta = mazzo[i];
    const numeroDifficili = daRipassare().length;
    barra.max = mazzo.length;
    barra.value = Math.min(i + 1, mazzo.length);
    mostraRisposta(false);
    avanti.hidden = rivela.hidden = !carta;
    ricomincia.hidden = !!carta && mazzo === tutte;
    ripeti.hidden = !numeroDifficili || (!!carta && mazzo !== tutte);
    ripeti.textContent = 'Ripassa solo le difficili (' + numeroDifficili + ')';
    const origine = carta?.numero === 'Generale' ? titoli.Generale :
      carta?.numero === 'VII–IX' ? 'Raccordo VII–IX' : 'Canto ' + carta?.numero;
    trova('progresso').textContent = carta
      ? origine + ' · Scheda ' + (i + 1) + ' di ' + mazzo.length
      : 'Da ripassare: ' + numeroDifficili;
    trova('domanda').textContent = carta ? carta.domanda : 'Ripasso concluso';
    risposta.textContent = carta ? carta.testo : '';
    if (spostaFocus) {
      (carta ? rivela : numeroDifficili ? ripeti : ricomincia).focus({preventScroll:true});
      box.scrollIntoView();
    }
  }

  function sezioniScelte() {
    return selezione ? new FormData(selezione).getAll('sezione') : [corrente];
  }

  function inizia(spostaFocus = true) {
    const numeri = sezioniScelte();
    if (!numeri.length) return;
    tutte = carte.filter(carta => numeri.includes(carta.numero));
    if (selezione) {
      selezione.hidden = true;
      for (let i = tutte.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tutte[i], tutte[j]] = [tutte[j], tutte[i]];
      }
    }
    pannello.hidden = false;
    mazzo = tutte;
    presenta(0, spostaFocus);
  }

  function valuta(difficile) {
    const {numero, indice} = mazzo[posizione];
    const segnate = difficili.get(numero);
    if (difficile) segnate.add(indice);
    else segnate.delete(indice);
    salvaLocale(chiave(numero), [...segnate]);
    presenta(posizione + 1);
  }

  if (selezione) {
    const precedenti = leggiLocale('sezioniFlashcard', []);
    for (const [numero, elenco] of Object.entries(carteInferno)) {
      const voce = document.createElement('label');
      const casella = document.createElement('input');
      casella.type = 'checkbox';
      casella.name = 'sezione';
      casella.value = numero;
      casella.checked = precedenti.includes(numero);
      const totale = document.createElement('small');
      totale.textContent = elenco.length + ' carte';
      voce.append(casella, titoli[numero], totale);
      trova('argomenti').append(voce);
    }
    function aggiornaScelta() {
      const numeri = sezioniScelte();
      const numeroCarte = numeri.reduce((somma, n) => somma + carteInferno[n].length, 0);
      trova('inizia').disabled = !numeroCarte;
      trova('conteggio').textContent = numeroCarte + ' flashcard selezionate';
      salvaLocale('sezioniFlashcard', numeri);
    }
    function spunta(valore) {
      for (const casella of selezione.querySelectorAll('input')) casella.checked = valore;
      aggiornaScelta();
    }
    selezione.onchange = aggiornaScelta;
    trova('tutto').onclick = () => spunta(true);
    trova('niente').onclick = () => spunta(false);
    selezione.onsubmit = evento => {
      evento.preventDefault();
      inizia();
    };
    trova('modifica').onclick = () => {
      pannello.hidden = true;
      selezione.hidden = false;
      selezione.querySelector('input').focus({preventScroll:true});
      box.scrollIntoView();
    };
    window.addEventListener('pageshow', aggiornaScelta);
    aggiornaScelta();
  }
  trova('sapevo').onclick = () => valuta(false);
  trova('ripassa').onclick = () => valuta(true);
  ripeti.onclick = () => { mazzo = daRipassare(); presenta(0); };
  ricomincia.onclick = () => inizia();
  rivela.onclick = () => {
    mostraRisposta(risposta.hidden);
    if (!risposta.hidden) trova('sapevo').focus();
  };
  avanti.onclick = () => presenta(posizione + 1);
  if (!selezione) inizia(false);
})();
