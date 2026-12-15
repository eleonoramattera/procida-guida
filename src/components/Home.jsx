import Hero from './Hero.jsx';
import { TILES } from '../data/tiles.js';

export default function Home() {
  return (
    <div className="view on">
      <Hero />
      <div className="menu">
        <h2>Scopri l’isola</h2>
        <p className="sub">Scegli da dove cominciare.</p>
        <div className="tiles">
          {TILES.map(([color, id, title, text]) => (
            <a key={id} className={'tile ' + color} href={'#' + id}>
              <h3>{title}</h3>
              <p>{text}</p>
            </a>
          ))}
        </div>
      </div>
      <div className="disc">Guida non ufficiale all’isola di Procida, non collegata al Comune né a enti turistici. Le informazioni sono indicative: orari, tariffe e divieti vanno verificati presso le fonti ufficiali.</div>
    </div>
  );
}
