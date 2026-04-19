import { Link } from 'react-router-dom';
import { FlaskConical, Send, MessageCircle, Camera, Play, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-all shadow-lg shadow-blue-500/20">
                <FlaskConical className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">Chem Activation</span>
            </Link>
            <p className="mb-8 leading-relaxed font-medium">
              Empowering students to excel in NEET and JEE exams through simplified, conceptual chemistry education. Join India's growing community of future doctors and engineers.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <MessageCircle size={20} />, url: "https://www.whatsapp.com/channel/0029VaATBWVG3R3sBKKJQA0W", color: "hover:bg-green-500" },
                { icon: <Send size={20} />, url: "https://t.me/TMucgVOJFR42Njc1", color: "hover:bg-blue-400" },
                { icon: <Camera size={20} />, url: "https://instagram.com/chem_activation?igsh=c3JneWM4b2pzdnVi&utm_source", color: "hover:bg-pink-500" },
                { icon: <Play size={20} />, url: "https://www.youtube.com/@chemactivation", color: "hover:bg-red-600" }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white transition-all ${social.color} transform hover:-translate-y-1`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Quick Links</h4>
            <ul className="space-y-4 font-bold">
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Home</Link></li>
              <li><Link to="/study" className="hover:text-blue-500 transition-colors">Study Materials</Link></li>
              <li><Link to="/results" className="hover:text-blue-500 transition-colors">Hall of Fame</Link></li>
              <li><Link to="/about" className="hover:text-blue-500 transition-colors">About Mentor</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Popular Chapters</h4>
            <ul className="space-y-4 font-bold">
              <li><Link to="/study" className="hover:text-blue-500 transition-colors text-sm">Organic Chemistry Basics</Link></li>
              <li><Link to="/study" className="hover:text-blue-500 transition-colors text-sm">Chemical Bonding</Link></li>
              <li><Link to="/study" className="hover:text-blue-500 transition-colors text-sm">Thermodynamics</Link></li>
              <li><Link to="/study" className="hover:text-blue-500 transition-colors text-sm">Periodic Table</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Get In Touch</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="text-blue-600 flex-shrink-0" size={20} />
                <span className="text-sm font-medium">New Delhi, India</span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-blue-600 flex-shrink-0" size={20} />
                <span className="text-sm font-medium">+91 (Inquire on WhatsApp)</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-blue-600 flex-shrink-0" size={20} />
                <span className="text-sm font-medium">chemactivation@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm font-bold">
            © {new Date().getFullYear()} Chem Activation. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
