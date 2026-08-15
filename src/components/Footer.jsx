import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-white/10 text-gray-400 py-3">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <p>© 2026 Surani Technologies. All rights reserved.</p>
        
        <div className="flex items-center gap-6 font-medium text-gray-300">
          <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
          <span className="text-gray-600">|</span>
          <Link to="/terms" className="hover:text-white transition-colors">Privacy Policy</Link>
          <span className="text-gray-600">|</span>
          <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
        </div>

        <div className="flex items-center gap-3 text-base">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center hover:bg-white/10 text-white transition-all shadow-sm">
            <i className="fa-brands fa-linkedin-in text-[10px]"></i>
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center hover:bg-white/10 text-white transition-all shadow-sm">
            <i className="fa-brands fa-x-twitter text-[10px]"></i>
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center hover:bg-white/10 text-white transition-all shadow-sm">
            <i className="fa-brands fa-youtube text-[10px]"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}