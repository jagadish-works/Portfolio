import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const Skills = () => {
    const technical = [
        { category: "Programming Languages", items: ["JavaScript", "Python"] },
        { category: "Tools & Technologies", items: ["GitHub", "Visual Studio Code", "Machine Learning Basics"] }
    ];

    const strengths = [
        "Quick learner with a passion for technology and innovation",
        "Good problem-solving and analytical skills",
        "Excellent teamwork and communication abilities"
    ];

    const languages = ["English", "Hindi", "Telugu"];

    return (
        <section id="skills">
            <Container>
                <div className="mb-5 text-center">
                    <h2 className="section-title">Skills & Proficiencies</h2>
                </div>

                <Row className="justify-content-center g-4">
                    {/* Technical Skills */}
                    <Col md={6} lg={4}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="apple-card p-4 h-100"
                        >
                            <h4 className="fw-bold mb-4">Technical Skills</h4>
                            {technical.map((group, idx) => (
                                <div key={idx} className="mb-3">
                                    <h6 className="text-secondary small text-uppercase fw-bold">{group.category}</h6>
                                    <div className="d-flex flex-wrap gap-2">
                                        {group.items.map((skill, i) => (
                                            <span key={i} className="badge bg-light text-dark border fw-normal px-3 py-2">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </Col>

                    {/* Strengths */}
                    <Col md={6} lg={4}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                            className="apple-card p-4 h-100"
                        >
                            <h4 className="fw-bold mb-4">Strengths</h4>
                            <ul className="list-unstyled">
                                {strengths.map((item, i) => (
                                    <li key={i} className="mb-3 d-flex align-items-start text-secondary">
                                        <span className="me-2 text-primary">•</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </Col>

                    {/* Languages */}
                    <Col md={6} lg={4}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            viewport={{ once: true }}
                            className="apple-card p-4 h-100"
                        >
                            <h4 className="fw-bold mb-4">Languages Known</h4>
                            <div className="d-flex flex-column gap-2">
                                {languages.map((lang, i) => (
                                    <div key={i} className="d-flex align-items-center justify-content-between border-bottom pb-2">
                                        <span className="fw-medium">{lang}</span>
                                        <span className="text-muted small">Fluent</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Skills;
