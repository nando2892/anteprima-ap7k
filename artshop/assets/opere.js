/*
  ART SHOP — ELENCO DELLE OPERE
  ---------------------------------------------------------------
  Per aggiungere o cambiare un quadro modifica solo questo file.
  - img:      percorso della foto (metti le foto in assets/opere/)
  - prezzo:   numero in euro (es. 850) oppure null per "Prezzo su richiesta"
  - stato:    "disponibile" oppure "venduto"
  - sentire:  il testo "cosa dovresti sentire" mostrato nella scheda
  - guida:    le frasi che compaiono una alla volta in "Ascolta il quadro"
  - accordo:  le note (in Hz) del suono di sottofondo di "Ascolta il quadro"

  ATTENZIONE: le opere qui sotto sono ESEMPI generati per l'anteprima.
  Vanno sostituite con le foto e i dati veri dei quadri di Alessandro.
*/
window.OPERE = [
  {
    id: "marea-di-settembre",
    titolo: "Marea di settembre",
    anno: 2025,
    tecnica: "Acrilico su tela",
    misure: "80 × 100 cm",
    prezzo: 950,
    stato: "disponibile",
    img: "assets/opere/marea-di-settembre.jpg",
    umore: ["inquietudine", "ritorno", "salsedine"],
    sentire:
      "È il mare quando l'estate se ne va e non è ancora inverno. Il blu non sta fermo: tira verso destra, come un'onda che si ritira e si porta via qualcosa. Il rosso sotto è quello che resta della stagione calda, un ricordo che non si lascia lavare.",
    guida: [
      "Lascia che l'occhio entri dall'angolo in basso.",
      "Segui il blu. Non fermarti: lui non si ferma.",
      "Adesso cerca il rosso, nascosto sotto la corrente.",
      "Quello che resta, dopo che l'onda è passata.",
      "Respira con il quadro: dentro, fuori. Come la marea."
    ],
    accordo: [146.83, 220.0, 277.18, 329.63]
  },
  {
    id: "campo-di-grano",
    titolo: "Campo, ore diciotto",
    anno: 2025,
    tecnica: "Olio su tela",
    misure: "100 × 80 cm",
    prezzo: 1200,
    stato: "disponibile",
    img: "assets/opere/campo-di-grano.jpg",
    umore: ["calore", "attesa", "campagna marchigiana"],
    sentire:
      "Le colline intorno a Jesi alle sei di sera di luglio. Il sole non tramonta ancora: si appoggia. Il campo davanti è fatto di pennellate corte, veloci, come il vento sulle spighe. È un quadro che sa di caldo e di cicale.",
    guida: [
      "Guarda prima il sole. Solo lui.",
      "Ora scendi piano verso la linea verde.",
      "Sotto, il campo si muove. Senti il vento?",
      "È l'ora in cui la giornata rallenta.",
      "Resta qui ancora un momento."
    ],
    accordo: [196.0, 246.94, 293.66, 392.0]
  },
  {
    id: "stanza-rossa",
    titolo: "Stanza rossa",
    anno: 2024,
    tecnica: "Acrilico e pigmenti su tela",
    misure: "80 × 100 cm",
    prezzo: 1400,
    stato: "disponibile",
    img: "assets/opere/stanza-rossa.jpg",
    umore: ["intimità", "fuoco", "presenza"],
    sentire:
      "Tre fasce di colore una sopra l'altra, come tre stanze di una casa. Il rosso scuro in alto pesa, protegge. L'arancio al centro è una porta socchiusa. La luce chiara in basso è il pavimento caldo dove ti siedi quando torni a casa.",
    guida: [
      "Avvicinati. Più di così.",
      "Lascia che il rosso riempia tutto quello che vedi.",
      "Cerca il bordo tra le fasce: non è mai dritto.",
      "Lì, in quel tremolio, c'è la mano del pittore.",
      "Chiudi gli occhi. Il colore resta."
    ],
    accordo: [110.0, 164.81, 220.0, 261.63]
  },
  {
    id: "respiro",
    titolo: "Respiro",
    anno: 2026,
    tecnica: "Acrilico su tela",
    misure: "90 × 90 cm",
    prezzo: 780,
    stato: "disponibile",
    img: "assets/opere/respiro.jpg",
    umore: ["leggerezza", "gesto", "libertà"],
    sentire:
      "Pochi gesti su tanto spazio bianco. Ogni pennellata è un respiro fatto di getto, senza correggere. È un quadro che lascia posto: a te, ai tuoi pensieri, alla parete dove lo appenderai.",
    guida: [
      "Prima guarda il bianco. È parte del quadro.",
      "Ora segui la linea nera da sinistra.",
      "Incontra il blu: è lì che il gesto si aggroviglia.",
      "Poi si scioglie, e torna leggero.",
      "Inspira. Espira. Così è stato dipinto."
    ],
    accordo: [261.63, 329.63, 392.0, 493.88]
  },
  {
    id: "notte-a-jesi",
    titolo: "Notte a Jesi",
    anno: 2025,
    tecnica: "Olio su tela",
    misure: "80 × 100 cm",
    prezzo: null,
    stato: "disponibile",
    img: "assets/opere/notte-a-jesi.jpg",
    umore: ["sogno", "città", "luci lontane"],
    sentire:
      "Il cielo sopra le mura quando i lampioni si accendono. Il viola gira su se stesso come i pensieri prima di dormire, e qua e là si accendono i gialli: finestre, stelle, qualcuno ancora sveglio.",
    guida: [
      "Abbassa le luci della stanza, se puoi.",
      "Lascia girare l'occhio dentro il viola.",
      "Conta le luci gialle. Una, due, tre…",
      "Ognuna è qualcuno ancora sveglio, in città.",
      "Buonanotte."
    ],
    accordo: [123.47, 185.0, 246.94, 311.13]
  },
  {
    id: "verde-silenzio",
    titolo: "Verde silenzio",
    anno: 2024,
    tecnica: "Olio su tavola",
    misure: "100 × 80 cm",
    prezzo: 1050,
    stato: "venduto",
    img: "assets/opere/verde-silenzio.jpg",
    umore: ["quiete", "lago", "mattino"],
    sentire:
      "Un lago la mattina presto, quando la nebbia non si è ancora alzata. Il sole è appena un disco pallido. Tutto è fermo, ma niente è immobile: l'acqua respira sotto la superficie.",
    guida: [
      "Ascolta il silenzio del quadro.",
      "Il disco chiaro non scalda: illumina soltanto.",
      "Sotto la linea, l'acqua trema appena.",
      "Rallenta. Il quadro non ha fretta."
    ],
    accordo: [174.61, 220.0, 261.63, 349.23]
  },
  {
    id: "ocra",
    titolo: "Ocra",
    anno: 2026,
    tecnica: "Pigmenti naturali su tela",
    misure: "80 × 100 cm",
    prezzo: 890,
    stato: "disponibile",
    img: "assets/opere/ocra.jpg",
    umore: ["terra", "memoria", "sole sui muri"],
    sentire:
      "Il colore dei muri vecchi del centro storico, quando il sole del pomeriggio li scalda. Terra, polvere, intonaco. Un quadro che sa di estate passata a camminare all'ombra.",
    guida: [
      "Questo è il colore della terra.",
      "Guarda la grana: sembra intonaco.",
      "La fascia scura al centro è un'ombra che passa.",
      "E sotto, la luce del pomeriggio."
    ],
    accordo: [130.81, 196.0, 261.63, 329.63]
  },
  {
    id: "frammento-blu",
    titolo: "Frammento blu",
    anno: 2026,
    tecnica: "Acrilico su tela",
    misure: "90 × 90 cm",
    prezzo: 820,
    stato: "disponibile",
    img: "assets/opere/frammento-blu.jpg",
    umore: ["energia", "contrasto", "musica"],
    sentire:
      "Un quadro che suona. Il blu profondo è il basso, il giallo è una tromba che entra all'improvviso. Va guardato come si ascolta un pezzo jazz: senza cercare una storia, seguendo il ritmo.",
    guida: [
      "Questo quadro va ascoltato, non solo guardato.",
      "Il blu scuro è la nota bassa. Tienila.",
      "Ecco il giallo: entra all'improvviso.",
      "Segui il ritmo, non la forma.",
      "Fine del pezzo. Applausi."
    ],
    accordo: [146.83, 220.0, 261.63, 349.23]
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
