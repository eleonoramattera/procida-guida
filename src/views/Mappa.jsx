const PLACES = [
 [
  "Marina Grande",
  "Il porto di arrivo",
  "Marina+Grande+Procida"
 ],
 [
  "Terra Murata",
  "Abbazia e belvedere",
  "Terra+Murata+Procida"
 ],
 [
  "Marina di Corricella",
  "Il borgo dei pescatori",
  "Marina+di+Corricella+Procida"
 ],
 [
  "Spiaggia della Chiaia",
  "Caletta con scalinata",
  "Spiaggia+della+Chiaia+Procida"
 ],
 [
  "Pozzo Vecchio",
  "La spiaggia de Il postino",
  "Spiaggia+di+Pozzo+Vecchio+Procida"
 ],
 [
  "Spiaggia del Ciraccio",
  "La più lunga",
  "Spiaggia+del+Ciraccio+Procida"
 ],
 [
  "Chiaiolella",
  "Porticciolo e ponte per Vivara",
  "Marina+di+Chiaiolella+Procida"
 ],
 [
  "Isola di Vivara",
  "Riserva naturale",
  "Vivara+Procida"
 ]
];

export default function Mappa() {
  return (
    <>
      <p className="lead">Tocca un luogo per aprirlo su Google Maps.</p>
      {PLACES.map(([name, note, query]) => (
        <div className="row" key={name}>
          <div><b>{name}</b><span>{note}</span></div>
          <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer">Apri</a>
        </div>
      ))}
    </>
  );
}
