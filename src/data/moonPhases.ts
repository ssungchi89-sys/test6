import { MoonPhaseInfo } from '../types';

export const MOON_PHASES: MoonPhaseInfo[] = [
  {
    id: 'new_moon',
    name: '삭 (New Moon)',
    shortName: '삭',
    englishName: 'New Moon',
    angle: 0,
    angleRange: [340, 20],
    lunarDay: '음력 1일경',
    litPercentage: 0,
    litSide: 'none',
    visibleTime: '관측 불가 (태양과 같은 방향에 위치)',
    riseTime: '아침 6시경 (동쪽)',
    transitTime: '낮 12시경 (남쪽)',
    setTime: '저녁 6시경 (서쪽)',
    summary: '달이 태양과 같은 방향에 있어 지구에서 어두운 면만 보여 보이지 않는 상태입니다.',
    description: '달이 지구와 태양 사이에 위치하여 태양빛을 받는 밝은 반구는 태양 쪽을 향하고, 지구 쪽은 그늘진 어두운 반구가 향합니다. 따라서 밤하늘에 달이 보이지 않습니다.',
    keyExamPoints: [
      '달이 태양과 같은 방향(각도 0°)에 위치함',
      '태양과 함께 떠서 함께 지므로 지구에서 보이지 않음',
      '음력 1일 무렵의 위상'
    ]
  },
  {
    id: 'waxing_crescent',
    name: '초승달 (Waxing Crescent)',
    shortName: '초승달',
    englishName: 'Waxing Crescent',
    angle: 45,
    angleRange: [20, 70],
    lunarDay: '음력 3~4일경',
    litPercentage: 25,
    litSide: 'right',
    visibleTime: '저녁 6시경 서쪽 하늘 (초저녁에 잠시 관측)',
    riseTime: '아침 9시경 (동쪽)',
    transitTime: '오후 3시경 (남쪽)',
    setTime: '밤 9시경 (서쪽)',
    summary: '초저녁 서쪽 하늘에서 오른쪽 부분이 눈썹 모양으로 얇게 보이는 달입니다.',
    description: '삭을 지나 달이 공전함에 따라 오른쪽 테두리가 조금씩 빛나기 시작합니다. 해가 진 직후(저녁 6시경) 서쪽 하늘에 낮게 떠 있다가 금방 서쪽 지평선 아래로 집니다.',
    keyExamPoints: [
      '오른쪽이 볼록한 눈썹 모양 (D자 형태의 오른쪽)',
      '저녁 6시경 서쪽 하늘에서 관측됨',
      '자정에는 이미 지평선 아래로 져서 볼 수 없음'
    ]
  },
  {
    id: 'first_quarter',
    name: '상현달 (First Quarter)',
    shortName: '상현달',
    englishName: 'First Quarter',
    angle: 90,
    angleRange: [70, 110],
    lunarDay: '음력 7~8일경',
    litPercentage: 50,
    litSide: 'right',
    visibleTime: '저녁 6시경 남쪽 하늘 ~ 자정경 서쪽 하늘',
    riseTime: '낮 12시경 (동쪽)',
    transitTime: '저녁 6시경 (남쪽)',
    setTime: '자정경 (서쪽)',
    summary: '오른쪽 반이 밝게 보이는 반달로, 저녁 무렵 남쪽 하늘에서 볼 수 있습니다.',
    description: '태양-지구-달이 직각(90°)을 이루는 위치입니다. 낮 12시에 동쪽에서 떠서, 해가 질 무렵(저녁 6시) 남쪽 하늘 가장 높은 곳에 떠 있고, 자정 무렵 서쪽 지평선으로 집니다. 활의 줄(현)이 위쪽(상)에 있는 모양이라 상현달이라 부릅니다.',
    keyExamPoints: [
      '오른쪽 반쪽이 밝은 반달 (D 모양)',
      '저녁 6시경 남쪽 하늘에서 가장 높게 위치(남중)',
      '자정경에 서쪽 하늘로 짐'
    ]
  },
  {
    id: 'waxing_gibbous',
    name: '차오르는 달 (Waxing Gibbous)',
    shortName: '차오르는 달',
    englishName: 'Waxing Gibbous',
    angle: 135,
    angleRange: [110, 160],
    lunarDay: '음력 11~12일경',
    litPercentage: 75,
    litSide: 'right',
    visibleTime: '저녁 무렵 동남쪽 하늘 ~ 새벽녘 서쪽 하늘',
    riseTime: '오후 3시경 (동쪽)',
    transitTime: '밤 9시경 (남쪽)',
    setTime: '새벽 3시경 (서쪽)',
    summary: '상현달을 지나 보름달이 되기 전, 오른쪽이 대부분 둥글게 차오른 달입니다.',
    description: '상현달보다 더 많이 차올라 오른쪽 면의 75% 이상이 밝게 보입니다. 초저녁에 동남쪽 하늘에서 발견되어 밤 9시경 남쪽 하늘을 거쳐 새벽녘에 서쪽으로 집니다.',
    keyExamPoints: [
      '보름달에 가깝게 차오르는 단계',
      '오른쪽 부위가 크게 부풀어 오름',
      '초저녁부터 밤늦게까지 오랫동안 관측 가능'
    ]
  },
  {
    id: 'full_moon',
    name: '망 / 보름달 (Full Moon)',
    shortName: '보름달',
    englishName: 'Full Moon',
    angle: 180,
    angleRange: [160, 200],
    lunarDay: '음력 15일경 (보름)',
    litPercentage: 100,
    litSide: 'full',
    visibleTime: '저녁 6시(동쪽) ~ 자정(남쪽) ~ 새벽 6시(서쪽) [밤새도록 관측]',
    riseTime: '저녁 6시경 (동쪽)',
    transitTime: '자정경 (남쪽)',
    setTime: '새벽 6시경 (서쪽)',
    summary: '지구가 태양과 달 사이에 있어 달의 전체 면이 완벽한 둥근 모양으로 보이는 달입니다.',
    description: '태양-지구-달이 일직선(180°)에 위치하여, 달의 밝은 반구 전체가 지구를 향합니다. 해가 지는 저녁 6시경 동쪽 지평선에서 떠올라, 자정에 남쪽 하늘 가장 높은 곳에 오고, 해가 뜨는 새벽 6시경 서쪽으로 집니다.',
    keyExamPoints: [
      '완전한 둥근 모양 (100% 발광)',
      '태양 반대편(180°)에 위치함',
      '저녁 6시 동쪽 출발 ➔ 자정 남쪽 ➔ 새벽 6시 서쪽 (밤새 관측 가능)'
    ]
  },
  {
    id: 'waning_gibbous',
    name: '기울어가는 달 (Waning Gibbous)',
    shortName: '기울어가는 달',
    englishName: 'Waning Gibbous',
    angle: 225,
    angleRange: [200, 250],
    lunarDay: '음력 18~19일경',
    litPercentage: 75,
    litSide: 'left',
    visibleTime: '늦은 밤 동쪽 하늘 ~ 아침 서쪽 하늘',
    riseTime: '밤 9시경 (동쪽)',
    transitTime: '새벽 3시경 (남쪽)',
    setTime: '아침 9시경 (서쪽)',
    summary: '보름달을 지나 오른쪽부터 조금씩 찌그러져 왼쪽이 크게 밝은 달입니다.',
    description: '보름달을 지난 뒤 오른쪽부터 어두워지기 시작합니다. 왼쪽 면의 75% 이상이 밝게 빛나며, 늦은 밤에 동쪽에서 떠올라 새벽을 거쳐 아침까지 하늘에 떠 있습니다.',
    keyExamPoints: [
      '보름달 이후 오른쪽부터 어두워짐',
      '왼쪽 부분이 부풀어 오른 모양',
      '밤늦게 떠올라 새벽과 아침 서쪽 하늘에서 보임'
    ]
  },
  {
    id: 'third_quarter',
    name: '하현달 (Third Quarter)',
    shortName: '하현달',
    englishName: 'Third Quarter',
    angle: 270,
    angleRange: [250, 290],
    lunarDay: '음력 22~23일경',
    litPercentage: 50,
    litSide: 'left',
    visibleTime: '자정경 동쪽 하늘 ~ 새벽 6시경 남쪽 하늘 ~ 낮 12시 서쪽',
    riseTime: '자정경 (동쪽)',
    transitTime: '새벽 6시경 (남쪽)',
    setTime: '낮 12시경 (서쪽)',
    summary: '왼쪽 반이 밝게 보이는 반달로, 새벽 무렵 남쪽 하늘에서 볼 수 있습니다.',
    description: '태양-지구-달이 270° 각도를 이룹니다. 자정에 동쪽 하늘에서 떠올라, 해가 뜨는 새벽 6시경 남쪽 하늘 가장 높은 곳에 오고, 낮 12시에 서쪽으로 집니다. 활의 줄(현)이 아래쪽(하)을 향해 있어 하현달이라 부릅니다.',
    keyExamPoints: [
      '왼쪽 반쪽이 밝은 반달 (C자 반대 모양)',
      '자정에 동쪽에서 떠오름',
      '새벽 6시경 남쪽 하늘에서 가장 높게 관측됨'
    ]
  },
  {
    id: 'waning_crescent',
    name: '그믐달 (Waning Crescent)',
    shortName: '그믐달',
    englishName: 'Waning Crescent',
    angle: 315,
    angleRange: [290, 340],
    lunarDay: '음력 26~27일경',
    litPercentage: 25,
    litSide: 'left',
    visibleTime: '새벽 6시경 동쪽 하늘 (동트기 전 잠시 관측)',
    riseTime: '새벽 3시경 (동쪽)',
    transitTime: '오전 9시경 (남쪽)',
    setTime: '오후 3시경 (서쪽)',
    summary: '새벽녘 동쪽 하늘에서 왼쪽 부분이 눈썹 모양으로 얇게 보이는 달입니다.',
    description: '하현달을 지나 삭으로 가기 전의 단계입니다. 새벽 3시경 동쪽에서 떠올라 동트기 전(새벽 6시경) 동쪽 하늘에 얇은 C자 모양 눈썹 달로 보이다가, 날이 밝으면 태양 빛에 묻혀 보이지 않습니다.',
    keyExamPoints: [
      '왼쪽이 볼록한 C자 모양 눈썹달',
      '새벽녘 동쪽 하늘에서 잠시 관측됨',
      '초저녁에는 전혀 볼 수 없음'
    ]
  }
];

