// components/Footer.tsx
import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 mb-4 block">
              H2V Minas
            </span>
            <p className="text-slate-600 dark:text-slate-400 max-w-sm">
              Análise Estratégica para Integração da Energia Solar Fotovoltaica à Produção de Hidrogênio Verde em Minas Gerais.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Navegação</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">Sobre</a></li>
              <li><a href="#roadmap" className="text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">Roadmap</a></li>
              <li><a href="#advantages" className="text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">Vantagens</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Conecte-se</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-center">
          <p className="text-slate-500 dark:text-slate-500 text-sm">
            &copy; {currentYear} Projeto H2V Minas Gerais. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};