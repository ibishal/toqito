import React, { useState } from 'react';
import { Logo } from './Logo';
import { Menu, X, Github } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth'})}>
            <Logo height={32} className="text-black" />
          </div>
          
          <div className="hidden md:flex space-x-12 items-center">
            <a href="#features" className="text-sm uppercase tracking-widest text-gray-500 hover:text-black transition-colors font-mono">Features</a>
            <a href="#feed" className="text-sm uppercase tracking-widest text-gray-500 hover:text-black transition-colors font-mono">Feed</a>
            <a href="https://toqito.readthedocs.io/en/latest/" target="_blank" rel="noreferrer" className="text-sm uppercase tracking-widest text-gray-500 hover:text-black transition-colors font-mono">Docs</a>
            
            <a 
              href="https://github.com/vprusso/toqito" 
              target="_blank" 
              rel="noreferrer"
              className="text-black hover:opacity-70 transition-opacity"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 text-black hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute w-full bg-white border-b border-gray-200">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <a href="#features" className="block py-3 text-lg font-serif text-black border-b border-gray-100">Features</a>
            <a href="#feed" className="block py-3 text-lg font-serif text-black border-b border-gray-100">Feed</a>
            <a href="https://toqito.readthedocs.io/" className="block py-3 text-lg font-serif text-black border-b border-gray-100">Documentation</a>
            <a href="https://github.com/vprusso/toqito" className="block py-3 text-lg font-serif text-black">GitHub</a>
          </div>
        </div>
      )}
    </nav>
  );
};