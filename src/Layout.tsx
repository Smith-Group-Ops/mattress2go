import React from 'react';
import { useLocation } from 'react-router-dom';
import HeaderNav from './components/HeaderNav';
import Footer from './components/Footer';
import { SITE_NAME, DESCRIPTION } from './constants';
import CallButton from './components/CallButton';
import PromoPopup from './components/PromoPopup';

interface LayoutProps {
    title: string;
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ title, children }) => {
    const { pathname } = useLocation();
    // One address per page: this origin, no trailing slash (index.html must not set a canonical).
    const canonical = `https://mattress2gooutlet.com${pathname.replace(/(.)\/+$/, '$1')}`;

    React.useEffect(() => {
        document.title = `${title} - ${SITE_NAME}`;
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', DESCRIPTION);
        }
    }, [title]);

    return (
        <div className="flex flex-col min-h-screen">
            <link rel="canonical" href={canonical} />
            <HeaderNav />
            <main className="grow">
                {children}
            </main>
            <CallButton />
            <PromoPopup />
            <Footer />
        </div>
    );
};

export default Layout;
