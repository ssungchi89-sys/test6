import React, { useRef, useState, useCallback, useEffect } from 'react';
import { SimulationState, MoonPhaseInfo } from '../types';
import { MOON_PHASES } from '../data/moonPhases';
import { Eye, Sun, Compass, Sparkles } from 'lucide-react';

interface SpaceViewProps {
  state: SimulationState;
  onAngleChange: (angle: number) => void;
  currentPhase: MoonPhaseInfo;
  onSelectObserverTime: (time: 'sunset' | 'midnight' | 'sunrise' | 'noon') => void;
}

export const SpaceView: React.FC<SpaceViewProps> = ({
  state,
  onAngleChange,
  currentPhase,
  onSelectObserverTime,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Center & Dimensions in SVG space
  const centerX = 260;
  const centerY = 240;
  const orbitRadius = 140;
  const moonRadius = 14;
  const earthRadius = 32;

  // Convert orbit angle to SVG coordinates (0 deg = Right/East, 90 deg = Top/North counter-clockwise)
  const rad = (state.angle * Math.PI) / 180;
  const moonX = centerX + orbitRadius * Math.cos(rad);
  const moonY = centerY - orbitRadius * Math.sin(rad); // invert Y for SVG screen coordinates

  // Observer coordinates on Earth's surface
  // Observer times mapped to angles on Earth's surface
  // Noon (낮 12시): Right (0 deg) - facing Sun
  // Sunset (저녁 6시): Top (90 deg) - turning into night
  // Midnight (자정): Left (180 deg) - facing night space
  // Sunrise (새벽 6시): Bottom (270 deg) - turning into day
  const observerAngleMap = {
    sunset: 90,
    midnight: 180,
    sunrise: 270,
    noon: 0,
  };
  const obsRad = (observerAngleMap[state.observerTime] * Math.PI) / 180;
  const obsX = centerX + earthRadius * Math.cos(obsRad);
  const obsY = centerY - earthRadius * Math.sin(obsRad);

  // Calculate mouse position relative to center for angle dragging
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!isDragging || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * 560;
      const mouseY = ((e.clientY - rect.top) / rect.height) * 480;

      const dx = mouseX - centerX;
      const dy = centerY - mouseY; // invert dy
      let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (deg < 0) deg += 360;

      onAngleChange(Math.round(deg * 10) / 10);
    },
    [isDragging, onAngleChange, centerX, centerY]
  );

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    handlePointerMove(e);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if pointer capture was already lost
    }
  };

  return (
    <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 shadow-2xl flex flex-col h-full relative overflow-hidden group">
      
      {/* View Title & Tag */}
      <div className="flex items-center justify-between mb-2 z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <h2 className="text-sm sm:text-base font-bold text-slate-100 flex items-center gap-2">
            우주 시점 <span className="text-xs font-normal text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-800/50">모형 뷰 (Top-down)</span>
          </h2>
        </div>
        <div className="text-xs text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>달의 <b>오른쪽 반</b>은 항상 밝음</span>
        </div>
      </div>

      {/* SVG Container */}
      <div className="relative flex-1 w-full flex items-center justify-center min-h-[360px] sm:min-h-[420px] select-none">
        <svg
          ref={svgRef}
          viewBox="0 0 560 480"
          className="w-full h-full max-h-[480px] touch-none cursor-crosshair"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <defs>
            {/* Sun Glow Filter */}
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="1" />
              <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>

            {/* Parallel Sunlight Beam Gradient */}
            <linearGradient id="sunRayGrad" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FDE047" stopOpacity="0.02" />
            </linearGradient>

            {/* Earth Texture / Day-Night Shader */}
            <linearGradient id="earthDayNight" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#0F172A" />
            </linearGradient>

            {/* Moon Space View Day-Night Shader (Always Right half bright, Left half dark!) */}
            <linearGradient id="spaceMoonShader" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="50%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#1E293B" />
            </linearGradient>

            {/* Glow effect for Moon */}
            <filter id="moonGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Stars (If enabled) */}
          {state.showStars && (
            <g className="opacity-40">
              <circle cx="40" cy="50" r="1" fill="#fff" />
              <circle cx="120" cy="80" r="1.5" fill="#fff" />
              <circle cx="80" cy="380" r="1" fill="#fff" />
              <circle cx="200" cy="420" r="1.2" fill="#fff" />
              <circle cx="400" cy="40" r="1" fill="#fff" />
              <circle cx="500" cy="380" r="1.5" fill="#fff" />
              <circle cx="340" cy="450" r="1" fill="#fff" />
              <circle cx="50" cy="220" r="1.2" fill="#fff" />
            </g>
          )}

          {/* Parallel Sunlight Rays from the Right */}
          {state.showSunRays && (
            <g>
              <rect x="0" y="20" width="560" height="440" fill="url(#sunRayGrad)" pointerEvents="none" />
              {[-120, -80, -40, 0, 40, 80, 120].map((yOffset, i) => (
                <g key={i} className="opacity-60">
                  <line
                    x1="520"
                    y1={centerY + yOffset}
                    x2="80"
                    y2={centerY + yOffset}
                    stroke="#FDE047"
                    strokeWidth="1.2"
                    strokeDasharray="6 4"
                  />
                  <polygon
                    points={`110,${centerY + yOffset - 3} 100,${centerY + yOffset} 110,${centerY + yOffset + 3}`}
                    fill="#FDE047"
                  />
                </g>
              ))}
            </g>
          )}

          {/* Sun Representation on the Right Edge */}
          <g transform={`translate(520, ${centerY})`}>
            <circle cx="0" cy="0" r="60" fill="url(#sunGlow)" />
            <circle cx="0" cy="0" r="28" fill="#FDE047" />
            <text x="-5" y="4" textAnchor="middle" className="fill-amber-950 font-bold text-xs select-none">
              태양
            </text>
            <text x="0" y="45" textAnchor="middle" className="fill-amber-300 font-semibold text-[11px] select-none">
              햇살 (평행 광선 ➔)
            </text>
          </g>

          {/* Moon Orbit Line */}
          <circle
            cx={centerX}
            cy={centerY}
            r={orbitRadius}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="opacity-50"
          />

          {/* Orbit Angle Node Presets (0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°) */}
          {state.showAngleMarkers &&
            MOON_PHASES.map((phase) => {
              const pRad = (phase.angle * Math.PI) / 180;
              const px = centerX + orbitRadius * Math.cos(pRad);
              const py = centerY - orbitRadius * Math.sin(pRad);
              const isCurrent = currentPhase.id === phase.id;

              return (
                <g
                  key={phase.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onAngleChange(phase.angle);
                  }}
                  className="cursor-pointer group/node"
                >
                  <circle
                    cx={px}
                    cy={py}
                    r={isCurrent ? 7 : 4}
                    fill={isCurrent ? '#F59E0B' : '#475569'}
                    stroke={isCurrent ? '#FEF08A' : '#1E293B'}
                    strokeWidth="2"
                    className="transition-all hover:r-6"
                  />

                  {/* Preset Label text */}
                  <text
                    x={centerX + (orbitRadius + 22) * Math.cos(pRad)}
                    y={centerY - (orbitRadius + 22) * Math.sin(pRad) + 4}
                    textAnchor="middle"
                    className={`text-[10px] font-bold transition-colors select-none ${
                      isCurrent ? 'fill-amber-300 font-extrabold' : 'fill-slate-400 group-hover/node:fill-slate-200'
                    }`}
                  >
                    {phase.shortName} ({phase.angle}°)
                  </text>
                </g>
              );
            })}

          {/* Earth's Revolution & Rotation Arrows */}
          {state.showArrows && (
            <g pointerEvents="none">
              {/* Moon Revolution Arrow (Counter-Clockwise) */}
              <path
                d={`M ${centerX + orbitRadius + 15} ${centerY - 30} A ${orbitRadius + 15} ${orbitRadius + 15} 0 0 0 ${centerX + 30} ${centerY - orbitRadius - 15}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              <polygon
                points={`${centerX + 30},${centerY - orbitRadius - 19} ${centerX + 20},${centerY - orbitRadius - 10} ${centerX + 35},${centerY - orbitRadius - 10}`}
                fill="#F59E0B"
              />
              <text x={centerX + 110} y={centerY - 120} fill="#F59E0B" className="text-[10px] font-bold">
                달 공전 방향 (반시계)
              </text>

              {/* Earth Rotation Arrow */}
              <path
                d={`M ${centerX + 24} ${centerY - 18} A 30 30 0 0 0 ${centerX - 18} ${centerY - 24}`}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
              />
              <polygon
                points={`${centerX - 18},${centerY - 28} ${centerX - 24},${centerY - 18} ${centerX - 12},${centerY - 18}`}
                fill="#38BDF8"
              />
              <text x={centerX - 60} y={centerY - earthRadius - 12} fill="#38BDF8" className="text-[10px] font-bold">
                지구 자전 (반시계)
              </text>
            </g>
          )}

          {/* Earth at Center */}
          <g transform={`translate(${centerX}, ${centerY})`}>
            {/* Earth Globe Base */}
            <circle cx="0" cy="0" r={earthRadius} fill="url(#earthDayNight)" stroke="#0284C7" strokeWidth="2" />

            {/* Earth Continents decorative path */}
            <path
              d="M -10 -20 Q -5 -10 -15 0 Q -25 10 -12 22 Q 5 15 8 0 Q -2 -15 -10 -20 Z"
              fill="#22C55E"
              opacity="0.75"
            />
            <path
              d="M 12 -15 Q 22 -10 26 5 Q 18 10 10 2 Z"
              fill="#15803D"
              opacity="0.8"
            />

            {/* Earth North Pole Center Label */}
            <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
            <text x="0" y="-8" textAnchor="middle" className="fill-sky-100 font-bold text-[9px] select-none pointer-events-none">
              북극 (N)
            </text>

            {/* Earth Day / Night Boundary Text */}
            <text x="14" y="4" textAnchor="middle" className="fill-slate-900 font-bold text-[8px] select-none">낮</text>
            <text x="-14" y="4" textAnchor="middle" className="fill-slate-200 font-bold text-[8px] select-none">밤</text>
          </g>

          {/* Observer on Earth (If enabled) */}
          {state.showObserver && (
            <g>
              {/* Sight line from Earth center to Moon */}
              <line
                x1={centerX}
                y1={centerY}
                x2={moonX}
                y2={moonY}
                stroke="#F59E0B"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                className="opacity-70"
              />

              {/* Observer Tangent Horizon Line */}
              <line
                x1={obsX - 35 * Math.sin(obsRad)}
                y1={obsY - 35 * Math.cos(obsRad)}
                x2={obsX + 35 * Math.sin(obsRad)}
                y2={obsY + 35 * Math.cos(obsRad)}
                stroke="#E2E8F0"
                strokeWidth="2"
              />

              {/* Observer Figure Icon Pin */}
              <g transform={`translate(${obsX}, ${obsY})`}>
                <circle cx="0" cy="0" r="7" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />
                <Eye className="w-3 h-3 text-white -translate-x-1.5 -translate-y-1.5" />
              </g>

              {/* Observer Local Sky Label */}
              <text
                x={obsX + 28 * Math.cos(obsRad)}
                y={obsY - 28 * Math.sin(obsRad)}
                textAnchor="middle"
                className="fill-amber-300 font-bold text-[10px] bg-slate-900 shadow-sm px-1 py-0.5"
              >
                {state.observerTime === 'sunset' && '저녁 6시 (관찰자)'}
                {state.observerTime === 'midnight' && '자정 (관찰자)'}
                {state.observerTime === 'sunrise' && '새벽 6시 (관찰자)'}
                {state.observerTime === 'noon' && '낮 12시 (관찰자)'}
              </text>
            </g>
          )}

          {/* Interactive Moon on Orbit */}
          <g
            transform={`translate(${moonX}, ${moonY})`}
            filter="url(#moonGlow)"
            className="cursor-grab active:cursor-grabbing"
          >
            {/* Outer halo / drag indicator */}
            <circle
              cx="0"
              cy="0"
              r={moonRadius + 6}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray={isDragging ? '2 2' : 'none'}
              className={`transition-opacity ${isDragging ? 'opacity-100' : 'opacity-30'}`}
            />

            {/* Moon sphere in Space View: Right half lit (#FEF08A), Left half dark (#1E293B) */}
            <circle cx="0" cy="0" r={moonRadius} fill="url(#spaceMoonShader)" stroke="#475569" strokeWidth="1.5" />

            {/* Small craters on Moon */}
            <circle cx="5" cy="-3" r="2" fill="#E2E8F0" opacity="0.4" />
            <circle cx="7" cy="4" r="2.5" fill="#E2E8F0" opacity="0.4" />
            <circle cx="-5" cy="-2" r="2" fill="#0F172A" opacity="0.4" />

            {/* Direction Indicator Arrow towards Earth */}
            <line
              x1="0"
              y1="0"
              x2={-18 * Math.cos(rad)}
              y2={18 * Math.sin(rad)}
              stroke="#38BDF8"
              strokeWidth="1.5"
              markerEnd="url(#arrow)"
            />
          </g>
        </svg>

        {/* Drag Helper Overlay Banner */}
        <div className="absolute bottom-2 left-2 right-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold">공전 각도: {Math.round(state.angle)}°</span>
            <span className="text-slate-500">|</span>
            <span className="text-sky-300 font-medium">{currentPhase.name}</span>
          </div>
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            💡 궤도 위 달을 직접 드래그하여 움직여 보세요!
          </span>
        </div>
      </div>

      {/* Observer Time Selection Quick Buttons */}
      <div className="mt-2 pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-300">
          <Eye className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-semibold">지구 관찰자 위치:</span>
        </div>

        <div className="grid grid-cols-4 gap-1 w-full sm:w-auto">
          {[
            { id: 'sunset', label: '저녁 6시 (일몰)' },
            { id: 'midnight', label: '자정 (0시)' },
            { id: 'sunrise', label: '새벽 6시 (일출)' },
            { id: 'noon', label: '낮 12시 (남중)' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectObserverTime(item.id as any)}
              className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                state.observerTime === item.id
                  ? 'bg-sky-500 text-white font-bold shadow-md shadow-sky-500/20'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
