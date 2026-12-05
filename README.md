# 써본 메신저로 나이 맞춰드립니다

가입 없이 약 2분. 써본 메신저만 누르면 메신저 나이를 맞춰 주는 모바일 퀴즈예요. 답은 서버로 나가지 않고, 이 브라우저 안에서만 계산해요.

메신저·채팅·쪽지 타일 90개, 한 장에 9개, 모두 10장입니다.

## 실행

```bash
npm install
npm run dev
```

개발 서버는 [http://127.0.0.1:43123/](http://127.0.0.1:43123/) 입니다. `VITE_BASE`를 주면 그 경로로 열립니다.

```bash
npm run sim    # 출생 연도 시뮬레이션
npm run lint
npm run build  # dist/ 정적 파일
npm run preview
```

## 배포 (GitHub Pages)

`main`에 푸시하면 `.github/workflows/deploy.yml`이 `VITE_BASE=/messenger-age-quiz/`와 `VITE_SITE_URL=https://cutejapanesegirl.github.io/messenger-age-quiz/`로 빌드한 `dist/`를 GitHub Pages로 올립니다. 주소는 [https://cutejapanesegirl.github.io/messenger-age-quiz/](https://cutejapanesegirl.github.io/messenger-age-quiz/) 입니다.

저장소 Settings → Pages → Build and deployment에서 Source를 **GitHub Actions**로 두어야 합니다. 앱은 한 페이지라 라우터가 없고, 없는 주소로 들어와도 퀴즈가 열리도록 `dist/404.html`에 `index.html`을 복사합니다. 파비콘과 터치 아이콘은 `base` 아래로 나갑니다. 공유 링크와 Open Graph 이미지는 `VITE_SITE_URL`이 있으면 그 절대 주소이고, 없으면 `VERCEL_PROJECT_PRODUCTION_URL`에 `https://`를 붙여 쓰며, 그것도 없으면 `/` 상대 경로입니다. Vercel은 같은 정적 빌드를 도메인 루트(`/`)에서 제공합니다. 웹 매니페스트 파일은 없습니다.

## 추정은 어떻게 하나요

출생 연도를 1952–2016년 격자로 두고, 약한 사전분포에서 시작합니다. 퀴즈를 많이 푸는 나이대에 아주 살짝만 기웁니다.

각 메신저에는 대략의 유행 구간(시작·전성기·사그라짐)과, 그때 주로 쓰던 나이대가 있습니다. 어떤 출생 연도에 “써봤다”가 나올 확률은, 그 사람이 그 나이대에 겹친 해 중 가장 높은 값입니다. 전성기 침투율(그 나이대 중 실제로 쓴 비율)을 곱해요. 카카오톡처럼 거의 모든 세대가 쓴 앱은 확률이 평평해서 나이를 거의 움직이지 않습니다. 삐삐, 아이러브스쿨, 버디버디, 제페토처럼 창이 좁은 앱이 나이를 가릅니다.

누른 타일은 “썼다”의 증거, 화면에 나왔는데 안 누른 타일은 부드러운 “안 썼다”의 증거입니다. 건너뛴 화면은 계산에 넣지 않아요. 아직 안 나온 메신저는 모른 채로 둡니다.

다음 장은, 아직 안 나온 것 중에서 현재 추정이 갈리는 메신저를 고릅니다. 같은 시대 앱은 한 장에 두 개까지라, 화면이 한 세대로만 채워지지 않아요. 첫 장은 누구나 아는 9개로 고정입니다.

결과는 사후분포의 중앙값(만 나이)과 10–90% 구간입니다. 마지막에 실제 만 나이를 적으면, 그 오차를 이 기기의 `localStorage`에만 조금 남기고 다음 판의 사전분포를 최대 4년 안에서 옮깁니다. 이번 결과는 바꾸지 않아요.

전성기 연도는 공개된 출시·종료 시점과 국내에서 체감되던 유행을 기준으로 잡은 추정치입니다. 재미로 보는 테스트예요.

글꼴은 [Jua](https://fonts.google.com/specimen/Jua), [IBM Plex Sans KR](https://fonts.google.com/specimen/IBM+Plex+Sans+KR) (SIL Open Font License)입니다.
