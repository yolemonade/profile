# Portfolio

박시현의 개인 기술 아카이브. Next.js App Router, TypeScript, Tailwind CSS v4, Lucide.

## 실행

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 정적 생성 빌드
```

빌드 결과는 `out/`에 생성됩니다. 서버 없이 정적 호스팅할 수 있습니다.

## GitHub Pages 배포

- 압축의 `portfolio/` 안에 있는 파일을 저장소 최상위에 올립니다. `.github/` 폴더도 포함합니다.
- 기본 브랜치를 `main`으로 설정합니다.
- 저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 선택합니다.
- main에 push하거나 Actions에서 Deploy portfolio to GitHub Pages를 실행합니다.
- 워크플로가 저장소 경로와 배포 주소를 자동 적용합니다. 프로젝트 상세 페이지, 게임 iframe, 이미지, 이력서 PDF 경로에도 반영됩니다.

Vercel에서도 저장소를 연결해 배포할 수 있습니다. `NEXT_PUBLIC_SITE_URL`에 실제 배포 주소를 설정하세요. Supabase는 현재 필요하지 않으며, 추후 로그인이나 데이터 저장 기능이 생기면 연결할 수 있습니다.

로컬에서 하위 경로 배포를 점검하려면:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio NEXT_PUBLIC_SITE_URL=https://yourname.github.io/portfolio npm run build
```

`npm run start`는 정적 export용 서버가 아닙니다. 빌드 후 `npx serve out`으로 확인하세요.


## 배포 전에 채울 것

| 파일 | 항목 |
| --- | --- |
| `content/site.ts` | `url` (배포 도메인), `links.github`, `links.email`, `links.linkedin` |
| `content/site.ts` | `resumePdf` — `public/resume.pdf`를 넣고 `"/resume.pdf"`로 지정 |
| `content/projects/*.ts` | 프로젝트별 `image`, `links`(GitHub, 데모) |
| `content/projects/archive.ts` | 저주 번역기, 공간 음향, 감정 분석의 기간 (`"—"`이면 화면에 표시되지 않음) |
| `content/projects/bureau.ts` | 미반납 밤 관리국 제작 기간 |

비어 있는 링크(`""`)는 화면에 나오지 않습니다. 실제 주소가 생겼을 때만 채우세요.

## 구조

```
app/                      페이지 (Home, Projects, [slug], About, Resume, Contact)
components/               UI 컴포넌트
  blocks/render-blocks    상세 페이지 본문 블록 렌더러
content/                  모든 내용 (화면 로직과 분리)
  site.ts                 이름, 소개, 링크
  projects/*.ts           프로젝트 한 개당 파일 하나
  experience.ts           학력, 대회, 수상, 활동
  skills.ts               기술 스택과 사용한 프로젝트
public/play/              브라우저에서 바로 플레이하는 HTML 게임
```

## 새 프로젝트 추가

1. `content/projects/`에 파일을 하나 만들고 `Project` 타입으로 작성합니다.
2. `content/projects/index.ts`의 배열에 넣습니다. 배열 순서가 화면 순서입니다.
3. `featured: true`면 메인 화면 Selected Projects에 나옵니다. 그리드 자리는 순서대로 정해집니다: 1번 큰 영역(7열×2행), 2·3번 오른쪽 영역(5열), 4번 아래 독립 영역(5열), 5·6번 내부 그리드(7열). 7번째부터는 아래에 작은 영역으로 이어 붙습니다. 자리 구성은 `components/featured-grid.tsx`에서 바꿉니다.

상세 페이지 본문은 섹션마다 블록 배열로 씁니다. 목차는 섹션에서 자동으로 만들어집니다.

| 블록 | 용도 |
| --- | --- |
| `p`, `list`, `table`, `note` | 문단, 목록, 표, 한계·참고 |
| `code` | 코드 (복사 버튼 포함) |
| `pipeline` | 처리 흐름, 데이터 파이프라인, 시스템 구조 (5단계 이하는 데스크톱에서 가로) |
| `decision` | 처음 판단 → 관찰 → 바꾼 방식 |
| `figure` | 이미지 (클릭하면 확대) |
| `embed` | iframe (게임, 데모) |

## 다국어

문자열은 `"text"` 또는 `{ ko: "...", en: "..." }`로 씁니다. 두 언어를 모두 정적으로 렌더링하고, 상단 KR/EN 버튼이 `<html data-lang>`을 바꿔 CSS로 하나만 보여 줍니다. 텍스트 안에서는 `` `code` ``와 `**굵게**`를 쓸 수 있습니다.

## 디자인 규칙

- 기본색: `#FFFFFF` 배경, `#111111` 텍스트, `#3F3F3F` 설명, `#737373` 보조, `#F7F7F7` 보조 배경, `#E5E5E5` 구분선
- 상징색 토큰: `app/globals.css`의 `--tone-*-bg`(옅은 배경)과 `--tone-*-ink`(작은 글자용 짙은 톤). 다크 모드 값은 `.dark` 안에 있습니다.

| 톤 | 배경 | 쓰는 곳 |
| --- | --- | --- |
| `agent` Mist Blue | `#E8EEF3` | AI Agent 프로젝트 |
| `ml` Soft Lilac | `#EEEBF2` | Machine Learning 프로젝트 |
| `swe` Muted Sage | `#EAF0E9` | Software Engineering 프로젝트 |
| `personal` Pale Sand | `#F3EFE4` | 개인·창작 프로젝트 |
| `activities` Dusty Rose | `#F3E9E9` | About의 대회·수상·활동 |
| `about` Natural Ivory | `#F5F2EB` | About의 소개·학력·기술 |

- 프로젝트의 `category`에 따라 `.tone-*` 클래스가 붙고, 그 안에서 `--cat`, `--cat-bg`(Tailwind `text-cat`, `bg-cat-bg`)를 씁니다.
- 상징색은 카드 대표 이미지 배경, 분야 글자, 상세 페이지의 흐름도와 요약 라벨에만 씁니다. 제목과 본문은 흑백입니다.
- 분야는 색과 함께 항상 이름으로 표시합니다.
- 성과 수치는 큰 숫자 카드로 만들지 않고, 프로젝트 본문의 표와 문단에서 측정 맥락과 함께 씁니다.
