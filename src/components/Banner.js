import { useState, useEffect, useCallback } from "react";
import { Container, Row, Col } from "react-bootstrap";
import profileImg from "../assets/img/profile12.jpeg"; // Ensure this is your cropped image
import { ArrowRightCircle } from 'react-bootstrap-icons';
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const toRotate = [ "MERN Stack Developer", "Software Engineer", "UI/UX Specialist" ];
  const period = 2000;

  const tick = useCallback(() => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) { setDelta(prevDelta => prevDelta / 2); }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(500);
    }
  }, [text, isDeleting, loopNum]);

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);
    return () => { clearInterval(ticker) };
  }, [text, delta, tick]);

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                <span className="tagline">Welcome to my Portfolio</span>
                <h1>{`Hi! I'm Beniel J`} <span className="txt-rotate"><span className="wrap">{text}</span></span></h1>
                <p>Dynamic Computer Science Engineering student with strong foundations in MERN stack development and a growing focus on cross-platform application development using React Native. Skilled in building scalable full-stack applications, integrating RESTful APIs, and creating responsive user interfaces with a passion for high-performance software solutions.</p>
                <button onClick={() => window.location.href='#connect'}>Let’s Connect <ArrowRightCircle size={25} /></button>
              </div>}
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6} xl={5}>
            {/* Image container without animation */}
            <div className="galaxy-circle">
              <div className="galaxy-ring"></div>
              <img src={profileImg} alt="Beniel J" className="profile-img" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}