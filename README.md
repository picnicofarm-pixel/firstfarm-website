# 퍼스트팜 기업 홈페이지

스마트농업 구축, 디지털 운영, 교육 콘텐츠, 지역·공공 협력을 소개하는 React 기반 기업 홈페이지입니다.

## 실행

```powershell
npm.cmd install
npm.cmd run dev
```

## 빌드

```powershell
npm.cmd run build
```

## 주요 경로

- `/` 메인
- `/about` 회사소개
- `/business` 사업영역
- `/solutions` 솔루션
- `/picnico` 피크니코 소개 및 네이버 플레이스
- `/solutions/smart-farm`, `/platform`, `/education`, `/soopdok` 솔루션 상세
- `/projects` 프로젝트
- `/partnership` 파트너십
- `/ir` IR
- `/news` 소식
- `/contact` 문의
- `/admin` 관리자 시제품

## 콘텐츠 저장

관리자 임시 편집 내용은 브라우저 `localStorage`에 저장됩니다. 공개 콘텐츠를 게시하려면 Vercel 환경 변수 `ADMIN_PASSWORD`, `GITHUB_TOKEN`을 설정해야 합니다. 게시하면 `public/site-content.json`이 GitHub에 저장되고 연결된 Vercel 프로젝트에서 다시 배포됩니다.

## 콘텐츠 원칙

확인되지 않은 고객, 프로젝트 성과, 매출, 인증·특허·수상, 연락처 등의 정보는 표시하지 않습니다. 실제 자료가 필요한 영역은 관리자 입력용 플레이스홀더로 남겨 두었습니다.
