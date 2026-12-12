# 아순시온의 아침

파라과이 개발협력 실무용 개인 아침 브리핑. GitHub Pages로 배포합니다.

- `index.html` 오늘 호 (`?d=YYYY-MM-DD`를 붙이면 지난 호)
- `archive.html` 지난 호·분야별 기사·표현 DB(업무/생활 필터, 검색, 듣기)·배경 지식
- `editions/YYYY-MM-DD.js` 각 호 데이터 (`window.EDITION = {...}`)
- `edition.js`, `archive.js` 는 `node build.js`가 만듭니다

## 매일 갱신
1. `editions/오늘날짜.js` 추가 (기사에 `cat` 필드를 넣으면 분야 분류가 정확해집니다:
   KOICA / 한국·파라과이 / 정치·외교 / 경제·금융 / 보건·교육·사회 / 인프라·디지털 / 공여기관 / 생활·일정)
2. `node build.js`
3. 커밋 후 push
