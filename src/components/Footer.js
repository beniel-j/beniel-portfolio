import { Container, Row, Col } from "react-bootstrap";
import navIcon1 from "../assets/img/nav-icon1.svg"; // LinkedIn icon
import { Github, Code } from 'react-bootstrap-icons';

export const Footer = () => {
  return (
    <footer className="footer" style={{ padding: '50px 0 20px 0' }}>
      <Container>
        <Row className="align-items-center justify-content-center">
          <Col size={12} className="text-center">
            <div className="social-icon d-flex justify-content-center mb-4">
              <a href="https://www.linkedin.com/in/beniel-j-049b26298" target="_blank" rel="noreferrer" className="d-flex align-items-center justify-content-center">
                <img src={navIcon1} alt="LinkedIn" />
              </a>
              <a href="https://github.com/beniel-j" target="_blank" rel="noreferrer" className="d-flex align-items-center justify-content-center">
                <Github size={20} color="#fff" />
              </a>
              <a href="https://leetcode.com/u/benielj" target="_blank" rel="noreferrer" className="d-flex align-items-center justify-content-center">
                <Code size={24} color="#fff" />
              </a>
            </div>
            <p>Copyright 2026. All Rights Reserved</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}