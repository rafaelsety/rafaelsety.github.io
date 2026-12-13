import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Contact from './components/Contact';

function App() {
  return (
    <div className="container app-ready">
      <Navbar />
      <main className="app-main">
        <Hero />
        <div className="section-fade">
          <About />
          <Work />
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;
