import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Curiosity from './components/Curiosity';
import Services from './components/Services';
import WhyMe from './components/WhyMe';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Cta from './components/Cta';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-grigio text-antracite font-sans selection:bg-cipria selection:text-antracite relative flex flex-col">
      {/* Social subtle background grid pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(var(--color-cipria)_1px,transparent_1px)] [background-size:20px_20px] opacity-60 pointer-events-none z-0"></div>

      <Navbar />
      
      <main className="relative z-10 flex-1 flex flex-col items-center w-full pb-20">
        <div className="w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-24 mt-24">
          <Hero />
          <About />
          <Curiosity />
          <Services />
          <WhyMe />
          <Process />
          <Portfolio />
          <Testimonials />
          <Cta />
          <Contact />
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
