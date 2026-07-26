import React from 'react';
import { ViewMode } from '../types';
import { Orbit, BookOpen, HelpCircle, Target, Sparkles, RefreshCw } from 'lucide-react';

interface HeaderProps {
  activeMode: ViewMode;
  onSelectMode: (mode: ViewMode) => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeMode, onSelectMode, onReset }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-3">
          
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-indigo-600 to-sky-400 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Orbit className="w-6 h-6 text-amber-300 animate-spin-slow" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-amber-200 via-sky-200 to-indigo-200 bg-clip-text text-transparent">
                  달의 위상 변화 가상 실험실
                </h1>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-700/50">
                  중3 과학
                </span>
              </div>
              <p className="text-xs text-slate-400">
                태양-지구-달의 위치 관계와 지구 시점 위상 변화 원리 탐구
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center overflow-x-auto py-1 space-x-1 sm:space-x-2 no-scrollbar">
            <button
              onClick={() => onSelectMode('lab')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                activeMode === 'lab'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white'
              }`}
            >
              <Orbit className="w-4 h-4" />
              가상 실험실 (듀얼 뷰)
            </button>

            <button
              onClick={() => onSelectMode('guide')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                activeMode === 'guide'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              개념 정리
            </button>

            <button
              onClick={() => onSelectMode('experiment')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                activeMode === 'experiment'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white'
              }`}
            >
              <Target className="w-4 h-4" />
              위상 맞추기 미션
            </button>

            <button
              onClick={() => onSelectMode('quiz')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                activeMode === 'quiz'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              개념 퀴즈
            </button>

            <button
              onClick={onReset}
              title="초기 상태로 리셋"
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors ml-1"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
