import { Container, Row, Col } from "react-bootstrap";
import { TrophyFill, AwardFill, StarFill, JournalText, MicFill, PeopleFill, BriefcaseFill, LightbulbFill } from 'react-bootstrap-icons';
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Achievements = () => {
  const hackathons = [
    { icon: <TrophyFill size={24} />, title: "VISAI 26 Hackathon", award: "2nd Prize Winner", org: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science & Tech", desc: "Successfully engineered a high-impact solution addressing a complex public transit infrastructure problem statement provided directly by the Chennai Metro Rail Limited (CMRL).", delay: "delay-1s" },
    { icon: <AwardFill size={24} />, title: "EXCENTRA 24 Paper Presentation", award: "1st Prize Winner", org: "Government College of Engineering, Tirunelveli", desc: "Earned top honors for exceptional technical research presentation and structural solution breakdown.", delay: "delay-2s" },
    { icon: <AwardFill size={24} />, title: "GYAN MITRA 25 Paper Presentation", award: "2nd Prize Winner", org: "Mepco Schlenk Engineering College, Sivakasi", desc: "Recognized for high-caliber academic research defense and technical architecture proposal.", delay: "delay-3s" },
    { icon: <StarFill size={24} />, title: "AURA 25 Internal Hackathon", award: "Jury Special Award", org: "Francis Xavier Engineering College", desc: "Honored by the evaluation panel for outstanding practical implementation and innovative problem-solving methodologies.", delay: "delay-4s" }
  ];

  const publications = [
    { icon: <JournalText size={24} />, title: "IJELTS Journal Publication", type: "Research Paper", name: '"Integrating Ethical Hacking Strategies into Cybersecurity Incident Response"', desc: "Published an optimization methodology focusing on accelerated threat containment loops.", delay: "delay-1s" },
    { icon: <MicFill size={24} />, title: "ICRTAC 2024 Conference", type: "Research Presenter", name: '"AI Ethics and Responsible AI Development"', desc: "Delivered an analytical presentation mapping structural governance frameworks.", delay: "delay-2s" },
    { icon: <MicFill size={24} />, title: "IVCCCCP Conferences", type: "Research Presenter", name: '"Blue Eye Technology in Patient Care" & "Cyber Security Strategies"', desc: "Authored dual peer-reviewed conference insights covering critical infrastructure.", delay: "delay-3s" }
  ];

  const leadership = [
    { icon: <PeopleFill size={24} />, role: "Program Coordinator", org: "FXEC Coding Club", desc: "Coordinated technical activities, managed student engagement, and organized coding events and knowledge-sharing sessions." },
    { icon: <LightbulbFill size={24} />, role: "Workshop Trainer", org: "Chatbots & AI Agents", desc: "Conducted a hands-on AI workshop for 50+ junior students, teaching chatbot architecture and prompt engineering." },
    { icon: <BriefcaseFill size={24} />, role: "Volunteer", org: "One Life Job Fair", desc: "Managed large-scale recruitment logistics and collaborated with teams to ensure seamless event operations." }
  ];

  return (
    <section className="achievements-section" id="achievements">
      <Container>
        <TrackVisibility partialVisibility>
          {({ isVisible }) => (
            <div>
              <div className="text-center mb-5">
                <h2 className={isVisible ? "animate__animated animate__zoomIn" : "opacity-0"}>Achievements & Research</h2>
              </div>

              {/* HACKATHONS */}
              <h3 className="grid-heading">Hackathons & Technical Showcases</h3>
              <Row className="g-4 mb-5">
                {hackathons.map((item, index) => (
                  <Col key={index} xs={12} md={6}>
                    <div className={`dynamic-bento-card ${isVisible ? `animate__animated animate__fadeInUp ${item.delay}` : "opacity-0"}`}>
                      <div className="card-accent-bar"></div>
                      <div className="card-content d-flex gap-3">
                        <div className="icon-box float-animation">{item.icon}</div>
                        <div className="header-info w-100">
                          <div className="d-flex justify-content-between align-items-start flex-column flex-xl-row gap-2 mb-2">
                            <h4>{item.title}</h4>
                            <span className="award-pill align-self-start">{item.award}</span>
                          </div>
                          <h5 className="organization-name">{item.org}</h5>
                          <p>{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>

              {/* PUBLICATIONS */}
              <h3 className="grid-heading">Research & Publications</h3>
              <Row className="g-4 mb-5">
                {publications.map((paper, index) => (
                  <Col key={index} xs={12} lg={4}>
                    <div className={`dynamic-publication-card h-100 ${isVisible ? `animate__animated animate__fadeInUp ${paper.delay}` : "opacity-0"}`}>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="icon-box pulse-animation">{paper.icon}</div>
                        <div className="pub-badge">{paper.type}</div>
                      </div>
                      <h4>{paper.title}</h4>
                      <h6 className="paper-title-text">{paper.name}</h6>
                      <p>{paper.desc}</p>
                    </div>
                  </Col>
                ))}
              </Row>

              {/* LEADERSHIP & VOLUNTEERING */}
              <h3 className="grid-heading">Leadership & Volunteering</h3>
              <Row className="g-4">
                {leadership.map((item, index) => (
                  <Col key={index} xs={12} md={4}>
                    <div className={`dynamic-bento-card h-100 ${isVisible ? "animate__animated animate__fadeInUp" : "opacity-0"}`} style={{ animationDelay: `${index * 0.2}s` }}>
                      <div className="card-accent-bar"></div>
                      <div className="card-content">
                        <div className="icon-box float-animation mb-3">{item.icon}</div>
                        <h4>{item.role}</h4>
                        <h5 className="organization-name">{item.org}</h5>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          )}
        </TrackVisibility>
      </Container>
    </section>
  );
};