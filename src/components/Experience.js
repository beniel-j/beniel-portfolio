import { Container, Row, Col } from "react-bootstrap";
import colorSharp from "../assets/img/color-sharp.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Experience = () => {
  const internships = [
    {
      role: "MERN Stack Developer Intern",
      company: "Zidio Development",
      duration: "Jun 2025 - Jul 2025",
      delayClass: "delay-1s",
      points: [
        "Developed 2+ full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
        "Designed and integrated 5+ REST API endpoints for seamless frontend-backend communication.",
        "Optimized backend queries, successfully reducing database data retrieval time by 30%.",
        "Collaborated on a real-time Excel Analytics Dashboard for improved accessibility."
      ]
    },
    {
      role: "Web Development Intern",
      company: "InternPe",
      duration: "Jun 2025 - Jul 2025",
      delayClass: "delay-2s",
      points: [
        "Developed 3+ interactive web applications using JavaScript, Firebase, and REST APIs.",
        "Achieved 98% mobile responsiveness across multiple devices.",
        "Improved UI/UX and application performance with real-time data handling pipelines."
      ]
    },
    {
      role: "Frontend Developer Intern",
      company: "Code Alpha",
      duration: "Jan 2025 - Feb 2025",
      delayClass: "delay-3s",
      points: [
        "Developed 3+ responsive interfaces using HTML, CSS, and JavaScript following modern frontend practices.",
        "Enhanced responsiveness, cross-browser compatibility, and built reusable layout components."
      ]
    },
    {
      role: "UI/UX Designer Intern",
      company: "Infosmite",
      duration: "Jun 2024 - Jul 2024",
      delayClass: "delay-4s",
      points: [
        "Designed 10+ UI screens and wireframes using Figma following modern UI/UX principles.",
        "Applied design thinking concepts to improve usability and responsive layouts."
      ]
    }
  ];

  return (
    <section className="experience" id="experience">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility partialVisibility>
              {({ isVisible }) =>
                <div>
                  <h2 className={isVisible ? "animate__animated animate__zoomIn" : "opacity-0"}>
                    Professional Experience
                  </h2>
                  <p className={`section-subtitle ${isVisible ? "animate__animated animate__fadeIn animate__delay-1s" : "opacity-0"}`}>
                    My corporate internship track records and software engineering contributions.
                  </p>
                  
                  <div className="timeline-container">
                    {internships.map((item, index) => (
                      <div 
                        className={`timeline-card ${isVisible ? `animate__animated animate__fadeInUp ${item.delayClass}` : "opacity-0"}`} 
                        key={index}
                      >
                        <div className="timeline-header">
                          <h3>{item.role}</h3>
                          <span className="timeline-date">{item.duration}</span>
                        </div>
                        <h4 className="timeline-company">{item.company}</h4>
                        <ul className="timeline-points">
                          {item.points.map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              }
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-left" src={colorSharp} alt="Background design graphic" />
    </section>
  )
}