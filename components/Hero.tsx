// components/Hero.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1920/1080?grayscale"
          alt="Solar Energy Background"
          className="w-full h-full object-cover opacity-20 dark:opacity-10 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-white dark:from-slate-900/0 dark:via-slate-900/80 dark:to-slate-900"></div>
        
        {/* Abstract Gradient Blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold mb-6 border border-primary-200 dark:border-primary-800/50">
            <Zap size={16} className="fill-current" />
            <span>Inovação Energética em Minas Gerais</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
            Hidrogênio Verde e <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">Energia Solar</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            O futuro da sustentabilidade chegou. Descubra a análise estratégica para integrar a potência solar de Minas à produção do combustível do futuro.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#roadmap"
              className="px-8 py-4 rounded-full bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-primary-500/20 transition-all transform hover:-translate-y-1 flex items-center gap-2"
            >
              Explorar Roadmap
              <ArrowRight size={20} />
            </a>
            <a
              href="#about"
              className="px-8 py-4 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 font-semibold transition-all"
            >
              Saiba Mais
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};