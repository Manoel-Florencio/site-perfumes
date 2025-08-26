import React, { useState } from 'react';
import { Gift, CheckCircle } from 'lucide-react';

const FormSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você adicionaria a lógica de envio do formulário
    console.log('Form data:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', whatsapp: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <section className="py-20 bg-gray-50" id="form-section">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Cadastro Realizado com Sucesso!
            </h3>
            <p className="text-gray-600 mb-6">
              Seu cupom de 15% OFF foi enviado para seu e-mail. 
              Em breve você receberá nossas dicas exclusivas!
            </p>
            <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-4">
              <p className="text-yellow-800 font-semibold">
                Use o cupom: <span className="font-bold">PRIMEIRA15</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50" id="form-section">
      <div className="max-w-lg mx-auto px-4">
        <div className="text-center mb-12">
          <Gift className="w-16 h-16 text-yellow-600 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Receba Seu Cupom de <span className="text-red-600">15% OFF</span>
          </h2>
          <p className="text-lg text-gray-600">
            + Dicas exclusivas de fragrâncias ideais para seu estilo
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Nome Completo *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent transition-all duration-200"
                placeholder="Digite seu nome completo"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                E-mail *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent transition-all duration-200"
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label htmlFor="whatsapp" className="block text-sm font-semibold text-gray-700 mb-2">
                WhatsApp <span className="text-gray-400">(opcional)</span>
              </label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent transition-all duration-200"
                placeholder="(11) 99999-9999"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg text-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-600/25"
            >
              Quero Receber Meu Cupom e Novidades
            </button>
          </form>

          <p className="text-xs text-gray-500 text-center mt-6">
            Ao cadastrar-se, você concorda em receber comunicações da Perfumes Products. 
            Seus dados estão protegidos pela LGPD.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FormSection;