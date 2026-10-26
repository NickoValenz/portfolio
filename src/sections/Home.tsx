import { Container, Row, Col, Image } from 'react-bootstrap';
import { FaArrowRight, FaFileDownload } from 'react-icons/fa';
import avatarImg from '../assets/avatar_user.jpg';
import { useLanguage } from '../context/LanguageContext';

export function Home() {
    const { t } = useLanguage();

    return (
        <section id="home" className="min-vh-100 d-flex align-items-center py-5 bun-section-primary">
            <Container>
                <Row className="align-items-center justify-content-between g-5 py-4">
                    <Col lg={7}>
                        <p className="font-mono small text-accent-pink fw-semibold mb-2">
                            {t.hero.role}
                        </p>

                        <h1 className="display-4 fw-bolder mb-4 text-theme-primary">
                            {t.hero.name}
                        </h1>

                        <p className="lead text-theme-secondary mb-5" style={{ maxWidth: '580px', lineHeight: 1.7 }}>
                            {t.hero.subtitle}
                        </p>

                        <div className="d-flex flex-wrap gap-3">
                            <a href="#projects" className="btn-bun-pink">
                                <span>{t.hero.ctaProjects}</span>
                                <FaArrowRight size={13} />
                            </a>
                            <a href="#certifications" className="btn-bun-primary">
                                <span>{t.hero.ctaCerts}</span>
                            </a>
                            <a
                                href="/CV_Nicolas_Valenzuela.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-bun-outline"
                            >
                                <FaFileDownload size={14} />
                                <span>{t.hero.ctaCv}</span>
                            </a>
                        </div>
                    </Col>

                    <Col lg={5} className="text-center">
                        <div
                            className="bun-card p-2 d-inline-block mx-auto"
                            style={{ maxWidth: '390px', width: '100%' }}
                        >
                            <Image
                                src={avatarImg}
                                alt="Nicolás Valenzuela Campusano"
                                fluid
                                className="rounded-2 w-100"
                                style={{
                                    height: 'auto',
                                    display: 'block'
                                }}
                            />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
