import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import FullScreenPromoOverlay from './components/FullScreenPromoOverlay';
import Home from './pages/Home';
import ContactPage from './pages/ContactPage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import FinancingPage from './pages/FinancingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import ShopFurniturePage from './pages/ShopFurniturePage';
import NotFoundPage from './pages/NotFoundPage';
import { initGoogleAds, attachClickTracking } from './lib/googleAds';

function App() {
    useEffect(() => {
        initGoogleAds();
        return attachClickTracking();
    }, []);

    return (
        <>
        <FullScreenPromoOverlay />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/shop-furniture" element={<ShopFurniturePage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/financing" element={<FinancingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            {/* Old address Google still crawls */}
            <Route path="/about" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<NotFoundPage />} />
            {/* Add more routes here as they are created */}
        </Routes>
        </>
    )
}

export default App
