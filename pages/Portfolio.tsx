import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/UI';
import { PORTFOLIO_ITEMS } from '../constants';

const CATEGORIES = ['All', 'Corporate', 'Events', 'Retail', 'Rush'];

export const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  const filteredItems = filter === 'All' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  return (
    <div className="py-24 max-w-7xl mx-auto px-4">
      <SectionTitle subtitle="Our War Chest">Visual Assault</SectionTitle>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 uppercase font-bold tracking-wider transition-all duration-300 border-b-2 ${
              filter === cat 
                ? 'border-dragon-fire text-dragon-fire text-shadow-fire' 
                : 'border-transparent text-gray-500 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Grid Simulation */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {filteredItems.map((item) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            key={item.id}
            className="group relative h-[500px] w-full bg-dragon-abyss overflow-hidden border border-dragon-void cursor-pointer"
          >
            {/* Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-colors duration-500"></div>
            </div>

            {/* Fire Border on Hover */}
            <div className="absolute inset-0 border-4 border-transparent group-hover:border-dragon-fire/80 transition-all duration-300 z-10 box-border pointer-events-none"></div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 z-20 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-dragon-fire font-bold uppercase tracking-widest text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                {item.category}
              </span>
              <h3 className="text-3xl font-black text-white uppercase leading-none mb-1 group-hover:text-shadow-fire">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm mb-4">{item.client}</p>
              
              <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                <div className="bg-dragon-fire/20 backdrop-blur-md border border-dragon-fire/50 p-2 text-center text-white font-bold uppercase tracking-widest text-xs rounded">
                  {item.stats}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
