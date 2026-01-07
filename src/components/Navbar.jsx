import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Mail, Linkedin, Github } from 'lucide-react';

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Navbar
            expand="lg"
            fixed="top"
            className={`navbar-glass py-3 ${scrolled ? 'shadow-sm' : ''}`}
            variant="light"
        >
            <Container>
                <Navbar.Brand href="#" className="fw-bold text-dark fs-4">Mattimalla Jagadish</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="mx-auto fw-medium">
                        <Nav.Link href="#home" className="mx-2">Home</Nav.Link>
                        <Nav.Link href="#education" className="mx-2">Education</Nav.Link>
                        <Nav.Link href="#skills" className="mx-2">Skills</Nav.Link>
                        <Nav.Link href="#projects" className="mx-2">Projects</Nav.Link>
                    </Nav>
                    <Nav className="align-items-center gap-3">
                        <a href="mailto:jagadishmattimalla@gmail.com" className="text-secondary" title="Email"><Mail size={20} /></a>
                        <span className="text-secondary small fw-bold">9392566731</span>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
