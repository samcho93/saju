# 다섯 갈래 운명 지도

생년월일시(양력·음력), 태어난 곳, 이름을 한 번 넣어 두면 **오늘의 운세**와 띠별 운세를 날마다 간단히 보여 주고(12월부터 음력 1월 말까지는 신년 운세도 함께), **운명 지도**에서 선천 · 후천 · 현재 · 미래를 엮은 전체 풀이와 선택형 궁합을 보여 주는 웹앱입니다. 설치형 웹앱(PWA)이라 휴대폰 홈 화면에 추가해 앱처럼 쓸 수 있고, 한 번 연 뒤에는 오프라인에서도 열립니다.

- 앱: https://samcho93.github.io/saju/
- 모든 계산은 브라우저 안에서만 이뤄집니다. 입력한 정보는 서버로 보내지 않고, 이 기기의 브라우저 저장소(localStorage)에만 남습니다.

## 홈 화면에 추가하기

- **iPhone (Safari):** 공유 버튼 → "홈 화면에 추가"
- **Android (Chrome):** 메뉴 → "앱 설치" 또는 "홈 화면에 추가"
- **PC (Chrome/Edge):** 주소창 오른쪽의 설치 아이콘

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 전체 (화면, 계산, 한자 획수 표, 음력 변환표 포함) |
| `manifest.webmanifest` | 앱 이름, 아이콘, 색 |
| `sw.js` | 오프라인 캐시 (앱 화면은 캐시, 글꼴은 처음 쓴 뒤 캐시) |
| `icons/` | 앱 아이콘 |

## 계산 근거

- 절기와 천체 위치는 천문 근사식으로 계산합니다 (행성 오차 약 1° 이내).
- 한국 출생은 1954~61년 표준시(UTC+8:30)와 1948~51 · 1955~60 · 1987~88년 서머타임을 보정합니다.
- 한자 획수는 KS X 1001 한자 4,888자를 Unicode Unihan의 부수 정보로 원획 환산했습니다.
- 풀이는 여러 전통 해석 규칙을 엮은 것이며, 과학적으로 예측력이 입증된 방법이 아닙니다.

## 서드파티

- [korean-lunar-calendar](https://www.npmjs.com/package/korean-lunar-calendar) 0.4.0 (MIT License, Copyright (c) 2022 Jinil Lee): 한국천문연구원 기준 음력·양력 변환. `index.html` 안에 포함되어 있습니다.
- Unicode Unihan Database (Unicode License): 한자 부수·획수 데이터.
- 글꼴: Nanum Myeongjo, IBM Plex Sans KR (SIL Open Font License, Google Fonts).
