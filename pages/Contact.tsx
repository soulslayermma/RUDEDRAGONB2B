import React, { useState } from 'react';
import { SectionTitle, DragonButton } from '../components/UI';
import { UploadCloud, CheckCircle } from 'lucide-react';

export const Contact = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="py-24 max-w-4xl mx-auto px-4">
      <SectionTitle subtitle="Initiate Sequence">Start Project</SectionTitle>

      <div className="bg-dragon-abyss border border-dragon-void p-8 md:p-12 shadow-2xl relative overflow-hidden">
         {/* Subtle pattern overlay */}
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-dragon-fire/10 via-transparent to-transparent pointer-events-none"></div>

        <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Codename / Name</label>
              <input type="text" className="w-full bg-dragon-void border-b-2 border-gray-700 p-3 text-white focus:border-dragon-fire focus:outline-none transition-colors" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Comms / Email</label>
              <input type="email" className="w-full bg-dragon-void border-b-2 border-gray-700 p-3 text-white focus:border-dragon-fire focus:outline-none transition-colors" placeholder="corp@empire.com" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Mission Brief</label>
            <textarea rows={4} className="w-full bg-dragon-void border-2 border-gray-700 p-4 text-white focus:border-dragon-fire focus:outline-none transition-colors rounded-none" placeholder="Describe the project specs, goals, and enemies..."></textarea>
          </div>

          {/* DRAGON DROP ZONE */}
          <div 
            className={`relative border-2 border-dashed transition-all duration-300 p-12 text-center group cursor-pointer ${
              dragActive || file ? 'border-dragon-venom bg-dragon-venom/5' : 'border-gray-600 hover:border-dragon-gold'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
             <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} />
             
             {file ? (
               <div className="flex flex-col items-center">
                 <CheckCircle className="w-16 h-16 text-dragon-venom mb-4" />
                 <p className="text-white font-bold text-lg">{file.name}</p>
                 <p className="text-dragon-venom text-sm uppercase tracking-widest mt-2">Ready for Fire</p>
               </div>
             ) : (
               <div className="flex flex-col items-center">
                 <UploadCloud className={`w-16 h-16 mb-4 transition-colors ${dragActive ? 'text-dragon-venom' : 'text-gray-500 group-hover:text-dragon-gold'}`} />
                 <p className="text-gray-300 font-bold uppercase tracking-widest">Drag Artwork Here</p>
                 <p className="text-gray-600 text-xs mt-2">PDF, AI, PSD (Max 500MB)</p>
               </div>
             )}
          </div>

          <div className="pt-4">
            <DragonButton fullWidth className="text-xl">Transmit Order</DragonButton>
          </div>
        </form>
      </div>
    </div>
  );
};
