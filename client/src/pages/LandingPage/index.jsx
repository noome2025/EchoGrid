import Hero from './Hero';
import Features from './Features';
import CTA from './CTA';
import Footer from './Footer';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans">
            <Hero />
            <Features />
            <CTA />
            <Footer />
        </div>
    );
}
