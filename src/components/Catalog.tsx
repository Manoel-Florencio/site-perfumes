import React from 'react';

const Catalog = () => {
  const perfumes = [
    {
      name: "Essence Noir",
      notes: "Notas de baunilha e âmbar",
      image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Uma fragrância intensa e sedutora"
    },
    {
      name: "Golden Rose",
      notes: "Notas florais com bergamota",
      image: "https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Elegância e feminilidade em cada borrifo"
    },
    {
      name: "Royal Oak",
      notes: "Notas amadeiradas e especiadas",
      image: "https://images.pexels.com/photos/1190685/pexels-photo-1190685.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Masculinidade e sofisticação"
    },
    {
      name: "Crystal Moon",
      notes: "Notas cítricas e aquáticas",
      image: "https://images.pexels.com/photos/3738357/pexels-photo-3738357.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Frescor e delicadeza únicos"
    },
    {
      name: "Velvet Dreams",
      notes: "Notas orientais e almiscaradas",
      image: "https://images.pexels.com/photos/4041288/pexels-photo-4041288.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Sensualidade em estado puro"
    },
    {
      name: "Diamond Luxury",
      notes: "Notas gourmand e doces",
      image: "https://images.pexels.com/photos/3821643/pexels-photo-3821643.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Luxo e exclusividade absolutos"
    }
  ];

  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white" id="catalog-section">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
          Nossa Coleção <span className="text-yellow-600">Exclusiva</span>
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          Fragrâncias cuidadosamente selecionadas para cada personalidade e momento especial
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {perfumes.map((perfume, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              <div className="h-64 overflow-hidden">
                <img 
                  src={perfume.image} 
                  alt={perfume.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {perfume.name}
                </h3>
                <p className="text-yellow-600 text-sm font-medium mb-2">
                  {perfume.notes}
                </p>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {perfume.description}
                </p>
                <button 
                  onClick={scrollToForm}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Quero Esse Perfume
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;