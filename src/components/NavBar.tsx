import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export function NavBar() {
    return (
        <Navbar expand="lg" variant="dark" className="py-3 sticky-top glass-nav">
            <Container>
                <Navbar.Brand href="#" className="fw-bold fs-3">
                    NickoVal<span className="text-primary">.dev</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link href="#home" className="mx-2">Inicio</Nav.Link>
                        <Nav.Link href="#about" className="mx-2">Sobre Mí</Nav.Link>
                        <Nav.Link href="#projects" className="mx-2">Proyectos</Nav.Link>
                        <Nav.Link href="#contact" className="mx-2">Contacto</Nav.Link>
                        <Nav.Link href="/CV_Nicolas_Valenzuela.pdf" target="_blank" className="mx-2 fw-bold text-primary">CV</Nav.Link>

                        <div className="d-flex ms-lg-3 gap-2">
                            <Button variant="outline-light" size="sm" className="rounded-circle p-0 d-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }} href="https://github.com/NickoValenz" target="_blank">
                                <FaGithub size={18} />
                            </Button>
                            <Button variant="outline-light" size="sm" className="rounded-circle p-0 d-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }} href="https://www.linkedin.com/in/nicolas-v-997347245?trk=contact-info" target="_blank">
                                <FaLinkedin size={18} />
                            </Button>
                        </div>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
