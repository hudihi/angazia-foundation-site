import { Button, Container } from 'react-bootstrap';
import art from '../assets/hero.svg';
import { text } from '../content.js';

export default function Hero({ t }) {
  return (
    <section className="hero">
      <Container className="hero-copy">
        <h1>{t(text.heroTitle)}</h1>
        <p>{t(text.heroBody)}</p>
        <div className="d-grid d-sm-flex gap-2 gap-sm-3">
          <Button href="#malengo" size="lg">{t(text.heroLearn)}</Button>
          <Button href="#shiriki" size="lg" variant="outline-primary">{t(text.heroPartner)}</Button>
        </div>
      </Container>
      <img className="hero-art" src={art} alt={t(text.heroAlt)} width="1440" height="760" fetchPriority="high" />
    </section>
  );
}
