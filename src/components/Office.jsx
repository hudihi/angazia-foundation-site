import { Button, Col, Container, Row } from 'react-bootstrap';
import sign from '../assets/sign.svg';
import { contact, mapUrl, text } from '../content.js';

const links = [
  contact.phone && [`tel:${contact.phone.replace(/[^\d+]/g, '')}`, text.call],
  contact.whatsapp && [`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`, ['WhatsApp', 'WhatsApp']],
  contact.email && [`mailto:${contact.email}`, text.email],
].filter(Boolean);

export default function Office({ t }) {
  return (
    <section id="ofisi" className="band office">
      <Container>
        <Row className="gy-4 gx-lg-5 align-items-end">
          <Col md={6} className="office-copy">
            <h2>{t(text.officeTitle)}</h2>
            <address>{t(text.street)}<br />{t(text.ward)}<br />Dar es Salaam, Tanzania</address>
            <p>{t(text.officeHint)}</p>
            <div className="d-grid d-sm-flex flex-wrap gap-2 gap-sm-3">
              <Button href={mapUrl} target="_blank" rel="noopener" size="lg">{t(text.map)}</Button>
              {links.map(([href, label]) => <Button key={href} href={href} size="lg" variant="outline-primary">{t(label)}</Button>)}
            </div>
          </Col>
          <Col md={6}><img className="sign" src={sign} alt={t(text.signAlt)} width="520" height="400" loading="lazy" /></Col>
        </Row>
      </Container>
    </section>
  );
}
