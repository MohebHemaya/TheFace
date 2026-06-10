import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import KeyAdvantages from '../components/KeyAdvantages';
import CustomerJourney from '../components/CustomerJourney';
import Activities from '../components/Activities';
import RobotWorkflow from '../components/RobotWorkflow';
import TechnologyDesign from '../components/TechnologyDesign';
import Productivity from '../components/Productivity';
import MarketingPower from '../components/MarketingPower';
import ChallengesFuture from '../components/ChallengesFuture';
import Contact from '../components/Contact';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  }, [location]);

  return (
    <main>
      <Hero />
      <About />
      <KeyAdvantages />
      <CustomerJourney />
      <Activities />
      <RobotWorkflow />
      <TechnologyDesign />
      <Productivity />
      <MarketingPower />
      <ChallengesFuture />
      <Contact />
    </main>
  );
}
