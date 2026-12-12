# 아순시온의 아침 — 매일 갱신 절차

파라과이 개발협력 현장 실무자를 위한 개인 아침 뉴스레터(스페인어 초중급 학습 포함). GitHub Pages 정적 사이트.

## 파일
- `editions/YYYY-MM-DD.js` 각 호 데이터 (`window.EDITION = {...}`). **매일 새 파일 하나만 추가.**
- `edition.js`, `archive.js` 는 `node build.js` 가 자동 생성 (손으로 고치지 않음). archive.js 에는 날짜별 호, 분야별 기사, 표현 DB(모든 호의 표현 + review 에 남은 표현), 과라니어 목록이 들어감
- `index.html`, `archive.html`, `build.js` 는 요청 없이 고치지 않음

## 매일 절차
1. `editions/` 에서 가장 최근 파일을 읽어 issue 번호, phrases.items, phrases.theme, review, watch 를 파악.
2. 뉴스 조사. **업무 5 : 생활 5 정도로 균형**: 업무(KOICA·외교·정책·공여기관)와 생활(날씨·교통·물가·치안·보건 경보·공휴일·축제·음식·축구·문화·여행) 기사를 반반 섞음. briefs 4~6개면 업무 2~3 + 생활 2~3. lead 는 그날 더 중요한 쪽. 생활 기사는 `cat` 을 생활·일정(또는 보건·교육·사회)로 하고, 사무소 밖 일상에서 쓸 만한 정보(조심할 점, 가볼 만한 곳, 먹거리)를 요약에 담음. (스페인어·한국어·영어로 각각 따로 웹 검색. 예: "KOICA Paraguay", 한국 기사는 연합뉴스(www.yna.co.kr)·코리아헤럴드(www.koreaherald.com)를 기본으로, 환경에서 열려 있으면 코리아타임스·한겨레·조선·동아·중앙·경향·매일경제·한국경제·뉴시스·뉴스1·KBS·YTN·정책브리핑(korea.kr)·KOICA(koica.go.kr)·외교부도 함께(막힌 사이트는 시도만 하고 넘어감)에서 "코이카 파라과이"·"파라과이" 검색, "Corea Paraguay cooperación", "embajada de Corea Paraguay", "코이카 파라과이", "파라과이 한국", "Paraguay noticias economía hoy").
   우선순위: ① KOICA 파라과이 사업·봉사단·연수 ② 한-파라과이 외교·통상·투자(쇠고기 수출, 철도, KSP, EDCF 등) ③ 개발협력에 영향 주는 파라과이 정부 정책(보건, 교통, 디지털정부, 농업, 기후) ④ 다른 공여기관(JICA, IDB, EU 등) 동향 ⑤ 생활·일정(공휴일, 파업, 날씨 경보).
   지난 7일 기사 우선, 없으면 30일. 원문을 열어 날짜와 사실을 확인한 것만 씀. 전날 호에 실린 기사는 새 진전이 없으면 다시 싣지 않음. 지어내지 않음. 소식이 적으면 기사 수를 줄이고 context 에 KOICA 사업이나 파라과이 행정 체계 설명.
3. 기사 요약은 한국어로 완전히 새로 씀(직접 인용 없음), 각 2~4문장. lead 에는 현장 실무 관점의 memo(왜 중요한지, 누구와 무슨 대화를 할지), 추측은 추측이라고 표시.
   **모든 lead·brief 에 `cat` 필드**: KOICA / 한국·파라과이 / 정치·외교 / 경제·금융 / 보건·교육·사회 / 인프라·디지털 / 공여기관 / 생활·일정 중 하나.
