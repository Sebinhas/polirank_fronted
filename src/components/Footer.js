import React from 'react';
import { Code2 } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 py-3 px-4 text-center">
      <div className="flex items-center justify-center gap-2 text-xs text-white/40">
        <span>Desarrollado por</span>
        <span className="inline-flex items-center gap-1 text-poli-yellow font-medium">
          <Code2 size={14} />
          Sebinhas | JuansDevs
        </span>
      </div>
    </footer>
  );
};

export default Footer;
