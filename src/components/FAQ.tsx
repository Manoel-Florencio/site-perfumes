import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "O perfume é original?",
      answer: "Sim, todos os nossos perfumes são 100% originais e importados diretamente dos fabricantes. Garantimos autenticidade em cada produto."
    },
    {
      question: "O pagamento é seguro?",
      answer: "Absolutamente. Utilizamos certificado SSL e oferecemos diversas opções de pagamento seguro, incluindo cartão, PIX e boleto."
    },
    {
      question: "A entrega é rápida?",
      answer: "Sim! Entregamos em todo o Brasil. Capitais recebem em até 3 dias úteis e demais localidades em até 7 dias úteis."
    },
    {
      question: "Como escolher o perfume ideal?",
      answer: "Nossa equipe especializada oferece consultoria gratuita. Entre em contato e te ajudaremos a encontrar a fragrância perfeita para seu estilo."
    },
    {
      question: "Posso trocar se não gostar?",
      answer: "Claro! Oferecemos garantia de satisfação. Caso não fique satisfeito, aceitamos trocas em até 15 dias após o recebimento."
    },
    {
      question: "Vocês têm loja física?",
      answer: "Trabalhamos exclusivamente online para oferecer os melhores preços. Isso nos permite manter qualidade premium com valores acessíveis."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50" id="faq-section">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
          Perguntas <span className="text-yellow-600">Frequentes</span>
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          Tire todas suas dúvidas sobre nossos produtos e serviços
        </p>

        <div className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            Ainda com dúvidas? Fale conosco
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;