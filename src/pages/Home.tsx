import { motion } from 'framer-motion';
import { ArrowRight, Play, BookOpen, Users, Award, Star, Zap, FlaskConical, Atom, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const ChemistryAnimation = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute"
        initial={{ 
          x: Math.random() * 100 + "%", 
          y: Math.random() * 100 + "%", 
          opacity: Math.random() * 0.3 + 0.1,
          scale: Math.random() * 0.5 + 0.5 
        }}
        animate={{ 
          y: ["-20%", "120%"],
          rotate: 360 
        }}
        transition={{ 
          duration: Math.random() * 20 + 10, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {i % 3 === 0 ? <FlaskConical size={Math.random() * 40 + 20} className="text-blue-500/20" /> : 
         i % 3 === 1 ? <Atom size={Math.random() * 40 + 20} className="text-indigo-500/20" /> :
         <Microscope size={Math.random() * 40 + 20} className="text-emerald-500/20" />}
      </motion.div>
    ))}
  </div>
);

const Home = () => {
  return (
    <div className="relative">
      <ChemistryAnimation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-bold text-sm mb-8 border border-blue-100"
          >
            <Zap size={16} />
            <span>4,000+ Successful Selections in NEET & JEE</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight"
          >
            Master <span className="text-blue-600">Chemistry</span> <br />
            For NEET & JEE
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Join India's most effective chemistry learning platform led by expert mentorship. 
            Simplify complex reactions, master equations, and secure your seat in top medical & engineering colleges.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link 
              to="/study" 
              className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 flex items-center gap-2 group"
            >
              Start Learning Now
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="https://www.youtube.com/@chemactivation" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all border-2 border-slate-200 flex items-center gap-2"
            >
              <Play className="text-red-600" />
              Watch Lectures
            </a>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-y border-slate-100 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-hidden">
          <p className="text-center text-slate-400 font-bold uppercase tracking-widest text-xs mb-8">Trusted by thousands across</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-black text-slate-800">YouTube Communities</div>
            <div className="text-2xl font-black text-slate-800">NEET Aspirants</div>
            <div className="text-2xl font-black text-slate-800">JEE Warriors</div>
            <div className="text-2xl font-black text-slate-800">Chemistry Enthusiasts</div>
          </div>
        </div>
      </section>

      {/* Why Chem Activation Section */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Why Choose Chem Activation?</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">We don't just teach chemistry; we activate your brain to think like a scientist.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen className="text-blue-600" />,
                title: "Crystal Clear Concepts",
                desc: "No more rote memorization. Understand the 'Why' and 'How' behind every chemical reaction."
              },
              {
                icon: <Users className="text-emerald-600" />,
                title: "Expert Mentorship",
                desc: "Learn from 10+ years of expertise. Direct guidance for the toughest JEE & NEET problems."
              },
              {
                icon: <Award className="text-orange-600" />,
                title: "Proven Results",
                desc: "Over 4000+ selections and counting. Join the league of top-ranking students."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Spotlight */}
      <section className="py-24 px-4 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-900 rounded-[3.5rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
              <ChemistryAnimation />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="p-12 md:p-20 relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 font-bold text-sm mb-8">
                  <Star size={16} fill="currentColor" />
                  <span>Meet Your Mentor</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
                  Learning Chemistry <br /> 
                  <span className="text-blue-500">The Right Way.</span>
                </h2>
                <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                  "My goal is to make every student fall in love with Chemistry. With 10+ years of experience and 4000+ selections, I know exactly what it takes to crack NEET and JEE."
                </p>
                <Link to="/about" className="inline-flex items-center gap-2 text-white font-black text-lg border-b-2 border-blue-500 pb-1 hover:text-blue-500 transition-colors">
                  Read My Story <ArrowRight size={20} />
                </Link>
              </div>
              <div className="relative h-[400px] lg:h-[700px]">
                <img 
                  src="https://storage.googleapis.com/test-prod-project-management-image-bucket/c5f89100-3490-4813-810a-d830155b791e" 
                  alt="Mentor" 
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-transparent lg:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent lg:hidden block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Banner */}
      <section className="py-24 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-blue-600 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl shadow-blue-500/40"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to clear your entrance exams?</h2>
              <p className="text-xl text-blue-100 mb-10 font-medium">Get access to comprehensive study materials and live sessions designed for success.</p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link to="/study" className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all">
                  Get Study Materials
                </Link>
                <Link to="/results" className="px-8 py-4 bg-blue-500 text-white border border-blue-400 rounded-2xl font-black text-lg hover:bg-blue-400 transition-all">
                  View Success Stories
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {[
                { label: "Selections", value: "4000+" },
                { label: "Live Classes", value: "500+" },
                { label: "Subscribers", value: "50k+" },
                { label: "Trust Score", value: "4.9/5" }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-[2rem] text-center w-36 sm:w-44">
                  <div className="text-3xl font-black mb-1">{stat.value}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-blue-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials or Quotes */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Voice of Our Achievers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Rahul Sharma", role: "NEET Qualifier 2024", text: "The way organic chemistry was taught here changed my perspective completely. The reaction mechanisms are now crystal clear!" },
              { name: "Priya Verma", role: "JEE Advanced 2023", text: "Best resource for JEE preparation. The live sessions are extremely interactive and every doubt is addressed personally." },
              { name: "Aryan Singh", role: "NEET Rank 452", text: "Found the mock tests and revision series incredibly helpful. The shortcut tricks in physical chemistry saved me so much time." }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 group hover:bg-white hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                <div className="flex text-orange-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg text-slate-700 italic mb-8 font-medium leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-black">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-black text-slate-900">{testimonial.name}</div>
                    <div className="text-xs font-bold text-slate-500 uppercase">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-slate-600 font-medium">Clear your doubts about our teaching methodology and courses.</p>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "Is the course suitable for both JEE and NEET?",
                a: "Absolutely! We cover Chemistry from the ground up, ensuring that the requirements for both JEE (Mains & Advanced) and NEET are met with specialized focus on their respective patterns."
              },
              {
                q: "How can I access the study materials?",
                a: "You can find all our categorized chapter-wise videos in the 'Study' section of this website. For PDFs and notes, join our Telegram channel."
              },
              {
                q: "Do you offer live doubt-clearing sessions?",
                a: "Yes, we regularly conduct live sessions on YouTube where I answer student queries directly. For more personal interaction, join our WhatsApp group."
              },
              {
                q: "What makes 'Activation Methodology' different?",
                a: "Unlike traditional methods that focus on memorization, my methodology 'activates' your fundamental understanding by connecting chemical concepts to logical reasoning."
              }
            ].map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
              >
                <h3 className="text-xl font-black text-slate-900 mb-4 flex items-start gap-4">
                  <span className="text-blue-600">Q.</span>
                  {faq.q}
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium pl-8 border-l-2 border-slate-100 ml-3">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Callout */}
      <section className="py-24 px-4 bg-white overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/50 -rotate-3 -z-10" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-10">Join our 50,000+ strong community!</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://t.me/TMucgVOJFR42Njc1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-8 py-4 bg-[#0088cc] text-white rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl shadow-blue-500/20">
              Join Telegram
            </a>
            <a href="https://www.whatsapp.com/channel/0029VaATBWVG3R3sBKKJQA0W" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl shadow-green-500/20">
              Join WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
