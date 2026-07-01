import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/project-img1.jpg"; // You can use your existing image paths
import projImg2 from "../assets/img/project-img2.png";
import projImg3 from "../assets/img/project-img3.jpeg";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {

  const projects = [
    {
      title: "Crop Rotation Intelligence System (CRIS)",
      description: "AI-driven crop recommendation platform using soil and environmental parameters to support sustainable farming.",
      techStack: "React.js, Python, Flask, CatBoost, XGBoost, LightGBM, ESP32, IoT",
      imgUrl: projImg1,
    },
    {
      title: "Digital Storytelling Platform",
      description: "Full-stack MERN application supporting 50+ dynamic story posts with secure content management pipelines.",
      techStack: "MongoDB, Express.js, React.js, Node.js, REST APIs",
      imgUrl: projImg2,
    },
    {
      title: "Smart Street Lighting System",
      description: "IoT-based automated lighting control system achieving approximately 40% energy savings via adaptive mechanisms.",
      techStack: "ESP8266, Arduino, LDR Sensor, MOSFET",
      imgUrl: projImg3,
    }
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                <h2>Featured Projects</h2>
                <p>A selection of full-stack web applications and intelligent hardware automation prototypes built to solve real-world problems.</p>
                <Tab.Container id="projects-tabs" defaultActiveKey="first">
                  <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                    <Nav.Item style={{ width: "100%" }}>
                      <Nav.Link eventKey="first">Applications & Systems</Nav.Link>
                    </Nav.Item>
                  </Nav>
                  <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                    <Tab.Pane eventKey="first">
                      <Row className="justify-content-center">
                        {
                          projects.map((project, index) => {
                            return (
                              <ProjectCard
                                key={index}
                                {...project}
                                />
                            )
                          })
                        }
                      </Row>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="Background design extension"></img>
    </section>
  )
}