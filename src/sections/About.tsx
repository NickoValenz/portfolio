import { Container, Row, Col } from 'react-bootstrap';
import {
    FaBuilding,
    FaCheckCircle,
    FaCode,
    FaMicrochip,
    FaGraduationCap,
    FaDownload,
    FaMapMarkerAlt
} from 'react-icons/fa';
import muniLogo from '../assets/logo_tierra_amarilla.jpg';
import { useLanguage } from '../context/LanguageContext';

export function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-5 bun-section-secondary">
            <Container className="py-4">
                <Row className="justify-content-center mb-5">
                    <Col lg={8} className="text-center">
                        <span className="section-eyebrow">{t.about.tag}</span>
                        <h2 className="display-5 fw-bolder mb-3">
                            {t.about.title}{' '}
                            <span className="text-bun-gradient">{t.about.titleHighlight}</span>
                        </h2>
                        <p className="lead text-theme-secondary mb-0">
                            {t.about.description}
                        </p>
                    </Col>
                </Row>

                {/* Práctica Profesional — Ilustre Municipalidad de Tierra Amarilla */}
                <Row className="justify-content-center mb-4">
                    <Col lg={10}>
                        <div
                            className="bun-card p-4 p-md-5"
                            style={{ borderLeft: '4px solid var(--accent-amber)' }}
                        >
                            <div className="d-flex flex-column flex-md-row align-items-md-center gap-4">
                                <div className="flex-shrink-0 text-center text-md-start">
                                    <div
                                        className="d-inline-block p-1 rounded-3"
                                        style={{
                                            backgroundColor: 'var(--bg-elevated)',
                                            border: '1px solid rgba(252, 211, 77, 0.45)',
                                            boxShadow: '0 8px 24px -6px rgba(252, 211, 77, 0.22)'
                                        }}
                                    >
                                        <img
                                            src={muniLogo}
                                            alt="Ilustre Municipalidad de Tierra Amarilla"
                                            className="rounded-2 d-block"
                                            style={{
                                                width: '108px',
                                                height: '108px',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="flex-grow-1">
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                                        <div className="d-flex flex-wrap align-items-center gap-2">
                                            <span className="bun-tag bun-tag-supabase">
                                                <FaBuilding size={12} />
                                                <span>{t.about.internship.badge}</span>
                                            </span>
                                            <span className="bun-tag bun-tag-amber">
                                                <FaCheckCircle size={12} />
                                                <span>{t.about.internship.resultBadge}</span>
                                            </span>
                                        </div>
                                        <span className="font-mono small text-theme-muted d-inline-flex align-items-center gap-1">
                                            <FaMapMarkerAlt size={12} />
                                            {t.about.internship.location}
                                        </span>
                                    </div>

                                    <h3 className="h4 fw-bold mb-1">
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

                {/* 3 Minimalist Core Cards */}
                <Row className="justify-content-center g-4">
                    <Col lg={10}>
                        <Row className="g-4">
                            <Col md={4}>
                                <div className="bun-card h-100 p-4">
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center p-3 rounded-3 mb-3"
                                        style={{ backgroundColor: 'var(--accent-pink-soft)', color: 'var(--accent-pink)' }}
                                    >
                                        <FaCode size={22} />
                                    </div>
                                    <h4 className="h5 fw-bold mb-2">{t.about.cards.devTitle}</h4>
                                    <p className="text-theme-secondary small mb-0">
                                        {t.about.cards.devDesc}
                                    </p>
                                </div>
                            </Col>

                            <Col md={4}>
                                <div className="bun-card h-100 p-4">
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center p-3 rounded-3 mb-3"
                                        style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
                                    >
                                        <FaMicrochip size={22} />
                                    </div>
                                    <h4 className="h5 fw-bold mb-2">{t.about.cards.sysTitle}</h4>
                                    <p className="text-theme-secondary small mb-0">
                                        {t.about.cards.sysDesc}
                                    </p>
                                </div>
                            </Col>

                            <Col md={4}>
                                <div className="bun-card h-100 p-4">
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center p-3 rounded-3 mb-3"
                                        style={{ backgroundColor: 'var(--accent-teal-soft)', color: 'var(--accent-teal)' }}
                                    >
                                        <FaGraduationCap size={22} />
                                    </div>
                                    <h4 className="h5 fw-bold mb-2">{t.about.cards.eduTitle}</h4>
                                    <p className="text-theme-secondary small mb-0">
                                        {t.about.cards.eduDesc}
                                    </p>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>

                <div className="text-center mt-5">
                    <a
                        href="/CV_Nicolas_Valenzuela.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-bun-primary"
                    >
                        <span>{t.about.downloadCv}</span>
                        <FaDownload size={14} />
                    </a>
                </div>
            </Container>
        </section>
    );
}
