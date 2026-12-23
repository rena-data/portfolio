# Portfolio Web | 이기쁨

AI Engineer · AX · AI 자동화 포트폴리오 (웹 버전)

- **Live:** https://rena-data.github.io/portfolio/
- **Highlights:** Live 실서비스 **3종** · 포트폴리오 자동화 테스트 **525+건** · 실서비스 운영비 **$0/mo** · 실무 반복업무 **80% 절감**

---

## Profile & Career

회계·재무 5년의 비즈니스 감각 위에 AI 에이전트·워크플로우와 자동화 솔루션을 직접 기획·개발·운영합니다.

| 기간 | 소속 | 역할 및 주요 성과 |
|------|------|------------------|
| **2026.08 ~ 현재** | **야몬 (Yamon)** | **AI 개발자 (AI Engineer)** — Langflow 기반 AI 워크플로우·에이전트 파이프라인, Claude Code·Codex·ChatGPT 멀티 에이전트 자동화 및 MCP 연동, FastAPI·RAG·Ollama 기반 서비스 개발 및 Dokploy·GitOps 배포·운영 |
| **2025.03 ~ 2025.12** | **에이원퍼포먼스팩토리** | **데이터인텔리전스팀 매니저** — 4개 대형 광고주 마케팅 자동화 솔루션 1인 기획·개발·운영 (세그먼트 변경 80% 절감, 리포트 월 20시간 절감, 장애 1시간 이내 복구) |
| **2018.12 ~ 2024.03** | **주네스글로벌코리아** | **재경부 주임** — 자금·결산·세무 관리, 전사 페이퍼리스 전환 및 결산 프로세스 표준화 (5년 4개월) |

---

## Live Services (3)

