import { Code2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Logo / Branding */}
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-lg">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-bold text-slate-350 tracking-tight">
            DevPort.
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-500 text-center sm:text-left">
          &copy; {currentYear} Irnanda. All rights reserved. Crafted with React, Tailwind & Framer Motion.
        </p>

        {/* Links */}
        <div className="flex space-x-6 text-xs text-slate-500">
          <a href="#home" className="hover:text-slate-300 transition-colors">Back to top</a>
          <a href="https://github.com/IrnandaNanda" target="_blank" className="hover:text-slate-300 transition-colors">GitHub</a>
        </div>

      </div>
    </footer>
  );
}
