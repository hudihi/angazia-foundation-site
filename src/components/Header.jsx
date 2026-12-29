import { Container, Nav, Navbar } from 'react-bootstrap';
import icon from '../assets/icon.svg';
import { nav, text } from '../content.js';

const languages = [['sw', 'Kiswahili'], ['en', 'English']];

export default function Header({ t, lang, setLang }) {
  return (
    <Navbar expand="lg" sticky="top" collapseOnSelect className="site-nav">
      <Container>
        <Navbar.Brand href="#main">
          <img src={icon} alt="" width="42" height="42" />
          <span>Angazia Tanzania<br />Foundation</span>
        </Navbar.Brand>
        <div className="lang order-lg-3" role="group" aria-label="Lugha / Language">
          {languages.map(([code, name]) => (
            <button key={code} type="button" lang={code} aria-label={name} aria-pressed={lang === code} onClick={() => setLang(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <Navbar.Toggle aria-controls="menu" label={t(text.menu)} />
        <Navbar.Collapse id="menu">
          <Nav className="ms-auto me-lg-3">
            {nav.map(([id, label]) => <Nav.Link key={id} href={`#${id}`} active={false}>{t(label)}</Nav.Link>)}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
