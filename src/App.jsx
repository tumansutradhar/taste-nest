import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/Herosection'
import AboutUs from './components/AboutUs'
import Features from './components/Features'

function App() {
  return (
    <div className='w-full min-h-screen bg-black'>
      <Navbar />
      <HeroSection />
      <AboutUs />
      <Features />
    </div>
  )
}

export default App
