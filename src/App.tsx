import { LanguageProvider } from '@/context/LanguageContext';
import Header from '@/components/Header';
import WhatsAppButton from '@/components/WhatsAppButton';
import Chatbot from '@/components/Chatbot';
import Footer from '@/components/Footer';
import Hero from '@/sections/Hero';
import Features from '@/sections/Features';
import Rooms from '@/sections/Rooms';
import Terrace from '@/sections/Terrace';
import MeetingRoom from '@/sections/MeetingRoom';
import Location from '@/sections/Location';
import Gallery from '@/sections/Gallery';
import Testimonials from '@/sections/Testimonials';
import Contact from '@/sections/Contact';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <Features />
          <Rooms />
          <Terrace />
          <MeetingRoom />
          <Testimonials />
          <Location />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <Chatbot />
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  );
}

export default App;
