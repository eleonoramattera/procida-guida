import { useEffect, useState } from 'react';

const read = () =>
  typeof window === 'undefined' ? 'home' : window.location.hash.replace('#', '') || 'home';

// Router minimale basato sull'hash dell'URL (#storia, #luoghi, ...)
export default function useHashRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
