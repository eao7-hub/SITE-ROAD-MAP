// components/Roadmap.tsx
import React from 'react';
import { Map as MapIcon, Info, ExternalLink } from 'lucide-react';

const Roadmap = () => {
  const roadmapUrl = "https://roadmapgeracaoenergiaa.on.drv.tw/roadmap/#7/-18.297/-45.099";

  return (
    <section id="roadmap" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 h-full flex flex-col">
        
        <div className="mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 mb-2">
              <MapIcon className="w-5 h-5" />
              <span className="font-semibold uppercase tracking-wider text-sm">Ferramenta Interativa</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Roadmap da Geração Distribuída
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Explore o mapa interativo abaixo para visualizar a capacidade fotovoltaica existente, 
              pontos de potencial de expansão e a infraestrutura energética relevante em Minas Gerais.
            </p>
          </div>
          
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg flex gap-3 items-start max-w-sm border border-slate-200 dark:border-slate-700">
             <Info className="w-5 h-5 text-secondary-500 shrink-0 mt-0.5" />
             <p className="text-xs text-slate-500 dark:text-slate-400">
               Se o mapa não carregar abaixo devido a permissões de navegador, utilize o botão para abrir em tela cheia.
             </p>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="relative w-full h-[600px] md:h-[700px] bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 group">
            {/* Loading/Fallback Background */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 z-0">
              <MapIcon className="w-16 h-16 mb-4 opacity-20" />
              <p>Carregando mapa interativo...</p>
            </div>

            <iframe
              src={roadmapUrl}
              title="Roadmap Hidrogênio Verde Minas Gerais"
              className="relative z-10 w-full h-full border-0 bg-transparent"
              loading="lazy"
              allowFullScreen
            />
            
            {/* Overlay Button */}
            <div className="absolute bottom-6 right-6 z-20">
              <a 
                href={roadmapUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-white px-4 py-2 rounded-full shadow-lg hover:shadow-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-600 font-medium text-sm"
              >
                <span>Abrir em nova aba</span>
                <ExternalLink size={16} />
              </a>
            </div>
        </div>
        
        <div className="mt-6 text-center">
           <p className="text-sm text-slate-500 dark:text-slate-500">
             Dados compilados para análise estratégica estadual. Fonte: Roadmap Geração Energia.
           </p>
        </div>

      </div>
    </section>
  );
};