import { Container, Row, Col } from 'react-bootstrap';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export function Certifications() {
    const { t } = useLanguage();

    return (
        <section id="certifications" className="py-5 bun-section-secondary">
            <Container className="py-4">
                <Row className="justify-content-center mb-5">
                    <Col lg={10}>
                        <h2 className="display-6 fw-bolder mb-2 text-theme-primary">
                            {t.certifications.title}
                        </h2>
                        <p className="text-theme-secondary mb-0">
                            {t.certifications.subtitle}
                        </p>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col lg={10}>
                        <Row className="g-4">
                            {t.certifications.items.map((cert) => (
                                <Col md={6} key={cert.id}>
                                    <a
                                        href={cert.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bun-card bun-card-interactive h-100 p-4 d-flex flex-column justify-content-between"
                                    >
                                        <div>
                                            <span className="font-mono small text-theme-muted d-block mb-1">
                                                {cert.issuer}
                                            </span>
                                            <h3 className="h5 fw-bold mb-2 text-theme-primary">
                                                {cert.title}
                                            </h3>
                                            <p className="text-theme-secondary small mb-4" style={{ lineHeight: 1.65 }}>
                                                {cert.description}
                                            </p>
                                        </div>

                                        <div
                                            className="d-flex align-items-center justify-content-between pt-3 border-top"
                                            style={{ borderColor: 'var(--border-color)' }}
                                        >
                                            <span className="d-inline-flex align-items-center gap-2 font-mono small fw-semibold text-accent-pink">
                                                <span>{t.certifications.verifyBtn}</span>
                                                <FaExternalLinkAlt size={11} className="cert-verify-arrow" />
                                            </span>
                                        </div>
                                    </a>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
