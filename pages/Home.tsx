import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ArrowRight, Zap, Star, ShieldCheck } from 'lucide-react';
import { DragonButton } from '../components/UI';

// Stats Data
const STATS_DATA = [
  { name: 'Satisfaction', value: 98, color: '#00FF88' },
  { name: 'Remaining', value: 2, color: '#1A1A1A' }
];

export const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Injecting custom marquee styles directly here to ensure correctness */}
      <style>{`
        @keyframes marqueeSlow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          animation: marqueeSlow 30s linear infinite;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background FX */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#2D2D2D_0%,#0F0F0F_100%)] z-0"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-0"></div>
        
        {/* Particle / Fire Glow Simulation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-dragon-fire/20 blur-[120px] rounded-full animate-pulse-slow z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-7xl md:text-[140px] leading-[0.85] font-black uppercase tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 drop-shadow-2xl">
              Weaponize<br />
              <span className="text-transparent bg-clip-text bg-gradient-fire text-shadow-fire">Your Brand</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 font-medium"
          >
            B2B printing that obliterates the competition.
            <span className="block text-dragon-gold mt-2">10K+ Posters Delivered. Zero Bullshit.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <NavLink to="/contact">
              <DragonButton className="text-xl px-12 py-6">
                Get Quote Now <ArrowRight className="inline ml-2" />
              </DragonButton>
            </NavLink>
            <NavLink to="/portfolio">
              <DragonButton variant="outline" className="text-xl px-12 py-6">
                View Work
              </DragonButton>
            </NavLink>
          </motion.div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="border-y border-dragon-void bg-dragon-abyss py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border border-dragon-void bg-dragon-void/50 rounded-xl hover:border-dragon-fire transition-colors group">
            <Zap className="w-12 h-12 text-dragon-gold mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-4xl font-black text-white mb-2">24h</h3>
            <p className="text-gray-400 uppercase tracking-widest text-sm">Rush Turnaround</p>
          </div>
          <div className="p-6 border border-dragon-void bg-dragon-void/50 rounded-xl hover:border-dragon-fire transition-colors group">
            <ShieldCheck className="w-12 h-12 text-dragon-venom mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-4xl font-black text-white mb-2">500+</h3>
            <p className="text-gray-400 uppercase tracking-widest text-sm">Enterprise Clients</p>
          </div>
          <div className="p-6 border border-dragon-void bg-dragon-void/50 rounded-xl hover:border-dragon-fire transition-colors group">
            <Star className="w-12 h-12 text-dragon-fire mx-auto mb-4 group-hover:scale-110 transition-transform" />
            {/* Increased height to prevent cutoff of the PieChart */}
            <div className="h-[80px] w-full flex justify-center items-center">
               <div className="w-20 h-20 relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={STATS_DATA}
                        innerRadius={25}
                        outerRadius={35}
                        startAngle={90}
                        endAngle={-270}
                        dataKey="value"
                        stroke="none"
                      >
                        {STATS_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute inset-0 flex items-center justify-center text-xs font-bold">98%</div>
               </div>
            </div>
             <p className="text-gray-400 uppercase tracking-widest text-sm mt-2">Satisfaction Rate</p>
          </div>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="bg-dragon-fire py-4 overflow-hidden relative">
        <div className="whitespace-nowrap animate-marquee-slow flex gap-12 text-black font-black text-2xl uppercase tracking-widest items-center">
          <span>Dominate Visual Space</span> • <span>Dragon Fire Prints</span> • <span>Weaponized Aesthetics</span> • <span>Gold Standard Quality</span> • <span>Dominate Visual Space</span> • <span>Dragon Fire Prints</span> • <span>Weaponized Aesthetics</span> • <span>Gold Standard Quality</span> • <span>Dominate Visual Space</span> • <span>Dragon Fire Prints</span>
        </div>
      </div>
    </div>
  );
};