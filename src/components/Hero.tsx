import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-20 w-48 h-48 bg-red-900 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-700 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Descubra a <span className="text-yellow-600">Essência</span>
          <br />
          do <span className="text-yellow-600">Luxo</span> em Cada Gota
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Perfumes exclusivos que traduzem elegância, sofisticação e personalidade.
        </p>

        <button 
          onClick={scrollToForm}
          className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 rounded-full text-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-600/25 mb-16"
        >
          Quero Meu Perfume Exclusivo
        </button>

        <div className="animate-bounce">
          <ChevronDown size={32} className="text-yellow-600 mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;