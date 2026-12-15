// 멍데이트 장소 데이터 — 팀 저장소 inventory/inventory-v1.csv · inventory/scores.csv · inventory/top3.md 기준
// 모르는 값은 null 로 둔다 (화면에서 "확인 필요"로 보인다). 지어낸 값을 넣지 않는다.
// indoor: true 실내 / false 야외 / null 모름
// closedDays: 0=일 ~ 6=토, null = 휴무일 모름
// bigDog: 크기 관련 안내 문장 / bigDogAlways: 대형견 공간 상시 / bigDogDay: 대형견 데이 요일
window.MUNG_PLACES = [
  {
    id: 1, name: "풍암생활체육공원 반려견놀이터", gu: "서구", kind: "공공 반려견놀이터",
    indoor: false, shade: true, pool: false, bigDog: "대형견 공간 따로 있음", bigDogAlways: true,
    fee: "무료 (동물등록 QR 인증)", hours: "10:00~19:00", closeHour: 19, closedDays: [1],
    teamScore: 54, caution: null,
    tags: ["그늘막", "대형견 공간", "무료"],
    review: { no: 262, text: "평일 오전 시간이라 사람도 많지 않았고" },
    source: "KBS 영상·개인 블로그 (운영 주체 서구청 자료 없음)"
  },
  {
    id: 2, name: "개구쟁이", gu: "북구", kind: "애견카페",
    indoor: false, shade: null, pool: false, bigDog: "월요일 대형견 데이", bigDogDay: 1,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 48, caution: "입장 크기 기준이 자료마다 다름 (12kg·20kg)",
    tags: ["천연잔디 약 3,000평", "월요일 대형견 데이"],
    review: null,
    source: "광주광역시 기사·유튜브 TOP7 영상"
  },
  {
    id: 3, name: "아벤티노의 농장", gu: "서구", kind: "애견동반 카페",
    indoor: false, shade: null, pool: false, bigDog: null,
    fee: "반려견 입장료 무료", hours: null, closeHour: null, closedDays: [3],
    teamScore: 48, caution: "울타리 없음 — 부름이 안 되는 아이는 조심",
    tags: ["넓은 정원", "연못", "주차장"],
    review: null,
    source: "2026년 개인 블로그 후기 2건·유튜브"
  },
  {
    id: 5, name: "눈보뛰", gu: "광산구", kind: "애견카페",
    indoor: false, shade: null, pool: true, bigDog: "체급별 요금 (7·15·23kg)",
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 40, caution: null,
    tags: ["천연잔디 약 1,500평", "소형견 운동장", "애견 수영장"],
    review: { no: 18, text: "체급별 요금 안내" },
    source: "유튜브 TOP7 영상·정리 글 (최근 자료 2025년)"
  },
  {
    id: 4, name: "크레즈(KREDS)", gu: "광산구", kind: "애견동반 카페",
    indoor: false, shade: null, pool: false, bigDog: null,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 38, caution: "주말엔 앞 웨딩홀 때문에 길이 복잡할 수 있음",
    tags: ["넓은 잔디 마당", "첨단"],
    review: null,
    source: "블로그 정리 글·유튜브"
  },
  {
    id: 6, name: "헤이블루", gu: "서구", kind: "애견동반 카페",
    indoor: false, shade: null, pool: false, bigDog: null,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 36, caution: null,
    tags: ["잔디 운동장", "11/28 반려견 축제"],
    review: null,
    source: "블로그 정리 글·축제 안내 글"
  },
  {
    id: 14, name: "멍쥬르", gu: "서구", kind: "애견카페·호텔·유치원",
    indoor: null, shade: null, pool: false, bigDog: null,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 28, caution: null,
    tags: ["애견호텔", "애견유치원"],
    review: null,
    source: "유튜브 브이로그"
  },
  {
    id: 11, name: "양림동 펭귄마을", gu: "남구", kind: "산책·사진 명소",
    indoor: false, shade: null, pool: false, bigDog: null,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 24, caution: "펭귄 조형물을 무서워하는 아이도 있음",
    tags: ["산책", "사진 명소"],
    review: null,
    source: "반려견 하루 코스 유튜브"
  },
  {
    id: 12, name: "캄포펫그라운드", gu: "광산구", kind: "애견카페",
    indoor: false, shade: null, pool: false, bigDog: null,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 24, caution: null,
    tags: ["천연잔디"],
    review: null,
    source: "반려견 하루 코스 유튜브"
  },
  {
    id: 8, name: "크릉크릉", gu: "광산구", kind: "애견카페",
    indoor: null, shade: null, pool: false, bigDog: null,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 22, caution: null,
    tags: ["강아지 간식", "생일 파티룸 (예약제)"],
    review: null,
    source: "유튜브 TOP7 영상"
  },
  {
    id: 9, name: "파파스그라운드", gu: "서구", kind: "실내 애견카페",
    indoor: true, shade: null, pool: false, bigDog: null,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 22, caution: null,
    tags: ["실내 약 100평", "강아지 빵·음료"],
    review: null,
    source: "유튜브 TOP7 영상"
  },
  {
    id: 13, name: "마이힙독", gu: "북구", kind: "애견카페",
    indoor: false, shade: null, pool: false, bigDog: null,
    fee: null, hours: null, closeHour: null, closedDays: null,
    teamScore: 18, caution: null,
    tags: ["넓은 잔디 운동장"],
    review: null,
    source: "첨단 애견카페 브이로그"
  }
];
