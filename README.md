# 다섯 갈래 운명 지도

생년월일시(양력·음력), 태어난 곳, 이름을 한 번 넣어 두면 **오늘의 운세**와 띠별 운세를 날마다 간단히 보여 주고(12월부터 음력 1월 말까지는 신년 운세도 함께), **운명 지도**에서 선천 · 후천 · 현재 · 미래를 엮은 전체 풀이와 선택형 궁합을 보여 주는 웹앱입니다. 고민되는 선택이 있을 때는 **산가지 점**에서 휴대폰을 흔들어 주역 64괘 점괘와 풀이를 받을 수 있습니다(흔들림을 감지하지 못하는 기기에서는 대나무 통을 누르거나 두드려서 흔듭니다). 설치형 웹앱(PWA)이라 휴대폰 홈 화면에 추가해 앱처럼 쓸 수 있고, 한 번 연 뒤에는 오프라인에서도 열립니다.

- 앱: https://samcho93.github.io/saju/
- 모든 계산은 브라우저 안에서만 이뤄집니다. 입력한 정보는 서버로 보내지 않고, 이 기기의 브라우저 저장소(localStorage)에만 남습니다.

## 네이티브 앱 (Android · iOS)

같은 화면을 [Capacitor](https://capacitorjs.com)로 감싼 앱입니다. 앱에서는 웹에 없는 기능이 더해집니다.

- 매일 아침 오늘의 운세 알림 (시각 선택, 2주치를 미리 예약하고 앱을 열 때마다 새로 맞춤)
- 산가지 점에서 흔들 때와 점괘가 나올 때 진동
- 글꼴까지 앱 안에 들어 있어 인터넷 없이 동작
- Android 뒤로 가기 버튼으로 화면 이동, 처음 화면에서는 앱 종료

### Android
- `main`에 올리면 GitHub Actions(**Android 앱 빌드**)가 테스트용 APK를 만듭니다. Actions 탭 → 실행 기록 → Artifacts의 `saju-debug-apk`를 받아 휴대폰에 설치합니다.
- Play 스토어용 AAB는 저장소 Settings → Secrets and variables → Actions에 아래 네 값을 넣으면 함께 만들어집니다.
  - `ANDROID_KEYSTORE_BASE64`: 업로드 키(.jks)를 base64로 바꾼 값
  - `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`
- 키 만들기: `keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000` 후 `base64 -w0 upload.jks`

### iOS
- Mac에서 `npm install` → `npm run ios`로 Xcode를 열고, Signing에서 팀을 고른 뒤 Product → Archive로 App Store Connect에 올립니다.
- GitHub Actions(**iOS 빌드 확인**)는 서명 없이 컴파일만 확인합니다.

### 직접 빌드할 때
```
npm install          # Node 24 이상
npm run sync         # index.html 등을 www/로 모으고 android·ios 프로젝트에 복사
npm run android      # Android Studio 열기
```
앱 ID는 Android와 iOS 모두 `com.samdori.saju`입니다(`android/app/build.gradle`, `capacitor.config.json`). iOS 번들 ID도 같습니다(`ios/App/App.xcodeproj`). 스토어에 처음 올리기 전에만 바꿀 수 있습니다.

## 홈 화면에 추가하기

- **iPhone (Safari):** 공유 버튼 → "홈 화면에 추가"
- **Android (Chrome):** 메뉴 → "앱 설치" 또는 "홈 화면에 추가"
- **PC (Chrome/Edge):** 주소창 오른쪽의 설치 아이콘

산가지 점의 흔들기 감지는 HTTPS로 연 페이지에서만 동작합니다. iPhone은 처음 흔들 때 동작 및 방향 접근을 허용해야 합니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 전체 (화면, 계산, 한자 획수 표, 음력 변환표 포함) |
| `manifest.webmanifest` | 앱 이름, 아이콘, 색 |
| `sw.js` | 오프라인 캐시 (앱 화면은 캐시, 글꼴은 처음 쓴 뒤 캐시) |
| `icons/` | 앱 아이콘 |
| `fonts/` | Pretendard 글꼴 (SIL Open Font License, `Pretendard-OFL.txt`) |
| `android/`, `ios/` | 네이티브 앱 프로젝트 (Capacitor) |
| `assets/` | 앱 아이콘·시작 화면 원본 (`npx capacitor-assets generate`) |
| `privacy.html` | 개인정보처리방침 (https://samcho93.github.io/saju/privacy.html) |
| `store/` | Google Play 등록 자료: 그래픽, 스크린샷, 설명 문구, 앱 콘텐츠 답변 |

## 계산 근거

- 절기와 해·달·행성 위치는 Astronomy Engine으로 계산합니다 (오차 약 1′ 이내).
- 한국 출생은 1954~61년 표준시(UTC+8:30)와 1948~51 · 1955~60 · 1987~88년 서머타임을 보정합니다.
- 한자 획수는 KS X 1001 한자 4,888자를 Unicode Unihan의 부수 정보로 원획 환산했습니다.
- 풀이는 여러 전통 해석 규칙을 엮은 것이며, 과학적으로 예측력이 입증된 방법이 아닙니다.

## 서드파티

- [korean-lunar-calendar](https://www.npmjs.com/package/korean-lunar-calendar) 0.4.0 (MIT License, Copyright (c) 2022 Jinil Lee): 한국천문연구원 기준 음력·양력 변환. `index.html` 안에 포함되어 있습니다.
- Unicode Unihan Database (Unicode License): 한자 부수·획수 데이터.
- 글꼴: Pretendard (SIL Open Font License, 앱에 포함), Nanum Myeongjo (SIL Open Font License, Google Fonts).
- Capacitor (MIT License).
- [Astronomy Engine](https://github.com/cosinekitty/astronomy) 2.1.19 (MIT License, Copyright (c) 2019-2023 Don Cross): 해·달·행성 위치 계산. `index.html` 안에 포함되어 있습니다.
