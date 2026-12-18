/*
  ART SHOP — ELENCO DELLE OPERE
  ---------------------------------------------------------------
  Per aggiungere o cambiare un quadro modifica solo questo file.
  - img:      percorso della foto (in assets/opere/)
  - anno, misure: lascia null se non li conosci (non vengono mostrati)
  - prezzo:   numero in euro (es. 850) oppure null per "Prezzo su richiesta"
  - stato:    "disponibile" oppure "venduto"
  - sentire:  il testo "cosa dovresti sentire" mostrato nella scheda
  - guida:    le frasi che compaiono una alla volta in "Ascolta il quadro"
  - accordo:  le note (in Hz) della musica di "Ascolta il quadro"

  Titoli, tecniche e descrizioni sono proposte da far confermare ad Alessandro.
*/
window.OPERE = [
  {
    id: "criniera",
    titolo: "Criniera",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/criniera.jpg",
    umore: ["forza", "libertà", "colore puro"],
    sentire:
      "Un cavallo che non sta fermo nemmeno dentro la tela. La criniera esplode in petali di colore, come fiamme o piume, e ogni campitura è chiusa da una linea netta, come una vetrata. Guardalo da lontano e vedrai l'animale; avvicinati e diventa una festa di forme che si rincorrono. È l'energia di quando si ricomincia.",
    guida: [
      "Cerca prima l'occhio del cavallo. È lì, al centro, verde.",
      "Ora lascia che lo sguardo salga lungo la criniera.",
      "Ogni piuma è un colore diverso. Nessuna è uguale.",
      "Senti il movimento? Il quadro galoppa.",
      "Respira. La forza può essere anche gioia."
    ],
    accordo: [196.0, 293.66, 392.0, 493.88]
  },
  {
    id: "tre-voci",
    titolo: "Tre voci",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/tre-voci.jpg",
    umore: ["dialogo", "intimità", "memoria"],
    sentire:
      "Tre profili si sovrappongono e quasi si fondono: le labbra di uno diventano la guancia dell'altro. Sono tre persone, o forse la stessa in tre momenti della vita. Il verde acido e il rosa caldo litigano e fanno pace. È un quadro sul parlarsi, sull'ascoltarsi, su quanto siamo fatti anche degli altri.",
    guida: [
      "Conta i volti. Sono tre? O di più?",
      "Segui il profilo da sinistra: fronte, naso, labbra.",
      "Dove finisce un viso, comincia l'altro.",
      "Pensa a una voce che porti sempre con te.",
      "Ecco. Adesso sono quattro."
    ],
    accordo: [174.61, 261.63, 329.63, 440.0]
  },
  {
    id: "la-danzatrice",
    titolo: "La danzatrice",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/la-danzatrice.jpg",
    umore: ["grazia", "movimento", "equilibrio"],
    sentire:
      "Un corpo che si piega all'indietro e si chiude in un cerchio perfetto, le braccia sopra la testa. Il fondo è nero, lucido, e la figura è fatta di tasselli di azzurro, rosa e grigio, come luce di scena sulla pelle. È il momento esatto in cui il movimento si ferma, un attimo prima di ricominciare.",
    guida: [
      "Segui la curva della schiena, dall'alto in basso.",
      "Le braccia chiudono il cerchio sopra la testa.",
      "Il nero intorno è il palco vuoto.",
      "Trattieni il respiro, come lei.",
      "E adesso lascialo andare, piano."
    ],
    accordo: [146.83, 220.0, 293.66, 440.0]
  },
  {
    id: "festa-rossa",
    titolo: "Festa rossa",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/festa-rossa.jpg",
    umore: ["euforia", "musica", "ritmo"],
    sentire:
      "Rosso su blu notte, e dentro mille piccoli occhi d'oro che ti guardano. Forme che sembrano pesci, maschere, strumenti, coriandoli. Non cercare una storia: è un quadro da sentire come un ritmo di tamburi, una festa di paese che va avanti fino a tardi.",
    guida: [
      "Lascia che il rosso ti arrivi addosso.",
      "Adesso cerca gli occhi dorati. Sono tanti.",
      "Ognuno ti guarda da un punto diverso.",
      "Senti il ritmo? Rosso, blu, rosso, oro.",
      "La festa continua anche quando chiudi gli occhi."
    ],
    accordo: [146.83, 220.0, 293.66, 369.99]
  },
  {
    id: "ritratto-in-verde",
    titolo: "Ritratto in verde",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/ritratto-in-verde.jpg",
    umore: ["malinconia", "eleganza", "silenzio"],
    sentire:
      "Un volto di donna costruito per piani, come una casa fatta di luce. Un occhio guarda te, l'altro guarda altrove: è il modo in cui ci sentiamo spesso, presenti e lontani insieme. Il verde avvolge tutto come un velo, e l'arancio del viso è l'unico punto caldo. Una malinconia gentile, che non pesa.",
    guida: [
      "Guarda gli occhi. Prima il sinistro, poi il destro.",
      "Non guardano nello stesso posto.",
      "Uno è qui con te. L'altro sta sognando.",
      "Segui il velo verde intorno al viso.",
      "Lasciala pensare. Anche tu, pensa."
    ],
    accordo: [164.81, 246.94, 329.63, 392.0]
  },
  {
    id: "giardino-di-vetro",
    titolo: "Giardino di vetro",
    anno: null, misure: null, prezzo: null,
    tecnica: "Tecnica mista su carta",
    stato: "disponibile",
    img: "assets/opere/giardino-di-vetro.jpg",
    umore: ["primavera", "ordine", "luce"],
    sentire:
      "Fiori e foglie lunghe che crescono dentro una vetrata di triangoli colorati. Ogni spazio è chiuso da una linea nera, come il piombo delle finestre delle chiese, e la luce sembra passarci attraverso. È un giardino ordinato e gioioso, un pezzo di primavera che resta acceso tutto l'anno.",
    guida: [
      "Trova i boccioli che si chiudono come campane.",
      "Ora segui le foglie: salgono tutte verso la luce.",
      "Dietro, i triangoli sono vetri colorati.",
      "Immagina il sole che li attraversa.",
      "È primavera, anche oggi."
    ],
    accordo: [196.0, 246.94, 329.63, 392.0]
  },
  {
    id: "il-grido",
    titolo: "Il grido",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico materico su tela",
    stato: "disponibile",
    img: "assets/opere/il-grido.jpg",
    umore: ["liberazione", "materia", "verità"],
    sentire:
      "Un volto che emerge dalla materia e apre la bocca. Il colore qui è spesso, steso a dita e a spatola, e intorno al viso si muovono segni blu e rossi come pensieri che non stanno zitti. Non è un quadro che fa paura: è il momento in cui finalmente si butta fuori tutto, e dopo si respira meglio.",
    guida: [
      "Guarda la bocca, al centro. Si sta aprendo.",
      "Intorno, i segni blu si agitano come pensieri.",
      "Il colore è spesso. Si potrebbe toccare.",
      "Adesso fai un respiro profondo. Più profondo.",
      "E lascia andare."
    ],
    accordo: [110.0, 164.81, 220.0, 277.18]
  },
  {
    id: "notturno-blu",
    titolo: "Notturno blu",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/notturno-blu.jpg",
    umore: ["notte", "vento", "sogno"],
    sentire:
      "Grandi gesti circolari, fatti con tutto il braccio, girano nel buio come il vento di notte. L'azzurro accende i vortici come luce di luna sull'acqua. È un quadro che si guarda in silenzio, magari con la luce bassa: ti porta in quel momento sospeso prima di addormentarti.",
    guida: [
      "Abbassa le luci, se puoi.",
      "Segui un vortice con lo sguardo. Gira con lui.",
      "L'azzurro è la luce. Il nero è il silenzio.",
      "Rallenta il respiro come rallenta il gesto.",
      "Buonanotte."
    ],
    accordo: [123.47, 185.0, 246.94, 293.66]
  },
  {
    id: "dentro-il-vento",
    titolo: "Dentro il vento",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/dentro-il-vento.jpg",
    umore: ["abbandono", "vertigine", "calore"],
    sentire:
      "Un volto con gli occhi chiusi, quasi nascosto nel centro di un turbine di fasce colorate. Tutto intorno gira, ma lui è calmo. È la sensazione di lasciarsi andare in mezzo al caos: il mondo corre, e tu trovi il tuo punto fermo dentro.",
    guida: [
      "Cerca il volto. È al centro, con gli occhi chiusi.",
      "Intorno, tutto gira. Lui no.",
      "Lascia che i colori ti girino attorno.",
      "Trova anche tu il tuo punto fermo.",
      "Resta lì ancora un momento."
    ],
    accordo: [130.81, 196.0, 261.63, 329.63]
  },
  {
    id: "sala-da-concerto",
    titolo: "Sala da concerto",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su supporto rigido",
    stato: "disponibile",
    img: "assets/opere/sala-da-concerto.jpg",
    umore: ["musica", "attesa", "calore"],
    sentire:
      "Una sala piena, vista da lontano: archi, colonne, file di persone, e in basso a sinistra il nero di un pianoforte. Il colore arancio sembra vibrare, ogni linea bianca è una nota. È quel momento prima che inizi la musica, quando tutti trattengono il fiato.",
    guida: [
      "Trova il pianoforte. È nero, in basso a sinistra.",
      "Ora alza lo sguardo: archi, colonne, persone.",
      "Le linee bianche vibrano come corde.",
      "Silenzio in sala. Sta per cominciare.",
      "Ascolta."
    ],
    accordo: [146.83, 220.0, 277.18, 329.63]
  },
  {
    id: "il-gatto-che-sogna",
    titolo: "Il gatto che sogna",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/il-gatto-che-sogna.jpg",
    umore: ["tenerezza", "mistero", "casa"],
    sentire:
      "Un muso che ti guarda da vicino, con i baffi bianchi tracciati in un gesto solo. I colori sono quelli della terra e del bosco, rotti da un azzurro improvviso intorno agli occhi. È il gatto di casa che ti fissa e sembra sapere qualcosa che tu non sai.",
    guida: [
      "Guardalo negli occhi. Lui ti guarda già.",
      "I baffi: una pennellata sola, veloce.",
      "L'azzurro intorno agli occhi è il suo sogno.",
      "Cosa starà pensando?",
      "Forse a te."
    ],
    accordo: [174.61, 220.0, 261.63, 349.23]
  },
  {
    id: "pioggia-d-argento",
    titolo: "Pioggia d'argento",
    anno: null, misure: null, prezzo: null,
    tecnica: "Colore colato su tela",
    stato: "disponibile",
    img: "assets/opere/pioggia-d-argento.jpg",
    umore: ["purezza", "acqua", "lentezza"],
    sentire:
      "Il colore qui non è stato steso: è stato lasciato scendere. Bianco, argento e blu colano dall'alto come pioggia su un vetro o come una cascata ghiacciata. È un quadro che rinfresca la stanza, perfetto per chi ha bisogno di calma e di spazio per pensare.",
    guida: [
      "Parti dall'alto. Lascia scendere lo sguardo.",
      "Il colore è colato da solo. Nessun pennello.",
      "Segui una goccia fino in fondo.",
      "Come la pioggia su una finestra, la sera.",
      "Lascia scorrere anche i pensieri."
    ],
    accordo: [220.0, 329.63, 440.0, 554.37]
  },
  {
    id: "autoritratto",
    titolo: "Autoritratto",
    anno: null, misure: null, prezzo: null,
    tecnica: "Tecnica mista su carta",
    stato: "disponibile",
    img: "assets/opere/autoritratto.jpg",
    umore: ["identità", "sincerità", "sguardo"],
    sentire:
      "Capelli spettinati come pennellate, lo sguardo laterale di chi si osserva senza fare sconti. Il viso è costruito con poche ombre decise e il rosso della maglia lo accende dal basso. Un autoritratto è sempre una confessione: questo è il pittore, così come si vede.",
    guida: [
      "Guarda i capelli: sono pennellate libere.",
      "Ora gli occhi. Guardano di lato.",
      "Il rosso della maglia scalda tutto il viso.",
      "Questo è il pittore. Così si vede lui.",
      "E tu, come ti vedi?"
    ],
    accordo: [146.83, 196.0, 246.94, 293.66]
  },
  {
    id: "donna-in-arancio",
    titolo: "Donna in arancio",
    anno: null, misure: null, prezzo: null,
    tecnica: "Tecnica mista su cartone",
    stato: "disponibile",
    img: "assets/opere/donna-in-arancio.jpg",
    umore: ["carattere", "ironia", "energia"],
    sentire:
      "Un ritratto pieno di carattere: i capelli sono un'esplosione di segni arancio e blu, il viso è diviso in luce e ombra come una maschera, la bocca rosa sorride appena. Sotto c'è un colletto rosso che sembra muoversi al vento. È una donna che sa chi è, e non ha bisogno di dirlo.",
    guida: [
      "Guarda i capelli: sembrano fuochi d'artificio.",
      "Il viso è metà luce, metà ombra.",
      "Un occhio verde, uno scuro. Due umori diversi.",
      "Il sorriso è appena accennato.",
      "Lei sa qualcosa. Tu no. Ancora."
    ],
    accordo: [174.61, 220.0, 293.66, 349.23]
  },
  {
    id: "oro-e-cenere",
    titolo: "Oro e cenere",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico materico su tela",
    stato: "disponibile",
    img: "assets/opere/oro-e-cenere.jpg",
    umore: ["materia", "contrasto", "rinascita"],
    sentire:
      "Il colore qui è spesso, quasi scultura: sopra un oro acceso che ribolle come una fiamma, sotto una massa grigia e argento, la cenere, con qualche lampo di rosso ancora vivo. È il fuoco e quello che lascia. Ma anche il contrario: dalla cenere qualcosa torna a brillare.",
    guida: [
      "Guarda lo spessore del colore. Si potrebbe toccare.",
      "Sopra brucia l'oro. Sotto riposa la cenere.",
      "Cerca i lampi rossi nel grigio: sono braci.",
      "Da quello che sembra spento, qualcosa riparte.",
      "Respira il calore."
    ],
    accordo: [110.0, 164.81, 220.0, 329.63]
  },
  {
    id: "vento-rosso",
    titolo: "Vento rosso",
    anno: null, misure: null, prezzo: null,
    tecnica: "Acrilico su tela",
    stato: "disponibile",
    img: "assets/opere/vento-rosso.jpg",
    umore: ["passione", "profilo", "movimento"],
    sentire:
      "Un volto di profilo, pallido, con le labbra rosse, avvolto da capelli che sono gesti larghi di rosso e bianco, come se un vento forte li portasse via. Il colore è steso veloce, senza ripensamenti. È un quadro intenso e romantico, che parla di passione e di chi va controvento.",
    guida: [
      "Trova il profilo, a destra: occhio, naso, labbra rosse.",
      "I capelli si alzano. C'è vento.",
      "Le pennellate sono veloci, senza pentimenti.",
      "Senti il rosso? È calore, è passione.",
      "Vai controvento anche tu."
    ],
    accordo: [130.81, 196.0, 261.63, 311.13]
  }
];

/* Dati di contatto e sede: modificali qui */
window.ARTSHOP = {
  artista: "Alessandro",
  telefono: "+39 371 473 0971",
  whatsapp: "393714730971",
  luogo: "Centro Sollievo",
  indirizzo: "Corso Matteotti 48",
  citta: "60035 Jesi (AN)",
  mappa: "https://www.google.com/maps/search/?api=1&query=Corso+Matteotti+48+Jesi"
};
