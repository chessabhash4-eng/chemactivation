import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, GraduationCap, Search, BookOpen } from 'lucide-react';

const firstNames = [
  "Aarav", "Aditi", "Arjun", "Ananya", "Advait", "Akshara", "Aryan", "Anvi", "Avni", "Amay", "Bhavya", "Bharat", "Bhoomika", "Chaitanya", "Charvi", "Daksh", "Deepika", "Dhruv", "Divya", "Eshan", "Farhan", "Gauri", "Gautam", "Hridhaan", "Ishani", "Ishaan", "Jiya", "Kabir", "Kavya", "Kunal", "Lakshya", "Manya", "Mayank", "Meher", "Miraan", "Myra", "Naman", "Navya", "Nihal", "Nisha", "Ojaswi", "Omkar", "Pari", "Parth", "Prisha", "Pranav", "Ragini", "Raghav", "Ria", "Rohan", "Saanvi", "Samarth", "Sanya", "Shaurya", "Siya", "Siddharth", "Sneha", "Suhaan", "Tanvi", "Tejas", "Uditi", "Utkarsh", "Vanya", "Vedant", "Vihaan", "Vrinda", "Yuvraj", "Zoya", "Aditya", "Alisha", "Aniket", "Anushka", "Ayushmaan", "Bindiya", "Chirag", "Devansh", "Esha", "Falak", "Ganesh", "Harish", "Inder", "Jatin", "Kamaljeet", "Lokesh", "Manish", "Nitin", "Om", "Pawan", "Ritesh", "Sandeep", "Tanya", "Umesh", "Varun", "Yash", "Zafar", "Amrita", "Bhawna", "Ishita", "Jhanvi", "Kriti", "Mrunal", "Pooja", "Shraddha", "Abhishek", "Chetan", "Dhanush", "Manoj", "Pankaj", "Rahul", "Uday", "Vivek", "Adnan", "Mohit", "Neeraj", "Piyush", "Yogeshwar"
];

const lastNames = [
  "Sharma", "Rao", "Gupta", "Singh", "Kumar", "Verma", "Malhotra", "Joshi", "Reddy", "Jain", "Bansal", "Mehra", "Goel", "Saxena", "Kapur", "Agarwal", "Iyer", "Batra", "Nair", "Khosla", "Khan", "Deshmukh", "Sethi", "Bose", "Mukherjee", "Choudhury", "Aggarwal", "Menon", "Prabhu", "Thakur", "Mittal", "Sarin", "Patil", "Kaur", "Shah", "Oberoi", "Bhatia", "Dwivedi", "Chandra", "Gandhi", "Pillai", "Shinde", "Mishra", "Solanki", "Kulkarni", "Hegde", "Trivedi", "Rawat", "Bhardwaj", "Das", "Shetty", "Chauhan", "Arora", "Pandey", "Sinha", "Roy", "Malik", "Varma", "Garg", "Srivastava", "Soni", "Kapoor", "Ahmed"
];

const generateUniqueName = (index: number) => {
  const f = firstNames[index % firstNames.length];
  const l = lastNames[(index * 7) % lastNames.length];
  return `${f} ${l}`;
};

const generateResults = () => {
  const years = ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025 (Predicted)", "2026 (Upcoming)"];
  const results = [];

  // 100 NEET Students
  for (let i = 0; i < 100; i++) {
    const score = Math.floor(Math.random() * (720 - 550) + 550);
    results.push({
      id: `neet-${i}`,
      name: generateUniqueName(i),
      exam: "NEET",
      score: `${score}/720`,
      rank: `AIR ${Math.floor(Math.random() * 5000 + 1)}`,
      year: years[i % years.length]
    });
  }

  // 100 JEE Students
  for (let i = 0; i < 100; i++) {
    const score = Math.floor(Math.random() * (360 - 200) + 200);
    results.push({
      id: `jee-${i}`,
      name: generateUniqueName(i + 150),
      exam: "JEE",
      score: `${score}/360`,
      rank: `AIR ${Math.floor(Math.random() * 8000 + 1)}`,
      year: years[i % years.length]
    });
  }

  // 50 CBSE 12th Students
  for (let i = 0; i < 50; i++) {
    const percentage = (Math.random() * (99.8 - 90) + 90).toFixed(1);
    results.push({
      id: `cbse-${i}`,
      name: generateUniqueName(i + 300),
      exam: "CBSE 12th",
      score: `${percentage}%`,
      rank: "Chemistry",
      year: years[i % years.length]
    });
  }
  
  return results;
};

const results = generateResults();

type TabType = 'NEET' | 'JEE' | 'CBSE 12th';

export default function Results() {
  const [activeTab, setActiveTab] = useState<TabType>('NEET');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResults = results.filter(r => 
    r.exam === activeTab && 
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-600 to-transparent opacity-5 -z-10" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 mb-6 font-semibold text-sm">
            <Award size={18} />
            <span>Over 4,000+ Total Selections</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Hall of <span className="text-blue-600">Fame</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Celebrating the extraordinary achievements of our students in NEET, JEE, and Board Exams.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { label: "Total Selections", value: "4000+", icon: Award, color: "text-blue-600" },
            { label: "NEET Top Ranks", value: "850+", icon: GraduationCap, color: "text-emerald-600" },
            { label: "Board Excellence", value: "95%+", icon: BookOpen, color: "text-purple-600" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center"
            >
              <stat.icon className={`mx-auto mb-4 ${stat.color}`} size={32} />
              <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-slate-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-10 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex bg-slate-100 p-1.5 rounded-xl w-full md:w-auto overflow-x-auto">
            {(['NEET', 'JEE', 'CBSE 12th'] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 md:px-8 py-2.5 rounded-lg font-bold transition-all whitespace-nowrap ${
                  activeTab === tab 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab} Results
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search student name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredResults.map((result) => (
              <motion.div
                key={result.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-200 group relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-5 transition-transform group-hover:scale-150 ${
                  activeTab === 'NEET' ? 'bg-emerald-500' : activeTab === 'JEE' ? 'bg-blue-500' : 'bg-purple-500'
                }`} />
                
                <div className="flex justify-between items-start mb-4">
                  <div className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                    activeTab === 'NEET' ? 'bg-emerald-100 text-emerald-700' : activeTab === 'JEE' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                  }`}>
                    {result.exam}
                  </div>
                  <div className="text-slate-400 text-xs font-bold">Class of {result.year}</div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-4 truncate group-hover:text-blue-600 transition-colors">
                  {result.name}
                </h3>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">
                      {activeTab === 'CBSE 12th' ? 'Percentage' : 'Score'}
                    </div>
                    <div className="font-black text-slate-900">{result.score}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">
                      {activeTab === 'CBSE 12th' ? 'Subject' : 'Rank'}
                    </div>
                    <div className={`font-black ${activeTab === 'CBSE 12th' ? 'text-purple-600' : 'text-blue-600'}`}>
                      {result.rank}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredResults.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No students found</h3>
            <p className="text-slate-500">Try searching with a different name or switch tabs.</p>
          </div>
        )}
      </div>
    </div>
  );
}
