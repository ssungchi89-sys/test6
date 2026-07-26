import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ViewMode, SimulationState, SpeedOption } from './types';
import { getMoonPhaseByAngle } from './data/moonPhases';
import { Header } from './components/Header';
import { SpaceView } from './components/SpaceView';
import { EarthView } from './components/EarthView';
import { SimulationControls } from './components/SimulationControls';
import { ConceptGuide } from './components/ConceptGuide';
import { QuizView } from './components/QuizView';
import { ExperimentLab } from './components/ExperimentLab';
import { Footer } from './components/Footer';

export default function App() {
  const [activeMode, setActiveMode] = useState<ViewMode>('lab');

  const [simState, setSimState] = useState<SimulationState>({
    angle: 90, // Start at First Quarter (상현달 90 deg) for clear initial visual
    isPlaying: false,
    speed: 1,
    showSunRays: true,
    showAngleMarkers: true,
    showObserver: true,
    observerTime: 'sunset', // Default to Sunset (저녁 6시)
    showArrows: true,
    showStars: true,
  });

  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  // Animation Loop for Smooth Moon Orbit Revolution
  const animate = useCallback(
    (time: number) => {
      if (lastTimeRef.current !== null) {
        const deltaTime = (time - lastTimeRef.current) / 1000; // seconds
        const deltaDeg = deltaTime * 18 * simState.speed; // 18 deg per second at 1x speed

        setSimState((prev) => ({
          ...prev,
          angle: (prev.angle + deltaDeg) % 360,
        }));
      }
      lastTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    },
    [simState.speed]
  );

  useEffect(() => {
    if (simState.isPlaying) {
      lastTimeRef.current = performance.now();
      requestRef.current = requestAnimationFrame(animate);
    } else if (requestRef.current !== null) {
      cancelAnimationFrame(requestRef.current);
      requestRef.current = null;
      lastTimeRef.current = null;
    }

    return () => {
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [simState.isPlaying, animate]);

  // Handler functions
  const handleAngleChange = (newAngle: number) => {
    const normalized = ((newAngle % 360) + 360) % 360;
    setSimState((prev) => ({
      ...prev,
      angle: normalized,
    }));
  };

  const handleTogglePlay = () => {
    setSimState((prev) => ({
      ...prev,
      isPlaying: !prev.isPlaying,
    }));
  };

  const handleSpeedChange = (speed: SpeedOption) => {
    setSimState((prev) => ({
      ...prev,
      speed,
    }));
  };

  const handleToggleState = (key: keyof SimulationState) => {
    setSimState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSelectObserverTime = (time: 'sunset' | 'midnight' | 'sunrise' | 'noon') => {
    setSimState((prev) => ({
      ...prev,
      observerTime: time,
    }));
  };

  const handleReset = () => {
    setSimState({
      angle: 90,
      isPlaying: false,
      speed: 1,
      showSunRays: true,
      showAngleMarkers: true,
      showObserver: true,
      observerTime: 'sunset',
      showArrows: true,
      showStars: true,
    });
  };

  const currentPhase = getMoonPhaseByAngle(simState.angle);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Header */}
      <Header
        activeMode={activeMode}
        onSelectMode={(mode) => setActiveMode(mode)}
        onReset={handleReset}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        
        {activeMode === 'lab' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Dual View Layout (Space View + Earth View) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              
              {/* Top / Left: Space View (Model View) */}
              <div className="w-full flex flex-col">
                <SpaceView
                  state={simState}
                  onAngleChange={handleAngleChange}
                  currentPhase={currentPhase}
                  onSelectObserverTime={handleSelectObserverTime}
                />
              </div>

              {/* Bottom / Right: Earth View (Observer View) */}
              <div className="w-full flex flex-col">
                <EarthView
                  currentPhase={currentPhase}
                  angle={simState.angle}
                  state={simState}
                />
              </div>

            </div>

            {/* Bottom Controls Bar */}
            <SimulationControls
              state={simState}
              onAngleChange={handleAngleChange}
              onTogglePlay={handleTogglePlay}
              onSpeedChange={handleSpeedChange}
              onToggleState={handleToggleState}
              onReset={handleReset}
            />
          </div>
        )}

        {/* Concept Guide Tab */}
        {activeMode === 'guide' && (
          <ConceptGuide
            onSelectPhaseAngle={(ang) => {
              handleAngleChange(ang);
              setActiveMode('lab');
            }}
          />
        )}

        {/* Experiment Mission Lab Tab */}
        {activeMode === 'experiment' && (
          <ExperimentLab
            currentAngle={simState.angle}
            onAngleChange={handleAngleChange}
            currentPhase={currentPhase}
          />
        )}

        {/* Quiz Tab */}
        {activeMode === 'quiz' && (
          <QuizView
            onGoToAngle={(ang) => {
              handleAngleChange(ang);
              setActiveMode('lab');
            }}
          />
        )}

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
