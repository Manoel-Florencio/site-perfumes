import React from 'react';

const Brand = () => {
  const scrollToCatalog = () => {
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-600 mb-8">
          Perfumes Products
        </h2>
        
        <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
        
        <p className="text-xl md:text-2xl text-white leading-relaxed mb-12 max-w-3xl mx-auto">
          Perfumes Products nasceu para levar <span className="text-yellow-600 font-semibold">exclusividade</span> e 
          <span className="text-yellow-600 font-semibold"> elegância</span> a cada cliente. 
          Trabalhamos apenas com fragrâncias selecionadas e importadas, 
          garantindo uma experiência olfativa única e memorável.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12 text-white">
          <div className="p-6">
            <div className="text-4xl font-bold text-yellow-600 mb-2">100%</div>
            <p className="text-gray-300">Originais e Importados</p>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-yellow-600 mb-2">5+</div>
            <p className="text-gray-300">Anos de Experiência</p>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-yellow-600 mb-2">1000+</div>
            <p className="text-gray-300">Clientes Satisfeitos</p>
          </div>
        </div>

        <button 
          onClick={scrollToCatalog}
          className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full text-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
        >
          Descubra Nossas Essências
        </button>
      </div>
    </section>
  );
};

export default Brand;