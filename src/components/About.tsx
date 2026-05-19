import { CheckCircle2, Award, BookOpen, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const skills = {
    Frontend: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Next.js', 'Redux / Zustand'],
    Backend: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL'],
    Tools: ['Git & GitHub', 'Vite', 'npm / yarn', 'Figma', 'Postman', 'Vercel']
  };

  const stats = [
    { icon: Award, label: 'Experience', value: '2+ Years' },
    { icon: BookOpen, label: 'Education', value: 'CS Student' },
    { icon: Coffee, label: 'Projects', value: '15+ Done' },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900/50 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">About Me</h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Passionate about coding, interface design, and crafting clean digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Description & Cards */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="text-2xl font-bold text-white">My Journey & Philosophy</h3>
            <p className="text-slate-300 leading-relaxed">
              I am a web developer with a keen eye for design details. I specialize in translating complex logic into user-friendly interfaces. My goal is to build digital products that not only work seamlessly but also look exceptionally polished and modern.
            </p>
            <p className="text-slate-400 leading-relaxed text-sm">
              Currently focusing on building full-stack web applications, exploring advanced animations, and creating intuitive user experiences. When I'm not writing code, I research design systems or brainstorm ideas for open-source tools.
            </p>

            {/* Micro Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="p-4 bg-slate-950/50 border border-slate-800 rounded-2xl text-center hover:border-purple-500/50 hover:bg-slate-900/50 transition-all duration-300"
                  >
                    <Icon className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                    <p className="text-lg font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-slate-500 font-semibold">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Skills Display */}
          <div className="lg:col-span-6 space-y-8 bg-slate-950/40 border border-slate-800/80 rounded-3xl p-6 sm:p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white">My Tech Stack</h3>
            
            <div className="space-y-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="space-y-3">
                  <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">{category}</h4>
                  <div className="flex flex-wrap gap-2.5">
                    {items.map((item) => (
                      <motion.div
                        key={item}
                        whileHover={{ scale: 1.05 }}
                        className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800/80 text-slate-300 text-xs sm:text-sm rounded-xl border border-slate-800/60 hover:border-slate-700 transition-colors flex items-center space-x-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-500" />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
