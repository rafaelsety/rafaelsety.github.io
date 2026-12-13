import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Background from './components/Background';
import Doodles from './components/Doodles';
import Contact from './components/Contact';

function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Background />
        <Doodles />
      </main>
      <Contact />
    </div>
  );
}

export default App;
