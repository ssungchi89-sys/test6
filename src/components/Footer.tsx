import React from 'react';
import { Orbit, Sparkles, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-6 px-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        
        <div className="flex items-center gap-2">
          <Orbit className="w-4 h-4 text-amber-400" />
          <span className="font-semibold text-slate-300">
            중학교 3학년 과학 - 달의 위상 변화 가상 실험실
          </span>
        </div>

        <div className="flex items-center gap-4 text-slate-500">
          <span>React + Tailwind CSS + SVG Vector Physics Engine</span>
          <span>•</span>
          <span className="text-amber-400/80 font-medium">Vercel 배포 준비 완료 🚀</span>
        </div>

      </div>
    </footer>
  );
};
