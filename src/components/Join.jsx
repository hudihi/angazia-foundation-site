import { Button, Col, Container, Row } from 'react-bootstrap';
import { text, ways } from '../content.js';

export default function Join({ t }) {
  return (
    <section id="shiriki" className="band join">
      <Container>
        <h2>{t(text.joinTitle)}</h2>
        <Row className="gy-4 gx-lg-5 mt-1 mb-4">
          {ways.map((way) => (
            <Col key={way.title[1]} md={4}>
              <h3>{t(way.title)}</h3>
              <p className="mb-0">{t(way.body)}</p>
            </Col>
          ))}
        </Row>
        <Button href="#ofisi" size="lg" variant="warning">{t(text.officeTitle)}</Button>
      </Container>
    </section>
  );
}
