import { Story } from '../types';

export const stories: Story[] = [
  {
    id: 'park-morning',
    text: '출근길, 버스 정류장 옆 작은 공원에서 낙엽과 캔이 눈에 띄었어요.',
    choices: [
      { label: '걸으면서 보이는 쓰레기 3개 줍기', tag: 'outdoor' },
      { label: '회사 도착 후 재활용 정리부터 시작하기', tag: 'campus' },
    ],
  },
  {
    id: 'dorm-lunch',
    text: '점심시간, 사무실 탕비실에 일회용 컵들이 쌓여 있어요.',
    choices: [
      { label: '개인 텀블러로 커피 테이크아웃하기', tag: 'campus' },
      { label: '퇴근 후 집에서 주방 세제 리필 점검하기', tag: 'home' },
    ],
  },
  {
    id: 'home-evening',
    text: '저녁에 집에 돌아오니 택배 박스와 아이스팩이 쌓여 있어요.',
    choices: [
      { label: '아이스팩 재사용/수거처로 분리하기', tag: 'home' },
      { label: '내일 출근길 재활용 분리수거 챌린지 준비', tag: 'campus' },
    ],
  },
  {
    id: 'weekend-walk',
    text: '주말 산책 중, 강가 산책로에 페트병이 흩어져 있어요.',
    choices: [
      { label: '산책 끝날 때까지 보이는 페트병 3개 수거', tag: 'outdoor' },
      { label: '집에 돌아가 재사용 가능 용기 목록 정리', tag: 'home' },
    ],
  },
];

