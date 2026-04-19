import { motion } from 'framer-motion';
import { BookOpen, Award, Users, GraduationCap, ShieldCheck, CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10 bg-slate-100">
              <img 
                src="https://storage.googleapis.com/test-prod-project-management-image-bucket/c5f89100-3490-4813-810a-d830155b791e" 
                alt="Chem Activation Teacher"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
                  <p className="text-white font-black text-2xl">10+ Years</p>
                  <p className="text-white/80 text-sm font-medium">Teaching Experience</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-600 rounded-full -z-0 opacity-20 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-indigo-600 rounded-full -z-0 opacity-10 blur-3xl" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 mb-6 font-bold text-sm">
              <ShieldCheck size={18} />
              <span>Verified Educator</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">
              Igniting Minds, <span className="text-blue-600">Activating</span> Potential.
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              For over a decade, I have been on a mission to demystify the complex world of Chemistry for students across the nation. My journey started with a simple belief: that every student has the potential to master Chemistry with the right guidance.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                "IIT-JEE & NEET Specialist",
                "Simplified Conceptual Approach",
                "Personalized Mentorship",
                "4000+ Successful Selections",
                "Strategic Problem Solving",
                "Interactive Live Sessions"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                  <span className="text-slate-700 font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -mr-48 -mt-48" />
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black mb-10">The Chem Activation Story</h2>
            <div className="space-y-8 text-lg text-slate-300 leading-relaxed text-justify">
              <p>
                Founded on the principles of clarity and consistency, Chem Activation was born out of a desire to provide quality education that is accessible to all. I realized early in my career that traditional teaching methods often leave students confused with heavy jargon and abstract formulas.
              </p>
              <p>
                I developed the "Activation Methodology"—a unique way of teaching that connects core chemical principles to real-world applications, making them easier to visualize and remember. This approach has helped thousands of students clear the toughest entrance exams like JEE and NEET with flying colors.
              </p>
              <p>
                Today, Chem Activation is more than just a coaching platform; it's a community of thousands of aspiring doctors and engineers who support each other. Our YouTube channel, Telegram, and WhatsApp groups are active hubs where we share knowledge, clear doubts, and celebrate successes.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24">
          {[
            { label: "Students Taught", value: "50,000+", icon: Users },
            { label: "Successful Selections", value: "4,000+", icon: Award },
            { label: "Years Experience", value: "10+", icon: GraduationCap },
            { label: "Study Materials", value: "1,000+", icon: BookOpen }
          ].map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <stat.icon size={28} />
              </div>
              <div className="text-2xl md:text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
