import Hero from '../components/Hero';
import Story from '../components/Story';
import ServicesRail from '../components/ServicesRail';
import Calculators from '../components/Calculators';
import { Cta, Faq, Partners, Process, Stats, WhyUs } from '../components/HomeSections';

export default function Home() {
  return (
    <main>
      <Hero />
      <Partners />
      <Stats />
      <Story />
      <ServicesRail />
      <Calculators />
      <WhyUs />
      <Process />
      <Faq />
      <Cta />
    </main>
  );
}
