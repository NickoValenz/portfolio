import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import avatarImg from '../assets/avatar_user.jpg';

export function Home() {
    return (
        <section id="home" className="min-vh-100 d-flex align-items-center position-relative overflow-hidden">
            {/* Background blobs or effects can be added here via CSS */}

            <Container>
                <Row className="align-items-center">
                    <Col lg={6} className="mb-5 mb-lg-0 order-lg-1">
                        <div className="hero-content">
                            <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill mb-3 px-3 py-2">
                                👋 Bienvenido a mi portafolio
                            </span>
                            <h1 className="display-3 fw-bold mb-3">
                                Hola, soy <span className="text-gradient">Nicolas Valenzuela</span>
                            </h1>
                            <h2 className="h2 text-muted mb-4">
                                Informático & Entusiasta de la Tecnología
                            </h2>
                            <p className="lead text-secondary mb-5 pe-lg-5">
                                Transformo ideas en experiencias digitales excepcionales.
                                Orientado a Hardware y crear aplicaciones web modernas
                            </p>
                            <div className="d-flex flex-wrap gap-3">
                                <Button href="#projects" variant="primary" size="lg" className="rounded-pill px-4 shadow-lg btn-glow">
                                    Ver Proyectos
                                </Button>
                                <Button href="/CV_Nicolas_Valenzuela.pdf" target="_blank" variant="outline-primary" size="lg" className="rounded-pill px-4">
                                    Descargar CV
                                </Button>
                                <Button href="#contact" variant="outline-light" size="lg" className="rounded-pill px-4">
                                    Contáctame
                                </Button>
                            </div>
                        </div>
                    </Col>
                    <Col lg={6} className="order-lg-2 text-center">
                        <div className="position-relative d-inline-block">
                            <div className="absolute-blob blob-1"></div>
                            <div className="absolute-blob blob-2"></div>
                            {/* 
                   Placeholder image. In a real scenario, use a real photo. 
                   For now, we use a nice placeholder or code illustration.
                */}
                            <Image
                                src={avatarImg}
                                alt="Nick Developer"
                                fluid
                                className="position-relative rounded-5 shadow-lg border border-secondary p-2 bg-dark"
                                style={{ zIndex: 10 }}
                            />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
