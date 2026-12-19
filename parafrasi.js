// Ogni riga richiede tutti gli indizi indicati. Le alternative sono separate da |.
const griglieParafrasi = {
  'X-22': [
    ['Il richiamo al toscano ancora vivo', /toscan/, /viv/],
    ['La città di Dite', /dite\b|citta .*fuoco|citta .*fiamme|citta .*infuocat/],
    ['La cortesia nel parlare', /parl|esprim|linguagg|discorr/, /rispett|cortese|educat|gentil|garb|dignitos|decoros|nobil/],
    ['La richiesta di fermarsi', /ferm|sost|arrest|resta qui/]
  ],
  'X-70': [
    ['Il ritardo di Dante nel rispondere', /esit|tard|indug|tempo|attesa|aspetta|silenz|non .*subito/, /rispo|repli/],
    ['La caduta del padre', /cavalcante|padre|ombra|dannato|egli|lui/, /cadd|ricad|ricasc|ripiomb|lascio cadere/],
    ['La direzione del movimento', /indietro|schiena|supin|rovescio|all indietro/],
    ['La scomparsa alla vista', /scompar|spari|non .*piu|sottrasse alla vista/]
  ],
  'X-100': [
    ['Il paragone con chi ha la vista debole', /come|simil|pari/, /male|debol|difett|poco|non .*bene|debole|scars|presbit/],
    ['La capacità di vedere ciò che è lontano', /ved|scorg|distingu/, /lontan|distan/],
    ['La luce concessa da Dio', /dio\b|signore|divin|creatore/, /luce|illumin|splend|rischiar|conced/],
    ['Il limite della conoscenza', /fino|fin qui|tanto|misura|limite|questo punto|soltanto|solo/]
  ],
  'I-10': [
    ['La difficoltà di spiegare o ricordare', /non (?:so|saprei|riesco|ricordo|posso|sapevo|riuscivo)|difficile|fatica|incert/],
    ['L’ingresso di Dante nella selva', /entr|finii|ritrov|capit|giun|arriv/, /come|com e|selva|bosco|foresta|li dentro/],
    ['Il forte sonno in quel momento', /assonn|sonno|addorment|dorm|sonnolen|sopit|intorpid/, /tant|cosi|molto|troppo|pien|profond|forte|quasi|ancora|grande|davvero|talmente|addorment/],
    ['L’abbandono della strada giusta', /abbandon|lascia|pers|perd|smarr|allontan|devi|usc|sbaglia/, /strada|via\b|cammino|sentiero|direzione/, /giust|rett|ver[ao]\b|corrett|buon|bene/]
  ],
  'I-103': [
    ['Il veltro come soggetto', /\bveltro\b|cane da caccia|levriero/],
    ['Il rifiuto di terre e ricchezze', /non |rifiut|disprezz|rinunc|invece di|anziche|senza|ne .*ne /, /terr[ae]|possedi|beni materiali|proprieta/, /ricchezz|denaro|soldi|oro\b|beni materiali|potere economico/],
    ['Il nutrimento in senso figurato', /nutr|cib|aliment|vivra di|vive di|saziera/],
    ['I tre valori di sapienza, amore e virtù', /sapienz|saggezz|conoscenz|sapere/, /amor/, /virtu\b|bonta|valore morale/]
  ],
  'I-136': [
    ['Il riferimento esplicito a Virgilio o alla guida', /virgilio|(?:mia |la )guida|maestro|poeta latino/],
    ['La partenza della guida', /(?:virgilio|guida|maestro|poeta|egli|lui|allora|poi).{0,30}(?:parti|avvi|incammin|cammin|mosse|mise in|avanzo|inizio|prese a|riprese|prosegui)|(?:parti|avvio|incammino|mosse|cammino) (?:virgilio|la guida)/, t=>!/(?:virgilio|guida) non |dante (?:si |parti)|io (?:partii|mi )/.test(t)],
    ['Dante segue Virgilio', /(?:io |dante |lo |gli |l |e )(?:lo |gli |mi |si |l )?(?:segui|andai dietro|ando dietro|venni dietro|va dietro|tenni dietro|camminai dietro|misi dietro)|seguii virgilio|dietro a lui/, t=>!/(?:virgilio|guida) (?:mi |lo |non )?segu|non (?:lo |gli )?segu|seguii dante/.test(t)]
  ],
  'III-34': [
    ['Virgilio parla a Dante', /virgilio|guida|maestro/, /diss|dic|spieg|risp|raccont|parl|rivol/],
    ['La triste condizione delle anime', /anime|spiriti|ignavi|coloro|persone/, /miser|trist|penos|soffer|infelic|dolor|pena\b|torment|sventur/],
    ['Una vita senza biasimo né lode', /senza|non |ne .*ne /, /biasim|infamia|disonor|vergogn|colp|rimprover|demerit/, /lod|gloria|onor|merit|elog/],
    ['Gli angeli stanno insieme alle anime', /angel/, /insieme|mescol|mischiat|uniti|unite|con (?:gli|loro|quest)/],
    ['Gli angeli non sono né ribelli né fedeli a Dio', /(?:non |ne |senza ).{0,18}ribell/, /(?:non |ne |senza ).{0,22}fedel|non .*schier/, /dio|signore/],
    ['Gli angeli pensano solo a sé stessi', /per se\b|a se\b|propri[oae] (?:interess|vantaggio|parte)|neutrali|propri interessi/]
  ],
  'III-94': [
    ['Virgilio si rivolge a Caronte', /virgilio|guida|maestro/, /caronte/, /disse|dice|risp|rivol|parl|ordin|intim|esclam/],
    ['L’invito a calmarsi', /calm|tranquill|non .{0,12}(?:adir|arrabb|irrit|agita|preoccup|infuri)|placa/],
    ['La decisione divina si realizza perché Dio può ciò che vuole', /dio|cielo|paradiso|divin|dove|lassu/, /volont|vuol|volut|decis|stabil|desider|ordin/, /puo|possibil|poter|realizz|compie|onnipot|dio (?:ha |lo )|volonta (?:di dio|divina)/],
    ['L’ordine di non fare altre domande', /smett|smetti|non |basta|cess|evit|senza/, /domand|chied|chies|spiegaz|interrog/]
  ],
  'III-112': [
    ['La caduta delle foglie in autunno', /autunn/, /fogli/, /cad|stacc|scend|precipit/],
    ['Le foglie cadono in successione e il ramo resta spoglio', /una .{0,12}(?:altra|volta|una)|successiv|man mano/, /ram[io]|alber/, /spogl|nud[oi]|senza foglie|perde|privo|non .{0,15}rest/],
    ['Le anime dei malvagi discendenti di Adamo', /adamo/, /malvag|dannat|peccator|cattiv|anima|anime/],
    ['Le anime lasciano la riva una alla volta', /riva|sponda|spiaggia|argine/, /gett|butt|lanc|scend|salt|stacc|tuff/, /(?:anim|dannat|adamo|peccator).{0,100}(?:una .{0,12}(?:volta|una|altra)|uno .{0,10}(?:uno|altro)|successione)/],
    ['Il cenno di Caronte', /cenni|cenno|segnal|gest|ordin|richiam/, /caronte|nocchier|barcaiol|traghettator/],
    ['Il paragone con l’uccello che risponde al richiamo', /uccell|volatile/, /richiam|chiam|rispond|obbed|segu/]
  ],
  'V-10': [
    ['Minosse giudica l’anima', /minosse/, /riconosc|riconob|capis|capi|giudic|decid|stabil|vede|individua|sa |determina|scegl|assegn/],
    ['La destinazione infernale adatta all’anima', /luogo|posto|cerchi|girone|zona|parte|dove|livello/, /anim|dannat|peccator|lei|ciascun/, /destin|spett|adatt|merit|deve|debba|assegn|mand|andar|colloc/],
    ['Minosse si avvolge la coda intorno al corpo', /coda/, /avvol|cing|gira|attorc|arrotol/, /si |se stess|corpo|intorno|attorno/],
    ['Il numero dei giri indica di quanti cerchi scendere', /tant.{0,30}quant|numer|ogni|corrispond|indic|per ciascun|pari a|quante volte/, /volt|gir[io]|avvolgiment/, /grad|cerchi|livell|giron/, /scend|disces|giu|in basso|sprofond/]
  ],
  'V-37': [
    ['Dante capisce chi subisce la pena', /capi|compres|comprend|accors|res[ei] conto|intesi|scopr|riconobb/],
    ['La pena inflitta ai lussuriosi', /lussurios|peccator[ie] (?:carnal|della carne)|peccato (?:carnale|di lussuria)/, /torment|condann|puniti|punite|pena\b|castig|supplizio|soffr|scont|bufer/],
    ['Il desiderio o la passione al posto di «talento»', /desider|passion|istint|impuls|piacer|sensual/],
    ['Il desiderio prevale sulla ragione', t=>{
      const desiderio='(?:desider|passion|istint|impuls|piacer|sensual)\\w*';
      const ragione='(?:ragion|razional|intelletto|buon senso)\\w*';
      const prevale='(?:preval\\w*|domin(?:a|ano|ava|avano)\\b|vince\\w*|super\\w*|sopra|prima|al di sopra|comand\\w*|ha la meglio|conta di piu)';
      const relazione=(a,b,c)=>new RegExp(a+'.{0,28}'+b+'.{0,28}'+c).test(t);
      if (relazione(ragione,prevale,desiderio)||relazione(desiderio,'(?:dominat|sottomess|subordinat)\\w*',ragione)||/non (?:fanno |fa |lascia\w* )?(?:preval|domin|sottomett)/.test(t)) return false;
      return relazione('preval\\w*',desiderio,ragione)||relazione(desiderio,prevale,ragione)||relazione(ragione,'(?:sottomess\\w*|sottomett\\w*|subordin\\w*|ced\\w*|pieg\\w*|dominat\\w*|sotto|dopo)',desiderio)
        ||relazione('(?:sottomett\\w*|subordin\\w*|sacrific\\w*|pieg\\w*)',ragione,desiderio)
        ||relazione('(?:prefer\\w*|antepon\\w*|segu\\w*|privileg\\w*)',desiderio,ragione);
    }]
  ],
  'V-133': [
    ['La lettura del bacio fra Lancillotto e Ginevra', /legg|lettura|lessero/, /lancillotto|lancelot/, /ginevra/, /baci/],
    ['La bocca o il sorriso desiderato di Ginevra', /(?:bocca|sorris|labbr).{0,24}(?:desider|amat|bramat)|(?:desider|amat|bramat).{0,18}(?:bocca|sorris|labbr)/],
    ['Paolo bacia Francesca tremando', /paolo/, /trem/, /mi baci|baci\w* (?:francesca|la bocca|le labbra)|la bacio/],
    ['Paolo e Francesca non saranno mai separati', /mai|sempre|non |etern|inseparabil/, /separ|divis|divid|insieme|unit|distacc/],
    ['Il libro e il suo autore fanno da intermediari', /libro|romanzo|lettura/, /autor|scriss|scrittore/, /intermediar|tramite|favor|unir|avvicin|complic|mediator|facilitar|da galeotto|fecero incontrare/],
    ['Quel giorno la lettura si interrompe', /giorno|giornata/, /non .{0,20}(?:legg|continu|prosegu)|sm[ei]tt|smis|interro|fermam|cessa|finim/, /lettura|legg|oltre/]
  ],
  'VI-22': [
    ['Cerbero vede i due viaggiatori', /cerbero/, /vide|vedend|vist|accors|not[ao]\b|scors/],
    ['Il mostro apre le bocche e mostra le zanne', /apri|spalanc|apr[eo]/, /bocch|fauci/, /zann|dent/],
    ['Tutto il corpo si muove', /corpo|membr|parte|tutto/, /agit|muov|moviment|trem|fermo|ferma|scuot|dimen/],
    ['Virgilio apre le mani', /virgilio|guida|maestro/, /apr|stes|stend|allarg|distend|spalanc/, /mani|palm/],
    ['La guida raccoglie la terra a piene mani', /terr|fang/, /afferr|raccol|raccog|prese|prend|riemp|agguant/, /pugn|pien|riemp|manciat/],
    ['La terra viene gettata nelle gole affamate', /gett|tir[oae]\b|lanc|butt|scagl/, /gol[ae]|bocch|fauci/, /affamat|famelic|avid|vorac|bramos/]
  ],
  'VI-58': [
    ['La sofferenza di Ciacco fa piangere Dante', /ciacco/, /sofferen|dolor|pena\b|torment|affanno|patiment/, /piang|piant|lacrim|commuo/],
    ['Prima domanda sul futuro dei cittadini della città divisa', /succed|successo|accad|fin[ei]|futur|sorte|destino|avverr|arriver|accadr|sara di|ne sara/, /cittadin|fiorentin|abitanti|gente/, /divis|spaccat|lacerat|fazion/],
    ['Seconda domanda sulla presenza di persone giuste', /giust[iao]\b|onest/, /se |qualc|almeno|esist|ci (?:sono|fosse|sia|siano)|c e |vi (?:sia|sono|fosse)|ancora/],
    ['Terza domanda sulle cause della discordia a Firenze', /perche|caus|motiv|ragion|origine|provoca|scaten/, /discord|disaccord|odi[oa]|contrasti|liti|divisi|conflitt|lotta|scontri/, /firenz|citta|fiorentin/]
  ],
  'VI-70': [
    ['I Neri mantengono a lungo il potere', /\bner[ia]\b/, /potere|govern|comand|domin|controll|suprema|preval/, /lungo|molto tempo|parecchio|a lungo|tanto tempo/],
    ['L’oppressione degli avversari e la loro reazione', /opprim|oppress|schiacci|sottom|soggiog|schiavit|pes[io]\b/, /bianch|avversar|nemic|altra/, /piang|indign|lament|rabbia|adir|dolgan/],
    ['I due giusti che nessuno ascolta', /\b(?:due|2)\b/, /giust[ie]|onest/, /nessun|non |inascolt|ignorat/, /ascolt|sentit|ignorat|d[aie] retta/],
    ['I tre vizi indicati da Ciacco', /superbia|orgoglio/, /invidia/, /avarizia|avidita|cupidigia/],
    ['I vizi accendono gli animi dei cittadini', /acces|accend|infiamm|incend|appicc|scintill|fuoco/, /anim[io]|cuor|cittadin|fiorentin|person/]
  ]
};

