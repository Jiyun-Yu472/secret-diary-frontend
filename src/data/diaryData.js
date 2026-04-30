export const initialEntries = [
  {
    id: "entry-1",
    title: "조용한 아침의 시작",
    date: "2026-04-29",
    mood: "차분함",
    privacy: "private",
    tags: ["아침", "생각"],
    content:
      "도시가 시끄러워지기 전에 일어나 오늘 꼭 지키고 싶은 마음을 적었다. 맑은 정신, 따뜻한 차, 조용한 방. 다시 시작할 수 있을 것 같은 아침이었다.",
    media: [],
    accent: "mint"
  },
  {
    id: "entry-2",
    title: "작지만 용감했던 일",
    date: "2026-04-28",
    mood: "기대됨",
    privacy: "open",
    tags: ["성장", "일"],
    content:
      "완벽하지 않은 아이디어를 먼저 꺼내 보았다. 걱정했던 일은 일어나지 않았고, 하루가 조금 더 넓어진 느낌이었다.",
    media: [],
    accent: "coral"
  },
  {
    id: "entry-3",
    title: "비가 그친 뒤",
    date: "2026-04-24",
    mood: "포근함",
    privacy: "private",
    tags: ["산책", "기억"],
    content:
      "오늘 밤 거리는 새로 칠한 것처럼 반짝였다. 누군가에게는 평범한 장면이지만, 내가 알아차렸기 때문에 오래 남을 순간이 되었다.",
    media: [],
    accent: "blue"
  }
];

export const communityEntries = [
  {
    id: "public-1",
    title: "퇴근길에 본 노을",
    author: "민서",
    authorNote: "매일의 작은 장면을 기록해요",
    date: "2026-04-27",
    mood: "따뜻함",
    privacy: "open",
    tags: ["퇴근", "노을"],
    content:
      "지하철역 계단을 올라오는데 하늘이 주황색으로 접혀 있었다. 오늘 하루가 조금 힘들었지만, 그 장면 하나로 마음이 풀렸다.",
    accent: "coral"
  },
  {
    id: "public-2",
    title: "처음 만든 파스타",
    author: "지훈",
    authorNote: "혼자 사는 일상을 적습니다",
    date: "2026-04-26",
    mood: "뿌듯함",
    privacy: "open",
    tags: ["요리", "도전"],
    content:
      "면은 조금 덜 익었고 소스는 생각보다 짰다. 그래도 내가 만든 저녁이라는 이유만으로 꽤 근사했다.",
    accent: "mint"
  },
  {
    id: "public-3",
    title: "오래된 친구와 통화",
    author: "하린",
    authorNote: "사람과 마음에 대한 기록",
    date: "2026-04-25",
    mood: "그리움",
    privacy: "open",
    tags: ["친구", "통화"],
    content:
      "서로 바쁘다는 말을 반복하다가도, 통화가 시작되니 예전처럼 웃었다. 멀어진 줄 알았던 시간이 잠깐 가까워졌다.",
    accent: "blue"
  },
  {
    id: "public-4",
    title: "도서관 창가 자리",
    author: "유나",
    authorNote: "읽고 쓰는 시간을 좋아해요",
    date: "2026-04-23",
    mood: "집중됨",
    privacy: "open",
    tags: ["도서관", "공부"],
    content:
      "창가 자리에 앉으니 종이 넘기는 소리와 햇빛이 같이 들어왔다. 해야 할 일은 많았지만 이상하게 조급하지 않았다.",
    accent: "violet"
  }
];

export const filters = [
  { id: "all", label: "전체" },
  { id: "open", label: "공개" },
  { id: "private", label: "비공개" }
];

export const moods = ["차분함", "기대됨", "포근함", "집중됨", "뒤숭숭함"];

export function formatDate(value) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00`));
}
