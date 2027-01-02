# 초인 전통문화 기회지도

기존 초인 웹사이트와 같은 Cloudflare Pages 프로젝트에서 `/opportunities/`로 제공하는 공개 페이지입니다.

## 갱신

1. 원문 검토를 마친 공고를 `opportunities/data.json`에 추가하거나 수정합니다.
2. 저장소 루트에서 `python build_opportunities.py`를 실행합니다.
3. `index.html`, `opportunities/data.json`, `opportunities/index.html`을 `master`에 반영하면 Cloudflare Pages가 배포합니다.

공개 `data.json`에는 원문 확인이 끝난 공고만 둡니다. API 키, 후보 DB, 내부 수집 로그는 이 사이트 저장소에 복사하지 않습니다.

## 이번 통합본

- 메인 지도 상단 메뉴에 `지원 · 공모` 추가
- 기존 주소 아래 `/opportunities/`로 전통문화 기회지도 추가
- 초인 로고, 포트폴리오·전통 지도 이동 링크 적용
- 6건의 확인 목록 포함

현재 Python 수집기와 비밀키는 별도 로컬 폴더에서 운영합니다. 이 공개 폴더는 승인 목록과 페이지 생성기만 보관합니다.
