import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Palette, Award, BookOpen, Layers } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface TemplateSelectorProps {
  selectedTemplateId: string;
  onSelectTemplate: (id: string) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedTemplateId,
  onSelectTemplate,
}) => {
  const { t } = useTranslation();

  const templates = [
    {
      id: 'professionnel',
      name: t('Professionnel'),
      icon: Layers,
      color: 'from-[#0E5A6F] to-[#0A4150]',
      desc: t('Classique et structuré'),
    },
    {
      id: 'minimaliste',
      name: t('Minimaliste'),
      icon: LayoutGrid,
      color: 'from-slate-700 to-slate-900',
      desc: t('Moderne et épuré'),
    },
    {
      id: 'creatif',
      name: t('Créatif'),
      icon: Award,
      color: 'from-[#D4AF37] to-[#B59129]',
      desc: t('Audacieux et coloré'),
    },
    {
      id: 'technique',
      name: t('Technique'),
      icon: BookOpen,
      color: 'from-blue-600 to-indigo-800',
      desc: t('Scientifique et dense'),
    },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-gray-150 dark:border-white/5 pb-2">
        <Palette className="w-4 h-4 text-petrol" />
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-petrol dark:text-gray-300">
          {t('Modèles de CV')}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {templates.map((tpl) => {
          const Icon = tpl.icon;
          const isSelected = selectedTemplateId === tpl.id;

          return (
            <button
              key={tpl.id}
              onClick={() => onSelectTemplate(tpl.id)}
              className={`flex flex-col items-start text-left p-3.5 rounded-2xl border transition-all duration-300 hover:scale-[1.01] relative overflow-hidden cursor-pointer ${
                isSelected
                  ? 'border-petrol dark:border-gold bg-white dark:bg-white/[0.04] shadow-sm'
                  : 'border-gray-250 dark:border-white/5 bg-transparent hover:bg-gray-50/50 dark:hover:bg-white/[0.01]'
              }`}
            >
              {/* Top Accent Gradient Line */}
              {isSelected && (
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tpl.color}`} />
              )}

              <div className={`p-1.5 rounded-lg mb-2 ${
                isSelected 
                  ? 'bg-petrol/10 dark:bg-gold/10 text-petrol dark:text-gold' 
                  : 'bg-gray-100 dark:bg-white/5 text-gray-500'
              }`}>
                <Icon className="w-4 h-4" />
              </div>

              <span className="text-[12px] font-bold text-petrol dark:text-gray-200">
                {tpl.name}
              </span>
              <span className="text-[9.5px] text-gray-400 dark:text-gray-500 mt-0.5 leading-tight font-medium">
                {tpl.desc}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default TemplateSelector;
