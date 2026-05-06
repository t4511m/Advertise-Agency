import { Navbar } from '@/components/Navbar';
import { Ticker } from '@/components/Ticker';
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { Products } from '@/components/Products';
import { Marquee } from '@/components/Marquee';
import { Locations } from '@/components/Locations';
import { Capabilities } from '@/components/Capabilities';
import { Testimonials } from '@/components/Testimonials';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { WAButton } from '@/components/WAButton';

export default function Page() {
  return (
    <main style={{ paddingTop: 'var(--nav-h)' }}>
      <Navbar />
      <Ticker />
      <Hero />
      <Stats />
      <Products />
      <Marquee />
      <Locations />
      <Capabilities />
      <Testimonials />
      <CTA />
      <Footer />
      <WAButton />
    </main>
  );
}
