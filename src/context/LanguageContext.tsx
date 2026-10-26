/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'es' | 'en';

export interface ProjectItem {
    title: string;
    desc: string;
    tags: string[];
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
            name: 'Nicolás Valenzuela Campusano',
            role: 'Ingeniero en Informática',
            subtitle: 'Desarrollo aplicaciones web con React, TypeScript, Python y Firebase, trabajando principalmente dentro de la suite y ecosistema de Google Cloud Platform (GCP). Cuento además con experiencia práctica en sistemas Linux, hardware e inglés nivel C2 Proficient.',
            ctaProjects: 'Proyectos',
            ctaCerts: 'Certificaciones',
            ctaCv: 'Descargar CV'
        },
        about: {
            title: 'Sobre Mí',
            description: 'Ingeniero en Informática titulado de INACAP (Copiapó, Atacama). Me enfoco en desarrollar software funcional, claro y mantenible, apoyándome en el ecosistema de Google Cloud Platform y Firebase, gestión con Kanban e inglés certificado nivel C2.',
            internship: {
                badge: 'Práctica Profesional',
                role: 'Ingeniero en Informática',
                org: 'Ilustre Municipalidad de Tierra Amarilla',
                location: 'Atacama, Chile',
                resultBadge: 'Muy Bien Evaluado',
                summary: 'Mi función principal fue mejorar y actualizar el sistema de inventario tecnológico municipal (computadores, laptops, monitores, impresoras, entre otros) mediante la creación de una aplicación web interna de inventario, basada en datos recopilados presencialmente y en el momento por mí.'
            },
            cards: {
                devTitle: 'Desarrollo Web & Cloud',
                devDesc: 'Aplicaciones web con React, TypeScript, Python y Django, trabajando con mayor comodidad en Firebase y la suite de Google Cloud Platform (GCP), además de Supabase.',
                sysTitle: 'Linux & Hardware',
                sysDesc: 'Manejo de sistemas Linux, diagnóstico de equipos y conocimiento técnico en arquitectura de hardware y tarjetas gráficas (GPUs).',
                eduTitle: 'Formación · INACAP',
                eduDesc: 'Ingeniería en Informática con especializaciones en Desarrollo Full Stack, Diseño Ágil de Sistemas, Bases de Datos y Soporte Computacional.'
            },
            downloadCv: 'Ver Currículum Completo (PDF)'
        },
        stack: {
            title: 'Stack Tecnológico',
            subtitle: 'Tecnologías con las que trabajo habitualmente, con preferencia por Firebase y Google Cloud Platform.',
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
            title: 'Certificaciones',
            subtitle: 'Credenciales oficiales verificables en línea.',
            verifyBtn: 'Ver credencial',
            items: [
                {
                    id: 'efset-c2',
                    title: 'Inglés C2 Proficient (78/100)',
                    issuer: 'EF Standard English Test (EF SET)',
                    description: 'Dominio C2 Proficient según el marco MCER (CEFR), evaluado en lectura, comprensión auditiva, escritura y expresión oral.',
                    url: 'https://cert.efset.org/en/bedqqs'
                },
                {
                    id: 'python-essentials-2',
                    title: 'Python Essentials 2',
                    issuer: 'Cisco Networking Academy · Credly',
                    description: 'Programación en Python orientada a objetos, módulos, paquetes, manejo de excepciones y estructuras de datos.',
                    url: 'https://www.credly.com/badges/8fc930f4-6599-44fc-bd05-f48bb4f4516d/linked_in_profile'
                },
                {
                    id: 'openai-leadership',
                    title: 'AI Leadership',
                    issuer: 'OpenAI Academy',
                    description: 'Estrategia e implementación práctica de herramientas de Inteligencia Artificial en flujos de trabajo técnicos.',
                    url: 'https://oaiacademy.credential.net/c9780ec6-c74e-4b14-ad2c-f80ce00e7ce9#acc.PNRTLbiX'
                },
                {
                    id: 'openai-foundations',
                    title: 'AI Foundations',
                    issuer: 'OpenAI Academy',
                    description: 'Fundamentos técnicos de modelos de lenguaje (LLMs), ingeniería de prompts e IA generativa.',
                    url: 'https://academy.openai.com/home/certificate/1v5z2nhgg8'
                }
            ]
        },
        projects: {
            title: 'Proyectos',
            subtitle: 'Desarrollos actuales en progreso y proyectos realizados.',
            viewCode: 'Repositorio',
            viewDemo: 'Ver Demo',
            inProgressBadge: 'En progreso',
            modalTitle: 'Demo del Proyecto',
            items: [
                {
                    title: 'AMD BC-250 Modding Hub',
                    desc: 'Aplicación web enfocada en la placa AMD BC-250 para documentar cómo hacerle modding tanto en hardware (refrigeración, energía y adaptaciones físicas) como en software (BIOS, drivers en Linux y optimización).',
                    tags: ['React', 'TypeScript', 'Firebase', 'Hardware', 'Linux'],
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null,
                    inProgress: true
                },
                {
                    title: 'Suite de Herramientas Digitales para Chile',
                    desc: 'Aplicación web que reúne herramientas útiles y gratuitas para el chileno promedio (calculadora de finiquito, rutificador, calculadora de presupuestos para asados, etc.), diseñada con acceso libre y sostenibilidad mediante publicidad.',
                    tags: ['React', 'TypeScript', 'Firebase'],
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null,
                    inProgress: true
                },
                {
                    title: 'Administrador de Estacionamiento en Django',
                    desc: 'Sistema CRUD para reserva de estacionamientos, control de usuarios y gestión de plazas disponibles.',
                    tags: ['Python', 'Django', 'Bootstrap', 'MySQL'],
                    link: 'https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento',
                    github: 'https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento',
                    video: 'https://www.youtube.com/embed/j_1Sy5Jgp7E'
                },
                {
                    title: 'Timbre IoT Arduino',
                    desc: 'Aplicación móvil en Android conectada vía Bluetooth a Arduino para control y monitoreo de timbre.',
                    tags: ['Android', 'Kotlin', 'Arduino', 'IoT', 'Bluetooth'],
                    link: 'https://github.com/Dedliiih/timbre-app',
                    github: 'https://github.com/Dedliiih/timbre-app',
                    video: 'https://drive.google.com/file/d/1zgm4gE715FqY75SGHcWSSLfLREOJI2zY/preview'
                },
                {
                    title: 'Firefox Support CRUD',
                    desc: 'Sistema de tickets de soporte con autenticación de usuarios y sincronización de datos en Firebase.',
                    tags: ['React', 'Firebase', 'TypeScript'],
                    link: 'https://github.com/NickoValenz/login-nico-react',
                    github: 'https://github.com/NickoValenz/login-nico-react',
                    video: 'https://www.youtube.com/embed/k9tx95Mj7lg'
                },
                {
                    title: 'Task Management Tool',
                    desc: 'Tablero tipo Kanban para organización de tareas y seguimiento de proyectos.',
                    tags: ['React', 'TypeScript', 'Firebase', 'Node.js'],
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null
                }
            ] as ProjectItem[]
        },
        contact: {
            title: 'Contacto',
            subtitle: 'Puedes escribirme directamente por correo electrónico o WhatsApp.',
            emailLabel: 'Correo',
            phoneLabel: 'Teléfono',
            whatsappLabel: 'WhatsApp',
            locationLabel: 'Ubicación',
            locationValue: 'Atacama, Chile',
            formTitle: 'Enviar mensaje por WhatsApp',
            nameLabel: 'Nombre',
            namePlaceholder: 'Tu nombre',
            emailInputLabel: 'Correo (opcional)',
            emailPlaceholder: 'correo@ejemplo.com',
            messageLabel: 'Mensaje',
            messagePlaceholder: 'Escribe tu mensaje...',
            submitBtn: 'Enviar a WhatsApp',
            whatsappGreeting: 'Hola Nico, soy'
        },
        footer: {
            rights: 'Nicolás Valenzuela Campusano'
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
            name: 'Nicolás Valenzuela Campusano',
            role: 'Computer Engineer',
            subtitle: 'I build web applications with React, TypeScript, Python, and Firebase, working most comfortably across the Google Cloud Platform (GCP) suite and ecosystem. Experienced in Linux systems, computer hardware, and certified C2 Proficient in English.',
            ctaProjects: 'Projects',
            ctaCerts: 'Certifications',
            ctaCv: 'Download CV'
        },
        about: {
            title: 'About Me',
            description: 'Computer Engineer graduated from INACAP (Copiapó, Chile). I focus on building practical, well-structured, and maintainable software using the Google Cloud Platform and Firebase ecosystem, Kanban workflows, and C2 Proficient English.',
            internship: {
                badge: 'Professional Internship',
                role: 'Computer Engineer',
                org: 'Ilustre Municipalidad de Tierra Amarilla',
                location: 'Atacama, Chile',
                resultBadge: 'Highly Evaluated',
                summary: 'My primary role was improving and updating the municipal IT inventory system (desktops, laptops, monitors, printers, etc.) by developing an internal inventory web application based on on-site data collected in person and in real time by me.'
            },
            cards: {
                devTitle: 'Web & Cloud Development',
                devDesc: 'Full Stack web applications built with React, TypeScript, Python, and Django, feeling most comfortable in Firebase and Google Cloud Platform (GCP), along with Supabase.',
                sysTitle: 'Linux & Hardware',
                sysDesc: 'Hands-on experience with Linux environments, system diagnostics, and computer hardware & GPU architecture.',
                eduTitle: 'Education · INACAP',
                eduDesc: 'B.S. in Computer Engineering with specializations in Full Stack Development, Agile Systems Design, Databases, and IT Support.'
            },
            downloadCv: 'View Full Resume (PDF)'
        },
        stack: {
            title: 'Tech Stack',
            subtitle: 'Core tools and technologies I work with, with a preference for Firebase and Google Cloud Platform.',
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
            title: 'Certifications',
            subtitle: 'Official online-verifiable credentials.',
            verifyBtn: 'Verify credential',
            items: [
                {
                    id: 'efset-c2',
                    title: 'English C2 Proficient (78/100)',
                    issuer: 'EF Standard English Test (EF SET)',
                    description: 'CEFR C2 Proficient English level assessed across reading, listening, writing, and speaking.',
                    url: 'https://cert.efset.org/en/bedqqs'
                },
                {
                    id: 'python-essentials-2',
                    title: 'Python Essentials 2',
                    issuer: 'Cisco Networking Academy · Credly',
                    description: 'Object-Oriented Programming in Python, modules, packages, exception handling, and data structures.',
                    url: 'https://www.credly.com/badges/8fc930f4-6599-44fc-bd05-f48bb4f4516d/linked_in_profile'
                },
                {
                    id: 'openai-leadership',
                    title: 'AI Leadership',
                    issuer: 'OpenAI Academy',
                    description: 'Strategy and practical implementation of Artificial Intelligence tools across technical workflows.',
                    url: 'https://oaiacademy.credential.net/c9780ec6-c74e-4b14-ad2c-f80ce00e7ce9#acc.PNRTLbiX'
                },
                {
                    id: 'openai-foundations',
                    title: 'AI Foundations',
                    issuer: 'OpenAI Academy',
                    description: 'Technical foundations of Large Language Models (LLMs), prompt engineering, and generative AI.',
                    url: 'https://academy.openai.com/home/certificate/1v5z2nhgg8'
                }
            ]
        },
        projects: {
            title: 'Projects',
            subtitle: 'Current work-in-progress applications and completed projects.',
            viewCode: 'Repository',
            viewDemo: 'Watch Demo',
            inProgressBadge: 'In progress',
            modalTitle: 'Project Demo',
            items: [
                {
                    title: 'AMD BC-250 Modding Hub',
                    desc: 'Web application focused on the AMD BC-250 board, covering both hardware modding (cooling, power delivery, physical mods) and software modding (BIOS, Linux drivers, and tuning).',
                    tags: ['React', 'TypeScript', 'Firebase', 'Hardware', 'Linux'],
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null,
                    inProgress: true
                },
                {
                    title: 'Chilean Everyday Digital Tools Suite',
                    desc: 'Web suite offering free everyday utilities for Chilean users (severance calculator, RUT lookup, BBQ budget planner, etc.), designed to stay free and sustainable via ad revenue.',
                    tags: ['React', 'TypeScript', 'Firebase'],
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null,
                    inProgress: true
                },
                {
                    title: 'Django Parking Manager',
                    desc: 'CRUD web system for parking reservations, user management, and spot availability.',
                    tags: ['Python', 'Django', 'Bootstrap', 'MySQL'],
                    link: 'https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento',
                    github: 'https://github.com/NickoValenz/EVA4_Valenzuela_Perez/tree/main/estacionamiento',
                    video: 'https://www.youtube.com/embed/j_1Sy5Jgp7E'
                },
                {
                    title: 'Arduino IoT Smart Bell',
                    desc: 'Android mobile application connected via Bluetooth to an Arduino microcontroller for doorbell monitoring.',
                    tags: ['Android', 'Kotlin', 'Arduino', 'IoT', 'Bluetooth'],
                    link: 'https://github.com/Dedliiih/timbre-app',
                    github: 'https://github.com/Dedliiih/timbre-app',
                    video: 'https://drive.google.com/file/d/1zgm4gE715FqY75SGHcWSSLfLREOJI2zY/preview'
                },
                {
                    title: 'Firefox Support CRUD',
                    desc: 'Support ticket management system with user authentication and Firebase real-time database sync.',
                    tags: ['React', 'Firebase', 'TypeScript'],
                    link: 'https://github.com/NickoValenz/login-nico-react',
                    github: 'https://github.com/NickoValenz/login-nico-react',
                    video: 'https://www.youtube.com/embed/k9tx95Mj7lg'
                },
                {
                    title: 'Task Management Tool',
                    desc: 'Kanban board for organizing tasks and tracking project progress.',
                    tags: ['React', 'TypeScript', 'Firebase', 'Node.js'],
                    link: 'https://github.com/NickoValenz',
                    github: 'https://github.com/NickoValenz',
                    video: null
                }
            ] as ProjectItem[]
        },
        contact: {
            title: 'Contact',
            subtitle: 'Reach out directly via email or WhatsApp.',
            emailLabel: 'Email',
            phoneLabel: 'Phone',
            whatsappLabel: 'WhatsApp',
            locationLabel: 'Location',
            locationValue: 'Atacama, Chile',
            formTitle: 'Send WhatsApp Message',
            nameLabel: 'Name',
            namePlaceholder: 'Your name',
            emailInputLabel: 'Email (optional)',
            emailPlaceholder: 'you@example.com',
            messageLabel: 'Message',
            messagePlaceholder: 'Write your message...',
            submitBtn: 'Send via WhatsApp',
            whatsappGreeting: "Hi Nico, I'm"
        },
        footer: {
            rights: 'Nicolás Valenzuela Campusano'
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
