import { Container, Row, Col } from 'react-bootstrap';
import { FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import muniLogo from '../assets/logo_tierra_amarilla.jpg';
import { useLanguage } from '../context/LanguageContext';

export function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-5 bun-section-secondary">
            <Container className="py-4">
                <Row className="justify-content-center mb-5">
                    <Col lg={10}>
                        <h2 className="display-6 fw-bolder mb-3 text-theme-primary">
                            {t.about.title}
                        </h2>
                        <p className="lead text-theme-secondary mb-0" style={{ maxWidth: '780px' }}>
                            {t.about.description}
                        </p>
                    </Col>
                </Row>

                {/* Práctica Profesional — Ilustre Municipalidad de Tierra Amarilla */}
                <Row className="justify-content-center mb-4">
                    <Col lg={10}>
                        <div
                            className="bun-card p-4 p-md-5"
                            style={{ borderLeft: '3px solid var(--accent-amber)' }}
                        >
                            <div className="d-flex flex-column flex-md-row align-items-md-center gap-4">
                                <div className="flex-shrink-0 text-center text-md-start">
                                    <div
                                        className="d-inline-block p-1 rounded-3"
                                        style={{
                                            backgroundColor: 'var(--bg-elevated)',
                                            border: '1px solid var(--border-strong)'
                                        }}
                                    >
                                        <img
                                            src={muniLogo}
                                            alt="Ilustre Municipalidad de Tierra Amarilla"
                                            className="rounded-2 d-block"
                                            style={{
                                                width: '104px',
                                                height: '104px',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="flex-grow-1">
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                                        <div className="d-flex flex-wrap align-items-center gap-2">
                                            <span className="bun-tag">
                                                {t.about.internship.badge}
                                            </span>
                                            <span className="bun-tag bun-tag-amber">
                                                {t.about.internship.resultBadge}
                                            </span>
                                        </div>
                                        <span className="font-mono small text-theme-muted d-inline-flex align-items-center gap-1">
                                            <FaMapMarkerAlt size={12} />
                                            {t.about.internship.location}
                                        </span>
                                    </div>

                                    <h3 className="h4 fw-bold mb-1 text-theme-primary">
                                        {t.about.internship.org}
                                    </h3>
                                    <p className="font-mono small text-accent-pink fw-semibold mb-2">
                                        {t.about.internship.role}
                                    </p>

                                    <p className="text-theme-secondary mb-0" style={{ lineHeight: 1.7 }}>
                                        {t.about.internship.summary}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* 3 Core Areas */}
                <Row className="justify-content-center g-4">
                    <Col lg={10}>
                        <Row className="g-4">
                            <Col md={4}>
                                <div className="bun-card h-100 p-4">
                                    <h4 className="h6 fw-bold text-theme-primary mb-2">
                                        {t.about.cards.devTitle}
                                    </h4>
                                    <p className="text-theme-secondary small mb-0" style={{ lineHeight: 1.65 }}>
                                        {t.about.cards.devDesc}
                                    </p>
                                </div>
                            </Col>

                            <Col md={4}>
                                <div className="bun-card h-100 p-4">
                                    <h4 className="h6 fw-bold text-theme-primary mb-2">
                                        {t.about.cards.sysTitle}
                                    </h4>
                                    <p className="text-theme-secondary small mb-0" style={{ lineHeight: 1.65 }}>
                                        {t.about.cards.sysDesc}
                                    </p>
                                </div>
                            </Col>

                            <Col md={4}>
                                <div className="bun-card h-100 p-4">
                                    <h4 className="h6 fw-bold text-theme-primary mb-2">
                                        {t.about.cards.eduTitle}
                                    </h4>
                                    <p className="text-theme-secondary small mb-0" style={{ lineHeight: 1.65 }}>
                                        {t.about.cards.eduDesc}
                                    </p>
                                </div>
                            </Col>
                        </Row>

                        <div className="mt-4 pt-2">
                            <a
                                href="/CV_Nicolas_Valenzuela.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-bun-primary"
                            >
                                <span>{t.about.downloadCv}</span>
                                <FaDownload size={13} />
                            </a>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
