import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { Home } from './sections/Home';
import { About } from './sections/About';
import { TechStack } from './sections/TechStack';
import { Certifications } from './sections/Certifications';
import { Projects } from './sections/Projects';
import { Contact } from './sections/Contact';

function App() {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <Layout>
                    <Home />
                    <About />
                    <TechStack />
                    <Certifications />
                    <Projects />
                    <Contact />
                </Layout>
            </LanguageProvider>
        </ThemeProvider>
    );
}

export default App;
