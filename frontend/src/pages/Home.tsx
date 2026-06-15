import Hero from '../components/Hero';
import Features from '../components/Features';
import Classes from '../components/Classes';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Classes />
      <Pricing />
      <Testimonials />
      <Contact />
    </main>
  );
}
