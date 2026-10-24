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
                <Row className="justify-content-center text-center mb-5">
                    <Col lg={8}>
                        <span className="section-eyebrow">{t.contact.tag}</span>
                        <h2 className="display-5 fw-bolder mb-3">
                            {t.contact.title}{' '}
                            <span className="text-bun-gradient">{t.contact.titleHighlight}</span>
                        </h2>
                        <p className="lead text-theme-secondary mb-0">
                            {t.contact.subtitle}
                        </p>
                    </Col>
                </Row>

                <Row className="justify-content-center g-4">
                    <Col lg={4}>
                        <div className="d-flex flex-column gap-3 h-100">
                            <a
                                href="mailto:nickolasnavc@gmail.com"
                                className="bun-card bun-card-interactive p-3 d-flex align-items-center gap-3"
                            >
                                <div
                                    className="p-3 rounded-3 d-inline-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ backgroundColor: 'var(--accent-pink-soft)', color: 'var(--accent-pink)' }}
                                >
                                    <FaEnvelope size={18} />
                                </div>
                                <div className="text-truncate">
                                    <h5 className="h6 mb-1 fw-bold text-theme-primary">{t.contact.emailLabel}</h5>
                                    <p className="mb-0 font-mono small text-theme-secondary text-truncate">
                                        nickolasnavc@gmail.com
                                    </p>
                                </div>
                            </a>

                            <a
                                href="https://wa.me/56957136150"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bun-card bun-card-interactive p-3 d-flex align-items-center gap-3"
                            >
                                <div
                                    className="p-3 rounded-3 d-inline-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ backgroundColor: 'var(--accent-teal-soft)', color: 'var(--accent-teal)' }}
                                >
                                    <FaWhatsapp size={20} />
                                </div>
                                <div>
                                    <h5 className="h6 mb-1 fw-bold text-theme-primary">{t.contact.whatsappLabel}</h5>
                                    <p className="mb-0 font-mono small text-theme-secondary">+56 9 5713 6150</p>
                                </div>
                            </a>

                            <a
                                href="tel:+56940204244"
                                className="bun-card bun-card-interactive p-3 d-flex align-items-center gap-3"
                            >
                                <div
                                    className="p-3 rounded-3 d-inline-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
                                >
                                    <FaPhone size={18} />
                                </div>
                                <div>
                                    <h5 className="h6 mb-1 fw-bold text-theme-primary">{t.contact.phoneLabel}</h5>
                                    <p className="mb-0 font-mono small text-theme-secondary">+56 9 4020 4244</p>
                                </div>
                            </a>

                            <div className="bun-card p-3 d-flex align-items-center gap-3">
                                <div
                                    className="p-3 rounded-3 d-inline-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ backgroundColor: 'var(--accent-purple-soft)', color: 'var(--accent-purple)' }}
                                >
                                    <FaMapMarkerAlt size={18} />
                                </div>
                                <div>
                                    <h5 className="h6 mb-1 fw-bold text-theme-primary">{t.contact.locationLabel}</h5>
                                    <p className="mb-0 font-mono small text-theme-secondary">{t.contact.locationValue}</p>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col lg={6}>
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

                                <button type="submit" className="btn-bun-pink w-100 py-3">
                                    <FaWhatsapp size={20} />
                                    <span>{t.contact.submitBtn}</span>
                                </button>
                            </Form>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
