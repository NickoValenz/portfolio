import { useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import {
    FaGithub,
    FaExternalLinkAlt,
    FaPlay,
    FaReact,
    FaBootstrap,
    FaNodeJs,
    FaAndroid,
    FaBluetooth,
    FaMicrochip,
    FaPython,
    FaDatabase,
    FaLinux,
    FaTools
} from 'react-icons/fa';
import {
    SiTypescript,
    SiKotlin,
    SiArduino,
    SiFirebase,
    SiDjango,
    SiMysql,
    SiSupabase
} from 'react-icons/si';
import { useLanguage } from '../context/LanguageContext';

const getTechIcon = (tag: string) => {
    switch (tag) {
        case 'Firebase':
            return <SiFirebase />;
        case 'Supabase':
            return <SiSupabase />;
        case 'React':
            return <FaReact />;
        case 'TypeScript':
            return <SiTypescript />;
        case 'Bootstrap':
            return <FaBootstrap />;
        case 'Kotlin':
            return <SiKotlin />;
        case 'Android':
            return <FaAndroid />;
        case 'Arduino':
            return <SiArduino />;
        case 'IoT':
        case 'Hardware':
            return <FaMicrochip />;
        case 'Linux':
            return <FaLinux />;
        case 'Bluetooth':
            return <FaBluetooth />;
        case 'Node.js':
            return <FaNodeJs />;
        case 'Python':
            return <FaPython />;
        case 'Django':
            return <SiDjango />;
        case 'MySQL':
            return <SiMysql />;
        default:
            return <FaDatabase />;
    }
};

export function Projects() {
    const { t } = useLanguage();
    const [showModal, setShowModal] = useState(false);
    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    const handleShowVideo = (videoUrl: string) => {
        setActiveVideo(videoUrl);
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setActiveVideo(null);
    };

    return (
        <section id="projects" className="py-5 bun-section-primary">
            <Container className="py-4">
                <Row className="justify-content-center mb-5">
                    <Col lg={8} className="text-center">
                        <span className="section-eyebrow">{t.projects.tag}</span>
                        <h2 className="display-5 fw-bolder mb-3">
                            {t.projects.title}{' '}
                            <span className="text-bun-gradient">{t.projects.titleHighlight}</span>
                        </h2>
                        <p className="lead text-theme-secondary mb-0">
                            {t.projects.subtitle}
                        </p>
                    </Col>
                </Row>

                <Row className="g-4">
                    {t.projects.items.map((project, idx) => (
                        <Col lg={4} md={6} key={idx}>
                            <div className="bun-card h-100 d-flex flex-column">
                                <div className="project-thumb-wrapper">
                                    <img
                                        src={project.img}
                                        alt={project.title}
                                        className="project-img"
                                    />
                                    {project.inProgress && (
                                        <span
                                            className="bun-tag bun-tag-pink position-absolute"
                                            style={{
                                                top: '12px',
                                                right: '12px',
                                                backdropFilter: 'blur(8px)',
                                                backgroundColor: 'rgba(13, 10, 12, 0.85)'
                                            }}
                                        >
                                            <FaTools size={11} />
                                            <span>{t.projects.inProgressBadge}</span>
                                        </span>
                                    )}
                                </div>

                                <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
                                    <div>
                                        <h3 className="h5 fw-bold mb-2 text-theme-primary">
                                            {project.title}
                                        </h3>
                                        <p className="text-theme-secondary small mb-3">
                                            {project.desc}
                                        </p>

                                        <div className="d-flex flex-wrap gap-2 mb-4">
                                            {project.tags.map((tag, i) => (
                                                <span
                                                    key={i}
                                                    className={`bun-tag ${
                                                        tag === 'Firebase' ? 'bun-tag-amber' : ''
                                                    }`}
                                                >
                                                    {getTechIcon(tag)}
                                                    <span>{tag}</span>
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div
                                        className="pt-3 border-top d-flex align-items-center justify-content-between gap-2"
                                        style={{ borderColor: 'var(--border-color)' }}
                                    >
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="control-pill-btn"
                                        >
                                            <FaGithub size={14} />
                                            <span>{t.projects.viewCode}</span>
                                        </a>

                                        {project.video ? (
                                            <button
                                                type="button"
                                                onClick={() => handleShowVideo(project.video!)}
                                                className="control-pill-btn text-accent-pink"
                                            >
                                                <FaPlay size={11} />
                                                <span>{t.projects.viewDemo}</span>
                                            </button>
                                        ) : (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="control-pill-btn"
                                            >
                                                <span>{t.projects.viewProject}</span>
                                                <FaExternalLinkAlt size={11} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>

                <Modal
                    show={showModal}
                    onHide={handleClose}
                    size="lg"
                    centered
                    className="bun-modal"
                >
                    <Modal.Header closeButton>
                        <Modal.Title className="h5 fw-bold font-mono">
                            {t.projects.modalTitle}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="p-0 bg-black">
                        <div className="ratio ratio-16x9">
                            {activeVideo && (
                                <iframe
                                    src={activeVideo}
                                    title="Project Video"
                                    allowFullScreen
                                    style={{ border: 0 }}
                                />
                            )}
                        </div>
                    </Modal.Body>
                </Modal>
            </Container>
        </section>
    );
}
