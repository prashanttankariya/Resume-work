
import React from 'react';
import { PORTFOLIO_DATA } from './constants';
import { AIConcierge } from './components/AIConcierge';
import { BentoSkills } from './components/BentoSkills';

const App: React.FC = () => {
  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden selection:bg-orange-500/30">
      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[5%] left-[10%] w-[40rem] h-[40rem] bg-indigo-600/10 rounded-full filter blur-[150px] animate-blob" />
        <div className="absolute top-[50%] right-[15%] w-[35rem] h-[35rem] bg-orange-600/5 rounded-full filter blur-[150px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-[5%] w-[30rem] h-[30rem] bg-cyan-600/10 rounded-full filter blur-[150px] animate-blob animation-delay-4000" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#top" className="text-2xl font-space font-bold tracking-tighter flex items-center gap-1 group">
            <span className="bg-white text-black px-2 py-0.5 rounded group-hover:bg-orange-500 group-hover:text-white transition-colors uppercase">PT</span>
            <span className="text-white">.</span>
          </a>
          
          <div className="hidden md:flex items-center gap-10 glass px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg border-white/5">
            <a href="#about" className="hover:text-orange-400 transition-colors">Origins</a>
            <a href="#skills" className="hover:text-orange-400 transition-colors">Arsenal</a>
            <a href="#projects" className="hover:text-orange-400 transition-colors">Labs</a>
            <a href="#mentorship" className="hover:text-orange-400 transition-colors">Impact</a>
            <a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a>
          </div>
          
          <a href="#contact" className="bg-orange-600 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-xl shadow-orange-900/40">
            Open Connection
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-44 pb-32 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          
          {/* Profile Visual */}
          <div className="relative mb-16 group">
            <div className="absolute -inset-2 bg-gradient-to-r from-orange-500 to-indigo-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000" />
            <div className="relative w-40 h-40 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-slate-900 bg-slate-800 ring-8 ring-white/5 shadow-2xl">
               <img 
                 src="cover.png" 
                 alt={PORTFOLIO_DATA.name} 
                 className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700" 
                 onError={(e) => {
                    // Failover to local assets path if base path fails
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('assets')) {
                      target.src = 'assets/cover.png';
                    } else {
                      target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(PORTFOLIO_DATA.name)}&background=f97316&color=fff&size=512`;
                    }
                 }}
               />
            </div>
            <div className="absolute bottom-4 right-4 w-12 h-12 bg-white border-4 border-slate-900 rounded-2xl flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform shadow-lg shadow-black/50">
               <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
            </div>
          </div>

          <div className="max-w-5xl text-center">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass border border-orange-500/20 text-[10px] font-black uppercase tracking-[0.3em] text-orange-400 mb-10">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              9+ Years Engineering Excellence
            </div>
            <h1 className="text-5xl md:text-[8rem] font-space font-bold tracking-tighter leading-[0.85] mb-12 text-white">
              Full Stack <br /><span className="gradient-text">Maverick.</span>
            </h1>
            <p className="text-xl md:text-3xl text-gray-400 max-w-3xl mx-auto mb-16 leading-relaxed font-light">
              <span className="text-white font-medium">{PORTFOLIO_DATA.name}</span>: Architecting scalable web solutions and empowering <span className="text-orange-500 italic">100+ developers</span> through tactical mentorship.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#projects" className="w-full sm:w-auto px-12 py-6 bg-orange-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-orange-500 transition-all shadow-2xl shadow-orange-950/50 flex items-center justify-center gap-3 active:scale-95">
                Launch Repository
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>
              <a href="tel:+919714701407" className="w-full sm:w-auto px-12 py-6 glass rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-white/5 transition border border-white/10 flex items-center justify-center gap-3 active:scale-95">
                Secure Call
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative scroll-mt-32">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="relative">
              <h2 className="text-6xl font-space font-bold mb-10 leading-none tracking-tighter">The <span className="text-orange-500">Chronicles</span> of <br />a Mentor.</h2>
              <p className="text-gray-400 text-2xl leading-relaxed font-light mb-10 italic">
                {PORTFOLIO_DATA.about}
              </p>
              <div className="flex gap-16 items-center">
                 <div className="group">
                    <div className="text-5xl font-bold text-white group-hover:text-orange-500 transition-colors">100+</div>
                    <div className="text-[10px] uppercase tracking-widest text-orange-400 font-black mt-1">Developers Guided</div>
                 </div>
                 <div className="group">
                    <div className="text-5xl font-bold text-white group-hover:text-orange-500 transition-colors">9y+</div>
                    <div className="text-[10px] uppercase tracking-widest text-orange-400 font-black mt-1">Combat Experience</div>
                 </div>
              </div>
           </div>
           <div className="glass rounded-[3.5rem] p-12 relative group overflow-hidden border-orange-500/10 shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform duration-1000 rotate-12">
                 <svg className="w-56 h-56 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2zm0 3.45l8.15 14.1H3.85L12 5.45zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"/></svg>
              </div>
              <h4 className="text-2xl font-space font-bold mb-8 text-white tracking-tight uppercase tracking-widest text-orange-400">Tactical Directives</h4>
              <ul className="space-y-8 relative z-10">
                 {[
                   "Automation over repetition: Excel is just the beginning.",
                   "Architecture must be mobile-first and AI-ready.",
                   "True engineering is measured by the growth of those you lead."
                 ].map((text, i) => (
                    <li key={i} className="flex gap-6 items-start text-lg text-gray-400 hover:text-white transition-colors">
                       <span className="text-orange-500 font-black text-2xl font-space">/0{i+1}</span>
                       <span className="font-light">{text}</span>
                    </li>
                 ))}
              </ul>
           </div>
        </div>
      </section>

      {/* Arsenal Section (Skills) */}
      <section id="skills" className="py-24 relative overflow-hidden bg-white/[0.01] scroll-mt-32">
        <div className="max-w-6xl mx-auto px-6 mb-20">
          <h2 className="text-5xl font-space font-bold mb-4 tracking-tighter">Technology Arsenal</h2>
          <p className="text-gray-500 uppercase tracking-[0.4em] text-[10px] font-black">Refined over a decade of deployment</p>
        </div>
        <BentoSkills />
      </section>

      {/* Mentorship Impact Section */}
      <section id="mentorship" className="py-32 px-6 scroll-mt-32">
        <div className="max-w-6xl mx-auto glass rounded-[4rem] p-16 relative overflow-hidden bg-orange-600/[0.03] border-orange-500/10">
           <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
              <svg className="w-96 h-96" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
           </div>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                 <span className="text-xs font-black uppercase tracking-[0.4em] text-orange-500 block mb-6">Educational Influence</span>
                 <h2 className="text-5xl font-space font-bold text-white mb-8 tracking-tighter">Star Faculty @ <br/><span className="text-orange-500">Aptech Education</span></h2>
                 <p className="text-gray-400 text-xl leading-relaxed font-light mb-8">
                    Starting as an MS Office Tutor, I ascended to become a recognized mentor for government exam aspirants and global development teams. My focus remains on <span className="text-white">Excel automation</span> and creative design using Adobe XD.
                 </p>
                 <div className="flex gap-4">
                    <span className="px-5 py-2 glass rounded-full text-[10px] font-black uppercase tracking-widest text-orange-300">Public Speaking</span>
                    <span className="px-5 py-2 glass rounded-full text-[10px] font-black uppercase tracking-widest text-orange-300">Event Anchoring</span>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                 <div className="glass p-8 rounded-3xl text-center group hover:bg-white/5 transition">
                    <div className="text-4xl font-bold mb-2">9+</div>
                    <div className="text-[10px] font-black uppercase text-gray-500">Years Experience</div>
                 </div>
                 <div className="glass p-8 rounded-3xl text-center group hover:bg-white/5 transition">
                    <div className="text-4xl font-bold mb-2">100+</div>
                    <div className="text-[10px] font-black uppercase text-gray-500">Alumni Placed</div>
                 </div>
                 <div className="glass p-8 rounded-3xl text-center group hover:bg-white/5 transition col-span-2">
                    <div className="text-2xl font-bold mb-1">PGDCA & B.Com</div>
                    <div className="text-[10px] font-black uppercase text-gray-500">Saurashtra University</div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 bg-slate-900/30 backdrop-blur-sm relative scroll-mt-32">
        <div className="max-w-6xl mx-auto px-6 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
           <div>
              <h2 className="text-6xl font-space font-bold tracking-tighter text-white uppercase italic">Active Labs</h2>
              <p className="text-gray-500 text-xl font-light mt-4">Engineering high-utility enterprise assets.</p>
           </div>
           <a href="https://github.com/prashanttankariya" target="_blank" className="text-orange-500 font-black uppercase tracking-widest text-xs flex items-center gap-3 hover:gap-5 transition-all group">
              Global Repository Access
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
           </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto px-6">
          {PORTFOLIO_DATA.projects.map((project) => (
            <div key={project.id} className="group flex flex-col glass rounded-[3rem] overflow-hidden hover:border-orange-500/40 transition-all duration-700 shadow-2xl">
              <div className="relative h-80 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-40 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex items-end p-12">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] px-3 py-2 bg-black/80 backdrop-blur-xl rounded-xl border border-white/10 text-white uppercase tracking-[0.2em] font-black">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-12 flex-1 flex flex-col">
                <h3 className="text-3xl font-space font-bold mb-6 group-hover:text-orange-400 transition-colors uppercase tracking-tight">{project.title}</h3>
                <p className="text-gray-400 mb-10 text-lg leading-relaxed flex-1 font-light">"{project.description}"</p>
                <button className="w-full py-5 glass border border-white/5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] group-hover:bg-orange-500 group-hover:text-white transition-all flex items-center justify-center gap-3 shadow-lg active:scale-95">
                  Execute Simulation
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience History (Career Evolution) */}
      <section className="py-32 scroll-mt-32">
        <div className="max-w-6xl mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
              <div className="lg:col-span-4">
                <h2 className="text-5xl font-space font-bold mb-10 text-white tracking-tighter">Career <br/>Evolution.</h2>
                <div className="space-y-8">
                   <div className="glass p-8 rounded-[2rem] border-l-8 border-orange-500 bg-orange-500/[0.02]">
                      <div className="text-orange-400 font-black text-[10px] mb-2 uppercase tracking-[0.4em]">Current Focal Point</div>
                      <div className="text-white font-bold text-2xl leading-tight">Lead Backend Engineer <br/><span className="text-gray-500 font-normal text-lg">at Seven Infosystem Projects</span></div>
                   </div>
                   <div className="p-8 glass rounded-[2rem]">
                      <h4 className="text-white font-bold text-lg mb-2">Rajkot, India</h4>
                      <p className="text-gray-500 text-sm font-light uppercase tracking-widest">Open to Worldwide Remote Operations</p>
                   </div>
                </div>
              </div>
              <div className="lg:col-span-8 relative">
                <div className="absolute left-0 top-0 w-px h-full bg-orange-500/10 ml-4 lg:ml-0" />
                <div className="space-y-24 pl-12 lg:pl-20">
                  {PORTFOLIO_DATA.experiences.map((exp) => (
                    <div key={exp.id} className="relative group">
                      <div className="absolute -left-16 lg:-left-[5.2rem] top-2 w-6 h-6 rounded-lg bg-slate-900 border-2 border-orange-500 group-hover:rotate-45 group-hover:bg-orange-500 transition-all duration-500 z-10" />
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                        <div>
                          <h4 className="text-3xl font-space font-bold text-white group-hover:text-orange-400 transition-colors uppercase tracking-tight">{exp.role}</h4>
                          <span className="text-gray-400 font-bold tracking-widest text-sm uppercase opacity-60 mt-1 block">{exp.company}</span>
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500 bg-orange-500/5 px-6 py-2 rounded-full border border-orange-500/10 self-start md:self-center">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xl leading-relaxed font-light">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-44 relative bg-orange-600/[0.01] scroll-mt-32">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-7xl md:text-[9rem] font-space font-bold mb-14 tracking-tighter text-white leading-none">Initialize <br/><span className="gradient-text">Protocol.</span></h2>
          <p className="text-gray-400 text-2xl md:text-3xl font-light mb-20 max-w-3xl mx-auto leading-relaxed">
            Ready to integrate <span className="text-white">9+ years</span> of architectural wisdom into your next mission? 
          </p>
          
          <div className="glass rounded-[4rem] p-16 relative overflow-hidden text-left border-orange-500/20 group shadow-2xl">
            <div className="absolute -top-10 -right-10 w-80 h-80 bg-orange-600/5 blur-[120px] rounded-full group-hover:bg-orange-600/10 transition-colors" />
            <form className="relative z-10 space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                   <label className="text-[10px] uppercase tracking-[0.4em] font-black text-orange-400 ml-4">Origin Identity</label>
                   <input type="text" placeholder="Designate Name" className="w-full bg-white/5 border border-white/5 rounded-3xl py-6 px-10 focus:ring-1 focus:ring-orange-500 outline-none text-white font-medium text-lg placeholder:text-gray-700 transition-all" />
                </div>
                <div className="space-y-4">
                   <label className="text-[10px] uppercase tracking-[0.4em] font-black text-orange-400 ml-4">Comm Channel</label>
                   <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/5 rounded-3xl py-6 px-10 focus:ring-1 focus:ring-orange-500 outline-none text-white font-medium text-lg placeholder:text-gray-700 transition-all" />
                </div>
              </div>
              <div className="space-y-4">
                 <label className="text-[10px] uppercase tracking-[0.4em] font-black text-orange-400 ml-4">Signal Content</label>
                 <textarea placeholder="Specify objectives..." rows={6} className="w-full bg-white/5 border border-white/5 rounded-3xl py-8 px-10 focus:ring-1 focus:ring-orange-500 outline-none resize-none text-white font-medium text-lg placeholder:text-gray-700 transition-all"></textarea>
              </div>
              <button className="w-full py-8 bg-white text-black rounded-[2.5rem] font-black text-xl uppercase tracking-[0.4em] hover:bg-orange-500 hover:text-white transition-all shadow-3xl shadow-orange-900/20 active:scale-95">
                Transmit Signal
              </button>
            </form>
          </div>

          <div className="mt-32 flex flex-wrap justify-center gap-16">
             <a href="https://github.com/prashanttankariya" target="_blank" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                </div>
                <span className="text-gray-400 font-black tracking-[0.3em] text-[10px] uppercase">/tankariya</span>
             </a>
             <a href="mailto:tankariyaprashant@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                </div>
                <span className="text-gray-400 font-black tracking-[0.3em] text-[10px] uppercase">tankariyaprashant@gmail.com</span>
             </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 bg-black/60 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="flex flex-col items-center md:items-start gap-4">
             <div className="text-4xl font-space font-bold tracking-tighter text-white">
                PT<span className="text-orange-500">.</span>
             </div>
             <p className="text-gray-500 text-[10px] uppercase tracking-[0.4em] font-black">
                Deploying the Future Since 2016.
             </p>
          </div>
          
          <div className="flex gap-16 text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">
             <a href="#" className="hover:text-white transition-colors underline decoration-orange-500/50 underline-offset-8">Code of Conduct</a>
             <a href="#" className="hover:text-white transition-colors underline decoration-orange-500/50 underline-offset-8">Neural Privacy</a>
             <a href="#" className="hover:text-white transition-colors underline decoration-orange-500/50 underline-offset-8">Direct Access</a>
          </div>

          <div className="text-[10px] text-gray-700 font-black uppercase tracking-[0.3em] text-right">
            © 2026 {PORTFOLIO_DATA.name} <br/> Engineering Division | Rajkot, India
          </div>
        </div>
      </footer>

      {/* AI Concierge Component */}
      <AIConcierge />
    </div>
  );
};

export default App;
