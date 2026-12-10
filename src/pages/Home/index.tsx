import { HeroCarousel } from '@/components/home/HeroCarousel';
import { AboutUs } from '@/components/home/AboutUs';
import { Collection } from '@/components/home/Collection';

export default function Home() {
  return (
    <main>
      <HeroCarousel />
      <AboutUs />
      <Collection />
    </main>
  );
}
