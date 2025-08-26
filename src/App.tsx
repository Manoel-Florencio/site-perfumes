import React from 'react';
import StickyHeader from './components/StickyHeader';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Catalog from './components/Catalog';
import Testimonials from './components/Testimonials';
import Brand from './components/Brand';
import Offer from './components/Offer';
import FAQ from './components/FAQ';
import FormSection from './components/FormSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen">
      <StickyHeader />
      <main className="pt-12">
        <Hero />
        <Benefits />
        <Catalog />
        <Testimonials />
        <Brand />
        <Offer />
        <FAQ />
        <FormSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;