import { useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import {
    FaGithub,
    FaPlay,
    FaReact,
    FaBootstrap,
    FaNodeJs,
    FaAndroid,
    FaBluetooth,
    FaMicrochip,
    FaPython,
    FaDatabase,
    FaLinux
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
                    <Col lg={10}>
                        <h2 className="display-6 fw-bolder mb-2 text-theme-primary">
                            {t.projects.title}
                        </h2>
                        <p className="text-theme-secondary mb-0">
                            {t.projects.subtitle}
                        </p>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col lg={10}>
                        <Row className="g-4">
                            {t.projects.items.map((project, idx) => (
                                <Col md={6} key={idx}>
                                    <div className="bun-card h-100 p-4 d-flex flex-column justify-content-between">
                                        <div>
                                            <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                                                <h3 className="h5 fw-bold mb-0 text-theme-primary">
                                                    {project.title}
                                                </h3>
                                                {project.inProgress && (
                                                    <span className="bun-tag bun-tag-pink flex-shrink-0 py-1 px-2" style={{ fontSize: '0.72rem' }}>
                                                        {t.projects.inProgressBadge}
                                                    </span>
                                                )}
                                            </div>

                                            <p className="text-theme-secondary small mb-3" style={{ lineHeight: 1.65 }}>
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
                                            className="pt-3 border-top d-flex align-items-center gap-2"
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

                                            {project.video && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleShowVideo(project.video!)}
                                                    className="control-pill-btn text-accent-pink"
                                                >
                                                    <FaPlay size={11} />
                                                    <span>{t.projects.viewDemo}</span>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </Col>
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
