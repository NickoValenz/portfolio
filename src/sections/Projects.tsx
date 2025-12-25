import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Modal } from 'react-bootstrap';
import { FaGithub, FaExternalLinkAlt, FaPlay, FaReact, FaBootstrap, FaNodeJs, FaAndroid, FaBluetooth, FaMicrochip, FaFirefox, FaPython, FaDatabase, FaGamepad } from 'react-icons/fa';
import { SiTypescript, SiKotlin, SiArduino, SiMongodb, SiFirebase, SiDjango, SiMysql } from 'react-icons/si';

// Helper to get icon by tag name
const getTechIcon = (tag: string) => {
    switch (tag) {
        case 'React': return <FaReact />;
        case 'TypeScript': return <SiTypescript />;
        case 'Bootstrap': return <FaBootstrap />;
        case 'Kotlin': return <SiKotlin />;
        case 'Android': return <FaAndroid />;
        case 'Arduino': return <SiArduino />;
        case 'IoT': return <FaMicrochip />;
        case 'Bluetooth': return <FaBluetooth />;
        case 'Node.js': return <FaNodeJs />;
        case 'MongoDB': return <SiMongodb />;
        case 'Firebase': return <SiFirebase />;
        case 'Firefox': return <FaFirefox />;
        case 'Python': return <FaPython />;
        case 'Django': return <SiDjango />;
        case 'MySQL': return <SiMysql />;
        case 'XAMPP': return <FaDatabase />;
        case 'Flet': return <FaPython />; // Flet is Python based
        case 'Game Dev': return <FaGamepad />;
        default: return null;
    }
};

const projects = [
    {
        title: "Recomendador de Videojuegos",
        desc: "Proyecto personal destacado. Plataforma de recomendación de videojuegos desarrollada con Flet (Python).",
        tags: ["Python", "Flet", "Game Dev"],
        img: "https://placehold.co/600x400/DC143C/white?text=Recomendador+de+Videojuegos",
        link: "#",
        github: "#",
        video: null
    },
    {
        title: "Administrador de Estacionamiento en Django",
        desc: "Sistema CRUD para reserva de estacionamientos. Gestión de usuarios y plazas en tiempo real usando Django.",
        tags: ["Python", "Django", "Bootstrap", "MySQL"],
        img: "https://placehold.co/600x400/092e20/white?text=Sistema+de+Estacionamiento",
        link: "https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento",
        github: "https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento",
        video: "https://www.youtube.com/embed/j_1Sy5Jgp7E"
    },
    {
        title: "Timbre IoT Arduino",
        desc: "Aplicación móvil para control y monitorización de timbre inteligente conectado a Arduino.",
        tags: ["Android", "Kotlin", "Arduino", "IoT", "Bluetooth"],
        img: "https://placehold.co/600x400/9333ea/white?text=IoT+App",
        link: "https://github.com/Dedliiih/timbre-app",
        github: "https://github.com/Dedliiih/timbre-app",
        video: "https://drive.google.com/file/d/1zgm4gE715FqY75SGHcWSSLfLREOJI2zY/preview"
    },
    {
        title: "Firefox Support CRUD",
        desc: "Sistema de gestión de tickets de soporte. Primer proyecto aprendiendo React y base de datos en tiempo real.",
        tags: ["React", "Firebase", "Firefox"],
        img: "https://placehold.co/600x400/ff7139/white?text=Firefox+CRUD",
        link: "https://github.com/NickoValenz/login-nico-react",
        github: "https://github.com/NickoValenz/login-nico-react",
        video: "https://www.youtube.com/embed/k9tx95Mj7lg"
    },
    {
        title: "Task Management Tool",
        desc: "Aplicación tipo Trello para gestión de tareas con drag-and-drop y colaboración en equipo.",
        tags: ["React", "Node.js", "MongoDB"],
        img: "https://placehold.co/600x400/2563eb/white?text=Task+Manager",
        link: "#",
        github: "#",
        video: null
    }
];

export function Projects() {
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
        <section id="projects" className="py-5 bg-dark">
            <Container className="py-5">
                <div className="text-center mb-5">
                    <span className="text-primary fw-bold text-uppercase tracking-wider">Portafolio</span>
                    <h2 className="display-4 fw-bold mt-2">Mis <span className="text-gradient">Proyectos</span></h2>
                </div>

                <Row className="g-4">
                    {projects.map((project, idx) => (
                        <Col lg={4} md={6} key={idx}>
                            <Card className="h-100 border-0 shadow-lg project-card overflow-hidden">
                                <div className="position-relative overflow-hidden">
                                    <Card.Img variant="top" src={project.img} className="project-img transition-transform" />
                                    <div className="overlay d-flex align-items-center justify-content-center gap-3">
                                        <Button variant="light" className="rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: 45, height: 45 }} href={project.github} target="_blank">
                                            <FaGithub size={20} />
                                        </Button>
                                        {project.video ? (
                                            <Button variant="light" className="rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: 45, height: 45 }} onClick={() => handleShowVideo(project.video!)}>
                                                <FaPlay size={18} />
                                            </Button>
                                        ) : (
                                            <Button variant="light" className="rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: 45, height: 45 }} href={project.link}>
                                                <FaExternalLinkAlt size={18} />
                                            </Button>
                                        )}
                                    </div>
                                </div>
                                <Card.Body className="bg-dark-subtle p-4">
                                    <Card.Title className="fw-bold mb-3">{project.title}</Card.Title>
                                    <Card.Text className="text-muted mb-4">
                                        {project.desc}
                                    </Card.Text>
                                    <div className="d-flex flex-wrap gap-2">
                                        {project.tags.map((tag, i) => (
                                            <Badge key={i} bg="dark" className="border border-secondary text-secondary fw-normal px-3 py-2 d-flex align-items-center gap-2">
                                                {getTechIcon(tag)} <span>{tag}</span>
                                            </Badge>
                                        ))}
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <Modal show={showModal} onHide={handleClose} size="lg" centered>
                    <Modal.Header closeButton className="bg-dark text-white border-secondary">
                        <Modal.Title>Demo Proyecto</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="bg-dark p-0">
                        <div className="ratio ratio-16x9">
                            {activeVideo && (
                                <iframe
                                    src={activeVideo}
                                    title="Project Video"
                                    allowFullScreen
                                    style={{ border: 0 }}
                                ></iframe>
                            )}
                        </div>
                    </Modal.Body>
                </Modal>
            </Container>
        </section>
    );
}
