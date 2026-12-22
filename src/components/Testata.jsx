import { useEffect, useState } from 'react';
import { TILES } from '../data/tiles.js';

export default function Testata({ route, home }) {
  const [aperto, setAperto] = useState(false);
  useEffect(() => setAperto(false), [route]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setAperto(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className={'testata' + (home ? ' chiara' : '')}>
      <a className="marchio" href="#home">Procida</a>
      <button className="apri" aria-expanded={aperto} aria-controls="menu" onClick={() => setAperto(!aperto)}>
        {aperto ? 'Chiudi' : 'Menu'}
      </button>
      <nav id="menu" className={aperto ? 'aperto' : ''} aria-label="Sezioni">
        {TILES.map((t) => (
          <a key={t.id} href={'#' + t.id} className={t.color} aria-current={route === t.id ? 'page' : undefined}
            onClick={() => setAperto(false)}>{t.title}</a>
        ))}
      </nav>
    </header>
  );
}
