import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { FeedSection } from './components/FeedSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <FeedSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;