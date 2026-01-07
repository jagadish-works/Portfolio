import React from 'react';
import { Container, Row, Col, Badge, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Bot, Eye, ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'Chatbot using Artificial Intelligence',
            role: 'Major Project',
            score: '8.5/10',
            description: 'Developed a chatbot application that uses natural language processing (NLP) techniques to respond intelligently to user inputs.',
            icon: <Bot size={32} className="text-primary" />,
            tags: ["NLP", "AI", "Python"],
            demoLink: "#",
            repoLink: "#"
        },
        {
            title: 'Iris Recognition using Machine Learning',
            role: 'Minor Project',
            description: 'Implemented a machine learning model to identify individuals using unique iris patterns, enhancing security and authentication accuracy.',
            icon: <Eye size={32} className="text-success" />,
            tags: ["Machine Learning", "Biometrics", "Security"],
            demoLink: "#",
            repoLink: "#"
        },
        {
            title: 'Chat Bot using AI',
            role: 'Minor Project',
            description: 'Implemented a machine learning model to identify individuals using unique iris patterns, enhancing security and authentication accuracy.',
            icon: <Eye size={32} className="text-success" />,
            tags: ["Machine Learning", "Biometrics", "Security"],
            demoLink: "#",
            repoLink: "#"
        },
        {
            title: 'myTube',
            role: 'Minor Project',
            description: 'Implemented a machine learning model to identify individuals using unique iris patterns, enhancing security and authentication accuracy.',
            icon: <Eye size={32} className="text-success" />,
            tags: ["Machine Learning", "Biometrics", "Security"],
            demoLink: "https://boisterous-tartufo-eec426.netlify.app/#",
            repoLink: "https://github.com/jagadish-works/Mytube-#"
        },
        {
            title: 'Tab Blast',
            role: 'Minor Project',
            description: 'Implemented a machine learning model to identify individuals using unique iris patterns, enhancing security and authentication accuracy.',
            icon: <Eye size={32} className="text-success" />,
            tags: ["Machine Learning", "Biometrics", "Security"],
            demoLink: "#",
            repoLink: "#"
        },
    ];

    return (
        <section id="projects" className="bg-light">
            <Container>
                <div className="mb-5 text-center">
                    <span className="text-uppercase tracking-wider text-muted small fw-bold">Portfolio</span>
                    <h2 className="section-title mt-2">Academic Projects</h2>
                </div>

                <Row className="g-4 justify-content-center">
                    {projects.map((project, index) => (
                        <Col md={6} key={index}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                style={{ height: '100%' }}
                            >
                                <div className="apple-card p-5 d-flex flex-column h-100 border-0 shadow-sm">
                                    <div className="mb-4 d-inline-flex align-items-center justify-content-center bg-light rounded-circle" style={{ width: 64, height: 64 }}>
                                        {project.icon}
                                    </div>

                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <span className="badge bg-dark text-white fw-normal">{project.role}</span>
                                        {project.score && <span className="text-success fw-bold small">Score: {project.score}</span>}
                                    </div>

                                    <h3 className="h4 fw-bold mb-3">{project.title}</h3>
                                    <p className="text-secondary flex-grow-1 lead fs-6">
                                        {project.description}
                                    </p>

                                    <div className="d-flex gap-2 mt-4 pt-3 border-top mb-4">
                                        {project.tags.map((tag, i) => (
                                            <Badge key={i} bg="white" text="dark" className="border fw-normal py-2 px-3">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="d-flex gap-3 mt-auto">
                                        <Button variant="outline-dark" size="sm" href={project.repoLink} target="_blank" className="rounded-pill px-3 d-flex align-items-center gap-2">
                                            <Github size={16} /> Source
                                        </Button>
                                        <Button variant="primary" size="sm" href={project.demoLink} target="_blank" className="rounded-pill px-3 d-flex align-items-center gap-2">
                                            <ExternalLink size={16} /> Live Demo
                                        </Button>
                                    </div>

                                </div>
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default Projects;
