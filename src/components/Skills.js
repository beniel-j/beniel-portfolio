import meter1 from "../assets/img/meter1.svg";
import meter2 from "../assets/img/meter2.svg";
import meter3 from "../assets/img/meter3.svg";
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import colorSharp from "../assets/img/color-sharp.png"

export const Skills = () => {
  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 5 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 }
  };

  return (
    <section className="skill" id="skills">
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <div className="skill-bx wow zoomIn">
                        <h2>Technical Skills</h2>
                        <p>
                          Proficient in building full-stack software architectures, integrating real-time databases, 
                          and designing smooth interfaces using modern frontend and backend tech stacks.
                        </p>
                        <Carousel responsive={responsive} infinite={true} className="owl-carousel owl-theme skill-slider">
                            <div className="item">
                                <img src={meter1} alt="Skill Metric" />
                                <h5>MERN Stack Development</h5>
                                <p style={{ fontSize: '14px', color: '#B8B8B8', marginTop: '5px' }}>React.js, Node.js, Express.js, MongoDB</p>
                            </div>
                            <div className="item">
                                <img src={meter3} alt="Skill Metric" />
                                <h5>Frameworks & APIs</h5>
                                <p style={{ fontSize: '14px', color: '#B8B8B8', marginTop: '5px' }}>FastAPI, Flask, RESTful APIs</p>
                            </div>
                            <div className="item">
                                <img src={meter2} alt="Skill Metric" />
                                <h5>Databases & Cloud</h5>
                                <p style={{ fontSize: '14px', color: '#B8B8B8', marginTop: '5px' }}>MySQL, Firebase, Query Optimization</p>
                            </div>
                            <div className="item">
                                <img src={meter1} alt="Skill Metric" />
                                <h5>UI/UX Design</h5>
                                <p style={{ fontSize: '14px', color: '#B8B8B8', marginTop: '5px' }}>Figma Wireframing & Prototyping</p>
                            </div>
                            <div className="item">
                                <img src={meter3} alt="Skill Metric" />
                                <h5>Programming Core</h5>
                                <p style={{ fontSize: '14px', color: '#B8B8B8', marginTop: '5px' }}>C, Java, Python, JavaScript, SQL</p>
                            </div>
                        </Carousel>
                    </div>
                </div>
            </div>
        </div>
        <img className="background-image-left" src={colorSharp} alt="Background design graphic" />
    </section>
  )
}