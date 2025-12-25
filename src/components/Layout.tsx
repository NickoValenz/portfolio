import type { ReactNode } from 'react';
import { NavBar } from './NavBar';
import { Footer } from './Footer';

interface LayoutProps {
    children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
    return (
        <>
            <NavBar />
            <main>
                {children}
            </main>
            <Footer />
        </>
    );
}
