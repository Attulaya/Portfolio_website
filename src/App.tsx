import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Credentials } from './components/Credentials';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface text-on-surface flex flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Credentials onOpenResume={() => setResumeOpen(true)} />
          <Contact />
        </main>
        <Footer />
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
