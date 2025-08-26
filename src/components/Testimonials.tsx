import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Fernanda Silva",
      age: "32 anos",
      text: "Nunca recebi tantos elogios – perfume marcante e único.",
      image: "https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      name: "Carlos Mendes",
      age: "28 anos", 
      text: "Qualidade excepcional, fixação perfeita o dia todo.",
      image: "https://images.pexels.com/photos/874158/pexels-photo-874158.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      name: "Ana Beatriz",
      age: "35 anos",
      text: "Finalmente encontrei minha assinatura olfativa.",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      name: "Roberto Costa",
      age: "42 anos",
      text: "Atendimento impecável e produtos de primeira linha.",
      image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100"
    }
  ];

  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-r from-red-900 via-red-800 to-red-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          O que nossos <span className="text-yellow-400">clientes</span> dizem
        </h2>
        <p className="text-xl text-red-100 text-center mb-16 max-w-2xl mx-auto">
          Histórias reais de pessoas que transformaram sua presença com nossas fragrâncias
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/15 transition-all duration-300">
              <Quote className="w-8 h-8 text-yellow-400 mb-4" />
              <p className="text-white text-lg mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <p className="text-white font-semibold">
                    {testimonial.name}
                  </p>
                  <p className="text-red-200 text-sm">
                    {testimonial.age}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button 
            onClick={scrollToForm}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Quero Viver Essa Experiência
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;