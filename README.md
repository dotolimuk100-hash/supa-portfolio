# supa-portfolio

Next.js 포트폴리오의 작품 관리 주소는 /admin입니다. Payload가 작품과 관리자 계정을 Supabase PostgreSQL의 portfolio_cms 스키마에 저장합니다. 대표 이미지는 Supabase Storage의 portfolio-media 공개 버킷을 사용합니다.

## 내 컴퓨터에서 실행

1. Node.js 22.23.5 이상인 22.x 버전을 설치하세요. PowerShell에서 node -v로 확인합니다.
2. 프로젝트 루트에 .env.local 파일이 없으면 .env.example을 복사하세요. Supabase 프로젝트의 Connect → Session pooler에서 PostgreSQL 연결 문자열을 복사해 DATABASE_URL에 입력하세요. 비밀번호 자리에는 URL 인코딩한 데이터베이스 비밀번호를 넣습니다.
3. PAYLOAD_SECRET에는 충분히 긴 무작위 값을 넣으세요. 기존 .env.local에 생성되어 있으면 그 값을 유지하세요. 새 환경에서는 node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"로 만들 수 있습니다.
4. 터미널에서 npm.cmd install, npm.cmd run dev를 차례로 실행하세요. 개발 모드가 지정한 DB에 CMS 테이블을 생성합니다.
5. http://127.0.0.1:3000/admin 에서 첫 관리자 계정을 만든 뒤 작품을 등록하세요. 소개만 먼저 저장해도 됩니다. 대표 이미지는 버킷에 업로드한 후 작품의 대표 이미지 경로에 파일 경로를 입력하세요. http://127.0.0.1:3000 에서 확인합니다.

## 배포

Vercel에서 GitHub 저장소를 가져오고 Node.js 22.x와 .env.example에 있는 세 환경변수를 설정하세요. PAYLOAD_SECRET은 배포 간에 유지합니다. 개발 DB에서 npm.cmd run migrate:create로 초기 마이그레이션 파일을 생성해 Git에 포함하세요. 새로운 운영 DB를 대상으로 DATABASE_URL을 설정하고 npm.cmd run migrate를 실행한 뒤 배포합니다. 개발 모드로 테이블을 만든 DB에 초기 마이그레이션을 중복 적용하지 마세요. 새 운영 DB는 배포를 공개하기 전에 관리자 계정을 먼저 생성하세요.

## 검증

npm.cmd run generate:importmap, npm.cmd run typecheck, npm.cmd run build 순서로 확인하세요. npm.cmd run dev 또는 build도 관리자 import map을 먼저 생성합니다.
