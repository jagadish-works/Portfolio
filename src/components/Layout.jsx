import React from 'react';
import Navigation from './Navbar';
import { Container } from 'react-bootstrap';

const Layout = ({ children }) => {
    return (
        <>
            <Navigation />
            <main>
                {children}
            </main>
            <footer className="py-5 mt-5 border-top bg-white">
                <Container>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <h5 className="fw-bold">Declaration</h5>
                            <p className="text-muted small">
                                I hereby declare that the above information is true to the best of my knowledge and belief.
                            </p>
                            <p className="fw-bold mb-0">Mattimalla Jagadish</p>
                            <p className="text-muted small">Hyderabad</p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <p className="text-muted small mb-0">© {new Date().getFullYear()} All Rights Reserved.</p>
                        </div>
                    </div>
                </Container>
            </footer>
        </>
    );
};

export default Layout;
