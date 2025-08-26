import React from 'react';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-yellow-600 mb-4">
              Perfumes Products
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Sua loja especializada em perfumes importados de luxo. 
              Oferecemos as melhores fragrâncias com exclusividade e sofisticação.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('catalog-section')}
                  className="text-gray-400 hover:text-yellow-600 transition-colors text-left"
                >
                  Catálogo
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('benefits-section')}
                  className="text-gray-400 hover:text-yellow-600 transition-colors text-left"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('faq-section')}
                  className="text-gray-400 hover:text-yellow-600 transition-colors text-left"
                >
                  FAQ
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-400">
                <Phone size={16} className="mr-2 flex-shrink-0" />
                <span className="text-sm">(11) 9999-9999</span>
              </li>
              <li className="flex items-center text-gray-400">
                <Mail size={16} className="mr-2 flex-shrink-0" />
                <span className="text-sm">contato@perfumesproducts.com</span>
              </li>
              <li className="flex items-start text-gray-400">
                <MapPin size={16} className="mr-2 flex-shrink-0 mt-1" />
                <span className="text-sm">São Paulo, SP - Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © 2025 Perfumes Products. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-yellow-600 transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-500 hover:text-yellow-600 transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;