import { ExternalLink, Monitor, Smartphone, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A premium, real-time sales and product analytics dashboard built with modular design systems and full dark-mode compatibility.',
      icon: Monitor,
      color: 'from-purple-500 to-indigo-500',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
      github: 'https://github.com',
      demo: 'https://example.com',
      preview: (
        <div className="w-full h-full bg-slate-950 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute top-2 left-2 flex space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
          </div>
          {/* Mock charts */}
          <div className="w-4/5 h-2/3 border border-slate-800 rounded-lg p-3 bg-slate-900/50 flex flex-col justify-between space-y-2">
            <div className="h-4 bg-slate-800 rounded-md w-1/3" />
            <div className="flex items-end space-x-1.5 h-full pt-2">
              <div className="bg-purple-500/50 w-full h-1/2 rounded-sm" />
              <div className="bg-indigo-500/60 w-full h-3/4 rounded-sm" />
              <div className="bg-purple-600/70 w-full h-1/3 rounded-sm" />
              <div className="bg-indigo-600/80 w-full h-full rounded-sm" />
              <div className="bg-purple-500/60 w-full h-2/3 rounded-sm" />
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Wellness Mobile App UI',
      description: 'A React-based web preview of a wellness and meditation tracker, featuring smooth animations and a pastel-styled glassmorphic UI.',
      icon: Smartphone,
      color: 'from-pink-500 to-rose-500',
      tags: ['React', 'Framer Motion', 'Tailwind CSS'],
      github: 'https://github.com',
      demo: 'https://example.com',
      preview: (
        <div className="w-full h-full bg-slate-950 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute top-2 left-2 flex space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
          </div>
          {/* Mock smartphone outline */}
          <div className="w-24 h-36 border border-slate-800 rounded-xl p-2 bg-slate-900/80 flex flex-col items-center justify-between relative shadow-lg">
            <div className="w-6 h-1 bg-slate-800 rounded-full" />
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-rose-500 animate-pulse flex items-center justify-center">
              <span className="text-[8px] font-bold text-white">Breathe</span>
            </div>
            <div className="h-2 bg-slate-850 rounded w-4/5" />
          </div>
        </div>
      )
    },
    {
      title: 'AI Code Assistant CLI',
      description: 'A developer-centric CLI tool integrating AI generation models for quick template scaffolding and automated code refactoring.',
      icon: Cpu,
      color: 'from-cyan-500 to-blue-500',
      tags: ['Node.js', 'TypeScript', 'Gemini API'],
      github: 'https://github.com',
      demo: 'https://example.com',
      preview: (
        <div className="w-full h-full bg-slate-950 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute top-2 left-2 flex space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
          </div>
          {/* Mock terminal */}
          <div className="w-[85%] h-3/4 border border-slate-800 rounded-lg p-2.5 bg-slate-900/70 font-mono text-[9px] text-cyan-400 flex flex-col justify-start space-y-1">
            <div className="text-slate-500">$ npx ai-assist init</div>
            <div className="text-white">✔ Loading prompt template...</div>
            <div className="text-cyan-400">✔ Generated App.tsx in 143ms</div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Featured Projects</h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            A small selection of my recent design and engineering works.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 rounded-3xl overflow-hidden flex flex-col h-full shadow-lg hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300"
              >
                {/* Project Visual Area */}
                <div className="h-48 bg-slate-950 border-b border-slate-800/80 overflow-hidden relative">
                  {project.preview}
                  {/* Category icon overlay */}
                  <div className={`absolute bottom-3 right-3 p-2 bg-gradient-to-tr ${project.color} rounded-xl shadow-lg`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 bg-slate-800/50 text-slate-400 rounded-lg text-xs font-medium border border-slate-800/80">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center space-x-4 pt-2">
                      <a
                        href={project.github}
                        target="_blank"
                        className="flex items-center space-x-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                        <span>Code</span>
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        className="flex items-center space-x-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
