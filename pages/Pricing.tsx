import React, { useState } from 'react';
import { SectionTitle, DragonButton } from '../components/UI';
import { PRICING_TIERS } from '../constants';
import { Check, Flame } from 'lucide-react';

export const Pricing = () => {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="py-24 max-w-7xl mx-auto px-4">
      <SectionTitle subtitle="Investment">Battle Plans</SectionTitle>

      {/* Toggle */}
      <div className="flex justify-center mb-16 items-center gap-4">
        <span className={`uppercase font-bold tracking-widest ${!annual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
        <button 
          onClick={() => setAnnual(!annual)}
          className="w-16 h-8 bg-dragon-void border border-dragon-gold/50 rounded-full relative transition-all"
        >
          <div className={`absolute top-1 w-6 h-6 bg-dragon-gold rounded-full transition-all duration-300 ${annual ? 'left-8' : 'left-1'}`}></div>
        </button>
        <span className={`uppercase font-bold tracking-widest ${annual ? 'text-white' : 'text-gray-500'}`}>
          Annual <span className="text-dragon-fire text-xs ml-1 animate-pulse">-17%</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {PRICING_TIERS.map((tier) => (
          <div 
            key={tier.id}
            className={`relative p-8 bg-dragon-abyss border-2 flex flex-col ${
              tier.isPopular 
                ? 'border-dragon-gold shadow-[0_0_50px_rgba(255,215,0,0.15)] transform md:-translate-y-4 z-10' 
                : 'border-dragon-void hover:border-gray-600'
            } transition-all duration-300 group`}
          >
            {tier.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-dragon-gold text-black font-black uppercase tracking-widest text-xs py-1 px-4 rounded shadow-lg flex items-center gap-1">
                <Flame size={12} fill="black" /> Most Lethal
              </div>
            )}

            <h3 className="text-xl font-black uppercase text-gray-400 mb-4 tracking-widest">{tier.name}</h3>
            
            <div className="mb-8">
              <span className="text-5xl font-black text-white">
                ${annual ? Math.round(tier.priceAnnual / 12) : tier.price}
              </span>
              <span className="text-gray-500 font-bold">/mo</span>
              {annual && <p className="text-dragon-fire text-sm font-bold mt-2">Billed ${tier.priceAnnual}/yr</p>}
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <Check className={`w-5 h-5 flex-shrink-0 ${tier.isPopular ? 'text-dragon-gold' : 'text-dragon-fire'}`} />
                  <span className="text-sm font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <DragonButton 
              variant={tier.isPopular ? 'primary' : 'outline'} 
              fullWidth
            >
              Choose Plan
            </DragonButton>

            {/* Hover Burn Effect */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-dragon-fire transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </div>
        ))}
      </div>
    </div>
  );
};
