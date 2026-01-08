import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setModalOpen } from './store/slices/uiSlice';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Partners from './components/sections/Partners';
import Services from './components/sections/Services';
import Projects from './components/sections/Projects';
import QHSE from './components/sections/QHSE';
import Quote from './components/sections/Quote';
import Jobs from './components/sections/Jobs';
import Sidebars from './components/layout/Sidebars';
import VideoModal from './components/common/VideoModal';
import { useScrollReveal } from './hooks/useScrollReveal';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { isModalOpen, showAllProjects } = useSelector((state) => state.ui);

  // Initialize scroll logic and reveal animations
  useScrollReveal(showAllProjects);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const toggleModal = () => {
    dispatch(setModalOpen(!isModalOpen));
  };

  return (
    <div className="App">
      <Header scrollToSection={scrollToSection} />

      <main>
        <Hero scrollToSection={scrollToSection} />
        <About toggleModal={toggleModal} />
        <Partners />
        <Services />
        <Projects />
        <QHSE />
        <Quote />
        <Jobs />
        <Sidebars scrollToSection={scrollToSection} />
      </main>

      <Footer scrollToSection={scrollToSection} />

      <VideoModal isOpen={isModalOpen} onClose={toggleModal} />
    </div>
  );
}

export default App;
