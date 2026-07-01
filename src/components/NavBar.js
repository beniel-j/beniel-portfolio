import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { HashLink } from 'react-router-hash-link';
import { BrowserRouter as Router } from "react-router-dom";
import navIcon1 from '../assets/img/nav-icon1.svg'; // Assuming this is your LinkedIn icon
import { Github, Code } from 'react-bootstrap-icons';

export const NavBar = () => {
  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [])

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);
  }

  return (
    <Router>
      <Navbar expand="md" className={scrolled ? "scrolled" : ""}>
        <Container className="d-flex align-items-center justify-content-between">
          <Navbar.Brand href="/" className="d-flex align-items-center py-0">
            <span className="logo-text" style={{ color: '#fff', fontWeight: '700', fontSize: '26px', letterSpacing: '1px', lineHeight: '1' }}>BENIEL J</span>
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav">
            <span className="navbar-toggler-icon"></span>
          </Navbar.Toggle>
          
          <Navbar.Collapse id="basic-navbar-nav" className="align-items-center">
            <Nav className="ms-auto align-items-center">
              <Nav.Link href="#home" className={activeLink === 'home' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('home')}>Home</Nav.Link>
              <Nav.Link href="#skills" className={activeLink === 'skills' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('skills')}>Skills</Nav.Link>
              <Nav.Link href="#projects" className={activeLink === 'projects' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('projects')}>Projects</Nav.Link>
              <Nav.Link href="#experience" className={activeLink === 'experience' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('experience')}>Experience</Nav.Link>
              <Nav.Link href="#achievements" className={activeLink === 'achievements' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('achievements')}>Achievements</Nav.Link>
            </Nav>
            
            <span className="navbar-text d-flex align-items-center justify-content-md-end">
              <div className="social-icon d-flex align-items-center">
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
              <HashLink to='#connect' className="vvd-link">
                <button className="vvd"><span>Let’s Connect</span></button>
              </HashLink>
            </span>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </Router>
  )
}