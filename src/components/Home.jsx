import Hero from './Hero.jsx';
import Scene from './Scene.jsx';
import { TILES } from '../data/tiles.js';

function Casa({ casa, i }) {
  return (
    <a className={`casa ${casa.color} ${casa.tetto}`} href={'#' + casa.id} style={{ '--w': casa.w, '--h': casa.h + 'px', '--i': i }}>
      <span className="insegna">{casa.title}</span>
      <span className="nota">{casa.text}</span>
      <span className="finestra">
      <span className="arco"><Scene id={casa.id} /></span>
        <i className="anta sx" /><i className="anta dx" />
      </span>
    </a>
  );
}

const Fila = ({ nome, etichetta, da }) => (
  <nav className={'fila ' + nome} aria-label={etichetta}>
    {TILES.filter((t) => t.fila === nome).map((casa, i) => <Casa key={casa.id} casa={casa} i={i + da} />)}
  </nav>
);

export default function Home() {
  return (
    <main id="contenuto" className="borgo" tabIndex="-1">
      <Hero />
      <div className="invito">
        <h2>Scopri l’isola</h2>
        <p>Scegli da dove cominciare.</p>
      </div>
      <Fila nome="alta" etichetta="Conoscere l’isola" da={0} />
      <Fila nome="porto" etichetta="Organizzare il viaggio" da={5} />
      <div className="molo" />
      <svg className="gozzo" viewBox="0 0 200 90" aria-hidden="true">
        <path d="M78 6v44" stroke="#2B3566" strokeWidth="4" />
        <path d="M84 8v36h52z" fill="#fff" />
        <path d="M8 46q92 12 184-6-10 40-40 44H46Q18 78 8 46z" fill="#F9B9C5" />
        <path d="M8 46q92 12 184-6l-3 11q-88 17-177 6z" fill="#fff" />
      </svg>
    </main>
  );
}
