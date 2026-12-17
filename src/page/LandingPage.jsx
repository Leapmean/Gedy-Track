import NavBar from '../component/layout/NavBar';
import Hero from '../component/landing/Hero';
import FeatureCard from '../component/landing/FeatureCard';
import Footer from '../component/layout/Footer';
import WorldActivity from '../component/landing/WorldActivity';
import About from '../component/landing/About';

export default function LandingPage(){
    return(
        <div className="bg-cream min-h-screen">
            <NavBar />
            <main className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:space-y-14 sm:px-6 sm:py-8">
            <Hero />
            <FeatureCard />
            <About />
            <WorldActivity />
            </main>

            <Footer />
        

        </div>
    )
}
