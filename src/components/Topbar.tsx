import React from 'react';
import { ExternalLink, Cpu } from 'lucide-react';

const Topbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 h-14 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <a
          href="https://availlogic.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-bold text-slate-900 text-lg hover:text-blue-600 transition-colors"
          id="nav-logo"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm">
            <Cpu className="w-5 h-5" />
          </div>
          <span>AvailLogic</span>
        </a>
        <span className="hidden sm:inline-block text-slate-300">|</span>
        <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
          Business Automation Practice
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-slate-800 hidden md:inline">
          Workflow Simulator
        </span>
      </div>

      <div className="flex items-center gap-4">
        <a
          href="https://availlogic.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
          id="nav-main-site"
        >
          <span>availlogic.com</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </header>
  );
};

export default Topbar;