const lessicoDaRiscrivere = {
  'X-22':'tosco piacciati loco foco', 'X-70':'dimora facea parve fora', 'X-100':'veggiam mala cotanto duce',
  'I-10':'ridir intrai verace', 'I-103':'peltro virtute', 'I-136':'allor li tenni dietro',
  'III-34':'elli tegnon visser sanza lodo furon fuoro', 'III-94':'duca caron crucciare vuolsi cola puote dimandare',
  'III-112':'appresso similemente gittansi lito augel', 'V-10':'loco cignesi quantunque',
  'V-37':'enno peccator ragion sommettono talento', 'V-133':'disiato basciato cotanto fia bascio avante',
  'VI-22':'vermo aperse mostrocci sanne avea duca spanne pugna gitto canne',
  'VI-58':'rispuosi lagrimar cittadin partita cagione', 'VI-70':'aonti intesi faville'
};

function paroleParafrasi(testo) {
  return testo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g) || [];
}

// Un solo refuso nelle parole lunghe, senza correggere pronomi o negazioni.
function refuso(a,b) {
  if (Math.abs(a.length-b.length)>1) return false;
  if (a.length<b.length) return refuso(b,a);
  let i=0;
  while (i<a.length && a[i]===b[i]) i++;
  if (i===a.length) return true;
  if (a.length>b.length) return a.slice(i+1)===b.slice(i);
  return a.slice(i+1)===b.slice(i+1) ||
    (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
}

function valutaParafrasi(id, risposta, originali, modello) {
  const parole = paroleParafrasi(risposta);
  const originale = paroleParafrasi(originali.join(' '));
  const frase = ' '+parole.join(' ')+' ';
  const copiato = frase.includes(' '+originale.join(' ')+' ');
  const ripreso = originali.some(riga=>{
    const v = paroleParafrasi(riga);
    return v.length>=4 && frase.includes(' '+v.join(' ')+' ');
  });
  const antiche = lessicoDaRiscrivere[id].split(' ');
  const daTradurre = id==='I-136' ? ['allor','li tenni dietro'].filter(x=>frase.includes(' '+x+' '))
    : antiche.filter(x=>parole.includes(x));
  const dizionario = paroleParafrasi(modello).filter(p=>p.length>=7);
  const testo = parole.map(p=>p.length<6 || antiche.includes(p) ? p :
    dizionario.find(d=>refuso(p,d)) || p).join(' ');
  const riconosciuti=[], mancanti=[];
  const interpretazione = /allegori|simbolegg|rappresent|simb[o]lo|significato morale|metafora|simbolic/.test(testo);
  for (const [nome,...prove] of griglieParafrasi[id]) {
    const ok = !copiato && prove.every(p=>typeof p==='function'?p(testo):p.test(testo));
    (ok ? riconosciuti : mancanti).push(nome);
  }
  const totale = griglieParafrasi[id].length;
  const quota = riconosciuti.length/totale;
  let livello = quota===1 ? 5 : quota>=.75 ? 4 : quota>=.5 ? 3 : quota>0 ? 2 : 1;
  const consigli=[];
  if (copiato) consigli.push('Hai riportato i versi originali. Riscrivili con parole tue, partendo dal soggetto e dal verbo.');
  else if (ripreso) consigli.push('Hai mantenuto un verso intero. Prova a riscriverlo in italiano corrente.');
  if (daTradurre.length) consigli.push('Rivedi queste espressioni del testo originale e prova a sostituirle con parole di oggi: «'+daTradurre.join('», «')+'».');
  if (interpretazione) consigli.push('Tieni separato il commento. Nella parafrasi esprimi prima il significato letterale dei versi.');
  if (id==='V-37' && !copiato && mancanti.includes(griglieParafrasi[id][3][0])) {
    consigli.push('Controlla il rapporto fra desiderio e ragione. Quale dei due guida le scelte dei lussuriosi?');
    livello=Math.min(livello,3);
  }
  if (id==='I-136' && mancanti.length) consigli.push('Chi parte per primo? Chi gli va dietro?');
  if (ripreso || daTradurre.length || interpretazione) livello=Math.min(livello,4);
  if (!consigli.length && mancanti.length) consigli.push('Rileggi il passo e riparti da questo punto: '+mancanti[0].toLowerCase()+'.');
  if (!consigli.length) consigli.push('Ora confronta la tua versione con il modello. Verifica anche i soggetti, i tempi verbali e i collegamenti tra le frasi.');
  return {livello,riconosciuti,mancanti,consigli,copiato};
}
