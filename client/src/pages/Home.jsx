import Hero from '../components/Hero';
import Story from '../components/Story';
import ServicesRail from '../components/ServicesRail';
import Calculators from '../components/Calculators';
import { Cta, Days, Faq, WhyUs } from '../components/HomeSections';

export default function Home() {
  return (
    <main>
      <Hero />
      <Days />
      <WhyUs />
      <ServicesRail />
      <Story />
      <Calculators />
      <Faq />
      <Cta />
    </main>
  );
}
