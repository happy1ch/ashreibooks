/* ==========================================================================
   아쉐레이(ASHREI BOOKS) 도서 데이터 — 100권 확장형
   --------------------------------------------------------------------------
   새 책을 낼 때는 아래 window.ASHREI_BOOKS 배열에 객체 하나만 추가하면
   서지 테이블(tier: "edition") 또는 예정작 프리뷰(tier: "preview")가
   자동으로 갱신됩니다. 권 번호(volume) 순으로 자동 정렬됩니다.

   필수 필드
     id           : 앵커 id (영문 소문자·하이픈)             예) "gospel-worship"
     volume       : 선집 권 번호 (숫자, 정렬 기준)            예) 1
     tier         : "edition"(표지 있는 서지 행) | "preview"(표지 없는 예정작 카드)
     title        : 제목
     author       : 지은이 (한글 표기)
     authorEn     : 지은이 영문 원명 (검색·병기용)             예) "Jeremiah Burroughs"
     translator   : 옮긴이                                    예) "최성광"
     status       : "available" | "upcoming" | "preparing"
     statusLabel  : 상태 문구                                   예) "판매 중"
     statusNote   : 상태 칸 작은 글씨 (줄바꿈은 <br>)

   edition 전용 필드
     original     : 원제·연도 한 줄                              예) "GOSPEL-WORSHIP · 1648"
     subtitle     : 부제
     format       : 판형 · 쪽수                                  예) "신국판 356쪽"
     price        : 종이책 정가                                   예) "18,000원"
     priceNote    : 정가 칸 작은 글씨 (전자책 등, <br> 허용)
     sourceNote   : 원전 판본 메모                                예) "1648년 런던 초판 완역"
     cover        : "assets/img/covers/vol1.jpg" (세로 1000×1480 권장)
     coverAlt     : 표지 대체 텍스트
     coverNote    : 표지 아래 작은 메모 (선택)                     예) "표지 시안"
     edition      : 판본 코드 (선택)                              예) "AS01 · K261218-03"
     publishedAt  : 초판 발행 시기 "YYYY-MM" 또는 "YYYY-MM-DD" (선택)   예) "2026-12"
     publishedNote: 발행·판매 상태 메모 (선택, 표시용 아님)            예) "초판 발행(ISBN 기준) 2026. 12. · 전자책 교보 검수 중"
     actions      : [{ type: "preview" | "link", label, href?, external?, style? }]

   preview 전용 필드
     original     : 원제·원전 판본 한 줄
     note         : 진행 상황 한 줄

   선택 필드
     subtitle / tagline — 있으면 함께 표시됩니다.
   ========================================================================== */

