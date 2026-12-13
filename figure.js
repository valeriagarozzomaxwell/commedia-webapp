const definizioniFigure = {
  'Allegoria':'Una scena ha un significato letterale e ne suggerisce un altro, per esempio morale.',
  'Metafora':'Una parola viene trasferita da un ambito a un altro sulla base di una somiglianza, senza introdurre un paragone esplicito.',
  'Similitudine':'Due realtà sono confrontate in modo esplicito, spesso con parole come «come» e «così».',
  'Comparazione':'Si mettono a confronto due realtà rispetto a una qualità comune.',
  'Figura etimologica':'Si accostano parole diverse che hanno la stessa radice.',
  'Allitterazione':'Uno stesso suono ritorna in parole vicine, spesso all’inizio.',
  'Polisindeto':'La congiunzione si ripete tra più elementi di una serie.',
  'Asindeto':'Parole o frasi in serie sono accostate senza congiunzioni.',
  'Prolessi':'Il narratore anticipa qualcosa che accadrà più avanti.',
  'Iperbato':'Una o più parole si inseriscono tra due elementi che normalmente stanno insieme.',
  'Anastrofe':'Due elementi della frase compaiono in ordine inverso rispetto a quello abituale.',
  'Personificazione':'A un oggetto, a un animale o a un’idea si attribuiscono azioni o sentimenti umani.',
  'Perifrasi':'Un giro di parole indica qualcuno o qualcosa al posto del suo nome.',
  'Rima equivoca':'Due parole in rima hanno lo stesso suono ma significati diversi.',
  'Paronomasia':'Si accostano parole simili nel suono ma diverse nel significato.',
  'Metonimia':'Si nomina una cosa attraverso un’altra a cui è legata, per esempio l’autore per la sua opera.',
  'Sineddoche':'Si indica il tutto con una parte, la parte con il tutto o si usa un altro rapporto di quantità.',
  'Ossimoro':'Si uniscono in una sola espressione due termini di senso opposto.',
  'Espressione in comune':'Uno stesso gruppo di parole si lega a due parti diverse della frase.',
  'Sinestesia':'Una stessa espressione unisce sensazioni percepite con sensi diversi.',
  'Anadiplosi':'La parola che chiude un segmento del discorso viene ripresa all’inizio del successivo.',
  'Dittologia sinonimica':'Due parole di significato molto vicino vengono accostate per dare forza a un’idea.',
  'Anafora':'La stessa parola o espressione ritorna all’inizio di versi, frasi o strofe successive.',
  'Domanda retorica':'La domanda suggerisce già la risposta e serve a sottolineare un’idea.',
  'Captatio benevolentiae':'Chi parla cerca di conquistare il favore e la disponibilità di chi lo ascolta.',
  'Allusione':'Si richiama indirettamente un fatto o un altro testo, lasciando a chi legge il compito di riconoscerlo.',
  'Percursio':'Si passano rapidamente in rassegna più fatti, senza soffermarsi sui dettagli.',
  'Ripetizione':'Una parola o espressione ritorna più volte e richiama l’attenzione su un’idea.',
  'Inversione della successione':'Si nomina prima ciò che in realtà avviene dopo e poi ciò che avviene prima.',
  'Inversione':'Gli stessi elementi ricompaiono in ordine rovesciato.',
  'Ripresa':'Si torna su una parola, una sua forma o una radice già usata per collegare due espressioni.',
  'Climax':'Parole o immagini sono ordinate secondo un’intensità crescente o decrescente.',
  'Enumerazione':'Più elementi vengono elencati uno dopo l’altro.',
  'Antitesi':'Due idee o immagini opposte vengono messe a confronto per far risaltare il contrasto.',
  'Paradosso':'Un’affermazione sembra contraddittoria, ma invita a cogliere un significato meno evidente.',
  'Accumulo':'Molti particolari si susseguono a breve distanza e insieme rafforzano un’impressione.',
  'Epiteto':'Un aggettivo o un’espressione accompagna un nome e mette in rilievo una qualità.',
  'Endiadi':'Due termini coordinati esprimono un solo concetto, che spesso si può rendere con un nome e un aggettivo.',
  'Parallelismo':'Due o più frasi o gruppi di parole seguono lo stesso schema.',
  'Iperbole':'Si esagera una caratteristica, per eccesso o per difetto, per renderla più evidente.',
  'Antonomasia':'Un nome proprio è usato per indicare un ruolo o una qualità tipica, o viceversa.',
  'Reticenza':'Chi parla lascia qualcosa di non detto e permette a chi ascolta di intuirlo.',
  'Poliptoto':'La stessa parola ricompare con una diversa forma grammaticale, per esempio al singolare e al plurale.',
  'Enjambement':'Due parole strettamente legate nella frase si trovano una alla fine di un verso e l’altra all’inizio del successivo.',
  'Chiasmo':'Due coppie di elementi si corrispondono in ordine incrociato, secondo lo schema A–B–B–A.'
};

function spiegaFigure(titolo) {
  const box = elemento('div','');
  box.className = 'definizioni';
  const testo = titolo.toLowerCase().replace('inversione dell’ordine degli eventi','inversione della successione').replace('metafore','metafora');
  const termini = Object.keys(definizioniFigure).filter(nome =>
    testo.includes(nome.toLowerCase()) && !(nome==='Inversione' && testo.includes('inversione della successione'))
  );
  termini.sort((a,b)=>testo.indexOf(a.toLowerCase())-testo.indexOf(b.toLowerCase()));
  for (const termine of termini) {
    const p = elemento('p','');
    p.append(elemento('strong',termine+'. '),definizioniFigure[termine]);
    box.append(p);
  }
  return box;
}
