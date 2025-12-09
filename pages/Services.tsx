import React, { useState, useEffect } from 'react';
import { SectionTitle, DragonButton } from '../components/UI';
import { MaterialType, QuoteRequest } from '../types';
import { MATERIAL_MULTIPLIERS } from '../constants';
import { Ruler, Layers, Clock, TrendingUp } from 'lucide-react';

export const Services = () => {
  const [quote, setQuote] = useState<QuoteRequest>({
    width: 24,
    height: 36,
    quantity: 100,
    material: MaterialType.Matte,
    turnaround: '7d'
  });

  const [price, setPrice] = useState(0);

  useEffect(() => {
    // Base Calculation: Area * Qty * BaseRate * Material * Turnaround
    const area = (quote.width * quote.height) / 144; // sq ft
    const baseRatePerSqFt = 5; // $5 per sq ft base
    const materialFactor = MATERIAL_MULTIPLIERS[quote.material];
    const rushFactor = quote.turnaround === '24h' ? 2.0 : quote.turnaround === '3d' ? 1.5 : 1.0;
    
    // Quantity discount
    let qtyDiscount = 1;
    if (quote.quantity > 500) qtyDiscount = 0.8;
    else if (quote.quantity > 250) qtyDiscount = 0.9;

    const total = area * baseRatePerSqFt * quote.quantity * materialFactor * rushFactor * qtyDiscount;
    setPrice(Math.round(total));
  }, [quote]);

  const handleChange = (field: keyof QuoteRequest, value: string | number) => {
    setQuote(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="py-24 max-w-7xl mx-auto px-4">
      <SectionTitle subtitle="Tactical Advantage">Services & Specs</SectionTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Swatches / Info */}
        <div className="space-y-12">
          <div>
            <h3 className="text-3xl font-black text-white mb-6 uppercase flex items-center gap-3">
              <Layers className="text-dragon-gold" /> Material Superiority
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.keys(MaterialType).map((mat) => (
                <div 
                  key={mat}
                  className={`p-4 border ${quote.material === mat ? 'border-dragon-fire bg-dragon-fire/10' : 'border-dragon-void bg-dragon-abyss'} transition-all cursor-pointer hover:border-dragon-hot`}
                  onClick={() => handleChange('material', mat)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold uppercase text-white">{mat}</span>
                    {quote.material === mat && <div className="w-2 h-2 bg-dragon-fire rounded-full animate-pulse"></div>}
                  </div>
                  <p className="text-xs text-gray-400">
                    {mat === 'Matte' && 'Non-reflective, deep blacks.'}
                    {mat === 'Gloss' && 'High vibrancy, liquid finish.'}
                    {mat === 'Velvet' && 'Soft touch, luxury feel.'}
                    {mat === 'Metal' && 'Brushed aluminum, industrial.'}
                    {mat === 'Fabric' && 'Wrinkle-free, backlit ready.'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
             <h3 className="text-3xl font-black text-white mb-6 uppercase flex items-center gap-3">
              <TrendingUp className="text-dragon-venom" /> Scalability
            </h3>
            <p className="text-gray-400 leading-relaxed">
              We handle runs from 50 to 50,000 units without breaking a sweat. 
              Our offset and digital hybrid workflow ensures color consistency across every single inch.
            </p>
          </div>
        </div>

        {/* Right: Calculator */}
        <div className="sticky top-24 bg-dragon-void border-2 border-dragon-gold/30 p-8 rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          <div className="absolute -top-4 -right-4 bg-dragon-gold text-black font-black px-4 py-2 uppercase tracking-widest text-xs rotate-12">
            Live Estimate
          </div>
          
          <h3 className="text-2xl font-black text-white mb-8 uppercase tracking-widest border-b border-gray-800 pb-4">
            Dragon Calculator
          </h3>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Width (in)</label>
                <div className="relative">
                  <Ruler className="absolute left-3 top-3 text-gray-500 w-4 h-4" />
                  <input 
                    type="number" 
                    value={quote.width}
                    onChange={(e) => handleChange('width', Number(e.target.value))}
                    className="w-full bg-dragon-abyss border border-gray-700 p-3 pl-10 text-white font-mono focus:border-dragon-fire focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Height (in)</label>
                <div className="relative">
                  <Ruler className="absolute left-3 top-3 text-gray-500 w-4 h-4" />
                  <input 
                    type="number" 
                    value={quote.height}
                    onChange={(e) => handleChange('height', Number(e.target.value))}
                    className="w-full bg-dragon-abyss border border-gray-700 p-3 pl-10 text-white font-mono focus:border-dragon-fire focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Quantity</label>
              <input 
                type="range" 
                min="50" 
                max="5000" 
                step="50"
                value={quote.quantity}
                onChange={(e) => handleChange('quantity', Number(e.target.value))}
                className="w-full accent-dragon-fire h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="text-right text-dragon-fire font-mono font-bold mt-1">{quote.quantity} units</div>
            </div>

            <div>
               <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Speed</label>
               <div className="grid grid-cols-3 gap-2">
                 {['7d', '3d', '24h'].map((t) => (
                   <button
                    key={t}
                    onClick={() => handleChange('turnaround', t)}
                    className={`py-2 text-sm font-bold uppercase border ${
                      quote.turnaround === t 
                      ? 'bg-dragon-fire text-white border-dragon-fire' 
                      : 'bg-transparent text-gray-500 border-gray-700 hover:border-gray-500'
                    }`}
                   >
                     {t}
                   </button>
                 ))}
               </div>
            </div>

            <div className="pt-8 border-t border-gray-800 flex flex-col items-center">
              <span className="text-gray-500 text-sm uppercase tracking-widest mb-2">Estimated Total</span>
              <div className="text-5xl font-black text-white text-shadow-fire mb-6">
                ${price.toLocaleString()}
              </div>
              <DragonButton fullWidth>Lock In Quote</DragonButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
