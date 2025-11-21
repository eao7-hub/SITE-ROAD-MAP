// components/About.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Droplets, TrendingUp, Factory, Map as MapIcon } from 'lucide-react';

const About = () => {
  // Note: Icons are available globally. Using MapIcon instead of Map to avoid JS constructor conflict.
  const features = [
    {
      icon: <Sun className="w-6 h-6" />,
      title: 'Energia Solar FV',
      description: 'Aproveitamento da alta irradiação solar de Minas Gerais para geração limpa.',
      color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400',
    },
    {
      icon: <Droplets className="w-6 h-6" />,
      title: 'Produção Sustentável',
      description: 'Geração de Hidrogênio Verde através da eletrólise alimentada por fontes renováveis.',
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Viabilidade Econômica',
      description: 'Análise de custos e retornos para implementação em larga escala.',
      color: 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400',
    },
    {
      icon: <Factory className="w-6 h-6" />,
      title: 'Aplicações Industriais',
      description: 'Descarbonização de indústrias locais e novos vetores energéticos.',
      color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    },
    {
      icon: <MapIcon className="w-6 h-6" />,
      title: 'Desenvolvimento Regional',
      description: 'Fomento à economia mineira e criação de infraestrutura avançada.',
      color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-white dark:bg-slate-900 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Sobre o Projeto
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Este estudo visa analisar estratégias robustas para a integração da energia solar fotovoltaica 
            à cadeia produtiva de hidrogênio verde, transformando o potencial natural de Minas Gerais em riqueza sustentável.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:shadow-lg transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};