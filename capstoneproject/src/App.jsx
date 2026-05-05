import { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PlanetSection from './components/PlanetSection';
import VideoSection from './components/VideoSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './styles/main.css'

function App() {
  const planetRef = useRef(null);
  const formRef = useRef(null);

  const scrollToPlanets = () => {
    planetRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToForm = () => {
    formRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar scrollToPlanets={scrollToPlanets} scrollToForm={scrollToForm} />
      <Hero />
      <PlanetSection ref={planetRef} />
      <VideoSection />
      <ContactForm ref={formRef} />
      <Footer /> 
    </>
  );
}

export default App;
