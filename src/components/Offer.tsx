import React from 'react';
import { Gift, Clock } from 'lucide-react';

const Offer = () => {
  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-yellow-600 via-yellow-700 to-red-800">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="flex justify-center mb-6">
          <Gift className="w-16 h-16 text-white" />
        </div>
        
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Ganhe 15% OFF
        </h2>
        <h3 className="text-2xl md:text-3xl font-semibold text-white mb-8">
          no Seu Primeiro Pedido
        </h3>
        
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          Cadastre-se agora e receba um cupom exclusivo + dicas de fragrâncias 
          ideais para o seu estilo. Oferta limitada!
        </p>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-12 max-w-md mx-auto">
          <div className="flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-white mr-2" />
            <span className="text-white font-semibold">Oferta por tempo limitado</span>
          </div>
          <div className="text-white/80 text-sm">
            Válido apenas para novos cadastros
          </div>
        </div>

        <button 
          onClick={scrollToForm}
          className="bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-full text-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-600/25 animate-pulse"
        >
          Quero Meu Desconto Agora
        </button>

        <p className="text-white/70 text-sm mt-6">
          * Desconto aplicado automaticamente no seu primeiro pedido
        </p>
      </div>
    </section>
  );
};

export default Offer;