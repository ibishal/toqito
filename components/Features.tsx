import React from 'react';

const features = [
  {
    name: 'State Properties',
    description: 'Calculate entanglement, coherence, and other quantum state properties with optimized numerical routines.',
    code: 'toqito.state_props'
  },
  {
    name: 'Channel Simulation',
    description: 'Model quantum noise and channel capacities. Simulate various quantum channels including depolarizing and amplitude damping.',
    code: 'toqito.channels'
  },
  {
    name: 'Nonlocal Games',
    description: 'Analyze XOR games and calculate quantum and classical values for nonlocal games and Bell inequalities.',
    code: 'toqito.nonlocal_games'
  },
  {
    name: 'Convex Optimization',
    description: 'Built-in support for solving semidefinite programs (SDPs) related to quantum information problems via cvxpy.',
    code: 'cvxpy integration'
  },
  {
    name: 'Measurement Operators',
    description: 'Tools for constructing and analyzing POVMs and other measurement operators used in quantum information tasks.',
    code: 'toqito.measurements'
  },
  {
    name: 'Matrix Operations',
    description: 'Specialized matrix operations including partial transpose, realignment, and swap operators essential for Q.I.',
    code: 'toqito.matrix_ops'
  },
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-16">
            <h2 className="text-4xl font-serif text-black mb-4">Core Capabilities</h2>
            <p className="font-mono text-gray-500 text-sm max-w-md">
                A modular architecture designed for researchers and developers.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
            {features.map((feature) => (
              <div key={feature.name} className="bg-white p-8 lg:p-12 hover:bg-gray-50 transition-colors duration-200">
                <div className="font-mono text-xs text-gray-400 mb-6 bg-gray-100 inline-block px-2 py-1 rounded">
                    {feature.code}
                </div>
                <h3 className="text-xl font-serif text-black mb-3">{feature.name}</h3>
                <p className="text-gray-600 font-light leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};