import { QuizQuestion, ExperimentTask } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '우주에서 바라볼 때, 달의 공전 궤도 상의 어느 위치에 있든 항상 태양 빛을 받아 밝게 빛나는 부분은 어디일까요?',
    options: [
      '지구를 향한 쪽 절반',
      '태양을 향한 쪽 절반 (오른쪽 절반)',
      '달의 전체 면적',
      '달의 뒷면 절반'
    ],
    correctAnswer: 1,
    category: '원리이해',
    explanation: '달은 스스로 빛을 내지 못하고 태양 빛을 반사합니다. 따라서 우주 시점에서 보면 공전 위치와 상관없이 항상 태양을 향하고 있는 쪽(오른쪽 절반)만 밝게 빛납니다.',
    hint: '태양은 항상 오른쪽에 고정되어 있어 오른쪽 방향 평행 광선을 내보냅니다.'
  },
  {
    id: 2,
    question: '음력 7~8일경 저녁 6시 무렵, 남쪽 하늘에서 관측되는 오른쪽 반쪽이 밝은 반달의 이름은 무엇인가요?',
    options: ['초승달', '상현달', '하현달', '그믐달'],
    correctAnswer: 1,
    category: '위상종류',
    targetAngle: 90,
    explanation: '태양-지구-달이 90도를 이루는 위치에서는 지구 관찰자가 볼 때 달의 오른쪽 반쪽이 밝게 보입니다. 이를 상현달이라 하며 저녁 6시경 남쪽 하늘에서 보입니다.',
    hint: 'D자 모양으로 오른쪽 반쪽이 밝고 활의 줄이 위쪽에 있는 모양입니다.'
  },
  {
    id: 3,
    question: '저녁 6시경 동쪽 하늘에서 떠올라, 자정에 남쪽 하늘을 거쳐, 새벽 6시경 서쪽 하늘로 지는 달은 밤새도록 볼 수 있습니다. 이 달의 위상과 음력 날짜는?',
    options: [
      '상현달 (음력 7~8일)',
      '망/보름달 (음력 15일)',
      '하현달 (음력 22~23일)',
      '삭 (음력 1일)'
    ],
    correctAnswer: 1,
    category: '관측시각',
    targetAngle: 180,
    explanation: '태양과 달이 지구를 중심으로 180도 반대편에 위치하는 보름달(망)은 태양이 질 때(저녁 6시) 동쪽에서 떠서 밤새 하늘을 traverses한 뒤 태양이 뜰 때(새벽 6시) 서쪽으로 집니다.',
    hint: '지구 전체 관찰자 방향에서 밤인 동안 내내 하늘에 떠 있는 완벽한 둥근 달입니다.'
  },
  {
    id: 4,
    question: '새벽 6시경 남쪽 하늘에서 가장 높게(남중) 관측되는 왼쪽 반쪽이 밝은 반달은 무엇인가요?',
    options: ['상현달', '초승달', '하현달', '그믐달'],
    correctAnswer: 2,
    category: '관측시각',
    targetAngle: 270,
    explanation: '달의 공전 각도가 270도 위치에 있을 때는 자정(0시)에 동쪽에서 떠올라 새벽 6시경 남쪽 하늘에 다다릅니다. 이때 관찰자 기준 왼쪽 반쪽이 밝은 하현달로 보입니다.',
    hint: '자정에 떠서 새벽 남쪽 하늘을 지키는 C자 반대 모양의 반달입니다.'
  },
  {
    id: 5,
    question: '음력 3~4일경 해가 진 직후(저녁 6시경) 서쪽 하늘에서 잠시 보였다가 금방 지는 눈썹 모양의 달은?',
    options: ['그믐달', '초승달', '상현달', '하현달'],
    correctAnswer: 1,
    category: '위상종류',
    targetAngle: 45,
    explanation: '삭(0도)을 조금 지나 공전 각도가 약 45도에 달했을 때, 오른쪽 테두리가 얇게 빛나는 초승달이 됩니다. 저녁 서쪽 하늘에서 잠깐 볼 수 있습니다.',
    hint: '오른쪽이 볼록한 얇은 눈썹 달입니다.'
  },
  {
    id: 6,
    question: '북극 상공에서 지구와 달을 내려다볼 때, 지구의 자전 방향과 달의 공전 방향은 각각 어느 방향일까요?',
    options: [
      '지구 자전: 시계방향 / 달 공전: 반시계방향',
      '지구 자전: 반시계방향 / 달 공전: 반시계방향',
      '지구 자전: 시계방향 / 달 공전: 시계방향',
      '지구 자전: 반시계방향 / 달 공전: 시계방향'
    ],
    correctAnswer: 1,
    category: '원리이해',
    explanation: '북반구(북극 상공)에서 보았을 때 지구의 자전 방향과 달의 공전 방향은 모두 서쪽에서 동쪽으로 회전하는 [반시계방향]입니다.',
    hint: '지구 자전과 달 공전은 둘 다 북극 기준 동일한 방향(반시계방향)으로 일어납니다.'
  }
];

