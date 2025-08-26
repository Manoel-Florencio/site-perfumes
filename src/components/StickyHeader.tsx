import React from 'react';
import { Gift } from 'lucide-react';

const StickyHeader = () => {
  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-red-600 text-white py-2 px-4 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-center">
        <div className="flex items-center mr-4">
          <Gift size={16} className="mr-2" />
          <span className="text-sm font-semibold">15% OFF no primeiro pedido!</span>
        </div>
        <button 
          onClick={scrollToForm}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-1 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105"
        >
          Ganhe Agora
        </button>
      </div>
    </div>
  );
};

export default StickyHeader;