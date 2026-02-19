import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            
            <div className="col-span-1 md:col-span-2">
                <Logo height={28} className="text-white mb-6" />
                <p className="font-mono text-sm text-gray-400 max-w-sm">
                    toqito is an open source software project. 
                    Built on Python. Distributed under the MIT License.
                </p>
            </div>

            <div className="flex flex-col space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">Project</h4>
                <a href="https://github.com/vprusso/toqito" className="hover:text-gray-300 transition-colors text-sm">GitHub</a>
                <a href="https://pypi.org/project/toqito/" className="hover:text-gray-300 transition-colors text-sm">PyPI</a>
                <a href="https://github.com/vprusso/toqito/issues" className="hover:text-gray-300 transition-colors text-sm">Issues</a>
            </div>

            <div className="flex flex-col space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">Resources</h4>
                <a href="https://toqito.readthedocs.io/" className="hover:text-gray-300 transition-colors text-sm">Documentation</a>
                <a href="#feed" className="hover:text-gray-300 transition-colors text-sm">Updates</a>
                <a href="https://github.com/vprusso/toqito/blob/master/CONTRIBUTING.md" className="hover:text-gray-300 transition-colors text-sm">Contributing</a>
            </div>
        </div>

        <div className="mt-20 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-gray-600">
            <p>&copy; {new Date().getFullYear()} toqito developers</p>
            <p className="mt-2 md:mt-0">Design by toqito</p>
        </div>
      </div>
    </footer>
  );
};