export const EXPERIMENT_TASKS: ExperimentTask[] = [
  {
    id: 1,
    title: '미션 1: 상현달 위치 배치하기',
    taskDescription: '저녁 6시경 남쪽 하늘에 뜨고 오른쪽 반쪽이 밝게 빛나는 [상현달]이 되도록 달의 궤도 위치를 맞추세요.',
    targetPhaseName: '상현달',
    targetAngle: 90,
    targetTime: 'sunset',
    targetSkyDirection: '남쪽',
    hint: '달이 지구의 북쪽(상단, 태양과 90도 각도)에 위치해야 합니다.',
    explanation: '정답입니다! 각도가 90도일 때 저녁 6시 지평선 관찰자 시선에서 오른쪽 절반이 밝은 상현달로 관측됩니다.'
  },
  {
    id: 2,
    title: '미션 2: 보름달(망) 위치 배치하기',
    taskDescription: '태양의 완벽한 반대편에 위치하여 밤새도록(저녁 6시~새벽 6시) 밝게 빛나는 [보름달]을 만드세요.',
    targetPhaseName: '보름달',
    targetAngle: 180,
    targetTime: 'midnight',
    targetSkyDirection: '남쪽',
    hint: '지구를 사이에 두고 태양의 반대쪽(좌측, 180도)에 달을 올려놓으세요.',
    explanation: '축하합니다! 180도 위치에서는 달의 밝은 면 전체가 지구를 향해 완전한 보름달(망)이 됩니다.'
  },
  {
    id: 3,
    title: '미션 3: 하현달 위치 배치하기',
    taskDescription: '새벽 6시경 남쪽 하늘에 오르고, 자정에 동쪽에서 떠오르는 [하현달] 위치에 달을 배치하세요.',
    targetPhaseName: '하현달',
    targetAngle: 270,
    targetTime: 'sunrise',
    targetSkyDirection: '남쪽',
    hint: '지구 아래쪽(남쪽, 270도 각도)에 달을 배치해 보세요.',
    explanation: '훌륭합니다! 270도 위치에서는 새벽 6시 남쪽 관찰자 시선에서 왼쪽 절반이 밝은 하현달이 보입니다.'
  },
  {
    id: 4,
    title: '미션 4: 초승달 위치 배치하기',
    taskDescription: '음력 3~4일경 해가 진 직후(저녁 6시) 서쪽 하늘에 얇게 보이는 [초승달]의 위치를 찾으세요.',
    targetPhaseName: '초승달',
    targetAngle: 45,
    targetTime: 'sunset',
    targetSkyDirection: '서쪽',
    hint: '삭(0도)과 상현달(90도) 사이인 약 45도 지점에 달을 배치하세요.',
    explanation: '완벽합니다! 45도 부근 위치에서 저녁 6시 서쪽 하늘에 오른쪽이 살짝 빛나는 초승달이 관측됩니다.'
  }
];
