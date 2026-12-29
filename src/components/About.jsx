import { Col, Container, Row } from 'react-bootstrap';
import tailor from '../assets/photo-tailor.webp';
import Photo from './Photo.jsx';
import { photos, text } from '../content.js';

export default function About({ t }) {
  return (
    <div id="kuhusu">
      <section className="kanga">
        <div className="kanga-inner">
          <h2>{t(text.visionLabel)}</h2>
          <p>{t(text.vision)}</p>
        </div>
      </section>
      <section className="band">
        <Container>
          <Row className="gy-5 gx-lg-5 align-items-center">
            <Col lg={7}>
              <h2 className="label">{t(text.missionLabel)}</h2>
              <p className="statement">{t(text.mission)}</p>
              <h3 className="mt-5">{t(text.whyTitle)}</h3>
              <p className="mb-0">{t(text.whyBody)}</p>
            </Col>
            <Col lg={5}><Photo t={t} src={tailor} photo={photos.tailor} className="photo-tall" /></Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}
