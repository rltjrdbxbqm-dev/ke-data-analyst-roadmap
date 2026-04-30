# 한국전력공사 배전 전기원 데이터 분석가 전향 12개월 커리큘럼

한국전력공사 배전 전기원이 전기공학과 배전 실무 경험을 바탕으로 전력 데이터 분석가로 전향하기 위한 정적 웹사이트입니다.  
Vite, React, TypeScript, Tailwind CSS로 제작했고, GitHub 저장소와 Vercel을 연결하면 코드 수정 후 push만으로 자동 재배포됩니다.

> 주의: 이 프로젝트에는 실제 한국전력공사 내부 데이터, 고객 정보, 설비 위치, 내부망 정보, 정전 이력 원본, 업체명이 포함된 민감 자료가 들어 있지 않습니다. 모든 내용은 학습과 설명을 위한 가상 데이터 기준입니다.

## 배포된 사이트

- 운영 사이트: https://ke-data-analyst-roadmap.vercel.app
- GitHub 저장소: https://github.com/rltjrdbxbqm-dev/ke-data-analyst-roadmap
- 자동 재배포: `main` 브랜치에 push하면 GitHub Actions가 Vercel CLI로 프로덕션 배포를 실행합니다.

## 사용 기술

- Vite
- React
- TypeScript
- Tailwind CSS
- lucide-react
- 정적 웹사이트
- Vercel 배포 기준
- GitHub 저장소 연동 기준

## 전체 파일 구조

```text
ke-data-analyst-roadmap/
├─ index.html
├─ package.json
├─ package-lock.json
├─ vite.config.ts
├─ tsconfig.json
├─ tsconfig.app.json
├─ tsconfig.node.json
├─ tailwind.config.js
├─ postcss.config.js
├─ vercel.json
├─ .gitignore
├─ README.md
├─ .github/
│  └─ workflows/
│     └─ vercel-deploy.yml
└─ src/
   ├─ main.tsx
   ├─ App.tsx
   ├─ index.css
   ├─ vite-env.d.ts
   ├─ data/
   │  └─ curriculum.ts
   └─ components/
      ├─ Header.tsx
      ├─ Hero.tsx
      ├─ TargetProfile.tsx
      ├─ AdvantageSection.tsx
      ├─ GoalSection.tsx
      ├─ Roadmap.tsx
      ├─ CurriculumDetail.tsx
      ├─ PortfolioSection.tsx
      ├─ AISection.tsx
      ├─ StudyRoutine.tsx
      ├─ Footer.tsx
      └─ SectionHeading.tsx
```

## 로컬 실행 방법

먼저 Node.js가 설치되어 있어야 합니다. Vite 최신 버전 기준으로 Node.js 20.19 이상을 권장합니다.

```bash
cd ke-data-analyst-roadmap
npm install
npm run dev
```

터미널에 표시되는 주소로 접속합니다. 보통 아래 주소입니다.

```text
http://localhost:5173
```

## 빌드 방법

배포 전에 로컬에서 빌드가 되는지 확인합니다.

```bash
npm run build
```

빌드가 성공하면 `dist/` 폴더가 생성됩니다. 이 폴더가 Vercel에서 배포되는 정적 결과물입니다.

## 빌드 결과 미리보기

```bash
npm run preview
```

보통 아래 주소로 미리보기 서버가 실행됩니다.

```text
http://localhost:4173
```

## GitHub 저장소 생성 후 업로드 방법

1. GitHub에 로그인합니다.
2. 오른쪽 위 `+` 버튼을 누릅니다.
3. `New repository`를 클릭합니다.
4. Repository name에 예를 들어 `ke-data-analyst-roadmap`을 입력합니다.
5. Public 또는 Private을 선택합니다.
6. `Create repository`를 클릭합니다.
7. 로컬 터미널에서 아래 명령어를 실행합니다.

```bash
cd ke-data-analyst-roadmap
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/깃허브아이디/ke-data-analyst-roadmap.git
git push -u origin main
```

`깃허브아이디` 부분은 본인의 GitHub 아이디로 바꿔야 합니다.

이미 원격 저장소가 연결되어 있는지 확인하려면 아래 명령어를 사용합니다.

```bash
git remote -v
```

## Vercel 배포 방법

Vercel은 Vite 프로젝트를 자동 감지하고, GitHub 저장소와 연결하면 push할 때마다 자동으로 새 배포를 만들어 줍니다.

1. [Vercel](https://vercel.com/)에 접속합니다.
2. GitHub 계정으로 로그인합니다.
3. Dashboard에서 `Add New...` 또는 `New Project`를 클릭합니다.
4. `Import Git Repository` 화면에서 GitHub 저장소 `ke-data-analyst-roadmap`을 선택합니다.
5. 설정 화면에서 아래 값을 확인합니다.

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

6. `Deploy` 버튼을 클릭합니다.
7. 배포가 완료되면 Vercel이 제공하는 URL로 접속합니다.

예시 URL 형식은 아래와 비슷합니다.

```text
https://ke-data-analyst-roadmap.vercel.app
```

## 수정 후 자동 재배포 방법

웹페이지 내용을 수정하려면 보통 아래 파일을 고치면 됩니다.

- 월별 커리큘럼, 포트폴리오, AI 주의사항: `src/data/curriculum.ts`
- 화면 구성: `src/components/`
- 전체 연결 구조: `src/App.tsx`
- 공통 스타일: `src/index.css`

수정 후 아래 명령어를 실행합니다.

```bash
git add .
git commit -m "Update curriculum content"
git push
```

GitHub에 push되면 Vercel이 자동으로 새 빌드와 배포를 시작합니다. 배포가 끝나면 기존 Vercel URL에 최신 내용이 반영됩니다.

## GitHub Pages가 아니라 Vercel을 추천하는 이유

- Vercel은 Vite 프로젝트를 자동 감지합니다.
- Build Command와 Output Directory 설정이 단순합니다.
- GitHub 저장소와 연결하면 push할 때마다 자동 재배포됩니다.
- Preview Deployment 기능으로 main 브랜치에 합치기 전에도 미리 확인할 수 있습니다.
- 정적 사이트 배포 경험이 적어도 Dashboard에서 설정하기 쉽습니다.

GitHub Pages도 정적 사이트 배포가 가능하지만, Vite 프로젝트에서는 base path 설정이나 Actions 설정을 추가로 신경 써야 하는 경우가 있습니다. 이 프로젝트처럼 빠르게 공개 URL을 만들고 자동 재배포 흐름을 갖추려면 Vercel이 더 간단합니다.

## 폴더별 역할

| 경로 | 역할 |
| --- | --- |
| `src/data/curriculum.ts` | 커리큘럼, 로드맵, 포트폴리오, AI 주의사항 텍스트 관리 |
| `src/components/` | 섹션별 React 컴포넌트 |
| `src/App.tsx` | 전체 페이지 섹션 조립 |
| `src/main.tsx` | React 앱 진입점 |
| `src/index.css` | Tailwind CSS와 공통 스타일 |
| `tailwind.config.js` | Tailwind 색상, 그림자, 배경 확장 |
| `vercel.json` | Vercel 빌드 명령과 출력 폴더 명시 |

## 주요 명령어 요약

```bash
npm install
npm run dev
npm run build
npm run preview
```

## 참고 문서

- [Vercel Vite 공식 문서](https://vercel.com/docs/frameworks/frontend/vite)
- [Vercel Builds 공식 문서](https://vercel.com/docs/builds)
- [GitHub 원격 저장소 추가 공식 문서](https://docs.github.com/github/using-git/adding-a-remote)
