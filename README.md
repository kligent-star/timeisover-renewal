# TIME IS OVER 홈페이지 개편본

Netlify에 배포하기 좋은 Eleventy(11ty) 정적 사이트입니다. 매일 말씀카드를 `/admin/` 관리자 화면에서 올릴 수 있도록 Decap CMS 설정을 포함했습니다.

## 포함된 기능

- 모바일 우선 반응형 디자인
- 첫 화면: 핵심 메시지, 말씀, CTA 버튼
- 말씀카드 목록 및 개별 상세 페이지
- `/admin/` 관리자 화면에서 말씀카드 작성/이미지 업로드
- SEO 기본 메타태그, sitemap.xml, robots.txt
- Netlify 빌드 설정 포함

## 로컬에서 확인하기

```bash
npm install
npm run start
```

브라우저에서 `http://localhost:8080` 접속

## Netlify 배포 방법

1. 이 폴더를 GitHub 새 저장소에 업로드합니다.
2. Netlify에서 **Add new site → Import an existing project**를 선택합니다.
3. GitHub 저장소를 연결합니다.
4. Build command: `npm run build`
5. Publish directory: `_site`
6. 배포 후 `https://timeisover.netlify.app/admin/`로 접속하면 관리자 화면이 열립니다.

## 관리자 로그인 방식

기본 `src/admin/config.yml`은 가장 간단한 Decap CMS + Netlify Git Gateway 방식으로 되어 있습니다. 다만 Netlify 공식문서에서는 Git Gateway 신규 사용을 더 이상 권장하지 않는다고 안내합니다. 기존 Netlify 사이트에서 Git Gateway를 켤 수 있으면 아래를 진행하세요.

1. Netlify Dashboard에서 **Identity**를 활성화합니다.
2. **Identity → Services → Git Gateway**를 활성화합니다.
3. **Identity → Invite users**에서 본인 이메일을 초대합니다.
4. `/admin/`로 접속해 로그인 후 말씀카드를 작성합니다.

Git Gateway가 안 되면 `src/admin/config.github-example.yml`을 참고하세요. `repo: your-github-id/timeisover-renewal` 부분을 본인 GitHub 저장소명으로 바꾼 뒤 `config.yml`에 적용하면 GitHub 계정으로 로그인하는 방식으로 바꿀 수 있습니다.

## 말씀카드 올리는 방법

1. `/admin/` 접속
2. `말씀카드` 클릭
3. `New 말씀카드` 클릭
4. 제목, 날짜, 성경구절, 이미지, 요약, 본문 입력
5. `Publish` 클릭
6. Netlify가 자동 재배포하면 사이트에 반영됩니다.

## 기존 주소에 적용하기

기존 Netlify 사이트가 `timeisover.netlify.app`라면, Netlify에서 이 새 GitHub 저장소를 기존 사이트에 연결하거나 새 사이트 배포 후 도메인을 이전하면 됩니다.
