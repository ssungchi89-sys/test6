import React from 'react';
import { MOON_PHASES } from '../data/moonPhases';
import { BookOpen, Moon, Compass, Clock, CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';

interface ConceptGuideProps {
  onSelectPhaseAngle: (angle: number) => void;
}

export const ConceptGuide: React.FC<ConceptGuideProps> = ({ onSelectPhaseAngle }) => {
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      
      {/* 1. Hero Overview Card */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 p-6 rounded-2xl border border-indigo-900/50 shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
          <BookOpen className="w-5 h-5" />
          <span>중학교 3학년 과학 | 달의 운동과 위상 변화 핵심 정리</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          달의 위상이 변하는 원리 3가지
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <h3 className="font-bold text-slate-100 text-sm">태양 빛의 반사</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              달은 스스로 빛을 내지 못하고 태양 빛을 반사하여 빛납니다. 우주 전체에서 볼 때 달은 <strong>항상 태양 쪽 절반만 밝게</strong> 빛나고 있습니다.
            </p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center font-bold text-sm">
              2
            </div>
            <h3 className="font-bold text-slate-100 text-sm">달의 공전 운동</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              달은 지구 주위를 약 29.5일(한 달) 주기로 <strong>서쪽에서 동쪽(반시계 방향)</strong>으로 공전합니다.
            </p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-sm">
              3
            </div>
            <h3 className="font-bold text-slate-100 text-sm">관측 각도의 변화</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              달이 공전함에 따라 <strong>지구 관찰자 시선에서 바라보는 달의 밝은 부분의 비율과 모양</strong>이 달라져 위상이 바뀌어 보입니다.
            </p>
          </div>

        </div>
      </div>

      {/* 2. Moon Phase All 8 Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Moon className="w-5 h-5 text-amber-400" />
            주요 달의 위상 8가지 한눈에 보기
          </h3>
          <span className="text-xs text-slate-400">카드를 클릭하면 가상 실험실 위치로 이동합니다.</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOON_PHASES.map((phase) => (
            <div
              key={phase.id}
              onClick={() => onSelectPhaseAngle(phase.angle)}
              className="bg-slate-900 rounded-xl p-4 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800/80 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-sm text-amber-300 group-hover:text-amber-200">
                  {phase.name}
                </span>
                <span className="text-[10px] font-semibold text-slate-400 bg-slate-950 px-2 py-0.5 rounded-md">
                  {phase.lunarDay}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="text-slate-400">공전 각도:</span>
                <span className="font-bold text-amber-400">{phase.angle}°</span>
              </div>

              <p className="text-xs text-slate-400 leading-snug line-clamp-2">
                {phase.summary}
              </p>

              <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">남중 시각:</span>
                  <span className="font-semibold text-sky-300">{phase.transitTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">관측 특징:</span>
                  <span className="font-medium text-slate-300 truncate max-w-[130px]">{phase.visibleTime}</span>
                </div>
              </div>

              <div className="text-[11px] font-bold text-indigo-400 group-hover:text-indigo-300 flex items-center justify-end gap-1 pt-1">
                실험실에서 보기 <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Observation Time & Sky Table */}
      <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
            <Clock className="w-5 h-5 text-sky-400" />
            달의 뜨는 시각 / 남중 시각 / 지는 시각 종합표 (시험 빈출)
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold border-b border-slate-800 text-[11px] uppercase">
              <tr>
                <th className="py-3 px-3">달의 위상</th>
                <th className="py-3 px-3">음력 날짜</th>
                <th className="py-3 px-3">뜨는 시각 (동쪽)</th>
                <th className="py-3 px-3">남중 시각 (남쪽)</th>
                <th className="py-3 px-3">지는 시각 (서쪽)</th>
                <th className="py-3 px-3">저녁 6시 하늘</th>
                <th className="py-3 px-3">자정(0시) 하늘</th>
                <th className="py-3 px-3">새벽 6시 하늘</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              <tr className="hover:bg-slate-800/40">
                <td className="py-2.5 px-3 font-bold text-amber-300">초승달</td>
                <td className="py-2.5 px-3 text-slate-400">음력 3~4일</td>
                <td className="py-2.5 px-3">아침 9시</td>
                <td className="py-2.5 px-3">오후 3시</td>
                <td className="py-2.5 px-3 text-sky-300 font-bold">밤 9시</td>
                <td className="py-2.5 px-3 text-amber-400 font-bold">서쪽 하늘</td>
                <td className="py-2.5 px-3 text-slate-600">안 보임 (지평선 아래)</td>
                <td className="py-2.5 px-3 text-slate-600">안 보임</td>
              </tr>
              <tr className="hover:bg-slate-800/40 bg-indigo-950/20">
                <td className="py-2.5 px-3 font-bold text-amber-300">상현달 (오른쪽 반달)</td>
                <td className="py-2.5 px-3 text-slate-400">음력 7~8일</td>
                <td className="py-2.5 px-3">낮 12시</td>
                <td className="py-2.5 px-3 text-sky-300 font-bold">저녁 6시</td>
                <td className="py-2.5 px-3">자정 (0시)</td>
                <td className="py-2.5 px-3 text-amber-400 font-bold">남쪽 하늘 (남중)</td>
                <td className="py-2.5 px-3 text-sky-300">서쪽 하늘 (짐)</td>
                <td className="py-2.5 px-3 text-slate-600">안 보임</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="py-2.5 px-3 font-bold text-amber-300">보름달 / 망 (둥근달)</td>
                <td className="py-2.5 px-3 text-slate-400">음력 15일</td>
                <td className="py-2.5 px-3 text-sky-300 font-bold">저녁 6시</td>
                <td className="py-2.5 px-3 text-sky-300 font-bold">자정 (0시)</td>
                <td className="py-2.5 px-3 text-sky-300 font-bold">새벽 6시</td>
                <td className="py-2.5 px-3 text-amber-400 font-bold">동쪽 하늘 (뜸)</td>
                <td className="py-2.5 px-3 text-amber-400 font-bold">남쪽 하늘 (남중)</td>
                <td className="py-2.5 px-3 text-amber-400 font-bold">서쪽 하늘 (짐)</td>
              </tr>
              <tr className="hover:bg-slate-800/40 bg-indigo-950/20">
                <td className="py-2.5 px-3 font-bold text-amber-300">하현달 (왼쪽 반달)</td>
                <td className="py-2.5 px-3 text-slate-400">음력 22~23일</td>
                <td className="py-2.5 px-3">자정 (0시)</td>
                <td className="py-2.5 px-3 text-sky-300 font-bold">새벽 6시</td>
                <td className="py-2.5 px-3">낮 12시</td>
                <td className="py-2.5 px-3 text-slate-600">안 보임</td>
                <td className="py-2.5 px-3 text-amber-400 font-bold">동쪽 하늘 (뜸)</td>
                <td className="py-2.5 px-3 text-amber-400 font-bold">남쪽 하늘 (남중)</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="py-2.5 px-3 font-bold text-amber-300">그믐달</td>
                <td className="py-2.5 px-3 text-slate-400">음력 26~27일</td>
                <td className="py-2.5 px-3">새벽 3시</td>
                <td className="py-2.5 px-3">아침 9시</td>
                <td className="py-2.5 px-3">오후 3시</td>
                <td className="py-2.5 px-3 text-slate-600">안 보임</td>
                <td className="py-2.5 px-3 text-slate-600">안 보임</td>
                <td className="py-2.5 px-3 text-amber-400 font-bold">동쪽 하늘</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
