import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Products } from '@/components/sections/Products';
import { Features } from '@/components/sections/Features';
import { Applications } from '@/components/sections/Applications';
import { Trust } from '@/components/sections/Trust';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Features />
        <Applications />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
