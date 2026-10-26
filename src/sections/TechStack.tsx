import { Container, Row, Col } from 'react-bootstrap';
import {
    FaPython,
    FaReact,
    FaBootstrap,
    FaNodeJs,
    FaLinux,
    FaMicrochip,
    FaGitAlt
} from 'react-icons/fa';
import {
    SiSupabase,
    SiTypescript,
    SiDjango,
    SiMysql,
    SiFirebase,
    SiGooglecloud,
    SiKotlin,
    SiArduino
} from 'react-icons/si';
import { useLanguage } from '../context/LanguageContext';

export function TechStack() {
    const { t } = useLanguage();

    const stackGroups = [
        {
            title: t.stack.categories.frontend,
            items: [
                { name: 'React', icon: <FaReact size={17} />, isHigh: true },
                { name: 'TypeScript', icon: <SiTypescript size={16} />, isHigh: true },
                { name: 'Bootstrap', icon: <FaBootstrap size={17} />, isHigh: false }
            ]
        },
        {
            title: t.stack.categories.backend,
            items: [
                { name: 'Firebase', icon: <SiFirebase size={17} />, isHigh: false, isPreferred: true },
                { name: 'Google Cloud (GCP)', icon: <SiGooglecloud size={17} />, isHigh: false, isPreferred: true },
                { name: 'Python', icon: <FaPython size={17} />, isHigh: false },
                { name: 'Django', icon: <SiDjango size={16} />, isHigh: false },
                { name: 'Supabase', icon: <SiSupabase size={16} />, isHigh: false },
                { name: 'MySQL', icon: <SiMysql size={18} />, isHigh: false },
                { name: 'Node.js', icon: <FaNodeJs size={17} />, isHigh: false }
            ]
        },
        {
            title: t.stack.categories.systems,
            items: [
                { name: 'Linux', icon: <FaLinux size={17} />, isHigh: false },
                { name: 'Hardware & GPUs', icon: <FaMicrochip size={17} />, isHigh: false },
                { name: 'Kotlin (Android)', icon: <SiKotlin size={15} />, isHigh: false },
                { name: 'Arduino & IoT', icon: <SiArduino size={17} />, isHigh: false },
                { name: 'Git & GitHub', icon: <FaGitAlt size={17} />, isHigh: false }
            ]
        }
    ];

    return (
        <section id="stack" className="py-5 bun-section-primary">
            <Container className="py-4">
                <Row className="justify-content-center mb-5">
                    <Col lg={10}>
                        <h2 className="display-6 fw-bolder mb-2 text-theme-primary">
                            {t.stack.title}
                        </h2>
                        <p className="text-theme-secondary mb-0">
                            {t.stack.subtitle}
                        </p>
                    </Col>
                </Row>

                <Row className="justify-content-center g-4">
                    <Col lg={10}>
                        <Row className="g-4">
                            {stackGroups.map((group, gIdx) => (
                                <Col md={4} key={gIdx}>
                                    <div className="bun-card h-100 p-4">
                                        <h3
                                            className="h6 fw-bold font-mono pb-3 mb-3 border-bottom text-theme-primary"
                                            style={{ borderColor: 'var(--border-color)' }}
                                        >
                                            {group.title}
                                        </h3>

                                        <div className="d-flex flex-column gap-2">
                                            {group.items.map((item, iIdx) => (
                                                <div
                                                    key={iIdx}
                                                    className="d-flex align-items-center justify-content-between p-2 rounded-2"
                                                    style={{
                                                        backgroundColor: 'var(--bg-elevated)',
                                                        border: '1px solid var(--border-color)'
                                                    }}
                                                >
                                                    <span className="d-inline-flex align-items-center gap-2 fw-semibold small text-theme-primary">
                                                        <span
                                                            className={
                                                                item.isPreferred
                                                                    ? 'text-accent-amber'
                                                                    : item.isHigh
                                                                      ? 'text-accent-pink'
                                                                      : 'text-theme-secondary'
                                                            }
                                                        >
                                                            {item.icon}
                                                        </span>
                                                        <span>{item.name}</span>
                                                    </span>

                                                    <span
                                                        className={`bun-tag py-1 px-2 ${
                                                            item.isHigh ? 'bun-tag-pink' : ''
                                                        }`}
                                                        style={{ fontSize: '0.72rem' }}
                                                    >
                                                        {item.isHigh
                                                            ? t.stack.levels.mediumHigh
                                                            : t.stack.levels.medium}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
