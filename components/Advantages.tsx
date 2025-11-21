// components/Advantages.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Advantages = () => {
  const advantages = [
    "Zero emissões de carbono em todo o ciclo produtivo",
    "Alta densidade energética para transporte e indústria",
    "Potencial massivo para descarbonização do setor siderúrgico",
    "Oportunidade econômica e atração de investimentos para MG",
    "Integração perfeita com a matriz renovável existente",
    "Armazenamento de energia eficiente e de longo prazo"
  ];

  return (
    <section id="advantages" className="py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
        
        <motion.div 
          className="lg:w-1/2"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
           <div className="relative rounded-2xl overflow-hidden shadow-2xl">
             <img 
               src="https://picsum.photos/800/600?random=2" 
               alt="Green Hydrogen Technology" 
               className="w-full object-cover h-full"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent flex items-end p-8">
               <div className="text-white">
                 <p className="font-bold text-lg">Tecnologia Limpa</p>
                 <p className="text-sm opacity-80">O combustível do futuro, hoje.</p>
               </div>
             </div>
           </div>
        </motion.div>

        <motion.div 
          className="lg:w-1/2"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
            Por que o Hidrogênio Verde?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
            O Hidrogênio Verde (H2V) representa a chave para a transição energética global. 
            Produzido através da eletrólise da água usando energia limpa, ele oferece uma solução versátil para setores de difícil abatimento.
          </p>

          <ul className="space-y-4">
            {advantages.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary-500 shrink-0 mt-0.5" />
                <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  );
};