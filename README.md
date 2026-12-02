# supa-portfolio

Next.js App Router로 작품을 표시하고 Keystatic으로 작품명, 소개, 대표 이미지 경로를 편집합니다. 편집한 JSON 파일은 content/projects에 저장됩니다. 이미지는 Supabase Storage에서 제공합니다.

## 로컬 실행

Node.js 22와 npm을 사용합니다. 프로젝트 폴더에서 다음 명령을 실행하세요.

```powershell
Copy-Item .env.example .env.local
npm.cmd install
npm.cmd run dev
```

공개 페이지는 http://127.0.0.1:3000 이고 편집기는 http://127.0.0.1:3000/keystatic 입니다. 최초에는 빈 목록이 표시됩니다. 편집기에서 작품을 생성하고 저장한 다음 공개 페이지를 새로고침하세요. 제목과 소개만 입력한 작품은 Supabase 연결 전에도 표시할 수 있습니다. 첫 설치가 성공하면 package-lock.json을 Git에 포함하세요.

## Supabase 이미지 저장소

Docker가 실행 중이면 프로젝트 폴더에서 `npx supabase start`로 로컬 서비스를 시작합니다. 원격 프로젝트를 사용할 때는 Supabase에서 프로젝트를 만든 뒤 아래 명령으로 연결하고 마이그레이션을 적용하세요.

```powershell
npx supabase login
npx supabase link --project-ref iewasxcwgtukkebgtbgo
npx supabase db push
```

공개 이미지 주소에는 NEXT_PUBLIC_SUPABASE_URL을 사용합니다. 기본 예시에는 이 프로젝트의 URL이 들어 있습니다. 로컬 Supabase를 사용할 때는 .env.local에서 로컬 API URL로 변경하세요. 대시보드에서 portfolio-media 공개 버킷에 이미지를 올린 뒤 버킷 안 경로(예: covers/poster.webp)를 Keystatic에 입력하세요.

## Vercel 배포와 편집

1. 이 폴더를 GitHub 저장소에 올리고 Vercel에서 가져옵니다. 이 폴더가 저장소 루트라면 Root Directory는 기본값을 사용합니다. Framework Preset은 Next.js, Node.js는 22.x입니다.
2. 이미지를 사용할 Vercel 환경에 .env.example의 NEXT_PUBLIC_SUPABASE_URL 값을 등록하고 배포합니다. GitHub 편집 설정 전에도 커밋된 작품을 공개할 수 있습니다.
3. 배포 사이트에서 편집하려면 NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO를 owner/repository 형식으로 설정합니다. 로컬에서 같은 값을 설정하고 개발 서버를 재시작한 뒤 /keystatic에서 GitHub App 설정 절차를 진행합니다. 생성된 앱을 대상 저장소에 설치합니다.
4. GitHub App에 배포 도메인의 OAuth 콜백 URL https://도메인/api/keystatic/github/oauth/callback 을 등록합니다. 앱 설정 과정에서 발급된 KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET, KEYSTATIC_SECRET, NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG를 Vercel에 등록하고 재배포합니다. 비밀값은 저장소에 커밋하지 마세요.
5. 배포 도메인의 /keystatic에서 로그인하고 작품을 저장합니다. Vercel이 해당 브랜치의 커밋을 배포한 뒤 공개 페이지를 확인하세요.

## 검증

```powershell
npm.cmd run typecheck
npm.cmd run build
```

편집기를 로컬 파일 모드로 사용하려면 .env.local의 NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO 값을 비워 두세요. 프로덕션에서는 GitHub 저장소 설정이 있을 때만 편집 화면과 API가 열립니다.
