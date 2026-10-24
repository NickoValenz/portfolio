import { Container, Row, Col } from 'react-bootstrap';
import {
    FaExternalLinkAlt,
    FaLanguage,
    FaPython,
    FaBrain,
    FaRobot,
    FaShieldAlt
} from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export function Certifications() {
    const { t } = useLanguage();

    const getCertIcon = (id: string) => {
        switch (id) {
            case 'efset-c1':
                return <FaLanguage size={22} />;
            case 'python-essentials-2':
                return <FaPython size={22} />;
            case 'openai-leadership':
                return <FaBrain size={20} />;
            case 'openai-foundations':
                return <FaRobot size={20} />;
            default:
                return <FaShieldAlt size={20} />;
        }
    };

    const getAccentStyle = (accent: string) => {
        switch (accent) {
            case 'pink':
                return {
                    bg: 'var(--accent-pink-soft)',
                    color: 'var(--accent-pink)',
                    border: 'rgba(255, 46, 151, 0.3)'
                };
            case 'amber':
                return {
                    bg: 'var(--accent-amber-soft)',
                    color: 'var(--accent-amber)',
                    border: 'rgba(252, 211, 77, 0.3)'
                };
            case 'teal':
                return {
                    bg: 'var(--accent-teal-soft)',
                    color: 'var(--accent-teal)',
                    border: 'rgba(40, 220, 130, 0.3)'
                };
            default:
                return {
                    bg: 'var(--accent-purple-soft)',
                    color: 'var(--accent-purple)',
                    border: 'rgba(192, 132, 252, 0.3)'
                };
        }
    };

    return (
        <section id="certifications" className="py-5 bun-section-secondary">
            <Container className="py-4">
                <Row className="justify-content-center mb-5">
                    <Col lg={8} className="text-center">
                        <span className="section-eyebrow">{t.certifications.tag}</span>
                        <h2 className="display-5 fw-bolder mb-3">
                            {t.certifications.title}{' '}
                            <span className="text-bun-gradient">{t.certifications.titleHighlight}</span>
                        </h2>
                        <p className="lead text-theme-secondary mb-0">
                            {t.certifications.subtitle}
                        </p>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col lg={10}>
                        <Row className="g-4">
                            {t.certifications.items.map((cert) => {
                                const style = getAccentStyle(cert.accent);

                                return (
                                    <Col md={6} key={cert.id}>
                                        <a
                                            href={cert.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bun-card bun-card-interactive h-100 p-4 d-flex flex-column justify-content-between"
                                        >
                                            <div>
                                                <div className="d-flex align-items-center gap-3 mb-3">
                                                    <div
                                                        className="d-inline-flex align-items-center justify-content-center rounded-3 p-3 flex-shrink-0"
                                                        style={{
                                                            backgroundColor: style.bg,
                                                            color: style.color,
                                                            border: `1px solid ${style.border}`
                                                        }}
                                                    >
                                                        {getCertIcon(cert.id)}
                                                    </div>
                                                    <div>
                                                        <span className="font-mono small text-theme-muted d-block">
                                                            {cert.issuer}
                                                        </span>
                                                        <h3 className="h5 fw-bold mb-0 text-theme-primary">
                                                            {cert.title}
                                                        </h3>
                                                    </div>
                                                </div>

                                                <p className="text-theme-secondary small mb-4">
                                                    {cert.description}
                                                </p>
                                            </div>

                                            <div className="d-flex align-items-center justify-content-between pt-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
                                                <span className="d-inline-flex align-items-center gap-2 font-mono small fw-semibold text-accent-pink">
                                                    <span>{t.certifications.verifyBtn}</span>
                                                    <FaExternalLinkAlt size={11} className="cert-verify-arrow" />
                                                </span>
                                                <span className="status-dot" />
                                            </div>
                                        </a>
                                    </Col>
                                );
                            })}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
