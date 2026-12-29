import { useRef, useState } from 'react';
import { Button, Container } from 'react-bootstrap';
import skills from '../assets/skills.svg';
import talent from '../assets/talent.svg';
import money from '../assets/money.svg';
import earth from '../assets/earth.svg';
import safety from '../assets/safety.svg';
import planting from '../assets/photo-planting.webp';
import Photo from './Photo.jsx';
import { goals, photos, text } from '../content.js';

const photoFiles = { planting };
const art = { skills, talent, money, earth, safety };

// One panel is always open: stacked stripes on phones, side-by-side panels on wide screens.
export default function Goals({ t }) {
  const [open, setOpen] = useState(0);
  const panels = useRef([]);

  function show(i) {
    setOpen(i);
    // On phones a panel closing above can push the chosen one off screen; bring it back.
    setTimeout(() => {
      const panel = panels.current[i];
      if (panel && panel.getBoundingClientRect().top < 68) panel.scrollIntoView({ block: 'start' });
    }, 420);
  }

  return (
    <section id="malengo" className="goals">
      <Container><h2>{t(text.goalsTitle)}</h2></Container>
      <div className="container goal-frame">
        <div className="goal-strip">
          {goals.map((goal, i) => (
            <article key={goal.art} ref={(el) => { panels.current[i] = el; }} className={`goal goal-${goal.art}${open === i ? ' open' : ''}`}>
              <img className="goal-thumb" src={art[goal.art]} alt="" />
              <h3>
                <button type="button" id={`goal-${i}`} aria-expanded={open === i} aria-controls={`goal-body-${i}`} onClick={() => show(i)}>
                  {t(goal.title)}
                </button>
              </h3>
              <div className="goal-body" id={`goal-body-${i}`} role="region" aria-labelledby={`goal-${i}`}>
                <div>
                  {goal.photo
                    ? <Photo t={t} src={photoFiles[goal.photo]} photo={photos[goal.photo]} />
                    : <img src={art[goal.art]} alt="" />}
                  <p>{t(goal.body)}</p>
                  <Button href="#shiriki" variant="outline-light">{t(text.takePart)}</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
