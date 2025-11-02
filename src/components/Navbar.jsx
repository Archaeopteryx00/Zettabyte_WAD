import React from 'react';

const Navbar = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold">
            <span className="text-blue-400">Zetta</span>Byte
          </div>
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="hover:text-blue-400 transition">Home</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-blue-400 transition">About</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-blue-400 transition">Services</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-blue-400 transition">Contact</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;