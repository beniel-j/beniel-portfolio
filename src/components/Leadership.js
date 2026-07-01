import { Container, Row, Col } from "react-bootstrap";

export const Leadership = () => {
  return (
    <section className="leadership" id="leadership">
      <Container>
        <Row>
          <Col>
            <h2>Leadership & Volunteering</h2>
            <div className="leadership-bx">
              <h3>Program Coordinator | FXEC Coding Club</h3>
              <p>Coordinated technical activities and student engagement, assisting in the organization of coding events and knowledge-sharing sessions.</p>
              
              <h3>Workshop Trainer | Chatbots & AI Agents</h3>
              <p>Conducted a hands-on AI workshop for 50+ junior students, introducing chatbot architecture and prompt engineering concepts.</p>
              
              <h3>Volunteer | One Life Job Fair</h3>
              <p>Assisted in managing large-scale recruitment activities and participant logistics, ensuring a smooth operational experience for attendees.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}