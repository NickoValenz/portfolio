import { Container } from 'react-bootstrap';

export function Footer() {
    return (
        <footer className="py-4 mt-auto bg-darker text-center text-muted border-top border-secondary">
            <Container>
                <p className="mb-0">
                    &copy; {new Date().getFullYear()} NickoVal.dev. Hechito con React & Bootstrap.
                </p>
            </Container>
        </footer>
    );
}