window.ASHREI_BOOKS = [
  /* ── 제1권 ─────────────────────────────────────────────────────────── */
  {
    id: "gospel-worship",
    volume: 1,
    tier: "edition",
    title: "복음적 예배",
    subtitle: "하나님의 이름을 거룩하게 하는 올바른 예배의 방식 · 말씀 · 성찬 · 기도",
    original: "GOSPEL-WORSHIP · 1648",
    author: "제러마이어 버로스",
    authorEn: "Jeremiah Burroughs",
    translator: "최성광",
    cover: "assets/img/covers/vol1.jpg",
    coverAlt: "아쉐레이 청교도 선집 1권 『복음적 예배』 앞표지 — 제러마이어 버로스 지음 · 최성광 옮김",
    coverNote: "",
    status: "available",
    statusLabel: "판매 중",
    statusNote: "교보문고 POD 판매 중 (v2.5.1 개정 교체 검수중)<br>ISBN 979-11-993506-0-1",
    format: "신국판 356쪽",
    price: "18,000원",
    priceNote: "전자책 12,000원 (교보 검수 중 · 오픈 일정 조율 중)<br>ISBN 979-11-993506-1-8",
    sourceNote: "1648년 런던 초판 완역",
    edition: "AS01 · K261224-01",
    publishedAt: "2026-12-25",
    publishedNote: "초판 발행(ISBN 기준) 2026. 12. 25. · POD 교체 검수중 · eBook 재검수 진행 (성탄절·교보 적체로 리뉴얼 오픈 12.28~31 예상)",
    actions: [
      { type: "preview", label: "1강 →" },
      {
        type: "link",
        label: "교보 ↗",
        href: "https://search.kyobobook.co.kr/search?keyword=9791199350601",
        external: true,
        style: "line"
      }
    ]
  },

  /* ── 제2권 ─────────────────────────────────────────────────────────── */
  {
    id: "redeemers-tears",
    volume: 2,
    tier: "edition",
    title: "구원자의 눈물",
    subtitle: "잃어버린 영혼을 향한 그리스도의 눈물",
    original: "THE REDEEMER’S TEARS · 1822",
    author: "존 하우",
    authorEn: "John Howe",
    translator: "최성광",
    cover: "assets/img/covers/vol2.jpg",
    coverAlt: "아쉐레이 청교도 선집 2권 『구원자의 눈물』 앞표지 — 존 하우(John Howe) 지음 · 최성광 옮김",
    coverNote: "최종 표지",
    status: "upcoming",
    statusLabel: "출간 예정",
    statusNote: "출간 예정 (교보 표지 정정·검수 중 · 오픈 일정 조율 중)<br>ISBN 979-11-993506-2-5",
    format: "신국판 240쪽",
    price: "15,000원",
    priceNote: "전자책 10,000원 (정정 표지 검수중)<br>ISBN 979-11-993506-3-2",
    sourceNote: "1822년 런던 F. Westley 전집 제4권(글래스고 Chalmers and Collins 공동 판매) 완역 · 1837년 글래스고판 대조",
    edition: "AS02 · K261224-02",
    publishedAt: "2026-12-28",
    publishedNote: "발행 예정(ISBN 기준) 2026. 12. 28. · eBook 정정 표지 검수중 · POD 표지 정정 반려 회신 대기 · 실제 오픈 연말~1월 초 예상",
    actions: [
      {
        type: "link",
        label: "출간 문의 →",
        href: "mailto:choi@happych.org?subject=%5B%EC%95%84%EC%89%90%EB%A0%88%EC%9D%B4%5D%20%E3%80%8E%EA%B5%AC%EC%9B%90%EC%9E%90%EC%9D%98%20%EB%88%88%EB%AC%BC%E3%80%8F%20%EB%AC%B8%EC%9D%98",
        style: "line"
      }
    ]
  },

  /* ── 제3권 ─────────────────────────────────────────────────────────── */
  {
    id: "effectual-calling",
    volume: 3,
    tier: "edition",
    title: "효력 있는 부르심과 선택",
    subtitle: "자기 부르심과 선택을 분별하고 확신하는 길 · 열여섯 편의 설교",
    original: "EFFECTUAL CALLING AND ELECTION · 1653/1655",
    author: "크리스토퍼 러브",
    authorEn: "Christopher Love",
    translator: "최성광",
    cover: "assets/img/covers/vol3.jpg",
    coverAlt: "아쉐레이 청교도 선집 3권 『효력 있는 부르심과 선택』 앞표지",
    coverNote: "표지 시안",
    status: "upcoming",
    statusLabel: "출간 예정",
    statusNote: "2027년 1월 4일 발행 예정 · ISBN 접수 (발급 후 교보 등록)<br>ISBN 979-11-993506-4-9 (접수)",
    format: "신국판 396쪽",
    price: "20,000원",
    priceNote: "전자책 13,000원<br>ISBN 979-11-993506-5-6 (접수)",
    sourceNote: "1655 · 1653년판 대조 복원 완역",
    edition: "AS03 · K261224-03",
    publishedAt: "2027-01-04",
    publishedNote: "발행 예정(ISBN 기준) 2027. 01. 04. · 12.24 국립중앙도서관 ISBN 2건 접수 완료 (12.28 오전 발급 예상) · 발급 후 교보 등록",
    actions: [
      {
        type: "link",
        label: "출간 문의 →",
        href: "mailto:choi@happych.org?subject=%5B%EC%95%84%EC%89%90%EB%A0%88%EC%9D%B4%5D%20%E3%80%8E%ED%9A%A8%EB%A0%A5%20%EC%9E%88%EB%8A%94%20%EB%B6%80%EB%A5%B4%EC%8B%AC%EA%B3%BC%20%EC%84%A0%ED%83%9D%E3%80%8F%20%EB%AC%B8%EC%9D%98",
        style: "line"
      }
    ]
  },

  /* ── 제4~6권 예정작 프리뷰 ─────────────────────────────────────────── */
  {
    id: "gospel-conversation",
    volume: 4,
    tier: "preview",
    title: "복음에 합당한 삶",
    original: "GOSPEL CONVERSATION · 1656",
    author: "제러마이어 버로스",
    authorEn: "Jeremiah Burroughs",
    translator: "최성광",
    status: "preparing",
    statusLabel: "준비 중",
    note: "빌립보서 1:27 · 전 10강 — 초벌 번역 완료, 부록 번역 중"
  },
  {
    id: "spiritual-worship",
    volume: 5,
    tier: "preview",
    title: "영적 예배에 관하여",
    original: "COMPLETE WORKS, VOL. 1 · 1864",
    author: "스티븐 차녹",
    authorEn: "Stephen Charnock",
    translator: "최성광",
    status: "preparing",
    statusLabel: "준비 중",
    note: "요한복음 4:24 강해 · 해제와 본문 21장 — 2차 교정 준비 중"
  },
  {
    id: "true-worship",
    volume: 6,
    tier: "preview",
    title: "참된 예배",
    original: "1632년 제2판 · 요한복음 4:20–24 강해",
    author: "아서 힐더삼",
    authorEn: "Arthur Hildersham",
    translator: "최성광",
    status: "preparing",
    statusLabel: "준비 중",
    note: "전 19강 — 2차 교정 준비 중"
  }
];

/* --------------------------------------------------------------------------
   새 책 추가 예시 — 7권부터는 아래 형식을 그대로 복사해 채우면 됩니다.

  // ① 표지가 나온 책 → 서지 테이블 한 행
  {
    id: "book-id",
    volume: 7,
    tier: "edition",
    title: "제목",
    subtitle: "부제",
    original: "ORIGINAL TITLE · 1650",
    author: "지은이",
    authorEn: "Author Name",
    translator: "최성광",
    cover: "assets/img/covers/vol7.jpg",
    coverAlt: "아쉐레이 청교도 선집 7권 앞표지",
    coverNote: "표지 시안",
    status: "preparing",          // available | upcoming | preparing
    statusLabel: "준비 중",
    statusNote: "번역 · 교정 진행 중<br>정가 · ISBN 확정 중",
    format: "신국판 · 쪽수 미정",
    price: "확정 중",
    priceNote: "종이책 · 전자책",
    sourceNote: "원전 판본 메모",
    actions: []
  },

  // ② 표지 전 예정작 → 예정작 프리뷰 카드
  {
    id: "book-id-preview",
    volume: 8,
    tier: "preview",
    title: "제목",
    original: "ORIGINAL TITLE · 1650",
    author: "지은이",
    authorEn: "Author Name",
    translator: "최성광",
    status: "preparing",
    statusLabel: "준비 중",
    note: "진행 상황 한 줄"
  },
   -------------------------------------------------------------------------- */
