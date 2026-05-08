import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Tech from './sections/Tech'
import Projects from './sections/Projects'
import Timeline from './sections/Timeline'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import Divider from './components/Divider'

export default function App() {
  return (
    <main className="bg-bg min-h-screen">
      <Navbar />
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Tech />
      <Divider />
      <Projects />
      <Divider />
      <Timeline />
      <Divider />
      <Contact />
      <Footer />
    </main>
  )
}
