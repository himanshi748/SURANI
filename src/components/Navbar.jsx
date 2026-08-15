import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Link class with Underline Effect
  const navLinkClass = "relative hover:text-blue-400 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <nav className="container mx-auto px-6 py-4 relative z-50">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center h-12">
          <img src="/logo.png" alt="Surani Logo" className="h-full w-auto object-contain hover:scale-105 transition-transform"  /> 
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-sm font-medium text-white items-center">
          <Link to="/" className={navLinkClass}>Home</Link>
          <Link to="/services" className={navLinkClass}>Services</Link>
          
          <div className="relative group py-2">
            <button className={`${navLinkClass} flex items-center gap-1`}>
              Solutions <i className="fa-solid fa-chevron-down text-xs"></i>
            </button>
            <div className="absolute top-full left-0 mt-2 w-56 bg-[#0f172a] border border-blue-900/50 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col py-2">
              <Link to="/solutions/automation" className="px-4 py-2 hover:bg-blue-900/40 hover:text-blue-300 transition">Intelligent Automation</Link>
              <Link to="/solutions/software" className="px-4 py-2 hover:bg-blue-900/40 hover:text-blue-300 transition">Software Development</Link>
              <Link to="/solutions/cloud" className="px-4 py-2 hover:bg-blue-900/40 hover:text-blue-300 transition">Cloud Solutions</Link>
            </div>
          </div>

          <Link to="/about" className={navLinkClass}>About Us</Link>
          <Link to="/careers" className={navLinkClass}>Careers</Link>
          
          <div className="relative group py-2">
            <button className={`${navLinkClass} flex items-center gap-1`}>
              Resources <i className="fa-solid fa-chevron-down text-xs"></i>
            </button>
            <div className="absolute top-full left-0 mt-2 w-40 bg-[#0f172a] border border-blue-900/50 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col py-2">
              <Link to="/resources/blog" className="px-4 py-2 hover:bg-blue-900/40 hover:text-blue-300 transition">Blog</Link>
              <Link to="/resources/case-studies" className="px-4 py-2 hover:bg-blue-900/40 hover:text-blue-300 transition">Case Studies</Link>
            </div>
          </div>

          {/* Contact Us Button - Dark Blue & Matching Shape */}
          <Link 
            to="/contact" 
            className="bg-[#1e3a8a] border border-blue-700 hover:bg-[#1e40af] text-white px-6 py-2.5 rounded-md font-medium transition shadow-[0_4px_12px_rgba(30,58,138,0.3)] ml-4 flex items-center gap-2"
          >
            Contact Us <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white text-2xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#050b14] border-t border-gray-800 flex flex-col px-6 py-4 space-y-4 shadow-xl z-50">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-medium">Home</Link>
          <Link to="/services" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-medium">Services</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-medium">About Us</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-[#1e3a8a] text-center text-white px-6 py-3 rounded-md font-medium mt-4">Contact Us</Link>
        </div>
      )}
    </nav>
  );
}