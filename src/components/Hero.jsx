import React from 'react';

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white py-32">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Empowering Businesses with <br />
          <span className="text-blue-400">Intelligent IT Solutions</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
          Your trusted partner in digital transformation, AI innovation, and cloud excellence
        </p>
        <button 
          onClick={() => scrollToSection('services')}
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105 shadow-xl"
        >
          Explore Services
        </button>
      </div>
    </section>
  );
};

export default Hero;