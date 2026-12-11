import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
          <Navbar onOpenResumePreview={() => setResumeOpen(true)} />
          <main>
            <Hero onOpenResumePreview={() => setResumeOpen(true)} />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Contact />
          </main>
          <Footer />
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
};

export default App;
