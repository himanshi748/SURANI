import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Alag kiye hue Components aur Pages ko Import kar rahe hain
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';
import ComingSoon from './pages/ComingSoon';
import ServiceDetails from './pages/ServiceDetails';



export default function App() {
  return (
    <Router>
      <div className="font-sans antialiased bg-[#050b14] text-white min-h-screen flex flex-col">
        {/* Navbar hamesha upar rahega */}
        <Navbar />
        
        {/* Routes decide karenge ki konsa page khulega */}
        <div className="flex-grow flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Baaki sabhi pages par Coming Soon dikhega */}
            {/* <Route path="/services" element={<ComingSoon title="Our Services" />} /> */}
            <Route path="/services" element={<ServiceDetails />} />
            <Route path="/about" element={<ComingSoon title="About Us" />} />
            <Route path="/careers" element={<ComingSoon title="Careers" />} />
            <Route path="/solutions/automation" element={<ComingSoon title="Intelligent Automation" />} />
            <Route path="/solutions/software" element={<ComingSoon title="Software Development" />} />
            <Route path="/solutions/cloud" element={<ComingSoon title="Cloud Solutions" />} />
            <Route path="/resources/blog" element={<ComingSoon title="Our Blog" />} />
            <Route path="/resources/case-studies" element={<ComingSoon title="Case Studies" />} />
          </Routes>
        </div>

        {/* Footer hamesha niche rahega */}
        <Footer />
        
        {/* Floating WhatsApp Button */}
        <a href="#" className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white text-3xl shadow-lg hover:scale-110 transition z-50">
          <i className="fa-brands fa-whatsapp"></i>
        </a>
      </div>
    </Router>
  );
}