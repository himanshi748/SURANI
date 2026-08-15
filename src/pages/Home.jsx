import { Link } from 'react-router-dom';
import { Cpu, FileCode, Layers, UserCheck, HardDrive, Building2, Lightbulb, Target, Users, ShieldCheck } from 'lucide-react';

const ServiceCard = ({ IconComponent, iconColor, bgColor, title, description, linkPath }) => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-lg transition-all flex flex-col h-full">
    {/* Icon aur Title ko proper side-by-side aur wrapping ke sath set kiya hai */}
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-11 h-11 ${bgColor} ${iconColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
        <IconComponent className="w-5 h-5" strokeWidth={1.5} />
      </div>
      <h3 className="font-bold text-base md:text-lg text-[#0a1128] leading-snug flex-1">{title}</h3>
    </div>
    
    <p className="text-gray-600 text-sm mb-6 flex-grow leading-relaxed">{description}</p>
    
    <Link to={linkPath} className="text-blue-600 font-semibold text-sm flex items-center gap-2 hover:text-blue-800 transition-colors mt-auto">
      Learn More <i className="fa-solid fa-arrow-right text-xs"></i>
    </Link>
  </div>
);

export default function Home() {
  const serviceData = [
    { IconComponent: Cpu, iconColor: "text-blue-600", bgColor: "bg-blue-50", title: "Intelligent Automation", description: "Automate repetitive tasks and streamline operations with smart bots.", linkPath: "/services" },
    { IconComponent: FileCode, iconColor: "text-emerald-500", bgColor: "bg-emerald-50", title: "Software Development", description: "Build robust, scalable and custom solutions tailored to your needs.", linkPath: "/services" },
    { IconComponent: Layers, iconColor: "text-purple-500", bgColor: "bg-purple-50", title: "Application Support", description: "Ensure business continuity with reliable application support and maintenance.", linkPath: "/services" },
    { IconComponent: UserCheck, iconColor: "text-orange-500", bgColor: "bg-orange-50", title: "Professional Services", description: "Domain expertise and consulting to solve complex business challenges.", linkPath: "/services" },
    { IconComponent: HardDrive, iconColor: "text-teal-500", bgColor: "bg-teal-50", title: "Infrastructure Services", description: "Manage and optimize your infrastructure for security, performance and uptime.", linkPath: "/services" },
    { IconComponent: Building2, iconColor: "text-pink-500", bgColor: "bg-pink-50", title: "Business Process Services", description: "Improve efficiency and reduce costs with structured process support.", linkPath: "/services" },
  ];
  return (
    <div className="w-full bg-white font-sans overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <div className="bg-[#020617] text-white relative overflow-hidden pt-2 pb-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(15,23,42,0.9),rgba(2,6,23,1))] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e3a8a0a_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a0a_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>

        <div className="container mx-auto px-6 grid xl:grid-cols-2 gap-8 items-center relative z-10">
          
          <div className="max-w-2xl pt-2">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-2">SURANI</h1>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              <span className="text-[#38bdf8]">Where Possibilities</span> <span className="text-[#c084fc]">Flow.</span>
            </h2>
            <h3 className="text-xl md:text-3xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Discover. Create. Evolve.
            </h3>
            <p className="text-gray-300 text-sm md:text-base mb-6 leading-relaxed max-w-xl">
              We help businesses discover opportunities, build intelligent solutions and evolve with technology that drives growth and lasting impact.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="flex items-start gap-2">
                <Lightbulb className="text-cyan-400 w-5 h-5 mt-1" strokeWidth={1.5} />
                <span className="text-xs text-gray-300 leading-tight">Future-Ready<br/>Solutions</span>
              </div>
              <div className="flex items-start gap-2">
                <Target className="text-cyan-400 w-5 h-5 mt-1" strokeWidth={1.5} />
                <span className="text-xs text-gray-300 leading-tight">Technology<br/>Excellence</span>
              </div>
              <div className="flex items-start gap-2">
                <Users className="text-cyan-400 w-5 h-5 mt-1" strokeWidth={1.5} />
                <span className="text-xs text-gray-300 leading-tight">People<br/>First</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="text-cyan-400 w-5 h-5 mt-1" strokeWidth={1.5} />
                <span className="text-xs text-gray-300 leading-tight">Secure &<br/>Reliable</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="bg-[#1d4ed8] hover:bg-blue-600 px-8 py-3 rounded-md font-medium transition flex justify-center items-center gap-2 text-sm shadow-[0_0_20px_rgba(29,78,216,0.4)]">
                Book Free Consultation <i className="fa-solid fa-arrow-right"></i>
              </Link>
              <Link to="#services" className="border border-gray-500 hover:border-gray-300 px-8 py-3 rounded-md font-medium transition flex justify-center items-center gap-2 text-sm">
                Explore Solutions <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          
          {/* RIGHT GRAPHIC SIDE */}
          <div className="relative w-full h-[520px] max-w-[680px] mx-auto hidden xl:block z-20">
            <div className="absolute top-[260px] left-[340px] -translate-x-1/2 -translate-y-1/2 w-48 h-48 flex justify-center items-center z-20">
              <div className="absolute inset-0 bg-blue-600 rounded-full blur-[70px] opacity-70 animate-pulse"></div>
              <div className="absolute inset-0 rounded-full border-2 border-blue-500/40 border-t-blue-400 animate-[spin_18s_linear_infinite] shadow-[0_0_15px_rgba(59,130,246,0.3)]"></div>
              <div className="absolute inset-3 rounded-full border-2 border-cyan-500/40 border-b-cyan-300 animate-[spin_12s_linear_infinite_reverse] shadow-[0_0_15px_rgba(6,182,212,0.3)]"></div>
              <div className="absolute inset-6 rounded-full border border-purple-500/40 border-l-purple-400 animate-[spin_15s_linear_infinite] shadow-[0_0_15px_rgba(168,85,247,0.3)]"></div>
              <div className="absolute inset-9 rounded-full border-2 border-blue-400/60 border-r-indigo-400 animate-[spin_8s_linear_infinite_reverse] shadow-[0_0_20px_rgba(96,165,250,0.5)]"></div>
              
              <div 
                className="relative w-28 h-28 rounded-full border-2 border-blue-400 flex justify-center items-center p-2.5 overflow-hidden z-10"
                style={{ backgroundColor: '#000000', backgroundImage: 'none', boxShadow: '0 0 20px rgba(0,0,0,1)' }}
              >
                 <img src="/logo.png" alt="Surani" className="w-[125%] h-[125%] max-w-none object-contain drop-shadow-[0_0_15px_rgba(255,255,255,1)] brightness-125 relative z-20" />
              </div>
            </div>
            
            <div className="absolute top-[80px] left-[-20px] w-[190px] z-20">
               <Link to="/solutions/automation" className="block bg-[#040815]/95 border border-blue-900/90 hover:border-blue-500 p-3 rounded-xl shadow-xl transition-all backdrop-blur-md">
                 <div className="flex gap-2.5 items-start">
                   <div className="mt-0.5"><Cpu className="w-4 h-4 text-purple-400" strokeWidth={1.5} /></div>
                   <div><strong className="block text-xs text-white mb-0.5">Automation</strong><p className="text-gray-400 text-[10px] leading-tight">Intelligent automation to streamline and optimize operations.</p></div>
                 </div>
               </Link>
            </div>
            
            <div className="absolute top-[80px] right-[-20px] w-[190px] z-20">
               <Link to="/services" className="block bg-[#040815]/95 border border-blue-900/90 hover:border-blue-500 p-3 rounded-xl shadow-xl transition-all backdrop-blur-md">
                 <div className="flex gap-2.5 items-start">
                   <div className="mt-0.5"><Layers className="w-4 h-4 text-green-400" strokeWidth={1.5} /></div>
                   <div><strong className="block text-xs text-white mb-0.5">Digital Transformation</strong><p className="text-gray-400 text-[10px] leading-tight">End-to-end solutions driving inovation and change.</p></div>
                 </div>
               </Link>
            </div>

            <div className="absolute top-[260px] left-[-20px] w-[190px] z-20">
               <Link to="/solutions/software" className="block bg-[#040815]/95 border border-blue-900/90 hover:border-blue-500 p-3 rounded-xl shadow-xl transition-all backdrop-blur-md">
                 <div className="flex gap-2.5 items-start">
                   <div className="mt-0.5"><FileCode className="w-4 h-4 text-cyan-400" strokeWidth={1.5} /></div>
                   <div><strong className="block text-xs text-white mb-0.5">Technology Dev</strong><p className="text-gray-400 text-[10px] leading-tight">Custom software built for scale and performance.</p></div>
                 </div>
               </Link>
            </div>
            
            <div className="absolute top-[260px] right-[-90px] w-[190px] z-20">
               <Link to="/services" className="block bg-[#040815]/95 border border-blue-900/90 hover:border-blue-500 p-3 rounded-xl shadow-xl transition-all backdrop-blur-md">
                 <div className="flex gap-2.5 items-start">
                   <div className="mt-0.5"><Building2 className="w-4 h-4 text-pink-400" strokeWidth={1.5} /></div>
                   <div><strong className="block text-xs text-white mb-0.5">Knowledge Solutions</strong><p className="text-gray-400 text-[10px] leading-tight">Data-driven insights and knowledge solutions for smarter decisions.</p></div>
                 </div>
               </Link>
            </div>
            
            <div className="absolute top-[430px] left-[340px] -translate-x-1/2 w-[210px] z-20">
               <Link to="/services" className="block bg-[#040815]/95 border border-blue-900/90 hover:border-blue-500 p-3 rounded-xl shadow-xl transition-all backdrop-blur-md">
                 <div className="flex gap-2.5 items-start">
                   <div className="mt-0.5"><UserCheck className="w-4 h-4 text-blue-400" strokeWidth={1.5} /></div>
                   <div><strong className="block text-xs text-white mb-0.5">Business Operations</strong><p className="text-gray-400 text-[10px] leading-tight">Process management and operational support for efficiency and growth.</p></div>
                 </div>
               </Link>
            </div>

          </div>

          <div className="xl:hidden w-full flex flex-col gap-4 mt-8 z-20">
             <div className="bg-[#050b1a]/90 border border-blue-900 p-4 rounded-xl flex gap-4 items-center">
                 <Cpu className="w-5 h-5 text-purple-400" strokeWidth={1.5} />
                 <div><strong className="block text-sm text-white">Automation</strong></div>
             </div>
             <div className="bg-[#050b1a]/90 border border-blue-900 p-4 rounded-xl flex gap-4 items-center">
                 <FileCode className="w-5 h-5 text-cyan-400" strokeWidth={1.5} />
                 <div><strong className="block text-sm text-white">Technology Development</strong></div>
             </div>
             <div className="bg-[#050b1a]/90 border border-blue-900 p-4 rounded-xl flex gap-4 items-center">
                 <Layers className="w-5 h-5 text-green-400" strokeWidth={1.5} />
                 <div><strong className="block text-sm text-white">Digital Transformation</strong></div>
             </div>
          </div>

        </div>
      </div>

      {/* 2. SERVICES SECTION */}
      <div id="services" className="py-12 bg-[#f8fafc] scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h4 className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2">Our Services</h4>
            <h2 className="text-3xl font-bold text-[#0f172a]">End-to-end Solutions for Your Business</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceData.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </div>

      {/* 3. WHY SURANI & TECHNOLOGIES SECTION */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8">
            
            {/* Why Surani Box */}
            <div className="bg-white p-8 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col justify-between">
              <h2 className="text-2xl font-bold text-[#0f172a] mb-8">Why Surani?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="fa-regular fa-paper-plane text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 mb-1">Adaptable Approach</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">We adapt to your goals and build solutions that fit your business.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="fa-regular fa-lightbulb text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 mb-1">Innovation-Driven</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">We explore new ideas and leverage technology to create impact.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="fa-regular fa-user text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 mb-1">People & Partnership</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">We work closely with your team to deliver meaningful outcomes.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 mb-1">Quality & Reliability</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">We follow best practices to ensure secure, reliable and robust solutions.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technologies We Use Box */}
            <div className="bg-white p-8 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col justify-between">
              <h2 className="text-2xl font-bold text-[#0f172a] mb-8">Technologies We Use</h2>
              <div className="grid grid-cols-4 gap-6 items-center my-auto">
                <div className="flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer">
                  <i className="fa-brands fa-python text-4xl text-[#3776AB]"></i>
                  <span className="text-[10px] font-bold text-gray-800">Python</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer">
                  <i className="fa-solid fa-robot text-4xl text-indigo-500"></i>
                  <span className="text-[10px] font-bold text-gray-800">Robocorp</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer">
                  <i className="fa-solid fa-square-poll-vertical text-4xl text-orange-500"></i>
                  <span className="text-[10px] font-bold text-gray-800">UiPath</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer">
                  <i className="fa-solid fa-bolt text-4xl text-blue-600"></i>
                  <span className="text-[10px] font-bold text-gray-800">Power Auto</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer">
                  <i className="fa-solid fa-microchip text-4xl text-emerald-600"></i>
                  <span className="text-[10px] font-bold text-gray-800">OpenAI</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer">
                  <i className="fa-solid fa-cloud text-4xl text-sky-500"></i>
                  <span className="text-[10px] font-bold text-gray-800">Azure</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer">
                  <i className="fa-brands fa-docker text-4xl text-blue-500"></i>
                  <span className="text-[10px] font-bold text-gray-800">Docker</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer">
                  <i className="fa-brands fa-aws text-4xl text-amber-500"></i>
                  <span className="text-[10px] font-bold text-gray-800">AWS</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 4. BLUE CTA BANNER & SINGLE UNIFIED DARK FOOTER */}
      {/* 4. PREMIUM CTA BANNER (No Footer here) */}
      <div className="bg-[#0b1b4a] py-9 text-white border-y border-blue-900/40 shadow-2xl">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Ready to Transform Your Business?</h2>
            <p className="text-blue-200 text-sm">Let's discuss how AI and Automation can drive real results for you.</p>
          </div>
          <Link to="/contact" className="bg-[#1d4ed8] hover:bg-blue-600 px-8 py-3.5 rounded-md font-medium transition flex items-center gap-2 text-sm whitespace-nowrap shadow-[0_0_20px_rgba(29,78,216,0.5)]">
            Book Free Consultation <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>


    </div>
  );
}