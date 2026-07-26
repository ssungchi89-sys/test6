import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { HelpCircle, CheckCircle, XCircle, Award, RotateCcw, ArrowRight, Lightbulb, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizViewProps {
  onGoToAngle?: (angle: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ onGoToAngle }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isSubmitted) return;

    setIsSubmitted(true);
    const isCorrect = selectedOption === currentQ.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setShowHint(false);
    } else {
      setQuizFinished(true);
      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setShowHint(false);
    setQuizFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8">
      
      {/* Quiz Finished Summary Screen */}
      {quizFinished ? (
        <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto text-amber-400">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-white">
              개념 퀴즈 완수! 🎉
            </h2>
            <p className="text-sm text-slate-400">
              달의 위상 변화 핵심 개념 문제를 모두 풀었습니다.
            </p>
          </div>

          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 inline-block min-w-[240px]">
            <span className="text-xs text-slate-400 block mb-1">최종 점수</span>
            <span className="text-4xl font-extrabold text-amber-400">
              {score} / {QUIZ_QUESTIONS.length}
            </span>
            <p className="text-xs text-slate-300 mt-2 font-medium">
              {score === QUIZ_QUESTIONS.length
                ? '만점입니다! 중3 과학 달의 위상 마스터입니다 🌟'
                : '수고하셨습니다! 틀린 문제 개념을 복습해 보세요.'}
            </p>
          </div>

          <div>
            <button
              onClick={handleRestart}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2 mx-auto"
            >
              <RotateCcw className="w-4 h-4" /> 다시 도전하기
            </button>
          </div>
        </div>
      ) : (
        /* Quiz Active Player Card */
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-6">
          
          {/* Progress Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 font-bold border border-indigo-800/50">
                문제 {currentIndex + 1} / {QUIZ_QUESTIONS.length}
              </span>
              <span className="text-slate-400 font-medium">[{currentQ.category}]</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400">현재 점수:</span>
              <span className="text-amber-400 font-bold text-sm">{score}점</span>
            </div>
          </div>

          {/* Question Title */}
          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              Q{currentIndex + 1}. {currentQ.question}
            </h3>
          </div>

          {/* Options List */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctAnswer;

              let btnStyle = 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-800/80';
              if (isSubmitted) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200 font-bold';
                } else {
                  btnStyle = 'bg-slate-950/50 border-slate-900 text-slate-500';
                }
              } else if (isSelected) {
                btnStyle = 'bg-indigo-950/90 border-indigo-500 text-indigo-100 font-semibold';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isSubmitted}
                  className={`w-full p-3.5 rounded-xl border text-xs sm:text-sm text-left transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-slate-800/80 flex items-center justify-center font-bold text-xs shrink-0">
                      {idx + 1}
                    </span>
                    <span>{opt}</span>
                  </div>

                  {isSubmitted && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />}
                  {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Hint Button */}
          {!isSubmitted && (
            <div className="flex justify-end pt-1">
              <button
                onClick={() => setShowHint(!showHint)}
                className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
              >
                <Lightbulb className="w-3.5 h-3.5" /> 힌트 {showHint ? '접기' : '보기'}
              </button>
            </div>
          )}

          {/* Hint Box */}
          {showHint && !isSubmitted && (
            <div className="bg-amber-950/30 border border-amber-800/40 p-3 rounded-xl text-xs text-amber-200 space-y-1 animate-fadeIn">
              <span className="font-bold flex items-center gap-1">💡 힌트:</span>
              <p>{currentQ.hint}</p>
            </div>
          )}

          {/* Explanation Box (Shows after submitting) */}
          {isSubmitted && (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className={`text-xs font-bold flex items-center gap-1.5 ${
                  selectedOption === currentQ.correctAnswer ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {selectedOption === currentQ.correctAnswer ? (
                    <>
                      <CheckCircle className="w-4 h-4" /> 정답입니다!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" /> 오답입니다.
                    </>
                  )}
                </span>

                {currentQ.targetAngle !== undefined && onGoToAngle && (
                  <button
                    onClick={() => onGoToAngle(currentQ.targetAngle!)}
                    className="text-[11px] text-sky-400 hover:text-sky-300 underline font-semibold"
                  >
                    실험실에서 해당 위치 확인 ➔
                  </button>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>[해설]</strong> {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Action Footer Button */}
          <div className="flex justify-end pt-2">
            {!isSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs transition-all shadow-md shadow-amber-500/20"
              >
                정답 제출하기
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md shadow-indigo-600/30 flex items-center gap-1.5"
              >
                다음 문제 <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
