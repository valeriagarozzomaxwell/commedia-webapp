(() => {
  const normalizza = testo => normalizzaRisposta(testo).replace(/['’‘]\s*/g, '’');

  function mescola(gruppo, prova) {
    const opzioni = [prova.opzione_corretta, ...prova.distrattori];
    for (let i = opzioni.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opzioni[i], opzioni[j]] = [opzioni[j], opzioni[i]];
    }
    gruppo.replaceChildren(elemento('legend', prova.domanda));
    for (const testo of opzioni) {
      const label = elemento('label', '');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'risposta';
      radio.value = testo;
      radio.required = true;
      label.append(radio, ' ' + testo);
      gruppo.append(label);
    }
  }

  function scheda(prova, numero) {
    const form = document.createElement('form');
    form.dataset.livello = prova.livello;
    const [fonte, ...versi] = prova.testo_riferimento.split('\n');
    const testo = versi.join('\n');
    const passo = document.createElement('blockquote');
    if (prova.evidenza) {
      const [prima, dopo] = testo.split(prova.evidenza);
      passo.append(prima, elemento('mark', prova.evidenza), dopo);
    } else passo.textContent = testo;
    form.append(elemento('strong', numero + ' · ' + prova.livello), elemento('div', fonte), passo);
    const gruppo = document.createElement('fieldset');
    const soluzioni = prova.risposte_accettate ?? [prova.opzione_corretta];
    const valide = soluzioni.map(normalizza);
    const giusta = risposta => valide.includes(normalizza(risposta));
    if (prova.risposte_accettate) {
      const campo = document.createElement('input');
      campo.type = 'text';
      campo.name = 'risposta';
      campo.id = 'completamento-' + numero;
      campo.required = true;
      campo.autocomplete = 'off';
      const label = elemento('label', prova.domanda);
      label.htmlFor = campo.id;
      label.className = 'prompt';
      form.append(label, campo);
    } else {
      mescola(gruppo, prova);
      form.append(gruppo);
    }
    aggiungiCorrezione(form, 'Controlla la risposta', risposta => [
      giusta(risposta) ? 'Esatto.' : 'Da rivedere. La risposta corretta è «' + soluzioni[0].replace(/\.$/, '') + '».',
      prova.spiegazione
    ], giusta);
    const ripeti = elemento('button', 'Riprova');
    ripeti.type = 'button';
    ripeti.className = 'secondary';
    ripeti.hidden = true;
    form.append(ripeti);
    const feedback = form.querySelector('.feedback');
    feedback.tabIndex = -1;
    form.addEventListener('corretto', () => {
      ripeti.hidden = false;
      form.querySelector('button[type=submit]').disabled = true;
      for (const campo of form.querySelectorAll('input')) campo.disabled = true;
      queueMicrotask(() => feedback.focus());
    });
    form.addEventListener('reset', () => {
      if (prova.distrattori) mescola(gruppo, prova);
      for (const campo of form.querySelectorAll('input,button')) campo.disabled = false;
      feedback.replaceChildren();
      delete form.dataset.errore;
      ripeti.hidden = true;
    });
    ripeti.onclick = () => {
      form.reset();
      form.querySelector('input').focus({preventScroll:true});
      form.scrollIntoView({block:'start'});
    };
    return form;
  }

  function attivita(tipo, id) {
    const area = document.getElementById(id);
    area.classList.add('allenamento');
    const prove = eserciziCanto.filter(p => p.tipo === tipo);
    const schede = prove.map((p, i) => scheda(p, i + 1));
    area.append(...schede);
    const barra = document.createElement('div');
    barra.className = 'filtri-prove';
    const livello = document.createElement('select');
    livello.id = 'livello-' + tipo;
    const label = elemento('label', 'Livello');
    label.htmlFor = livello.id;
    for (const nome of ['Tutti', 'Base', 'Intermedio', 'Avanzato']) {
      livello.add(new Option(nome, nome.toLowerCase()));
    }
    const errori = elemento('button', 'Rifai gli errori');
    errori.className = 'secondary';
    const stato = elemento('span', '');
    stato.setAttribute('role','status');
    barra.append(label, livello, stato, errori);
    area.before(barra);
    let revisione = null;
    function aggiorna() {
      const visibili = schede.filter(form => {
        form.hidden = revisione ? !revisione.includes(form) :
          livello.value !== 'tutti' && form.dataset.livello !== livello.value;
        return !form.hidden;
      });
      const svolte = visibili.filter(f => f.querySelector('button[type=submit]').disabled);
      stato.textContent = 'Completati ' + svolte.length + ' su ' + visibili.length;
      errori.hidden = !revisione && !svolte.some(f => f.dataset.errore === 'true');
      errori.textContent = revisione ? 'Torna agli esercizi' : 'Rifai gli errori';
    }
    livello.onchange = () => { revisione = null; aggiorna(); };
    area.addEventListener('corretto', aggiorna);
    area.addEventListener('reset', aggiorna);
    errori.onclick = () => {
      if (revisione) revisione = null;
      else {
        revisione = schede.filter(f => !f.hidden && f.dataset.errore === 'true');
        for (const form of revisione) form.reset();
      }
      aggiorna();
      if (errori.hidden) livello.focus();
    };
    aggiorna();
  }
  attivita('scelta', 'domande-multiple');
  attivita('completamento', 'domande-completamento');
  attivita('personaggio', 'domande-personaggi');
})();
