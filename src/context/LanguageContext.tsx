/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'es' | 'en';

export interface ProjectItem {
    title: string;
    desc: string;
    tags: string[];
    img: string;
    link: string;
    github: string;
    video: string | null;
    inProgress?: boolean;
}

export const translations = {
    es: {
        nav: {
            home: 'Inicio',
            about: 'Sobre Mí',
            stack: 'Stack',
            certifications: 'Certificaciones',
            projects: 'Proyectos',
            contact: 'Contacto',
            cv: 'Descargar CV',
            themeDark: 'Modo Oscuro',
            themeLight: 'Modo Claro',
            langSwitch: 'EN',
            langLabel: 'Cambiar a Inglés'
        },
        hero: {
            status: 'Disponible para oportunidades · Atacama, Chile',
            greeting: 'Hola, soy',
            name: 'Nicolás Valenzuela Campusano',
            role: 'Ingeniero en Informática',
            subtitle: 'Enfocado en el desarrollo de aplicaciones web modernas con React, TypeScript, Python y Firebase, sintiéndome especialmente cómodo dentro de la suite y ecosistema de Google Cloud Platform (GCP), además de contar con un sólido manejo de sistemas Linux y hardware.',
            ctaProjects: 'Ver Proyectos',
            ctaCerts: 'Certificaciones',
            ctaCv: 'Descargar CV',
            ctaContact: 'Contacto'
        },
        about: {
            tag: 'SOBRE MÍ & EXPERIENCIA',
            title: 'Ingeniería práctica y',
            titleHighlight: 'soluciones reales.',
            description: 'Ingeniero en Informática titulado de INACAP. Me enfoco en crear herramientas útiles, bien estructuradas y fáciles de mantener, con gran afinidad por el ecosistema de Google Cloud Platform (GCP) y Firebase, metodologías ágiles como Kanban y dominio avanzado del inglés (C1).',
            internship: {
                badge: 'PRÁCTICA PROFESIONAL',
                role: 'Ingeniero en Informática',
                org: 'Ilustre Municipalidad de Tierra Amarilla',
                location: 'Atacama, Chile',
                resultBadge: 'Muy Bien Evaluado',
                summary: 'Mi función principal fue mejorar y actualizar el sistema de inventario tecnológico municipal (computadores, laptops, monitores, impresoras, entre otros) mediante el desarrollo de una aplicación web interna de inventario, basada en datos recopilados presencialmente y en el momento por mí.'
            },
            cards: {
                devTitle: 'Desarrollo Web & Cloud',
                devDesc: 'Construcción de aplicaciones Full Stack con React, TypeScript, Python y Django, trabajando con comodidad en Firebase y la suite de Google Cloud Platform (GCP), además de Supabase.',
                sysTitle: 'Linux & Hardware',
                sysDesc: 'Manejo de entornos Linux, diagnóstico de equipos y profundo conocimiento en arquitectura de hardware y tarjetas gráficas (GPUs).',
                eduTitle: 'Educación · INACAP',
                eduDesc: 'Ingeniería en Informática con especializaciones en Desarrollo Full Stack, Diseño Ágil de Sistemas, Bases de Datos y Soporte.'
            },
            downloadCv: 'Ver Currículum Completo (PDF)'
        },
        stack: {
            tag: 'TECNOLOGÍAS',
            title: 'Stack',
            titleHighlight: 'Tecnológico',
            subtitle: 'Herramientas con las que trabajo, con preferencia y mayor comodidad en Firebase y el ecosistema de Google Cloud Platform (GCP).',
            levels: {
                mediumHigh: 'Medio / Alto',
                medium: 'Medio'
            },
            categories: {
                frontend: 'Frontend',
                backend: 'Cloud, Backend & Base de Datos',
                systems: 'Sistemas, Móvil & Hardware'
            }
        },
        certifications: {
            tag: 'CREDENCIALES',
            title: 'Certificaciones',
            titleHighlight: 'Verificables',
            subtitle: 'Haz clic en cualquier certificación para validar la credencial oficial.',
            verifyBtn: 'Ver certificado',
            items: [
                {
                    id: 'efset-c1',
                    title: 'Inglés C1 Avanzado',
                    issuer: 'EF Standard English Test (EF SET)',
                    description: 'Dominio avanzado del idioma inglés (Nivel C1 CEFR) para comunicación profesional y documentación técnica.',
                    url: 'https://cert.efset.org/es/LUNdRY',
                    accent: 'pink'
                },
                {
                    id: 'python-essentials-2',
                    title: 'Python Essentials 2',
                    issuer: 'Cisco Networking Academy · Credly',
                    description: 'Programación en Python orientada a objetos, módulos, paquetes, manejo de excepciones y estructuras de datos.',
                    url: 'https://www.credly.com/badges/8fc930f4-6599-44fc-bd05-f48bb4f4516d/linked_in_profile',
                    accent: 'amber'
                },
                {
                    id: 'openai-leadership',
                    title: 'AI Leadership',
                    issuer: 'OpenAI Academy',
                    description: 'Estrategia, liderazgo e implementación práctica de soluciones de Inteligencia Artificial en flujos de trabajo.',
                    url: 'https://oaiacademy.credential.net/c9780ec6-c74e-4b14-ad2c-f80ce00e7ce9#acc.PNRTLbiX',
                    accent: 'teal'
                },
                {
                    id: 'openai-foundations',
                    title: 'AI Foundations',
                    issuer: 'OpenAI Academy',
                    description: 'Fundamentos técnicos de modelos de lenguaje (LLMs), ingeniería de prompts e IA generativa.',
                    url: 'https://academy.openai.com/home/certificate/1v5z2nhgg8',
                    accent: 'purple'
                }
            ]
        },
        projects: {
            tag: 'PORTAFOLIO',
            title: 'Mis',
            titleHighlight: 'Proyectos',
            subtitle: 'Proyectos en desarrollo actual y trabajos destacados.',
            viewCode: 'Código',
            viewDemo: 'Ver Demo',
            viewProject: 'Ver Proyecto',
            inProgressBadge: 'En Desarrollo',
            modalTitle: 'Demo del Proyecto',
            items: [
                {
                    title: 'AMD BC-250 Modding Hub (Hardware & Software)',
                    desc: 'Aplicación web enfocada en la placa AMD BC-250 sobre cómo realizar modding integral tanto en hardware (refrigeración, energía y adaptaciones) como en software (BIOS, drivers en Linux y optimización).',
                    tags: ['React', 'TypeScript', 'Firebase', 'Hardware', 'Linux'],
                    img: 'https://placehold.co/600x360/161215/ff2e97?text=AMD+BC-250+Modding+Hub',
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null,
                    inProgress: true
                },
                {
                    title: 'Suite de Herramientas Digitales para Chile',
                    desc: 'Plataforma web con utilidades gratuitas para el chileno promedio (calculadora de finiquito, rutificador, calculadora de presupuestos para asados, etc.), pensada para ser 100% gratuita y sostenible mediante publicidad.',
                    tags: ['React', 'TypeScript', 'Firebase'],
                    img: 'https://placehold.co/600x360/161215/fcd34d?text=Suite+Herramientas+Chile',
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null,
                    inProgress: true
                },
                {
                    title: 'Administrador de Estacionamiento en Django',
                    desc: 'Sistema CRUD para reserva de estacionamientos y gestión de plazas en tiempo real.',
                    tags: ['Python', 'Django', 'Bootstrap', 'MySQL'],
                    img: 'https://placehold.co/600x360/161215/28dc82?text=Sistema+de+Estacionamiento',
                    link: 'https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento',
                    github: 'https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento',
                    video: 'https://www.youtube.com/embed/j_1Sy5Jgp7E'
                },
                {
                    title: 'Timbre IoT Arduino',
                    desc: 'Aplicación móvil en Android conectada por Bluetooth a Arduino para control y monitoreo de timbre inteligente.',
                    tags: ['Android', 'Kotlin', 'Arduino', 'IoT', 'Bluetooth'],
                    img: 'https://placehold.co/600x360/161215/c084fc?text=Timbre+IoT+Arduino',
                    link: 'https://github.com/Dedliiih/timbre-app',
                    github: 'https://github.com/Dedliiih/timbre-app',
                    video: 'https://drive.google.com/file/d/1zgm4gE715FqY75SGHcWSSLfLREOJI2zY/preview'
                },
                {
                    title: 'Firefox Support CRUD',
                    desc: 'Gestión de tickets de soporte con autenticación de usuarios y base de datos en tiempo real en Firebase.',
                    tags: ['React', 'Firebase', 'TypeScript'],
                    img: 'https://placehold.co/600x360/161215/38bdf8?text=Firefox+Support+CRUD',
                    link: 'https://github.com/NickoValenz/login-nico-react',
                    github: 'https://github.com/NickoValenz/login-nico-react',
                    video: 'https://www.youtube.com/embed/k9tx95Mj7lg'
                },
                {
                    title: 'Task Management Tool',
                    desc: 'Tablero estilo Kanban para organización de tareas y seguimiento de proyectos.',
                    tags: ['React', 'TypeScript', 'Firebase', 'Node.js'],
                    img: 'https://placehold.co/600x360/161215/a855f7?text=Task+Manager',
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null
                }
            ] as ProjectItem[]
        },
        contact: {
            tag: 'CONTACTO',
            title: 'Hablemos',
            titleHighlight: 'ahora.',
            subtitle: '¿Tienes una oportunidad laboral o proyecto en mente? Contáctame directamente por WhatsApp o correo.',
            emailLabel: 'Email',
            phoneLabel: 'Teléfono',
            whatsappLabel: 'WhatsApp',
            locationLabel: 'Ubicación',
            locationValue: 'Atacama, Chile',
            formTitle: 'Mensaje Directo a WhatsApp',
            nameLabel: 'Nombre',
            namePlaceholder: 'Tu nombre',
            emailInputLabel: 'Email (Opcional)',
            emailPlaceholder: 'tucorreo@ejemplo.com',
            messageLabel: 'Mensaje',
            messagePlaceholder: '¿En qué puedo ayudarte?',
            submitBtn: 'Enviar por WhatsApp',
            whatsappGreeting: 'Hola Nico! Soy'
        },
        footer: {
            builtWith: 'Construido con React & TypeScript.',
            rights: 'Todos los derechos reservados.'
        }
    },
    en: {
        nav: {
            home: 'Home',
            about: 'About',
            stack: 'Stack',
            certifications: 'Certifications',
            projects: 'Projects',
            contact: 'Contact',
            cv: 'Download CV',
            themeDark: 'Dark Mode',
            themeLight: 'Light Mode',
            langSwitch: 'ES',
            langLabel: 'Switch to Spanish'
        },
        hero: {
            status: 'Available for opportunities · Atacama, Chile',
            greeting: "Hi, I'm",
            name: 'Nicolás Valenzuela Campusano',
            role: 'Computer Engineer',
            subtitle: 'Focused on building modern web applications with React, TypeScript, Python, and Firebase, feeling most comfortable within the Google Cloud Platform (GCP) suite and ecosystem, backed by strong Linux and hardware expertise.',
            ctaProjects: 'View Projects',
            ctaCerts: 'Certifications',
            ctaCv: 'Download CV',
            ctaContact: 'Contact'
        },
        about: {
            tag: 'ABOUT & EXPERIENCE',
            title: 'Practical engineering,',
            titleHighlight: 'real solutions.',
            description: 'Computer Engineer graduated from INACAP. I focus on building clean, reliable, and maintainable software, with strong affinity for the Google Cloud Platform (GCP) suite and Firebase ecosystem, agile Kanban workflows, and C1 Advanced English proficiency.',
            internship: {
                badge: 'PROFESSIONAL INTERNSHIP',
                role: 'Computer Engineer',
                org: 'Ilustre Municipalidad de Tierra Amarilla',
                location: 'Atacama, Chile',
                resultBadge: 'Highly Evaluated',
                summary: 'My primary role was improving and updating the municipal IT inventory system (desktops, laptops, monitors, printers, etc.) by developing an internal inventory web application powered by on-site data collected in person and in real time by me.'
            },
            cards: {
                devTitle: 'Web Development & Cloud',
                devDesc: 'Full Stack web applications built with React, TypeScript, Python, and Django, working comfortably across Firebase and the Google Cloud Platform (GCP) suite, as well as Supabase.',
                sysTitle: 'Linux & Hardware',
                sysDesc: 'Proficient in Linux environments, workstation diagnostics, and deep hardware & GPU architecture knowledge.',
                eduTitle: 'Education · INACAP',
                eduDesc: 'B.S. in Computer Engineering with specializations in Full Stack Development, Agile Systems Design, Databases, and IT Support.'
            },
            downloadCv: 'View Full Resume (PDF)'
        },
        stack: {
            tag: 'TECHNOLOGIES',
            title: 'Tech',
            titleHighlight: 'Stack',
            subtitle: 'Technologies and tools I work with, with a strong preference for Firebase and the Google Cloud Platform (GCP) ecosystem.',
            levels: {
                mediumHigh: 'Medium / High',
                medium: 'Medium'
            },
            categories: {
                frontend: 'Frontend',
                backend: 'Cloud, Backend & Databases',
                systems: 'Systems, Mobile & Hardware'
            }
        },
        certifications: {
            tag: 'CREDENTIALS',
            title: 'Verified',
            titleHighlight: 'Certifications',
            subtitle: 'Click on any certification card to verify the official credential.',
            verifyBtn: 'Verify credential',
            items: [
                {
                    id: 'efset-c1',
                    title: 'C1 Advanced English',
                    issuer: 'EF Standard English Test (EF SET)',
                    description: 'Advanced English proficiency (CEFR C1 level) for international team collaboration and technical documentation.',
                    url: 'https://cert.efset.org/es/LUNdRY',
                    accent: 'pink'
                },
                {
                    id: 'python-essentials-2',
                    title: 'Python Essentials 2',
                    issuer: 'Cisco Networking Academy · Credly',
                    description: 'Object-Oriented Programming in Python, modules, packages, exception handling, and data structures.',
                    url: 'https://www.credly.com/badges/8fc930f4-6599-44fc-bd05-f48bb4f4516d/linked_in_profile',
                    accent: 'amber'
                },
                {
                    id: 'openai-leadership',
                    title: 'AI Leadership',
                    issuer: 'OpenAI Academy',
                    description: 'Strategic leadership and practical implementation of Artificial Intelligence solutions in modern workflows.',
                    url: 'https://oaiacademy.credential.net/c9780ec6-c74e-4b14-ad2c-f80ce00e7ce9#acc.PNRTLbiX',
                    accent: 'teal'
                },
                {
                    id: 'openai-foundations',
                    title: 'AI Foundations',
                    issuer: 'OpenAI Academy',
                    description: 'Core technical foundations of Large Language Models (LLMs), prompt engineering, and generative AI.',
                    url: 'https://academy.openai.com/home/certificate/1v5z2nhgg8',
                    accent: 'purple'
                }
            ]
        },
        projects: {
            tag: 'PORTFOLIO',
            title: 'Featured',
            titleHighlight: 'Projects',
            subtitle: 'Active work-in-progress applications and selected engineering projects.',
            viewCode: 'Code',
            viewDemo: 'Watch Demo',
            viewProject: 'View Project',
            inProgressBadge: 'In Progress',
            modalTitle: 'Project Demo',
            items: [
                {
                    title: 'AMD BC-250 Modding Hub (Hardware & Software)',
                    desc: 'Web application dedicated to the AMD BC-250 board, featuring technical guides on both hardware modding (cooling, power, physical adaptations) and software modding (BIOS, Linux drivers, and performance tuning).',
                    tags: ['React', 'TypeScript', 'Firebase', 'Hardware', 'Linux'],
                    img: 'https://placehold.co/600x360/161215/ff2e97?text=AMD+BC-250+Modding+Hub',
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null,
                    inProgress: true
                },
                {
                    title: 'Chilean Everyday Digital Tools Suite',
                    desc: 'Web suite offering practical free utilities for everyday Chilean users (severance calculator, RUT validator/lookup, BBQ budget planner, etc.), built to stay free for everyone and sustainable via ad integration.',
                    tags: ['React', 'TypeScript', 'Firebase'],
                    img: 'https://placehold.co/600x360/161215/fcd34d?text=Chile+Digital+Tools+Suite',
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null,
                    inProgress: true
                },
                {
                    title: 'Django Parking Manager',
                    desc: 'CRUD web system for parking reservations and real-time spot management.',
                    tags: ['Python', 'Django', 'Bootstrap', 'MySQL'],
                    img: 'https://placehold.co/600x360/161215/28dc82?text=Django+Parking+System',
                    link: 'https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento',
                    github: 'https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento',
                    video: 'https://www.youtube.com/embed/j_1Sy5Jgp7E'
                },
                {
                    title: 'Arduino IoT Smart Bell',
                    desc: 'Android mobile app connected via Bluetooth to an Arduino microcontroller for smart doorbell monitoring.',
                    tags: ['Android', 'Kotlin', 'Arduino', 'IoT', 'Bluetooth'],
                    img: 'https://placehold.co/600x360/161215/c084fc?text=Arduino+IoT+Smart+Bell',
                    link: 'https://github.com/Dedliiih/timbre-app',
                    github: 'https://github.com/Dedliiih/timbre-app',
                    video: 'https://drive.google.com/file/d/1zgm4gE715FqY75SGHcWSSLfLREOJI2zY/preview'
                },
                {
                    title: 'Firefox Support CRUD',
                    desc: 'IT support ticket management app with user authentication and real-time database sync in Firebase.',
                    tags: ['React', 'Firebase', 'TypeScript'],
                    img: 'https://placehold.co/600x360/161215/38bdf8?text=Firefox+Support+CRUD',
                    link: 'https://github.com/NickoValenz/login-nico-react',
                    github: 'https://github.com/NickoValenz/login-nico-react',
                    video: 'https://www.youtube.com/embed/k9tx95Mj7lg'
                },
                {
                    title: 'Task Management Tool',
                    desc: 'Kanban-style board for organizing tasks and tracking project workflows.',
                    tags: ['React', 'TypeScript', 'Firebase', 'Node.js'],
                    img: 'https://placehold.co/600x360/161215/a855f7?text=Task+Manager',
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null
                }
            ] as ProjectItem[]
        },
        contact: {
            tag: 'CONTACT',
            title: "Let's",
            titleHighlight: 'talk.',
            subtitle: 'Have a job opportunity or project in mind? Reach out directly via WhatsApp or email.',
            emailLabel: 'Email',
            phoneLabel: 'Phone',
            whatsappLabel: 'WhatsApp',
            locationLabel: 'Location',
            locationValue: 'Atacama, Chile',
            formTitle: 'Direct WhatsApp Message',
            nameLabel: 'Name',
            namePlaceholder: 'Your name',
            emailInputLabel: 'Email (Optional)',
            emailPlaceholder: 'you@example.com',
            messageLabel: 'Message',
            messagePlaceholder: 'How can I help you?',
            submitBtn: 'Send via WhatsApp',
            whatsappGreeting: "Hi Nico! I'm"
        },
        footer: {
            builtWith: 'Built with React & TypeScript.',
            rights: 'All rights reserved.'
        }
    }
};

interface LanguageContextType {
    lang: Language;
    toggleLang: () => void;
    setLang: (lang: Language) => void;
    t: typeof translations.es;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLangState] = useState<Language>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('portfolio-lang');
            if (saved === 'es' || saved === 'en') {
                return saved;
            }
        }
        return 'es';
    });

    useEffect(() => {
        document.documentElement.lang = lang;
        localStorage.setItem('portfolio-lang', lang);
    }, [lang]);

    const toggleLang = () => {
        setLangState((prev) => (prev === 'es' ? 'en' : 'es'));
    };

    const setLang = (newLang: Language) => {
        setLangState(newLang);
    };

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, setLang, t: translations[lang] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
