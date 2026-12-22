import { useEffect, useState } from 'react';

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

const link = (q) => `https://www.google.com/maps/search/?api=1&query=${q}`;
const mappa = (q) => `https://www.google.com/maps?q=${q}&hl=it&z=16&output=embed`;

export default function Mappa() {
  const [luogo, setLuogo] = useState(['Procida', '', 'Isola+di+Procida']);
  const [attiva, setAttiva] = useState(false);
  const [bloccata, setBloccata] = useState(false);
  // se il browser o il sito che ospita la pagina blocca Google Maps, resta il link diretto
  useEffect(() => {
    const no = (e) => e.blockedURI.includes('google') && setBloccata(true);
    document.addEventListener('securitypolicyviolation', no);
    return () => document.removeEventListener('securitypolicyviolation', no);
  }, []);
  const [nome, , query] = luogo;
  const zoom = query === 'Isola+di+Procida' ? mappa(query).replace('z=16', 'z=14') : mappa(query);
  return (
    <>
      <p className="lead">Scegli un luogo e guardalo sulla mappa.</p>
      <div className="mappa">
        <ul>
          {PLACES.map((l) => (
            <li key={l[0]}>
              <button aria-pressed={nome === l[0]} onClick={() => { setLuogo(l); setAttiva(true); }}>
                <b>{l[0]}</b><span>{l[1]}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="riquadro">
          {attiva && !bloccata ? (
            <iframe key={query} src={zoom} title={`Google Maps: ${nome}`} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          ) : (
            <div className="attesa">
              {bloccata ? <p>Qui Google Maps non può essere mostrata dentro la pagina.</p> : (
                <>
                  <button className="tasto" onClick={() => setAttiva(true)}>Mostra la mappa</button>
                  <p>La mappa arriva da Google, che può usare cookie. Si carica solo se la apri.</p>
                </>
              )}
            </div>
          )}
          <a className="tasto" href={link(query)} target="_blank" rel="noopener noreferrer">Apri {nome} in Google Maps</a>
        </div>
      </div>
    </>
  );
}
