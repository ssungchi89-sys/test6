import React from 'react';
import { SimulationState, SpeedOption } from '../types';
import { MOON_PHASES, convertAngleToLunarDay } from '../data/moonPhases';
import {
  Play,
  Pause,
  RotateCcw,
  Sun,
  Eye,
  Compass,
  ArrowRightLeft,
  Sparkles,
  Gauge,
  Calendar,
} from 'lucide-react';

interface SimulationControlsProps {
  state: SimulationState;
  onAngleChange: (angle: number) => void;
  onTogglePlay: () => void;
  onSpeedChange: (speed: SpeedOption) => void;
  onToggleState: (key: keyof SimulationState) => void;
  onReset: () => void;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  state,
  onAngleChange,
  onTogglePlay,
  onSpeedChange,
  onToggleState,
  onReset,
}) => {
  const lunarDay = convertAngleToLunarDay(state.angle);

  return (
    <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 shadow-2xl space-y-4">
      
      {/* 1. Main Angle / Lunar Day Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center gap-2">
            <span className="text-slate-300">달의 공전 각도:</span>
            <span className="text-amber-400 text-sm font-bold bg-amber-950/60 px-2.5 py-0.5 rounded-lg border border-amber-800/50">
              {Math.round(state.angle)}°
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-sky-300 bg-sky-950/60 px-2.5 py-0.5 rounded-lg border border-sky-800/50">
            <Calendar className="w-3.5 h-3.5 text-sky-400" />
            <span>음력 약 <strong className="text-white">{lunarDay}</strong>일</span>
          </div>
        </div>

        {/* Range Slider */}
        <div className="relative flex items-center pt-1">
          <input
            type="range"
            min="0"
            max="360"
            step="0.5"
            value={state.angle}
            onChange={(e) => onAngleChange(parseFloat(e.target.value))}
            className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />
        </div>

        {/* Major Angle Markers under Slider */}
        <div className="flex justify-between text-[10px] text-slate-500 font-medium px-1">
          <span>0° (삭)</span>
          <span>45° (초승)</span>
          <span>90° (상현)</span>
          <span>135°</span>
          <span>180° (보름)</span>
          <span>225°</span>
          <span>270° (하현)</span>
          <span>315° (그믐)</span>
          <span>360°</span>
        </div>
      </div>

      {/* 2. Play / Pause & Speed & Presets */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-800">
        
        {/* Play/Pause & Speed Group */}
        <div className="flex items-center gap-2">
          <button
            onClick={onTogglePlay}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-bold text-xs transition-all shadow-lg ${
              state.isPlaying
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-amber-500/20'
                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-600/30'
            }`}
          >
            {state.isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" /> 일시정지
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" /> 공전 자동재생
              </>
            )}
          </button>

          {/* Speed Selector */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <Gauge className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1" />
            {[0.5, 1, 2, 4].map((spd) => (
              <button
                key={spd}
                onClick={() => onSpeedChange(spd as SpeedOption)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  state.speed === spd
                    ? 'bg-slate-800 text-amber-300 border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Presets Quick Jump Buttons */}
        <div className="flex items-center overflow-x-auto py-1 gap-1 no-scrollbar">
          {MOON_PHASES.map((phase) => (
            <button
              key={phase.id}
              onClick={() => onAngleChange(phase.angle)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                Math.abs(state.angle - phase.angle) < 15
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {phase.shortName}
            </button>
          ))}
        </div>

      </div>

      {/* 3. Display Layers Toggle Switches */}
      <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-400 font-semibold text-[11px]">시각화 레이어 설정:</span>

        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onToggleState('showSunRays')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border ${
              state.showSunRays
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            태양빛 평행선
          </button>

          <button
            onClick={() => onToggleState('showObserver')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border ${
              state.showObserver
                ? 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            지구 관찰자 & 시선
          </button>

          <button
            onClick={() => onToggleState('showAngleMarkers')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border ${
              state.showAngleMarkers
                ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40'
                : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            각도 및 위상 노드
          </button>

          <button
            onClick={() => onToggleState('showArrows')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border ${
              state.showArrows
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            공전/자전 방향
          </button>

          <button
            onClick={() => onToggleState('showStars')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border ${
              state.showStars
                ? 'bg-purple-500/15 text-purple-300 border-purple-500/40'
                : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            우주 배경
          </button>
        </div>
      </div>

    </div>
  );
};
