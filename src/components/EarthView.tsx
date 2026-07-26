import React from 'react';
import { MoonPhaseInfo, SimulationState } from '../types';
import { convertAngleToLunarDay } from '../data/moonPhases';
import { Eye, Clock, Compass, Info, CheckCircle2, Moon, Calendar, Lightbulb } from 'lucide-react';

interface EarthViewProps {
  currentPhase: MoonPhaseInfo;
  angle: number;
  state: SimulationState;
}

export const EarthView: React.FC<EarthViewProps> = ({ currentPhase, angle, state }) => {
  const lunarDay = convertAngleToLunarDay(angle);

  // Render SVG path for illuminated moon shape based on angle (0 ~ 360)
  const renderMoonSvg = (deg: number, size = 220) => {
    const norm = ((deg % 360) + 360) % 360;
    const rad = (norm * Math.PI) / 180;
    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.42;

    const topY = cy - r;
    const botY = cy + r;
    const cosVal = Math.cos(rad);
    const rx = Math.abs(r * cosVal);

    let litPath = '';

    if (norm === 0) {
      // 삭 (New Moon) - no lit path
      litPath = '';
    } else if (norm === 180) {
      // 보름달 (Full Moon) - full circle
      litPath = `M ${cx} ${topY} A ${r} ${r} 0 1 1 ${cx} ${botY} A ${r} ${r} 0 1 1 ${cx} ${topY}`;
    } else if (norm > 0 && norm < 180) {
      // Waxing (차오르는 달) - Right side illuminated
      const sweepInner = cosVal >= 0 ? 0 : 1;
      litPath = `M ${cx} ${topY} A ${r} ${r} 0 0 1 ${cx} ${botY} A ${rx} ${r} 0 0 ${sweepInner} ${cx} ${topY}`;
    } else {
      // Waning (기울어가는 달) - Left side illuminated
      const sweepInner = cosVal <= 0 ? 0 : 1;
      litPath = `M ${cx} ${topY} A ${r} ${r} 0 0 0 ${cx} ${botY} A ${rx} ${r} 0 0 ${sweepInner} ${cx} ${topY}`;
    }

    return (
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full max-w-[260px] max-h-[260px] drop-shadow-[0_0_25px_rgba(253,224,71,0.25)]">
        <defs>
          {/* Moon Surface Texture Mask */}
          <radialGradient id="moonGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="70%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#FDE047" />
          </radialGradient>

          <radialGradient id="moonDarkGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </radialGradient>

          {/* Craters Pattern Overlay */}
          <pattern id="craterPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="3" fill="#000" opacity="0.12" />
            <circle cx="28" cy="18" r="5" fill="#000" opacity="0.15" />
            <circle cx="16" cy="30" r="4" fill="#000" opacity="0.1" />
            <circle cx="32" cy="32" r="2.5" fill="#000" opacity="0.14" />
          </pattern>
        </defs>

        {/* Unlit Dark Moon Disk Background */}
        <circle cx={cx} cy={cy} r={r} fill="url(#moonDarkGrad)" stroke="#334155" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={r} fill="url(#craterPattern)" />

        {/* Illuminated Lit Portion */}
        {litPath && (
          <g>
            <path d={litPath} fill="url(#moonGlowGrad)" />
            <path d={litPath} fill="url(#craterPattern)" opacity="0.4" />
          </g>
        )}

        {/* Outer Rim Glow Line */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#FEF08A" strokeWidth="1" opacity="0.3" />
      </svg>
    );
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 shadow-2xl flex flex-col h-full justify-between relative overflow-hidden">
      
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-sky-400" />
          <h2 className="text-sm sm:text-base font-bold text-slate-100">
            지구 시점 <span className="text-xs font-normal text-sky-300 bg-sky-950/60 px-2 py-0.5 rounded-full border border-sky-800/50">지구 관찰자 뷰</span>
          </h2>
        </div>
        <div className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          <span>음력 약 {lunarDay}일</span>
        </div>
      </div>

      {/* Main Moon Display Area */}
      <div className="flex flex-col items-center justify-center my-4 py-2">
        <div className="relative flex items-center justify-center w-full my-2">
          {renderMoonSvg(angle, 240)}
        </div>

        {/* Phase Name & Subtitle */}
        <div className="text-center mt-2">
          <h3 className="text-xl sm:text-2xl font-extrabold text-amber-300 tracking-tight">
            {currentPhase.name}
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            {currentPhase.summary}
          </p>
        </div>
      </div>

      {/* Observation Time & Sky Direction Card */}
      <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800/80 mb-3 space-y-2 text-xs">
        <div className="flex items-center justify-between text-slate-300 border-b border-slate-800/60 pb-2 font-semibold">
          <span className="flex items-center gap-1.5 text-amber-400">
            <Clock className="w-3.5 h-3.5" /> 관찰 가능 시간 및 방향
          </span>
          <span className="text-[11px] text-slate-400 font-normal">
            지구 자전 기준
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center pt-1">
          <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-0.5">뜨는 시각 (동)</span>
            <span className="text-slate-200 font-semibold text-[11px]">{currentPhase.riseTime}</span>
          </div>

          <div className="bg-indigo-950/40 p-2 rounded-lg border border-indigo-900/40">
            <span className="text-[10px] text-amber-300 block mb-0.5 font-bold">남중 시각 (남)</span>
            <span className="text-amber-200 font-bold text-[11px]">{currentPhase.transitTime}</span>
          </div>

          <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-0.5">지는 시각 (서)</span>
            <span className="text-slate-200 font-semibold text-[11px]">{currentPhase.setTime}</span>
          </div>
        </div>
      </div>

      {/* Key Exam / Curriculum Points Box */}
      <div className="bg-gradient-to-r from-indigo-950/50 to-slate-900/90 rounded-xl p-3 border border-indigo-900/30 text-xs">
        <div className="flex items-center gap-1.5 text-indigo-300 font-bold mb-1.5">
          <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
          <span>중3 과학 시험 출제 포인트</span>
        </div>
        <ul className="space-y-1 text-slate-300 text-[11px] pl-1">
          {currentPhase.keyExamPoints.map((point, idx) => (
            <li key={idx} className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-sky-400 shrink-0 mt-0.5" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};
