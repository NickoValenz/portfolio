import { Container } from 'react-bootstrap';
import { FaGithub, FaLinkedin, FaFilePdf } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="py-4 mt-auto" style={{ backgroundColor: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}>
            <Container>
                <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
                    <div className="d-flex align-items-center gap-2">
                        <span className="brand-prompt" style={{ width: 24, height: 24, fontSize: '0.75rem' }}>&gt;_</span>
                        <span className="fw-bold text-theme-primary">
                            NicoVal<span className="text-accent-pink">.dev</span>
                        </span>
                        <span className="text-theme-muted small font-mono">
                            &copy; {new Date().getFullYear()} · {t.footer.rights}
                        </span>
                    </div>

                    <p className="mb-0 small text-theme-muted text-center">
                        {t.footer.builtWith}
                    </p>

                    <div className="d-flex align-items-center gap-2">
                        <a
                            href="/CV_Nicolas_Valenzuela.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-circle-btn"
                            title="CV PDF"
                            aria-label="CV PDF"
                        >
                            <FaFilePdf size={15} />
                        </a>
                        <a
                            href="https://github.com/NickoValenz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-circle-btn"
                            title="GitHub"
                            aria-label="GitHub"
                        >
                            <FaGithub size={16} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/nicolas-v-997347245?trk=contact-info"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-circle-btn"
                            title="LinkedIn"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={16} />
                        </a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
