import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const Education = () => {
    const education = [
        {
            degree: "B.Tech",
            institution: "Malla Reddy Institute of Technology and Sciences",
            year: "2021–2025",
            grade: "Currently Pursuing"
        },
        {
            degree: "Intermediate",
            institution: "Little Flower Junior College",
            year: "2019–2021",
            grade: "76%"
        },
        {
            degree: "SSC",
            institution: "St. Xavier’s High School",
            year: "2018–2019",
            grade: "822/1000"
        }
    ];

    return (
        <section id="education" className="bg-light">
            <Container>
                <div className="mb-5 text-center">
                    <h2 className="section-title">Education</h2>
                </div>

                <Row className="justify-content-center">
                    <Col lg={8}>
                        {education.map((item, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="apple-card p-4">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <div>
                                            <h4 className="fw-bold mb-1">{item.degree}</h4>
                                            <p className="text-primary mb-0 fw-medium">{item.institution}</p>
                                        </div>
                                        <span className="badge bg-secondary-subtle text-secondary border fw-normal">{item.year}</span>
                                    </div>
                                    <p className="text-muted mb-0 mt-3 small fw-bold">
                                        Grade/Percentage: <span className="text-dark">{item.grade}</span>
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Education;
