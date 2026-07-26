import React, { useState } from 'react';
import { EXPERIMENT_TASKS } from '../data/quizData';
import { SimulationState, MoonPhaseInfo } from '../types';
import { Target, CheckCircle2, Award, Sparkles, ArrowRight, RefreshCw, Lightbulb } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ExperimentLabProps {
  currentAngle: number;
  onAngleChange: (angle: number) => void;
  currentPhase: MoonPhaseInfo;
}

export const ExperimentLab: React.FC<ExperimentLabProps> = ({
  currentAngle,
  onAngleChange,
  currentPhase,
}) => {
  const [taskIndex, setTaskIndex] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  const currentTask = EXPERIMENT_TASKS[taskIndex];

  // Check if current orbit angle is close enough to targetAngle (+/- 15 degrees)
  const diff = Math.abs(((currentAngle - currentTask.targetAngle + 540) % 360) - 180);
  const isMatch = diff <= 12;

  const handleCompleteTask = () => {
    if (!completedTasks.includes(currentTask.id)) {
      setCompletedTasks([...completedTasks, currentTask.id]);
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
    }
  };

  const handleNextTask = () => {
    if (taskIndex + 1 < EXPERIMENT_TASKS.length) {
      setTaskIndex((prev) => prev + 1);
      setShowHint(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8">
      
      {/* Header Info */}
      <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">
              탐구 미션: 달의 위치 배치하기
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            제시된 관측 조건에 맞게 슬라이더나 궤도를 조작하여 달의 위치를 정확히 맞추세요.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">달성한 미션:</span>
          <span className="text-sm font-bold text-amber-400 bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
            {completedTasks.length} / {EXPERIMENT_TASKS.length}
          </span>
        </div>
      </div>

      {/* Current Task Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 rounded-2xl p-6 border border-indigo-900/40 shadow-2xl space-y-5">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30">
            미션 {currentTask.id} of {EXPERIMENT_TASKS.length}
          </span>
          <span className="text-xs font-semibold text-slate-300">
            목표 위상: <strong className="text-sky-300">{currentTask.targetPhaseName}</strong>
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-white">
            {currentTask.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            📌 {currentTask.taskDescription}
          </p>
        </div>

        {/* Live Match Verification Meter */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">현재 설정 상태:</span>
            <span className="font-bold text-amber-400">
              현재 위상: {currentPhase.shortName} ({Math.round(currentAngle)}°)
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 p-3 rounded-xl border transition-all text-xs font-bold">
            {isMatch ? (
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>목표 위치 일치! [미션 완료 조건 충족]</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-amber-300">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>목표 위치를 향해 달의 공전 위치를 이동시키세요. (목표 각도: 약 {currentTask.targetAngle}°)</span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Angle Adjuster Slider for Lab */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex justify-between">
            <span>달 궤도 위치 조절:</span>
            <span className="text-amber-400 font-bold">{Math.round(currentAngle)}°</span>
          </label>
          <input
            type="range"
            min="0"
            max="360"
            step="1"
            value={currentAngle}
            onChange={(e) => onAngleChange(parseFloat(e.target.value))}
            className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
        </div>

        {/* Mission Completion Banner */}
        {isMatch && (
          <div className="bg-emerald-950/80 border border-emerald-500/50 p-4 rounded-xl text-xs space-y-3 animate-fadeIn">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
              <Award className="w-5 h-5 text-amber-400" />
              <span>미션 성공! 🎊</span>
            </div>
            <p className="text-emerald-100 leading-relaxed">
              {currentTask.explanation}
            </p>

            <div className="flex justify-end pt-1">
              {!completedTasks.includes(currentTask.id) ? (
                <button
                  onClick={handleCompleteTask}
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-emerald-500/20"
                >
                  미션 완료 저장
                </button>
              ) : (
                taskIndex + 1 < EXPERIMENT_TASKS.length && (
                  <button
                    onClick={handleNextTask}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all flex items-center gap-1.5"
                  >
                    다음 미션으로 이동 <ArrowRight className="w-4 h-4" />
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* Hint Box toggle */}
        {!isMatch && (
          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
            >
              <Lightbulb className="w-3.5 h-3.5" /> 힌트 {showHint ? '숨기기' : '보기'}
            </button>
          </div>
        )}

        {showHint && !isMatch && (
          <div className="bg-amber-950/30 border border-amber-800/40 p-3 rounded-xl text-xs text-amber-200">
            💡 <strong>힌트:</strong> {currentTask.hint}
          </div>
        )}

      </div>

    </div>
  );
};
