import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { FaGraduationCap, FaCode, FaClipboardCheck, FaDownload } from 'react-icons/fa';

export function About() {
    return (
        <section id="about" className="py-5 bg-darker">
            <Container className="py-5">
                <Row className="justify-content-center mb-5">
                    <Col lg={8} className="text-center">
                        <h2 className="display-5 fw-bold mb-3">Sobre <span className="text-gradient">Mí</span></h2>
                        <p className="lead text-secondary">
                            Soy un <strong>Ingeniero en Informática</strong> apasionado por la tecnología en general.
                            Más allá del código, tengo un sólido manejo de sistemas <strong>Linux</strong> y <strong>Hardware</strong>.
                            Me caracterizo por un enfoque pragmático y organizado, aplicando la metodología <strong>Kanban</strong> para gestionar proyectos de manera eficiente.
                        </p>
                    </Col>
                </Row>

                <Row className="g-4">
                    <Col md={4}>
                        <Card className="h-100 bg-dark-subtle border-0 shadow-sm hover-up">
                            <Card.Body className="text-center p-4">
                                <div className="icon-box mb-3 text-primary mx-auto">
                                    <FaCode size={40} />
                                </div>
                                <Card.Title className="fw-bold mb-3">Desarrollo & Sistemas</Card.Title>
                                <Card.Text className="text-muted">
                                    Experiencia en desarrollo web Full Stack, scripting en <strong>Linux</strong> y profundos conocimientos de <strong>Hardware</strong>.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 bg-dark-subtle border-0 shadow-sm hover-up">
                            <Card.Body className="text-center p-4">
                                <div className="icon-box mb-3 text-secondary mx-auto">
                                    <FaClipboardCheck size={40} />
                                </div>
                                <Card.Title className="fw-bold mb-3">Metodologías</Card.Title>
                                <Card.Text className="text-muted">
                                    Gestión ágil de proyectos utilizando <strong>Kanban</strong> para optimizar flujos de trabajo y mejorar la productividad.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 bg-dark-subtle border-0 shadow-sm hover-up">
                            <Card.Body className="text-center p-4">
                                <div className="icon-box mb-3 text-success mx-auto">
                                    <FaGraduationCap size={40} />
                                </div>
                                <Card.Title className="fw-bold mb-3">Educación</Card.Title>
                                <Card.Text className="text-muted mb-2">
                                    Ingeniería en Informática
                                </Card.Text>
                                <Card.Text className="text-primary fw-bold">
                                    INACAP
                                </Card.Text>
                                <Card.Text className="small text-muted mb-4">
                                    Casa de Estudios
                                </Card.Text>
                                <div className="p-3 bg-dark rounded-3 border border-secondary">
                                    <Card.Title className="fw-bold fs-5 mb-2 text-white">Domino el Inglés</Card.Title>
                                    <div className="d-flex align-items-center justify-content-center gap-2">
                                        <Badge bg="primary" className="fs-5 px-4 py-2">C1 Avanzado</Badge>
                                    </div>
                                    <Card.Text className="small text-muted mt-2 mb-0">
                                        Capaz de trabajar en equipos internacionales
                                    </Card.Text>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <Row className="justify-content-center mt-5">
                    <Col md="auto" className="text-center">
                        <Button
                            href="/CV_Nicolas_Valenzuela.pdf"
                            target="_blank"
                            variant="primary"
                            size="lg"
                            className="rounded-pill px-5 shadow-lg btn-glow d-flex align-items-center gap-2"
                        >
                            Ver Curriculum Completo (PDF) <FaDownload />
                        </Button>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
