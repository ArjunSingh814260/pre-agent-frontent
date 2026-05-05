import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-12">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xs uppercase tracking-widest text-on-surface-variant font-medium">
          © 2024 Pr-Agent. Built for clinical precision.
        </div>
        <div className="flex gap-8">
          <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-white transition-colors" href="#">Security</a>
          <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-white transition-colors" href="#">Privacy</a>
          <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-white transition-colors" href="#">Terms</a>
          <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-white transition-colors" href="#">GitHub Status</a>
        </div>
      </div>
    </footer>
  );
};
