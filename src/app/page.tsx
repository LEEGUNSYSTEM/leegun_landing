import { Hero } from '@/components/sections/Hero';
import { HomeProducts } from '@/components/sections/HomeProducts';
import { HomeApplications } from '@/components/sections/HomeApplications';
import { HomeClients } from '@/components/sections/HomeClients';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeProducts />
      <HomeApplications />
      <HomeClients />
      <Contact />
    </>
  );
}
