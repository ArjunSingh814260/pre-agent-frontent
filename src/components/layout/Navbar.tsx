import React from 'react';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  return (
    <header className="bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline-variant/30 flex justify-center items-center h-20 w-full sticky top-0 z-50">
      <div className="section-container flex justify-between items-center w-full">
        <div className="flex items-center gap-12">
          <span className="text-xl font-bold tracking-tighter text-white">Pr-Agent</span>
          <nav className="hidden lg:flex items-center gap-8">
            <a className="text-primary font-bold text-sm tracking-tight border-b-2 border-primary pb-1 hover:opacity-80 transition-all" href="#">Documentation</a>
            <a className="text-on-surface-variant font-bold text-sm tracking-tight hover:text-primary transition-all" href="#">Pricing</a>
            <a className="text-on-surface-variant font-bold text-sm tracking-tight hover:text-primary transition-all" href="#">Changelog</a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-4">
            <button className="material-symbols-outlined text-on-surface-variant hover:text-white transition-colors text-2xl">notifications</button>
            <button className="material-symbols-outlined text-on-surface-variant hover:text-white transition-colors text-2xl">terminal</button>
          </div>
          <Button variant="primary" size="md" className="px-6">Analyze PR</Button>
          <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center overflow-hidden border border-outline-variant/50 hover:border-primary/50 transition-colors cursor-pointer">
            <img 
              alt="User" 
              className="w-full h-full object-cover grayscale opacity-80" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXH4r82n3asCoBLf8sJP03jlklhG43U2hKp9PWvx-OtaHy74-hk5LKwrDRpx-rz1-Z7PfLR1GgsA4XYohlEaO54X40bft_QoPol-4HUUqdTy48ZGNzgYZX0DkEv7lNJn93ANE9S-LrGPfFCUfHv0F6__XReWqRr3Y153LsLsPWshNfIl5gVfsrjk3_T2GHyHZeeX5b32kX5Y_mZVbgfckfuOA0xdtMNVyG2uXMSNpnyahI8Pjsc3GKlqrpLaVkjxvOHLqgZ84SKcs" 
            />
          </div>
        </div>
      </div>
    </header>
  );
};
