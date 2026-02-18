import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />

      <div id="products">
        <ProductShowcase
          title="Neon Tech Series"
          subtitle="FUTURE WEAR"
          description="Designed for the neon-lit streets of tomorrow. Our Neon Tech Series features self-illuminating polymer fabrics that react to environmental sound waves. Waterproof, breathable, and unmistakably bold."
          image="/assets/images/product-colorful.png"
          align="right"
          theme="dark"
          color="#faff00" /* Neon Yellow */
          features={[
            { value: 'Lumens+', label: 'Active Glow' },
            { value: 'IP68', label: 'Waterproof' },
            { value: 'Smart', label: 'Sound Reactive' },
            { value: 'Carbon', label: 'Neutral' }
          ]}
        />
      </div>

      <div id="manufacturing">
        <ProductShowcase
          title="Liquid Silk Weave"
          subtitle="BIO-MIMICRY"
          description="Inspired by nature, engineered by data. Our Liquid Silk Weave creates a fabric that flows like water but protects like armor. Using 8k micro-threading, we achieve colors that shift with your movement."
          image="/assets/images/hero-colorful.png" /* Reusing the fabric shot */
          align="left"
          theme="light"
          color="#ff3366" /* Vibrant Pink */
          features={[
            { value: '8k', label: 'Thread Count' },
            { value: 'Shift', label: 'Chroma Color' },
            { value: '0.1mm', label: 'Ultra Thin' },
            { value: 'Bio', label: 'Degradable' }
          ]}
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;
