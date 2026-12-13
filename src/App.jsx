import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Background from './components/Background';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';
import NetworkStatus from './components/NetworkStatus';

function App() {
  return (
    <div className="page-shell">
      <NetworkStatus />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Background />
      </main>
      <Contact />
      <BackToTop />
    </div>
  );
}

export default App;
