import React from 'react';
import { Star, Clock, Gem } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: <Star className="w-12 h-12 text-yellow-600" />,
      title: "Essências Exclusivas e Importadas",
      description: "Fragrâncias únicas selecionadas dos melhores perfumistas do mundo"
    },
    {
      icon: <Clock className="w-12 h-12 text-yellow-600" />,
      title: "Longa Duração na Pele",
      description: "Perfumes com fixação superior que acompanham você o dia todo"
    },
    {
      icon: <Gem className="w-12 h-12 text-yellow-600" />,
      title: "Fragrâncias Premium de Luxo",
      description: "Qualidade premium com ingredientes nobles e sofisticados"
    }
  ];

  const scrollToCatalog = () => {
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gray-50" id="benefits-section">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
          Por que escolher nossos perfumes?
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          Cada fragrância é cuidadosamente selecionada para oferecer uma experiência olfativa única e marcante
        </p>

        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button 
            onClick={scrollToCatalog}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Ver Mais Detalhes
          </button>
        </div>
      </div>
    </section>
  );
};

export default Benefits;