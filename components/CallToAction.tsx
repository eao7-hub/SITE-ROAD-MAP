// components/CallToAction.tsx
import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';

const CallToAction = () => {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary-900 dark:bg-slate-950">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
              <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-secondary-500 blur-3xl"></div>
              <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-primary-500 blur-3xl"></div>
          </div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Energia verde para um futuro sustentável
        </h2>
        <p className="text-lg text-primary-100 mb-10 max-w-2xl mx-auto">
          Junte-se à vanguarda da transição energética. Entre em contato para saber como este estudo pode impactar o desenvolvimento de Minas Gerais.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:contato@exemplo.com" 
              className="px-8 py-4 rounded-full bg-white text-primary-900 font-bold shadow-lg hover:bg-primary-50 transition-colors flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              Entrar em Contato
            </a>
            <a 
              href="#about" 
              className="px-8 py-4 rounded-full bg-transparent border border-primary-400 text-white font-semibold hover:bg-primary-800/50 transition-colors flex items-center justify-center gap-2"
            >
              Saiba mais sobre o projeto
              <ArrowRight size={20} />
            </a>
        </div>
      </div>
    </section>
  );
};