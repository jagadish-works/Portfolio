import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="d-flex align-items-center min-vh-100 pt-5">
            <Container>
                <Row className="justify-content-center text-center">
                    <Col lg={10}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="hero-title mb-4">
                                Mattimalla Jagadish
                            </h1>
                            <p className="lead text-secondary mb-5 mx-auto" style={{ maxWidth: '800px' }}>
                                To obtain a responsible position where I can apply my academic knowledge and technical skills to gain hands-on experience and contribute effectively to organizational goals.
                            </p>

                            <div className="d-flex gap-3 justify-content-center flex-wrap">
                                <Button variant="dark" size="lg" className="rounded-pill px-5 py-3" href="#projects">
                                    View Projects
                                </Button>
                                <Button variant="outline-dark" size="lg" className="rounded-pill px-5 py-3" href="/mattimalla_jagadish_resume.pdf" download>
                                    <Download size={20} className="me-2" /> Download CV
                                </Button>
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Hero;
