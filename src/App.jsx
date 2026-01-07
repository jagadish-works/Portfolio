import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';

function App() {
  return (
    <Layout>
      <Hero />
      <Education />
      <Skills />
      <Projects />
    </Layout>
  );
}

export default App;
