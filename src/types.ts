export type ViewMode = 'lab' | 'guide' | 'quiz' | 'experiment';

export type SpeedOption = 0.25 | 0.5 | 1 | 2 | 4;

export interface MoonPhaseInfo {
  id: string;
  name: string; // e.g. "상현달 (First Quarter)"
  shortName: string; // e.g. "상현달"
  englishName: string;
  angle: number; // nominal angle in degrees (0, 45, 90, 135, 180, 225, 270, 315)
  angleRange: [number, number]; // [startAngle, endAngle]
  lunarDay: string; // e.g. "음력 7~8일경"
  litPercentage: number; // 0 ~ 100
  litSide: 'none' | 'right' | 'left' | 'full';
  visibleTime: string; // e.g. "저녁 6시경 남쪽 하늘 ~ 자정 서쪽 하늘"
  riseTime: string; // e.g. "낮 12시경 (동쪽)"
  transitTime: string; // e.g. "저녁 6시경 (남쪽)"
  setTime: string; // e.g. "자정경 (서쪽)"
  summary: string;
  description: string;
  keyExamPoints: string[]; // 중학교 시험 출제 핵심 포인트
}

export interface SimulationState {
  angle: number; // 0 to 360 degrees
  isPlaying: boolean;
  speed: SpeedOption;
  showSunRays: boolean;
  showAngleMarkers: boolean;
  showObserver: boolean;
  observerTime: 'sunset' | 'midnight' | 'sunrise' | 'noon'; // 저녁 6시, 자정, 새벽 6시, 낮 12시
  showArrows: boolean;
  showStars: boolean;
  activePresetId?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  targetAngle?: number; // target orbit angle if relevant
  explanation: string;
  hint: string;
  category: '위상종류' | '관측시각' | '음력날짜' | '원리이해';
}

export interface ExperimentTask {
  id: number;
  title: string;
  taskDescription: string;
  targetPhaseName: string;
  targetAngle: number; // +/- 15 deg tolerance
  targetTime?: 'sunset' | 'midnight' | 'sunrise' | 'noon';
  targetSkyDirection?: '동쪽' | '남쪽' | '서쪽';
  hint: string;
  explanation: string;
}
