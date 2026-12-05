import { useEffect } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App.jsx';

function Site() {
  useEffect(() => {
    // The entrance animation decorates the heading after React hydrates it.
    import(new URL('./motion.js', import.meta.url));
    Promise.all([
      import(new URL('./word-highlight.js', import.meta.url)),
      import(new URL('./moment-lib.js', import.meta.url)),
    ]).then(([{ default: highlight }, lib]) => {
      highlight(document.getElementById('fluxo'), {}, lib);
    });
  }, []);

  return <App />;
}

hydrateRoot(document.getElementById('root'), <Site />);
