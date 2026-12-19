# kukhoyeon.github.io

보안 연구 블로그 소스입니다. GitHub Pages가 Jekyll을 기본으로 빌드하므로 별도 빌드 과정 없이 푸시만 하면 됩니다. 테마 젬이나 플러그인은 쓰지 않습니다.

## 구조

| 경로 | 내용 |
|---|---|
| `_config.yml` | 사이트 이름, 소개, GitHub 아이디. `show_example_notice`는 첫 공개 글이 나오면 `false`로 |
| `_data/findings.yml` | 제보 표(날짜, 프로젝트, CVE, GHSA, 심각도, 유형, 상태). 홈 통계도 여기서 자동 계산 |
| `_posts/` | 글 하나 = 취약점 하나. 지금은 비어 있음 |
| `_templates/writeup.md` | 새 글 템플릿. `_posts/YYYY-MM-DD-이름.md`로 복사해서 채우기 |
| `about.md`, `findings.html`, `writeups.html`, `index.html` | 페이지 |
| `assets/` | CSS 하나, JS 하나 (다크모드, 표 필터, 코드 복사 버튼) |
| `tools/sample/` | 미리보기용 예시 데이터와 예시 글. 사이트에는 안 올라감 |
| `tools/make-preview.py` | 미리보기용 상대경로 변환기. 배포에는 필요 없음 |

## 새 글 올리기

1. `_templates/writeup.md`를 `_posts/YYYY-MM-DD-이름.md`로 복사해서 채우기
2. `_data/findings.yml`에 한 줄 추가 (`post:`에 글 파일 이름에서 날짜를 뺀 부분)
3. 커밋하고 푸시하면 1~2분 뒤 반영

**수정 전이거나 공개일이 지나지 않은 취약점은 표와 글에 넣지 않습니다.**

## 배포

1. 공개 저장소 `kukhoyeon/kukhoyeon.github.io`에 이 폴더 내용을 푸시
2. 저장소 Settings > Pages에서 Source를 `Deploy from a branch`, 브랜치 `main` / `/ (root)`로
3. 1~2분 뒤 https://kukhoyeon.github.io 에서 확인

## 로컬에서 보기 (선택)

```sh
gem install --user-install jekyll
jekyll serve
```
