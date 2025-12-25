import { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa';

export function Contact() {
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

        // Format message for WhatsApp
        const text = `Hola Nicko! Soy ${formData.name} (${formData.email}). ${formData.message}`;
        const encodedText = encodeURIComponent(text);
        const phoneNumber = "56957136150"; // Updated number

        // Open WhatsApp
        window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
    };

    return (
        <section id="contact" className="py-5 bg-darker">
            <Container className="py-5">
                <Row className="justify-content-center text-center mb-5">
                    <Col lg={8}>
                        <h2 className="display-4 fw-bold">Hablemos</h2>
                        <p className="lead text-secondary">
                            ¿Tienes una idea o proyecto en mente? ¡Envíame un mensaje directo a WhatsApp!
                        </p>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col lg={5} className="mb-5 mb-lg-0">
                        <div className="d-flex flex-column gap-4">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-primary-subtle text-primary p-3 rounded-circle">
                                    <FaEnvelope size={24} />
                                </div>
                                <div>
                                    <h5 className="mb-1 fw-bold">Email</h5>
                                    <p className="mb-0 text-muted">nickolasnavc@gmail.com</p>
                                    <p className="mb-0 text-muted small">nicolas.valenzuela67@inacapmail.cl</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-secondary-subtle text-secondary p-3 rounded-circle">
                                    <FaPhone size={24} />
                                </div>
                                <div>
                                    <h5 className="mb-1 fw-bold">Llamadas</h5>
                                    <p className="mb-0 text-muted">940204244</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-success-subtle text-success p-3 rounded-circle">
                                    <FaWhatsapp size={24} />
                                </div>
                                <div>
                                    <h5 className="mb-1 fw-bold">WhatsApp</h5>
                                    <p className="mb-0 text-muted">+56 9 5713 6150</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-success-subtle text-success p-3 rounded-circle">
                                    <FaMapMarkerAlt size={24} />
                                </div>
                                <div>
                                    <h5 className="mb-1 fw-bold">Ubicacion</h5>
                                    <p className="mb-0 text-muted">Atacama, Chile</p>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col lg={6}>
                        <Card className="p-4 border-0 shadow-sm bg-dark">
                            <Card.Body>
                                <h4 className="fw-bold mb-4 text-white">Mensaje Directo</h4>
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="text-secondary">Nombre</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Tu nombre"
                                            className="bg-dark-subtle border-secondary text-white"
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="text-secondary">Email (Opcional)</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="tucorreo@ejemplo.com"
                                            className="bg-dark-subtle border-secondary text-white"
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-4">
                                        <Form.Label className="text-secondary">Mensaje</Form.Label>
                                        <Form.Control
                                            as="textarea"
                                            rows={4}
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="¿En qué puedo ayudarte?"
                                            className="bg-dark-subtle border-secondary text-white"
                                            required
                                        />
                                    </Form.Group>
                                    <Button variant="success" type="submit" className="w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2">
                                        Enviar WhatsApp <FaWhatsapp size={22} />
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