| 서비스 | 설명 | 운영 스택 | 링크 |
|--------|------|----------|------|
| **Beauty AI Analyze** | AI Vision 퍼스널컬러 10초 분석 및 뷰티·패션 제품 추천 실서비스 (pytest 88건 · CI) | FastAPI, Gemini API, Supabase, Render (`$0/mo`) | [Live](https://beauty-ai-analyze.onrender.com) · [GitHub](https://github.com/rena-data/beauty-ai-analyze) |
| **Emoticon Studio** | 스케치·아이디어 → 10개 플랫폼 규격 이모티콘·인스타툰, 순수 Pillow 배경제거·자동 검수 (pytest 94건 · CI) | FastAPI, Gemini API, Pillow, PWA, Render (`$0/mo`) | [Live](https://emoticon-studio-ieqs.onrender.com) · [GitHub](https://github.com/rena-data/emoticon-studio) |
| **Raising Pet** | 상태 머신 기반 펫 키우기 PWA 게임 — 오늘의 챌린지·8비트 SFX (pytest 82건 · CI) | Python, JavaScript, SVG, PWA, GitHub Pages (`$0/mo`) | [Play](https://rena-data.github.io/raising-pet/) · [GitHub](https://github.com/rena-data/raising-pet) |

---

## Work · 실무 (4개 대형 광고주 · 1인 개발)

| # | 영역 | 설명 | 기술 |
|---|------|------|------|
| W1 | **네이버 검색광고 API 자동화** | 리포트 자동 다운로드·병합 + 소재·키워드 대량 CRUD + 입찰가·세그먼트 일괄 변경(예약) | FastAPI, 네이버 광고 API, asyncio, Streamlit |
| W2 | **웹 크롤링·경쟁사/시장 분석** | 자사·경쟁사 베스트 상품, 방송 편성 상품, 키워드 노출 이미지 수집 | Selenium, Playwright, BeautifulSoup, requests |
| W3 | **운영·안정화·데이터 정합성** | 스케줄러 운영, 카카오 토큰 재발급, 정합성 점검·재적재, 장애 핫픽스 | Python, asyncio, PostgreSQL, 스케줄러 |

> 사기업 작업물이라 광고주명·사내 데이터·화면은 익명화 및 샘플/목업으로 재구성했습니다.

---

## 개인 프로젝트 (총 자동화 테스트 525+건)

| # | 프로젝트 | 설명 | 테스트 | 기술 | 링크 |
|---|---------|------|-------|------|------|
| 01 | **Emoticon Studio** | 스케치·아이디어 → 10개 플랫폼 규격 이모티콘·인스타툰 (순수 Pillow 배경제거·자동 검수/보정, `$0/mo`) | 94 | FastAPI, Gemini API, Pillow, PWA | [Live](https://emoticon-studio-ieqs.onrender.com) · [GitHub](https://github.com/rena-data/emoticon-studio) |
| 02 | **DoXA — Enterprise AI Search** | 사내 문서(10개 포맷) OCR·하이브리드 검색(BM25+Dense+RRF) + SSE 스트리밍 RAG·인용 + JWT/ACL + 4-Way Eval | 120 | FastAPI, Elasticsearch(nori), Ollama, Docker | [GitHub](https://github.com/rena-data/search-ai) |
| 03 | **Fintech Intelligence** | 소규모 핀테크 경영 인텔리전스 시스템 (4탭 대시보드 + 시나리오 시뮬레이터) | — | Python, DuckDB, Streamlit, n8n | — |
| 04 | **JobMate AI** | 채용공고 URL → AI 파싱 → 이력서 A/B 매칭·면접 준비 → Google Sheets 저장 · 마감 Slack 알림 | 58 | Python, Streamlit, Playwright, Gemini API, Sheets API, Slack | [GitHub](https://github.com/rena-data/jobmate-ai) |
| 05 | **Fin Scraper** | 국내 전종목(4,286종목) 비동기 수집 + 스냅샷 변동 추적·상대 PER·Watchlist 리포트 | 33 | Python, asyncio, requests, BeautifulSoup, PyCryptodome | [GitHub](https://github.com/rena-data/fin-scraper) |
| 06 | **Stock Signal AI** | 반도체 7종목 LSTM 매매신호 예측 + 리밸런싱 포트폴리오·Sharpe 히트맵 | 50 | PyTorch, LSTM, FastAPI, Streamlit | [GitHub](https://github.com/rena-data/stock_trading_discriminator) |
| 07 | **Beauty AI Analyze** | AI 퍼스널컬러 분석 & 뷰티/패션 추천 실서비스 — 운영비 `$0/mo` · 관측성/전환 퍼널 · 보안 강화 | 88 | FastAPI, Gemini API, Pydantic v2, Supabase, Render | [Live](https://beauty-ai-analyze.onrender.com) · [GitHub](https://github.com/rena-data/beauty-ai-analyze) |
| 08 | **Raising Pet** | 상태 머신 기반 펫 키우기 PWA 게임 (오늘의 챌린지 · 8비트 SFX) | 82 | Python, JavaScript, SVG, PWA, pytest | [Play](https://rena-data.github.io/raising-pet/) · [GitHub](https://github.com/rena-data/raising-pet) |

---

## Bootcamp Projects

| # | 프로젝트 | 설명 | 기술 |
|---|---------|------|------|
| B01 | **보험 데이터 분석** | 의료 보험 데이터 기반 보험료 모델링 및 마케팅 전략 | SQL, 데이터분석 |
| B02 | **배너 광고 성과 분석** | 내부/외부 배너 비교 → 혼합 운영 전략으로 수익 7% 향상 여지 도출 | Python, RFM |
| B03 | **고객 이탈 예측** | ML 기반 은행 고객 이탈 예측 (Recall 80.3%) + 군집화 전략 | LightGBM, K-means |
| B04 | **K-선케어 일본 진출 전략** | 한·일 뷰티 플랫폼 크롤링 + Tableau 대시보드 → STP 전략 | 크롤링, Tableau, Pandas |

---

## Skills (About 페이지 카테고리 필터 지원)

About 페이지 Skills 섹션은 `filterSkills` 카테고리 필터 바(`전체` · `AI · 자동화` · `백엔드 · 인프라` · `데이터 · 분석` · `협업 · 도구`)를 지원합니다.

- **AI & Automation:** Claude Code, Codex, ChatGPT, Gemini, Langflow, MCP, Ollama, Hugging Face, Cursor, n8n, Make
- **Infra & Deploy:** Docker, Dokploy, GitOps, GitHub Actions, Render, Linux / Shell
- **Framework:** FastAPI, Streamlit, Pandas, NumPy, Playwright, Selenium, Pydantic, pytest, PyTorch
- **Language & DB:** Python, SQL, JavaScript, HTML/CSS · MySQL, PostgreSQL, MongoDB, DuckDB, Supabase, Elasticsearch
- **Analytics & Collab:** GA4, Tableau, Plotly, Matplotlib, Seaborn, Figma, Canva · Git, GitHub, Jira, Confluence, Slack, Notion

---

## Portfolio Architecture & Upgrades

- **Frontend:** Vanilla HTML/CSS/JS (SPA, hash-based routing, 무빌드·외부 번들러 없음)
- **Files:** `index.html` + `styles.css` + `app.js` (head 1줄 인라인 스크립트만 유지)
- **UI & Security:**
  - Strict Content-Security-Policy(CSP) 준수 및 **CSP-safe 인라인 SVG 아이콘**(`data:image/svg+xml`) 적용 (Codex, ChatGPT, Langflow, Dokploy, GitOps 등)
  - 히어로 AX 워크플로우 다이어그램, Featured 2열 카드, 프로젝트·스킬 카테고리 필터(`filterProjects`, `filterSkills`)
  - 리뉴얼된 **1200×630 `og-image.png`** (OG / Twitter Card 미리보기 최적화)
- **Hosting & Cost:** GitHub Pages + `$0/mo` 프로덕션 스택 (Render, Supabase, GitHub Pages, 로컬 Ollama)
- **Font:** Pretendard Variable + JetBrains Mono
- **Contact:** Google Sheets + Apps Script (문의 저장 + 서버측 웹훅 Slack 알림)

## Structure

```
.
├── .github/workflows/pages.yml  # GitHub Pages 자동 배포
├── index.html                   # 메인 SPA (랜딩 + About + Work/프로젝트/부트캠프 상세)
├── styles.css                   # 전체 스타일 (다크 코스믹 테마, 스티키 네비, 필터, 반응형)
├── app.js                       # 라우팅·인터랙션 (타이핑·스크롤 등장·카운트업·필터·캐러셀·이전/다음 이동)
├── og-image.png                 # 리뉴얼된 OG 이미지 (1200×630)
├── lottie/                      # Lottie 애니메이션 (hero · 문의 성공)
└── screenshots/                 # 프로젝트 상세 스크린샷 (캐러셀 800×560)
```

## Contact

- Email: ldsjoy@naver.com
- GitHub: [rena-data](https://github.com/rena-data)
- Blog: [ldsjoy.tistory.com](https://ldsjoy.tistory.com/)
