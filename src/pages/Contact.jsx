export default function Contact() {
  return (
    <div className="py-20 container mx-auto px-6 bg-[#050b14] text-white min-h-[75vh] flex justify-center items-center">
      {/* Container width thodi badha di hai (max-w-3xl) taaki inputs ache se fit aayein */}
      <div className="w-full max-w-3xl bg-[#0f172a] p-10 rounded-3xl shadow-2xl border border-gray-800 relative overflow-hidden">
        
        {/* Background glow effect */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-600 rounded-full mix-blend-screen filter blur-[80px] opacity-30"></div>

        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Contact Us</h2>
          <p className="text-gray-400 mb-8">Fill out your details below and our team will get back to you shortly.</p>
          
          {/* Formspree Form */}
          <form action="https://formspree.io/f/REPLACE_WITH_YOUR_ID" method="POST" className="space-y-6">
            
            {/* Row 1: First Name & Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">First Name *</label>
                <input type="text" name="firstName" required placeholder="John" className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition placeholder-gray-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Last Name *</label>
                <input type="text" name="lastName" required placeholder="Doe" className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition placeholder-gray-500" />
              </div>
            </div>
            
            {/* Row 2: Email & Phone Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email Address *</label>
                <input type="email" name="email" required placeholder="john@example.com" className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition placeholder-gray-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                <input type="tel" name="phone" placeholder="+91 98765 43210" className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition placeholder-gray-500" />
              </div>
            </div>

            {/* Row 3: Company Name & Interested Service */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Company Name</label>
                <input type="text" name="company" placeholder="Your Company Ltd." className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition placeholder-gray-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Interested In</label>
                <select name="service" className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition">
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Intelligent Automation">Intelligent Automation</option>
                  <option value="Software Development">Software Development</option>
                  <option value="Cloud Solutions">Cloud Solutions</option>
                  <option value="IT Consulting">IT Consulting</option>
                </select>
              </div>
            </div>

            {/* Row 4: Message Box */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Project Details / Message *</label>
              <textarea name="message" rows="4" required placeholder="Tell us a little bit about what you need..." className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition placeholder-gray-500"></textarea>
            </div>

            {/* Submit Button */}
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg transition duration-200 shadow-lg shadow-blue-600/20">
              Submit  <i className="fa-solid fa-paper-plane ml-2"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}