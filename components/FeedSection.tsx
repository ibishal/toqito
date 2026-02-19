import React, { useState } from 'react';
import { FeedType, BlogPost, Release, NewsItem } from '../types';
import { ArrowUpRight } from 'lucide-react';

// Mock Data (Same as before)
const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Simulating Quantum Channels with Toqito',
    excerpt: 'Explore how to use the latest channel simulation features to model noise in quantum circuits effectively.',
    date: '2024.10.12',
    author: 'Vincent Russo',
    link: '#'
  },
  {
    id: '2',
    title: 'Understanding Entanglement Measures',
    excerpt: 'A deep dive into calculating entanglement negativity and concurrence using toqito built-in functions.',
    date: '2024.09.28',
    author: 'Alice Chen',
    link: '#'
  },
  {
    id: '3',
    title: 'Optimizing Semidefinite Programs in Quantum Info',
    excerpt: 'How toqito leverages cvxpy to solve complex SDPs arising in state discrimination problems.',
    date: '2024.08.15',
    author: 'Bob Smith',
    link: '#'
  }
];

const RELEASES: Release[] = [
  {
    version: 'v1.0.6',
    date: '2025.01.15',
    description: 'Added support for partial transpose of sparse matrices and improved state metrics performance.',
    link: 'https://github.com/vprusso/toqito/releases'
  },
  {
    version: 'v1.0.5',
    date: '2024.12.02',
    description: 'Bug fixes in random state generation and documentation updates for the channel capacity module.',
    link: 'https://github.com/vprusso/toqito/releases'
  },
  {
    version: 'v1.0.4',
    date: '2024.11.10',
    description: 'Introduced new nonlocal game wrappers and optimized Bell inequality violations.',
    link: 'https://github.com/vprusso/toqito/releases'
  }
];

const NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Toqito featured in Quantum Open Source Foundation',
    date: '2025.02.10',
    source: 'QOSF Monthly',
    link: '#'
  },
  {
    id: '2',
    title: 'New Contributor Guide Released',
    date: '2025.01.20',
    source: 'Community Update',
    link: '#'
  },
  {
    id: '3',
    title: 'Webinar: Introduction to Quantum Information with Python',
    date: '2024.12.05',
    source: 'QuantumDaily',
    link: '#'
  }
];

export const FeedSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FeedType>(FeedType.BLOG);

  const getFeedContent = () => {
    switch(activeTab) {
        case FeedType.BLOG: return BLOG_POSTS;
        case FeedType.RELEASES: return RELEASES;
        case FeedType.NEWS: return NEWS;
        default: return BLOG_POSTS;
    }
  };

  const renderItem = (item: any) => {
    const isRelease = activeTab === FeedType.RELEASES;
    const title = isRelease ? `Release ${item.version}` : item.title;
    const meta = isRelease ? item.description : (item.excerpt || item.source);

    return (
        <a href={item.link} key={item.id || item.version} className="group block border-t border-gray-200 py-6 hover:bg-gray-50 transition-colors px-4 -mx-4 sm:px-0 sm:mx-0">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                <div className="md:col-span-2 font-mono text-xs text-gray-400">
                    {item.date}
                </div>
                <div className="md:col-span-9">
                    <h3 className="text-xl font-serif text-black group-hover:underline decoration-1 underline-offset-4 mb-2">
                        {title}
                    </h3>
                    <p className="text-gray-500 font-light text-sm max-w-2xl">{meta}</p>
                </div>
                <div className="md:col-span-1 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5 text-gray-400" />
                </div>
            </div>
        </a>
    );
  };

  return (
    <section id="feed" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline mb-16 gap-6">
            <h2 className="text-4xl font-serif text-black">Activity Log</h2>
            
            <div className="flex space-x-8 border-b border-gray-200 pb-px">
                {Object.values(FeedType).map((type) => (
                    <button
                        key={type}
                        onClick={() => setActiveTab(type)}
                        className={`text-sm font-mono uppercase tracking-wider pb-2 transition-all ${
                            activeTab === type 
                            ? 'text-black border-b-2 border-black -mb-0.5' 
                            : 'text-gray-400 hover:text-gray-600'
                        }`}
                    >
                        {type}
                    </button>
                ))}
            </div>
        </div>

        <div className="flex flex-col">
            {getFeedContent().map(renderItem)}
        </div>
        
        <div className="mt-8 border-t border-gray-200 pt-8 text-right">
            <a href="#" className="font-mono text-xs uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
                View RSS Feed &rarr;
            </a>
        </div>
      </div>
    </section>
  );
};