4. 스페인어·영어 표현: 매일 문장 6개 = **업무 3 + 생활 3**. 각 문장에 `"kind": "업무"` 또는 `"kind": "생활"` 필드. theme 은 "업무 주제 / 생활 주제" 형태(예: "회의 마무리와 후속 조치 / 시장에서 장보기"). 업무 주제는 아래 순환 목록에서 지난 호 theme 의 업무 쪽 다음 것, 생활 주제는 생활 목록에서 다음 것. 아래 순환 목록에서 지난 호 theme 다음 것(끝나면 처음부터, 문장은 새로). 그날 뉴스 어휘 1~2개 섞기. 자연스러운 라틴아메리카/파라과이 스페인어, 공식 자리는 usted. 각 문장: es, en, ko, when, blank(es 안에 정확히 있는 핵심 단어 1개), tip(1~2문장). 15단어 이내. 철자·악센트·접속법 두 번 점검.
   en·ko 는 직역이 아니라 같은 상황에서 원어민 실무자가 실제로 하는 말 (예: "Le agradezco que nos haya recibido" → "Thank you so much for taking the time to meet with us", "시간 내 주셔서"). en 문장마다 "영미권 국제기구 직원이 회의에서 이렇게 말할까?" 재검토. 직역과 크게 다르면 tip 에 한 줄.
   생활 주제 순환 목록: 시장·마트 장보기 / 식당·테레레·카페 주문 / 택시·우버·버스 / 병원·약국 / 날씨와 더위 / 축구와 취미 / 집·수리·이웃 / 쇼핑·환전·카드 / 주말 여행·길 묻기 / 인사와 안부·가족 이야기 / 음식 알레르기·입맛 / 휴대폰·인터넷·배달 / 치안과 안전 / 파티·초대·선물
   업무 순환 주제: 부임 첫 주 인사와 기관 예방 / 회의 시작과 안건 소개 / 회의 마무리와 후속 조치 / 공문·이메일 쓰기 / 전화와 메신저 / 일정 조정과 연기 / 예산과 집행률 / 협의의사록(R/D)·MOU 협상 / 현장 방문과 모니터링 / 성과 보고와 평가 / 문제 제기와 정중한 거절 / 행사 축사와 건배사 / 조달과 계약 / 현지 직원 관리와 피드백 / 봉사단원 안전·생활 지원 / 타 공여기관과의 조율 / 언론 인터뷰 / 스몰토크(테레레, 축구, 날씨, 가족) / 운전기사·사무실 일상 / 병원·은행·집 계약 생활 표현 / 숫자·날짜·금액 읽기 / 동의와 반대 표현 / 설명 요청과 확인 / 사과와 양해 구하기 / 감사와 칭찬 / 인수인계 / 위기 대응(사고·시위·자연재해) / 장학·연수생 면담 / 지방정부 협력 / 지속가능성과 현지 주인의식
   guarani: word, say(한글 발음), meaning, reply, reply_ko, use. 확실한 표현만.
   speaking: 한국어 상황 3개 → es, en(자연스러운 실무 영어). 오늘 주제와 연결.
5. review: 지난 호 phrases.items 6개에 "d": 지난 호 date 를 붙여 맨 앞에 추가, 60개 초과분은 오래된 것부터 버림. 필드 es, en, ko, when, blank, tip, d.
6. watch: 추적 이슈 갱신, 최대 4개.
7. 구조: `window.EDITION = { issue(+1), date(서울 기준 오늘), updated("YYYY-MM-DD HH:MM (서울)"), note, lead{tag,cat,date,title,summary,memo,sources[{name,url}]}, briefs[{tag,cat,date,title,summary,source{name,url}}] 3~6개, context[{title,text,source}] 2~3개, watch[{title,text,source}], phrases{theme,intro,items[6]}, guarani{...}, speaking[3], review[...] }`. 날짜 YYYY-MM-DD(월만 알면 YYYY-MM).
8. 검사: `node --check`, 그리고 phrases.items 6개, 각 blank 가 es 안에 있음, 모든 url 이 https. 실패하면 고침.
9. `node build.js` → `git add -A && git commit -m "제N호 (YYYY-MM-DD)" && git push`.
10. 끝나면 한국어 3줄 이내 요약: 머리기사 한 줄, 오늘 표현 주제, 특이사항(있을 때만), 사이트 주소.
