// Le case del borgo: ogni sezione del sito è una casa.
// fila "alta" = conoscere l'isola, fila "porto" = organizzare il viaggio
export const TILES = [
  { id: 'storia', title: 'Storia', text: 'Dalle origini vulcaniche a oggi', color: 'rosa', fila: 'alta', w: 1.05, h: 540, tetto: 'volta' },
  { id: 'curiosita', title: 'Curiosità', text: 'Storie, film e tradizioni', color: 'giallo', fila: 'alta', w: 1.1, h: 600, tetto: 'piana' },
  { id: 'luoghi', title: 'Cosa vedere', text: 'I luoghi da non perdere', color: 'menta', fila: 'alta', w: 1.25, h: 560, tetto: 'volta' },
  { id: 'itinerari', title: 'Itinerari', text: 'Un giorno, un weekend, una settimana', color: 'pesca', fila: 'alta', w: 1.1, h: 620, tetto: 'terrazza' },
  { id: 'spiagge', title: 'Spiagge', text: 'Dove fare il bagno', color: 'blu', fila: 'alta', w: 1, h: 550, tetto: 'piana' },
  { id: 'mangiare', title: 'Dove mangiare', text: 'Pesce, limoni e dolci', color: 'menta', fila: 'porto', w: 1.25, h: 290, tetto: 'terrazza' },
  { id: 'dormire', title: 'Dove dormire', text: 'Le zone dove fermarsi', color: 'lilla', fila: 'porto', w: 1.2, h: 250, tetto: 'piana' },
  { id: 'arrivare', title: 'Arrivare', text: 'Traghetti e aliscafi', color: 'blu', fila: 'porto', w: 1, h: 300, tetto: 'volta' },
  { id: 'muoversi', title: 'Muoversi', text: 'Bus, taxi, bici e scooter', color: 'giallo', fila: 'porto', w: 1.05, h: 260, tetto: 'piana' },
  { id: 'mappa', title: 'Mappa', text: 'I luoghi su Google Maps', color: 'rosa', fila: 'porto', w: 0.9, h: 285, tetto: 'terrazza' },
];
