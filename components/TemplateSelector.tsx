import React from 'react';
import { PromptTemplate, ThemeType } from '../types';
import { NOEL_TEMPLATES, TET_TEMPLATES } from '../constants';

interface TemplateSelectorProps {
  theme: ThemeType;
  onSelect: (template: PromptTemplate) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ theme, onSelect }) => {
  const templates = theme === 'noel' ? NOEL_TEMPLATES : TET_TEMPLATES;

  return (
    <div className="space-y-3">
      <h3 className={`text-lg font-bold flex items-center gap-2 ${
        theme === 'noel' 
          ? 'text-red-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' 
          : 'text-red-700'
      }`}>
        <span>✨</span> Mẫu Gợi Ý {theme === 'noel' ? '(Giáng Sinh)' : '(Tết 2026)'}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelect(template)}
            className="group relative flex flex-col items-start text-left p-3 rounded-xl border border-gray-200 bg-white hover:border-transparent hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity ${theme === 'noel' ? 'bg-green-500' : 'bg-red-500'}`} />
            
            <div className={`w-8 h-8 rounded-full ${template.thumbnailColor} flex items-center justify-center text-white text-xs mb-2 shadow-sm`}>
               ★
            </div>
            
            <span className="font-bold text-gray-800 text-sm leading-tight mb-1">
              {template.title}
            </span>
            <span className="text-xs text-gray-500 line-clamp-2">
              {template.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};