export function getMoonPhaseByAngle(angle: number): MoonPhaseInfo {
  // Normalize angle 0 ~ 360
  const normalized = ((angle % 360) + 360) % 360;

  // Find exact preset match or calculated range match
  if (normalized >= 337.5 || normalized < 22.5) return MOON_PHASES[0]; // 삭 (0)
  if (normalized >= 22.5 && normalized < 67.5) return MOON_PHASES[1]; // 초승달 (45)
  if (normalized >= 67.5 && normalized < 112.5) return MOON_PHASES[2]; // 상현달 (90)
  if (normalized >= 112.5 && normalized < 157.5) return MOON_PHASES[3]; // 차오르는달 (135)
  if (normalized >= 157.5 && normalized < 202.5) return MOON_PHASES[4]; // 보름달 (180)
  if (normalized >= 202.5 && normalized < 247.5) return MOON_PHASES[5]; // 기울어가는달 (225)
  if (normalized >= 247.5 && normalized < 292.5) return MOON_PHASES[6]; // 하현달 (270)
  return MOON_PHASES[7]; // 그믐달 (315)
}

export function convertAngleToLunarDay(angle: number): number {
  const normalized = ((angle % 360) + 360) % 360;
  // Synodic month is approx 29.53 days
  const day = (normalized / 360) * 29.53;
  return Math.round(day * 10) / 10;
}
