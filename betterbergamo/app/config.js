/* =========================================================
   CONFIG APP — tutto quello che si aggiorna sta qui
   (menu, prezzi, postazioni, news). Prezzi = ESEMPI da sostituire.
   ========================================================= */
const APP = {
  sala: 'Big4Play.live Bergamo',
  indirizzo: 'Via Borgo Palazzo 193, 24125 Bergamo',
  maps: 'https://maps.google.com/?q=Via+Borgo+Palazzo+193+Bergamo',
  instagram: 'https://www.instagram.com/big4play.live/',
  // Ordinanza del Sindaco di Bergamo n. 7 del 13/06/2016: stop al gioco con vincita 7:30-9:30, 12-14, 19-21. Sala aperta H24.
  fasce: [['00:00', '07:30'], ['09:30', '12:00'], ['14:00', '19:00'], ['21:00', '24:00']],
  pinStaff: '1234', // solo prototipo

  // Dove portiamo l'ordine. max = numero di postazioni di quel tipo
  posti: [
    { id: 'TAV', t: 'Tavolo', ico: '🪑', max: 12 },
    { id: 'VLT', t: 'Slot / VLT', ico: '🎰', max: 30 },
    { id: 'SCO', t: 'Postazione scommesse', ico: '🖥️', max: 10 },
    { id: 'LIV', t: 'Salotti area live', ico: '🛋️', max: 6 },
    { id: 'BIL', t: 'Biliardo', ico: '🎱', max: 2 }
  ],

  menu: [
    { cat: 'Caffetteria', ico: '☕', items: [
      { id: 'caffe', t: 'Caffè espresso', p: 1.2 },
      { id: 'macch', t: 'Caffè macchiato', p: 1.3 },
      { id: 'decaf', t: 'Caffè decaffeinato', p: 1.3 },
      { id: 'ginse', t: 'Caffè al ginseng', p: 1.6 },
      { id: 'capp', t: 'Cappuccino', p: 1.8 },
      { id: 'te', t: 'Tè / infuso caldo', p: 2.0 }
    ]},
    { cat: 'Bibite', ico: '🥤', items: [
      { id: 'acqua', t: 'Acqua naturale / frizzante 0,5 L', p: 1.0 },
      { id: 'cola', t: 'Coca-Cola / Zero 33 cl', p: 2.5 },
      { id: 'aranc', t: 'Aranciata / Lemonsoda', p: 2.5 },
      { id: 'succo', t: 'Succo di frutta', p: 2.5 },
      { id: 'tefre', t: 'Tè freddo', p: 2.5 },
      { id: 'energ', t: 'Energy drink', p: 3.0 }
    ]},
    { cat: 'Birre & aperitivi', ico: '🍺', items: [
      { id: 'birra', t: 'Birra in bottiglia', p: 3.5 },
      { id: 'spina', t: 'Birra alla spina media', p: 5.0 },
      { id: 'spritz', t: 'Spritz', p: 5.0 },
      { id: 'analc', t: 'Aperitivo analcolico', p: 3.5 }
    ]},
    { cat: 'Snack', ico: '🥪', items: [
      { id: 'brioche', t: 'Brioche', p: 1.3 },
      { id: 'toast', t: 'Toast prosciutto e formaggio', p: 3.5 },
      { id: 'panino', t: 'Panino farcito', p: 4.0 },
      { id: 'tramez', t: 'Tramezzino', p: 2.5 },
      { id: 'patat', t: 'Patatine', p: 1.5 },
      { id: 'dolce', t: 'Snack dolce / barretta', p: 1.5 }
    ]}
  ],

  news: [
    { tag: 'BIG MATCH', t: 'Le partite sui maxi schermi', d: 'Ogni settimana il big match in diretta nell\'area live. Ordina dal tuo posto e te lo portiamo.' },
    { tag: 'IN SALA', t: 'Biliardo per tutti', d: 'I tavoli da biliardo ti aspettano, anche durante le pause di gioco.' },
    { tag: 'COMING SOON', t: 'Tornei EA Sports FC', d: 'Stiamo preparando i primi tornei esports in sala.' },
    { tag: 'COMING SOON', t: 'Serate di poker sportivo', d: 'Presto il calendario. Chiedi info allo staff.' },
    { tag: 'SERVIZIO', t: 'Ritiro pacchi', d: 'Fatti spedire qui i tuoi acquisti online e ritirali quando vuoi: siamo aperti H24.' }
  ],

  servizi: [
    ['🍸', 'Bar al posto', 'Ordina dall\'app, te lo portiamo dove sei.'],
    ['📺', 'Maxi schermi', 'Sport in diretta in tutta la sala.'],
    ['🎱', 'Biliardo', 'Tavoli da biliardo in sala.'],
    ['📊', 'BetLab sui tablet', 'Statistiche e risultati delle partite.'],
    ['📦', 'Ritiro pacchi', 'Punto di ritiro aperto H24.'],
    ['📶', 'Wi-Fi gratuito', 'Connessione per tutti i clienti.'],
    ['💳', 'Ricarica conto gioco', 'Direttamente in sala.'],
    ['❄️', 'Sala climatizzata', 'Tutto l\'anno.']
  ],

  foto: ['../foto/bancone.webp', '../foto/area-live.webp', '../foto/sala-tavoli.webp', '../foto/relax.webp', '../foto/bar-schermi.webp', '../foto/ingresso.webp']
};
