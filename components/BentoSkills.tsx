
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

export const BentoSkills: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-6 max-w-6xl mx-auto px-6">
      {/* Heavy Lifting Stack */}
      <div className="md:col-span-2 md:row-span-2 glass rounded-[3rem] p-12 flex flex-col justify-between hover:border-orange-500/50 transition group relative overflow-hidden bg-white/[0.02]">
        <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity rotate-12 group-hover:scale-110 duration-1000">
           <svg className="w-56 h-56 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
        </div>
        <div className="relative z-10">
          <h3 className="text-4xl font-space font-bold mb-6 tracking-tight">Backend Dominance</h3>
          <p className="text-gray-400 text-lg font-light leading-relaxed max-w-sm">Crafting high-performance server architectures with <span className="text-white">Laravel 10</span> and <span className="text-white">CodeIgniter 4</span> legacy reliability.</p>
        </div>
        <div className="flex flex-wrap gap-3 mt-12 relative z-10">
          {PORTFOLIO_DATA.skills.filter(s => s.category === 'Backend' || s.name === 'Laravel / CI4').map(skill => (
            <span key={skill.name} className="px-5 py-2.5 bg-orange-500/5 border border-orange-500/10 rounded-2xl text-orange-300 text-[10px] font-black uppercase tracking-widest group-hover:bg-orange-500/20 transition-all cursor-default">
              {skill.name}
            </span>
          ))}
        </div>
      </div>

      {/* Efficiency Metrics */}
      <div className="glass rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center hover:border-cyan-500/50 transition relative overflow-hidden bg-white/[0.02]">
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-cyan-500/10 blur-3xl rounded-full" />
        <div className="text-6xl font-bold gradient-text mb-2">9+</div>
        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 leading-none">Years in Field</div>
      </div>

      <div className="glass rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center hover:border-orange-500/50 transition relative overflow-hidden bg-white/[0.02]">
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-orange-500/10 blur-3xl rounded-full" />
        <div className="text-6xl font-bold gradient-text mb-2">100+</div>
        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 leading-none">Engineers Trained</div>
      </div>

      {/* Mobile Dev Focus */}
      <div className="md:col-span-2 glass rounded-[2.5rem] p-10 hover:border-orange-500/50 transition flex items-center justify-between group bg-white/[0.02]">
        <div>
          <div className="flex items-center gap-3 mb-3">
             <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse shadow-lg shadow-orange-500/50" />
             <span className="text-[10px] font-black text-orange-400 uppercase tracking-[0.4em]">Mobile Evolution</span>
          </div>
          <h4 className="text-2xl font-space font-bold tracking-tight">Flutter Development</h4>
          <p className="text-sm text-gray-500 mt-2 font-light italic">Cross-platform fluid experiences.</p>
        </div>
        <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform group-hover:rotate-12">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
        </div>
      </div>

      {/* Automation Focus */}
      <div className="glass rounded-[2.5rem] p-10 flex flex-col justify-center hover:border-indigo-500/50 transition bg-white/[0.02] group">
        <h4 className="font-space font-bold text-xl mb-4 tracking-tight group-hover:text-orange-500 transition-colors">AI & Automation</h4>
        <div className="flex flex-wrap gap-4">
           <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Python</span>
           <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Excel V-Script</span>
           <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">API Flow</span>
        </div>
      </div>

      {/* Designer Background */}
      <div className="glass rounded-[2.5rem] p-10 flex flex-col justify-center hover:border-pink-500/50 transition bg-white/[0.02] group">
        <h4 className="font-space font-bold text-xl mb-2 tracking-tight group-hover:text-orange-500 transition-colors">Creative UI</h4>
        <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Adobe XD / Illustrator</p>
      </div>
    </div>
  );
};
