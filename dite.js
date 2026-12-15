(() => {
  const schede = [
    ['Chi sorveglia il quarto cerchio?', 'Pluto. Virgilio lo fa tacere ricordandogli la volontà divina (VII).'],
    ['Quale compito ha la Fortuna?', 'Fa passare i beni terreni da una famiglia o da un popolo all’altro (VII).'],
    ['Quale indizio rivela la presenza degli accidiosi?', 'Le bolle prodotte dai loro sospiri sotto il fango (VII).'],
    ['Chi guida la barca sullo Stige?', 'Flegiàs. Sulla barca Dante e Virgilio raggiungono Dite (VIII).'],
    ['Chi riconosce Dante nel fango?', 'Filippo Argenti, un fiorentino punito fra gli iracondi (VIII).'],
    ['Perché Virgilio copre gli occhi a Dante?', 'Le Furie chiamano Medusa, che potrebbe trasformarlo in pietra (IX).'],
    ['Chi apre la porta di Dite e come?', 'Il messo celeste, con un piccolo bastone (IX).'],
    ['Che cosa si trova subito oltre le mura?', 'Il VI cerchio, con i sepolcri infuocati degli eretici (IX–X).']
  ];
  const cerca = id => document.getElementById(id);
  let numero = 0;
  function presenta() {
    cerca('domanda').textContent = (numero + 1) + ' di ' + schede.length + ' · ' + schede[numero][0];
    cerca('risposta').hidden = true;
    cerca('risposta').textContent = schede[numero][1];
    cerca('mostra').textContent = 'Mostra risposta';
    cerca('mostra').setAttribute('aria-expanded', 'false');
    cerca('avanti').textContent = numero === schede.length - 1 ? 'Ricomincia' : 'Successiva';
  }
  cerca('mostra').onclick = () => {
    const risposta = cerca('risposta');
    risposta.hidden = !risposta.hidden;
    cerca('mostra').textContent = risposta.hidden ? 'Mostra risposta' : 'Nascondi risposta';
    cerca('mostra').setAttribute('aria-expanded', !risposta.hidden);
  };
  cerca('avanti').onclick = () => {
    numero = (numero + 1) % schede.length;
    presenta();
  };
  presenta();

  function verifica(form, correggi) {
    const pulsante = document.createElement('button');
    pulsante.textContent = 'Verifica';
    const esito = document.createElement('p');
    esito.setAttribute('role', 'status');
    form.append(pulsante, esito);
    form.onchange = () => { esito.textContent = ''; esito.className = ''; };
    form.onsubmit = evento => {
      evento.preventDefault();
      const [giusto, testo] = correggi();
      esito.className = giusto ? 'esito giusto' : 'esito';
      esito.textContent = (giusto ? 'Corretto! ' : 'Da rivedere. ') + testo;
    };
  }
  const luoghi = ['IV cerchio', 'V cerchio · In superficie', 'V cerchio · Sotto il fango', 'VI cerchio'];
  const pene = ['Avari e prodighi spingono pesi', 'Gli iracondi si colpiscono', 'Gli accidiosi gorgogliano', 'Gli eretici giacciono nelle tombe'];
  const mappa = cerca('abbina');
  const scelte = luoghi.map(luogo => {
    const etichetta = document.createElement('label');
    etichetta.textContent = luogo;
    const menu = document.createElement('select');
    menu.required = true;
    menu.add(new Option('Scegli una risposta', ''));
    for (const i of [2, 3, 0, 1]) menu.add(new Option(pene[i], i));
    etichetta.append(menu);
    mappa.append(etichetta);
    return menu;
  });
  verifica(mappa, () => {
    const errori = luoghi.flatMap((luogo, i) => Number(scelte[i].value) === i ? [] : [luogo + ' · ' + pene[i] + '.']);
    return [!errori.length, errori.join(' ') + ' Lo Stige ospita due gruppi nello stesso cerchio, uno sopra e uno sotto il fango.'];
  });

  const domande = [
    ['Perché la barca si abbassa quando sale Dante?', ['Flegiàs la spinge', 'Dante ha un corpo', 'Argenti sale a bordo'], 1, 'Dante è vivo e il suo corpo pesa. Virgilio è un’anima (VIII).'],
    ['Quale evento segna il passaggio al Basso Inferno?', ['L’ingresso a Dite', 'L’incontro con Pluto', 'La partenza sulla barca'], 0, 'Le mura di Dite separano il V cerchio dal VI (VIII–IX).'],
    ['Che cosa accade subito dopo il rifiuto dei diavoli?', ['Appare Farinata', 'Flegiàs torna a prenderli', 'Virgilio torna da Dante'], 2, 'Virgilio torna da Dante e lo rassicura. Il messo arriverà più tardi (VIII–IX).']
  ];
  for (const [testo, opzioni, corretta, motivo] of domande) {
    const form = document.createElement('form');
    form.className = 'riquadro';
    const titolo = document.createElement('h4');
    titolo.textContent = testo;
    form.append(titolo);
    form.setAttribute('aria-label', testo);
    opzioni.forEach((opzione, i) => {
      const etichetta = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'scelta';
      radio.required = true;
      radio.value = i;
      etichetta.append(radio, ' ' + opzione);
      form.append(etichetta);
    });
    verifica(form, () => [Number(form.elements.scelta.value) === corretta, opzioni[corretta] + '. ' + motivo]);
    cerca('quiz').append(form);
  }
})();
