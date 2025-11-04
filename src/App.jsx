import { motion } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import SkillsNew from './components/SkillsNew'
import Projects from './components/Projects'
import Experience from './components/Experience'
//import Contact from './components/Contact'
import ContactInfo from './components/ContactInfo'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

import './App.css'

function App() {
  return (
    <div className="relative z-0 bg-primary min-h-screen">
      <Navbar />
      <section id="hero" className="min-h-screen">
        <Hero />
      </section>
      <section id="about" className="min-h-screen">
        <About />
      </section>
      <section id="skills" className="min-h-screen mb-20 md:mb-32">
        <SkillsNew />
      </section>
      <section id="projects" className="min-h-screen">
        <Projects />
      </section>
      <section id="experience" className="min-h-screen mb-20 md:mb-32">
        <Experience />
        </section>
      {/* 
      <section id="contact" className="min-h-screen">
        <Contact /> 
        </secction>*/}

        <section id="contact" className="min-h-screen">
          <ContactInfo />
          
      </section>
      <Footer />
    </div>
  )
}

export default App