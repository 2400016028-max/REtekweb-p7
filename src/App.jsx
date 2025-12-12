import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PillarsSection from './components/PillarsSection';
import JadwalSection from './components/JadwalSection';
import CardGallery from './components/CardGallery';
import TestimonialsSection from './components/TestimoniSection';
import FooterSection from './components/FooterSection';
function App() {

 return (
  <div>
   <Navbar/>
   <HeroSection/>
   <PillarsSection/>
   <JadwalSection/>
   <CardGallery/>
   <TestimonialsSection/>
   <FooterSection/>
  </div>
 )
}

export default App
