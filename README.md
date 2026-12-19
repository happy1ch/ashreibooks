# 아쉐레이 ASHREI BOOKS — 출판사 공식 홈페이지

- 도메인: **https://ashreibooks.com** (GitHub Pages, `happy1ch/ashreibooks` 공개 저장소)
- 디자인: 순백 `#FFFFFF` + 1px 격자 + 잉크 `#111111` + 불꽃 레드 `#B91C1C` — 스위스 그리드 매거진, 모서리 반경 0px
- 글꼴: Noto Sans KR (자가 호스팅 `assets/fonts/NotoSansKR.woff2`)

## 구성

1. **히어로 (`01`)** — 아쉐레이(ASHREI BOOKS) · "17세기 청교도 원전을 한국어로 온전하게" · 1권 새 캔바 앞표지 플레이트
2. **서지 (`02`)** — `assets/js/books.js`의 `window.ASHREI_BOOKS`로 렌더링 (100권 확장형)
   - `tier: "edition"` → 표지 있는 서지 테이블 행
   - `tier: "preview"` → 예정작 프리뷰 카드 (04~06권)
3. **1강 발췌 (`03`)** — 『복음적 예배』 제1강 인용 + 흐름 + 미리보기 모달(글자 크기 조절)
4. **출판사 소개 · 번역 원칙 (`04`)** — 원전 정본 대조 · 개역개정 성경 인용 · 역주 · 묵상·나눔 질문
5. **판본 · 정오표 (`05`)** — 현행 판본 `AS01 · K261218-03`, 오탈자 제보, 소식
6. **문의 · 푸터 (`06`)** — 카카오톡 채널(`https://pf.kakao.com/_xlJrxmX`) · choi@happych.org · 사업자등록번호 789-98-01865 · 출판사 신고확인증 제 512-2025-000004 호

## 도서 추가 방법

`assets/js/books.js`의 `window.ASHREI_BOOKS` 배열에 객체 하나를 추가하고 `git push`하면 끝입니다.
(필드 설명과 7권 추가 예시가 `books.js` 주석에 있습니다. 표지는 `assets/img/covers/`에 세로 1000×1480 JPEG로 둡니다.)
새 책을 낼 때는 `index.html`의 티커·소식·히어로 인덱스 문구도 함께 갱신합니다.

## 로컬 확인

```bash
python3 -m http.server 8000 --directory work/ashreibooks-site
```

## 파일

```
index.html                페이지 한 장 (6개 섹션 + 1강 미리보기 모달 + JSON-LD)
robots.txt · sitemap.xml  ashreibooks.com 기준
assets/css/style.css      디자인 토큰·전체 스타일
assets/js/books.js        도서 데이터 배열 (ASHREI_BOOKS)
assets/js/main.js         서지·예정작 렌더링, 모달, 인덱스 이동
assets/img/covers/        vol1.jpg · vol2.jpg · vol3.jpg
assets/img/og.jpg         공유 미리보기 1200×630
assets/fonts/             NotoSansKR.woff2
```
