import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Goals from './components/Goals.jsx';
import Join from './components/Join.jsx';
import Office from './components/Office.jsx';
import { text } from './content.js';

function savedLang() {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'sw';
  } catch {
    return 'sw';
  }
}

export default function App() {
  const [lang, setLang] = useState(savedLang);
  const t = (pair) => pair[lang === 'en' ? 1 : 0];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('lang', lang);
    } catch { /* storage blocked: the choice lasts for this visit only */ }
  }, [lang]);

  return (
    <>
      <a className="visually-hidden-focusable skip" href="#main">{t(text.skip)}</a>
      <Header t={t} lang={lang} setLang={setLang} />
      <main id="main">
        <Hero t={t} />
        <About t={t} />
        <Goals t={t} />
        <Join t={t} />
        <Office t={t} />
      </main>
      <footer>
        <div className="kanga-strip" />
        <div className="container py-4 d-md-flex justify-content-between">
          <p className="mb-2 mb-md-0"><strong>Angazia Tanzania Foundation</strong><br />Pugu Kichangani, Ilala, Dar es Salaam</p>
          <p className="mb-0">© {new Date().getFullYear()} Angazia Tanzania Foundation</p>
        </div>
      </footer>
    </>
  );
}
