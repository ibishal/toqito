import React, { useState } from 'react';
import { ArrowRight, Copy, Check, Globe } from 'lucide-react';
import { WorldMap } from './WorldMap';

export const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyInstall = () => {
    navigator.clipboard.writeText('pip install toqito');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 border-l border-gray-200 pl-4 lg:pl-12">
            
            <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="inline-block border-b border-black w-16 mb-8"></div>
                <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] text-black mb-8 tracking-tight">
                    Quantum <br/> Information. <br/> <span className="text-gray-400 italic">Solved.</span>
                </h1>
                
                <p className="text-xl font-light text-gray-600 max-w-2xl leading-relaxed mb-10">
                    An open-source Python toolkit for studying, simulating, and manipulating quantum states, channels, and measurements.
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <button 
                        onClick={copyInstall}
                        className="group relative flex items-center gap-3 px-5 py-3 bg-gray-50 border border-gray-200 hover:border-black transition-colors font-mono text-sm text-gray-700 w-full sm:w-auto"
                    >
                        <span className="select-all">$ pip install toqito</span>
                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />}
                    </button>

                    <a href="https://toqito.readthedocs.io/en/latest/" className="flex items-center gap-2 text-black border-b border-transparent hover:border-black transition-all pb-0.5 font-medium">
                        Read the Docs <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
                
                 <div className="mt-12 w-full max-w-xs font-mono text-xs text-gray-400 space-y-1">
                    <div className="flex justify-between border-b border-gray-100 py-1">
                        <span>VERSION</span>
                        <span className="text-black">1.0.6</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 py-1">
                        <span>LICENSE</span>
                        <span className="text-black">MIT</span>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center relative mt-12 lg:mt-0">
                <div className="bg-gray-50 border border-gray-100 p-8 relative overflow-hidden group hover:border-gray-200 transition-colors">
                     {/* Decorative background element */}
                    <div className="absolute -top-12 -right-12 text-gray-100 opacity-50 group-hover:opacity-100 transition-opacity">
                        <Globe className="w-48 h-48 stroke-1" />
                    </div>

                    <div className="relative z-10">
                        <div className="flex justify-between items-baseline mb-6">
                            <h3 className="font-mono text-xs uppercase tracking-widest text-gray-500">Global Reach</h3>
                            <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">Active</span>
                        </div>
                        
                        <div className="my-2">
                             <WorldMap className="w-full h-auto text-gray-800" />
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-gray-200 pt-4">
                            <div>
                                <div className="text-3xl font-serif text-black">15k+</div>
                                <div className="text-xs font-mono text-gray-400 mt-1">Total Downloads</div>
                            </div>
                            <div>
                                <div className="text-3xl font-serif text-black">40+</div>
                                <div className="text-xs font-mono text-gray-400 mt-1">Countries</div>
                            </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-gray-200">
                             <p className="text-xs text-gray-500 font-light italic leading-relaxed">
                                "Used by researchers at universities and labs worldwide to advance quantum information science."
                             </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};