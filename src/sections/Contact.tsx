import { useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export function Contact() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const emailPart = formData.email ? ` (${formData.email})` : '';
        const text = `${t.contact.whatsappGreeting} ${formData.name}${emailPart}. ${formData.message}`;
        const encodedText = encodeURIComponent(text);
        const phoneNumber = '56957136150';

        window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank', 'noopener,noreferrer');
    };

    return (
        <section id="contact" className="py-5 bun-section-secondary">
            <Container className="py-4">
                <Row className="justify-content-center mb-5">
                    <Col lg={10}>
                        <h2 className="display-6 fw-bolder mb-2 text-theme-primary">
                            {t.contact.title}
                        </h2>
                        <p className="text-theme-secondary mb-0">
                            {t.contact.subtitle}
                        </p>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col lg={10}>
                        <Row className="g-4">
                            <Col lg={5}>
                                <div className="d-flex flex-column gap-3 h-100">
                                    <a
                                        href="mailto:nickolasnavc@gmail.com"
                                        className="bun-card bun-card-interactive p-3 d-flex align-items-center gap-3"
                                    >
                                        <FaEnvelope size={17} className="text-accent-pink flex-shrink-0 ms-1" />
                                        <div className="text-truncate">
                                            <span className="small text-theme-muted d-block">{t.contact.emailLabel}</span>
                                            <span className="font-mono small text-theme-primary text-truncate d-block">
                                                nickolasnavc@gmail.com
                                            </span>
                                        </div>
                                    </a>

                                    <a
                                        href="https://wa.me/56957136150"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bun-card bun-card-interactive p-3 d-flex align-items-center gap-3"
                                    >
                                        <FaWhatsapp size={19} className="text-accent-teal flex-shrink-0 ms-1" />
                                        <div>
                                            <span className="small text-theme-muted d-block">{t.contact.whatsappLabel}</span>
                                            <span className="font-mono small text-theme-primary">+56 9 5713 6150</span>
                                        </div>
                                    </a>

                                    <a
                                        href="tel:+56940204244"
                                        className="bun-card bun-card-interactive p-3 d-flex align-items-center gap-3"
                                    >
                                        <FaPhone size={16} className="text-theme-secondary flex-shrink-0 ms-1" />
                                        <div>
                                            <span className="small text-theme-muted d-block">{t.contact.phoneLabel}</span>
                                            <span className="font-mono small text-theme-primary">+56 9 4020 4244</span>
                                        </div>
                                    </a>

                                    <div className="bun-card p-3 d-flex align-items-center gap-3">
                                        <FaMapMarkerAlt size={17} className="text-theme-secondary flex-shrink-0 ms-1" />
                                        <div>
                                            <span className="small text-theme-muted d-block">{t.contact.locationLabel}</span>
                                            <span className="font-mono small text-theme-primary">{t.contact.locationValue}</span>
                                        </div>
                                    </div>
                                </div>
                            </Col>

                            <Col lg={7}>
                                <div className="bun-card h-100 p-4">
                                    <h3 className="h5 fw-bold mb-4 text-theme-primary">
                                        {t.contact.formTitle}
                                    </h3>

                                    <Form onSubmit={handleSubmit}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="small fw-semibold text-theme-secondary">
                                                {t.contact.nameLabel}
                                            </Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder={t.contact.namePlaceholder}
                                                className="bun-input"
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label className="small fw-semibold text-theme-secondary">
                                                {t.contact.emailInputLabel}
                                            </Form.Label>
                                            <Form.Control
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder={t.contact.emailPlaceholder}
                                                className="bun-input"
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-4">
                                            <Form.Label className="small fw-semibold text-theme-secondary">
                                                {t.contact.messageLabel}
                                            </Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={4}
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder={t.contact.messagePlaceholder}
                                                className="bun-input"
                                                required
                                            />
                                        </Form.Group>

                                        <button type="submit" className="btn-bun-pink w-100 py-2">
                                            <FaWhatsapp size={19} />
                                            <span>{t.contact.submitBtn}</span>
                                        </button>
                                    </Form>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
