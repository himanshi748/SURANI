import { Link } from 'react-router-dom';

const allServices = [
  { title: "Intelligent Automation", icon: "fa-solid fa-robot", desc: "Hum automate karte hain boring aur repetitive tasks ko taaki aapka team focus kar sake growth par.", features: ["Smart Bot Development", "Process Mining", "Workflow Integration"] },
  { title: "Software Development", desc: "Robust aur scalable solutions jo aapke business ki zarooraton ko pura karte hain.", features: ["Custom Web Apps", "Enterprise Solutions", "Mobile App Dev"] },
  { title: "Application Support", desc: "Hum ensure karte hain ki aapka software bina kisi rukawat ke 24/7 chale.", features: ["Bug Fixing", "Security Patches", "Performance Tuning"] },
  { title: "Professional Services", desc: "Domain expertise ke sath hum dete hain expert consulting.", features: ["Strategy Planning", "Digital Roadmap", "Team Augmentation"] },
  { title: "Infrastructure Services", desc: "Secure, fast aur reliable infrastructure setup.", features: ["Cloud Migration", "Server Management", "Disaster Recovery"] },
  { title: "Business Process Services", desc: "Efficiency badhane ke liye hum process support dete hain.", features: ["Cost Reduction", "Workflow Mapping", "Audit Services"] }
];

export default function ServicesDetail() {
  return (
    <div className="bg-[#f8fafc] min-h-screen py-20">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center text-[#0f172a] mb-12">Our Comprehensive Services</h1>
        <div className="grid md:grid-cols-2 gap-8">
          {allServices.map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl transition-all">
              <i className={`${s.icon} text-3xl text-blue-600 mb-4`}></i>
              <h2 className="text-2xl font-bold text-[#0f172a] mb-4">{s.title}</h2>
              <p className="text-gray-600 mb-6">{s.desc}</p>
              <h4 className="font-semibold text-gray-800 mb-2">Key Features:</h4>
              <ul className="list-disc list-inside text-sm text-gray-500 space-y-1">
                {s.features.map((f, idx) => <li key={idx}>{f}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link to="/contact" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700">Get a Free Consultation</Link>
        </div>
      </div>
    </div>
  );
}