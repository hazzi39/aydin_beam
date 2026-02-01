import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ContentPillars from '@/components/ContentPillars';
import Services from '@/components/Services';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <ContentPillars />
        <Services />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
