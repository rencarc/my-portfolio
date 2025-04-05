import React from 'react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Education from './components/Education';
import Contact from './components/Contact';
import './index.css';  
import './web.css';    
import './app.css';    


function App() {
  return (
    <div className="bg-[#fefeee] text-black relative overflow-x-hidden">
      <Hero />
      <Skills />
      <Portfolio />
      <Education />
      <Contact />


    </div>
  );
}

export default App;