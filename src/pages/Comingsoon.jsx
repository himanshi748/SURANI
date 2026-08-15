import { Link } from 'react-router-dom';

export default function ComingSoon({ title }) {
  return (
    <div className="relative min-h-[75vh] flex flex-col items-center justify-center overflow-hidden bg-[#030614]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2e1a47] via-[#030614] to-black z-0"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 text-center px-6">
        <div className="mb-6 inline-block">
          <i className="fa-solid fa-rocket text-5xl text-blue-400 animate-bounce"></i>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white tracking-wider drop-shadow-lg">{title}</h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          Coming Soon
        </h2>
        <p className="text-gray-300 max-w-md mx-auto mb-10 text-lg">
          We are exploring the galaxy to bring you this page. Stay tuned for something amazing!
        </p>
        <Link to="/" className="inline-flex bg-blue-600/20 border border-blue-500/50 hover:bg-blue-600 px-8 py-3 rounded-full font-medium transition-all duration-300 items-center gap-2 text-blue-100 hover:text-white backdrop-blur-sm">
          <i className="fa-solid fa-arrow-left"></i> Back to Earth (Home)
        </Link>
      </div>
    </div>
  );
}