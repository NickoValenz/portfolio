import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaGithub, FaLinkedin, FaMoon, FaSun, FaGlobe, FaFilePdf } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export function NavBar() {
    const { theme, toggleTheme } = useTheme();
    const { lang, toggleLang, t } = useLanguage();

    return (
        <Navbar expand="lg" className="py-2 sticky-top bun-navbar">
            <Container>
                <Navbar.Brand href="#home" className="fs-4">
                    <span className="brand-prompt">&gt;_</span>
                    <span>
                        NicoVal<span className="text-accent-pink">.dev</span>
                    </span>
                </Navbar.Brand>

                <div className="d-flex align-items-center gap-2 d-lg-none ms-auto me-2">
                    <button
                        type="button"
                        onClick={toggleLang}
                        className="control-pill-btn"
                        title={t.nav.langLabel}
                        aria-label={t.nav.langLabel}
                    >
                        <FaGlobe size={13} className="text-accent-pink" />
                        <span>{lang.toUpperCase()}</span>
                    </button>
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="control-pill-btn"
                        title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
                        aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
                    >
                        {theme === 'dark' ? (
                            <FaSun size={14} className="text-accent-amber" />
                        ) : (
                            <FaMoon size={13} className="text-accent-pink" />
                        )}
                    </button>
                </div>

                <Navbar.Toggle aria-controls="bun-navbar-nav" />

                <Navbar.Collapse id="bun-navbar-nav">
                    <Nav className="mx-auto align-items-lg-center gap-lg-1 py-2 py-lg-0">
                        <Nav.Link href="#home">{t.nav.home}</Nav.Link>
                        <Nav.Link href="#about">{t.nav.about}</Nav.Link>
                        <Nav.Link href="#stack">{t.nav.stack}</Nav.Link>
                        <Nav.Link href="#certifications">{t.nav.certifications}</Nav.Link>
                        <Nav.Link href="#projects">{t.nav.projects}</Nav.Link>
                        <Nav.Link href="#contact">{t.nav.contact}</Nav.Link>
                    </Nav>

                    <div className="d-flex flex-wrap align-items-center gap-2 pt-2 pt-lg-0">
                        <button
                            type="button"
                            onClick={toggleLang}
                            className="control-pill-btn d-none d-lg-inline-flex"
                            title={t.nav.langLabel}
                            aria-label={t.nav.langLabel}
                        >
                            <FaGlobe size={13} className="text-accent-pink" />
                            <span>{lang === 'es' ? 'ES → EN' : 'EN → ES'}</span>
                        </button>

                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="control-pill-btn d-none d-lg-inline-flex"
                            title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
                            aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
                        >
                            {theme === 'dark' ? (
                                <>
                                    <FaSun size={14} className="text-accent-amber" />
                                    <span>Light</span>
                                </>
                            ) : (
                                <>
                                    <FaMoon size={13} className="text-accent-pink" />
                                    <span>Dark</span>
                                </>
                            )}
                        </button>

                        <a
                            href="/CV_Nicolas_Valenzuela.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="control-pill-btn text-accent-pink"
                        >
                            <FaFilePdf size={13} />
                            <span>CV</span>
                        </a>

                        <a
                            href="https://github.com/NickoValenz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-circle-btn"
                            aria-label="GitHub"
                        >
                            <FaGithub size={17} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/nicolas-v-997347245?trk=contact-info"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-circle-btn"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={17} />
                        </a>
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
