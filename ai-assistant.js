/**
 * Ask Rena AI — Lightweight, zero-dependency, XSS-safe floating RAG assistant.
 * Uses BM25-like token + Korean bigram scoring over Rena's career, skills, and 9 projects (720+ automated tests).
 */
(function () {
    'use strict';

    const I18N = {
        ko: {
            fabLabel: 'Ask Rena AI',
            fabAria: 'Ask Rena AI 포트폴리오 도우미 열기',
            title: 'Ask Rena AI',
            subtitle: 'Portfolio RAG · Local BM25',
            closeAria: '도우미 닫기',
            placeholder: '경력, RAG 경험, 프로젝트, 기술 스택을 물어보세요…',
            send: '전송',
            welcome: '안녕하세요! 이기쁨(Rena) 포트폴리오 AI 도우미입니다. 경력, 야몬(Yamon) 실무, 9개 AI·자동화 프로젝트(720+ 테스트)와 기술 스택을 근거 기반으로 안내해 드립니다.',
            chips: [
                '대표 AI 프로젝트 추천',
                '야몬 실무 성과 요약',
                'RAG/에이전트 경험',
                '기술 스택 요약',
                '마케팅 자동화 성과'
            ],
            evidenceLabel: 'BM25 근거 매칭',
            jumpPrefix: '바로 보기 →',
            fallback: '정확히 일치하는 항목을 찾지 못해 핵심 프로필과 대표 프로젝트를 안내해 드립니다. 아래 추천 질문이나 키워드(예: DoXA, Beauty AI, 야몬, 자동화, 기술 스택)로 질문해 보세요.'
        },
        en: {
            fabLabel: 'Ask Rena AI',
            fabAria: 'Open Ask Rena AI portfolio assistant',
            title: 'Ask Rena AI',
            subtitle: 'Portfolio RAG · Local BM25',
            closeAria: 'Close assistant',
            placeholder: 'Ask about career, RAG, projects, or tech stack…',
            send: 'Send',
            welcome: 'Hi! I am the Ask Rena AI portfolio assistant. Ask me about Gippeum (Rena) Lee’s AI Engineering work at Yamon, automation ROI, tech stack, or any of the 9 projects (720+ tests).',
            chips: [
                'Top AI Projects',
                'Yamon Impact',
                'RAG & Agent Stack',
                'Tech Stack Summary',
                'Automation ROI'
            ],
            evidenceLabel: 'BM25 Grounded Matches',
            jumpPrefix: 'Open →',
            fallback: 'I could not find an exact match, so here are the core highlights and flagship projects. Try asking about DoXA, Beauty AI, Yamon, Automation, or Tech Stack.'
        }
    };

    const KB = [
        {
            id: 'career-yamon',
            category: 'career',
            pageId: 'about',
            titleKo: '야몬 (Yamon) · AI 개발자 (2026.08~현재)',
            titleEn: 'Yamon · AI Engineer (2026.08–Present)',
            summaryKo: 'Langflow 기반 AI 워크플로우·에이전트 파이프라인 설계, Claude Code·Codex·ChatGPT 멀티 에이전트 코딩/리뷰 자동화 및 MCP 도구 연동, FastAPI·RAG·Ollama 로컬 LLM 서비스와 Dokploy·GitOps 배포를 담당하고 있습니다.',
            summaryEn: 'Designs Langflow AI workflows & agent pipelines, builds Claude Code/Codex/ChatGPT multi-agent coding & review automation with MCP, and ships FastAPI·RAG·Ollama services via Dokploy & GitOps.',
            metrics: ['Langflow', 'Multi-Agent', 'MCP', 'Dokploy · GitOps'],
            keywords: '야몬 yamon ai engineer 개발자 langflow 멀티 에이전트 agent claude code codex chatgpt mcp fastapi rag ollama dokploy gitops 실무 경력 성과 현재 재직'
        },
        {
            id: 'career-a1',
            category: 'work',
            pageId: 'w1',
            titleKo: '에이원퍼포먼스팩토리 · 마케팅 자동화 (1인 개발·운영)',
            titleEn: 'A1 Performance Factory · Marketing Automation (Solo Build)',
            summaryKo: '4개 대형 광고주 대상 네이버 검색광고 API 자동화, 7개 커머스 웹 크롤링, 스케줄러/정합성 운영을 1인 구축했습니다. 세그먼트 대량변경 80% 절감(월 20h→4h), 광고 리포트 월 20시간 절감, 장애 1시간 이내 복구를 달성했습니다.',
            summaryEn: 'Solo-built Naver Search Ad API automation, 7-mall competitor crawling, and production monitoring for 4 major advertisers: 80% faster segment updates (20h→4h/mo), 20h/mo saved on reporting, and <1h incident recovery.',
            metrics: ['세그먼트 80%↓', '리포트 월 20h↓', '복구 <1h', '4개 광고주'],
            keywords: '에이원 마케팅 자동화 네이버 검색광고 api 세그먼트 80% 리포트 20시간 크롤링 스케줄러 정합성 성과 roi automation work 실무'
        },
        {
            id: 'career-finance',
            category: 'career',
            pageId: 'about',
            titleKo: '재무·회계 5년+ 도메인 기반 & 데이터 분석 전환',
            titleEn: '5+ Years Finance Domain & Data Analytics Foundation',
            summaryKo: '주네스글로벌코리아 재경부 5년 4개월간 자금·결산·세무 및 전사 페이퍼리스·결산 표준화를 주도했습니다. 이후 스파르타코딩클럽 데이터 분석 부트캠프(SQL·Python·ML·Tableau) 수료 및 GA4 자격증을 취득했습니다.',
            summaryEn: '5y 4m in Finance/Accounting at Jeunesse Global Korea leading treasury, closing standardization, and paperless transformation, followed by Data Analytics Bootcamp (SQL/Python/ML/Tableau) and GA4 certification.',
            metrics: ['총 경력 6년+', '재무·회계 5년4개월', 'GA4 자격증'],
            keywords: '회계 재무 주네스글로벌코리아 경력 이력서 프로필 부트캠프 ga4 자격증 전환 배경 about'
        },
        {
            id: 'skills-overview',
            category: 'skills',
            pageId: 'about',
            titleKo: '핵심 기술 스택 (AI · Backend · Data · Infra)',
            titleEn: 'Core Tech Stack (AI · Backend · Data · Infra)',
            summaryKo: 'AI/자동화(Langflow, Claude Code, Codex, Gemini API, Ollama, MCP, RAG, n8n), 백엔드/인프라(Python, FastAPI, Streamlit, Docker, Dokploy, GitOps, GitHub Actions, Supabase, Render, pytest), 데이터(SQL, Elasticsearch, DuckDB, PostgreSQL, Pandas, PyTorch, Playwright, GA4, Tableau)를 실무에 활용합니다.',
            summaryEn: 'AI & Agents (Langflow, Claude Code, Codex, Gemini API, Ollama, MCP, RAG, n8n), Backend/Infra (Python, FastAPI, Streamlit, Docker, Dokploy, GitOps, GitHub Actions, Supabase, Render, pytest), Data (SQL, Elasticsearch, DuckDB, PostgreSQL, Pandas, PyTorch, Playwright, GA4, Tableau).',
            metrics: ['Python · FastAPI', 'RAG · Langflow · MCP', 'ES · DuckDB · Supabase'],
            keywords: '기술 스택 tech stack skills python sql fastapi streamlit docker dokploy gitops elasticsearch duckdb postgresql supabase langchain langflow mcp ollama gemini pytorch playwright pytest tableau ga4'
        },
        {
            id: 'proj-doxa',
            category: 'project',
            pageId: 'pdoxa',
            titleKo: 'DoXA — Enterprise AI Search (★ Flagship RAG)',
            titleEn: 'DoXA — Enterprise AI Search (★ Flagship RAG)',
            summaryKo: '10개 문서 포맷 파싱·Tesseract OCR, BM25+Dense+RRF+Cross-Encoder 하이브리드 검색(Recall@3 1.0000, P95 72.8ms), SSE 스트리밍 RAG·인용, FastAPI JWT/ES ACL/OIDC, Enterprise Knowledge Search 테마 UI까지 전 구간 로컬·$0로 구축했습니다.',
            summaryEn: 'End-to-end local $0 enterprise search & RAG: 10 document formats + OCR, BM25+Dense+RRF+Cross-Encoder (Recall@3 1.0000, P95 72.8ms), SSE streaming citations, JWT/ACL/OIDC, Enterprise Knowledge Search UI, 138 tests.',
            metrics: ['Recall@3 1.000', 'P95 72.8ms', 'pytest 138건', '$0 Local'],
            keywords: 'doxa search-ai rag 검색 하이브리드 bm25 dense rrf cross-encoder elasticsearch ollama ocr sse 스트리밍 인용 jwt acl rbac oidc 대표 ai flagship 추천'
        },
        {
            id: 'proj-beauty',
            category: 'project',
            pageId: 'p2',
            titleKo: 'Beauty AI Analyze (★ Flagship Live Service)',
            titleEn: 'Beauty AI Analyze (★ Flagship Live Service)',
            summaryKo: '사진 1장으로 10초 퍼스널컬러 진단·실제 제품 추천까지 제공하는 운영비 $0 실서비스입니다. Gemini Vision 4모델 폴백·2 API 키 로테이션, 유료 컨설팅급 매거진 결과 페이지 6종, 올리브영·무신사 커머스 카드, Supabase 관측성 & /admin CTR/CSV 대시보드, pytest 114건을 갖췄습니다.',
            summaryEn: 'Live $0/mo AI personal color analysis service using Gemini Vision (4-model fallback + 2-key rotation), 6 magazine-grade consulting result pages, Olive Young/Musinsa commerce cards, Supabase observability & /admin CTR/CSV dashboard, and 114 pytest tests.',
            metrics: ['LIVE /health 200', 'pytest 114건', '운영비 $0/월'],
            keywords: 'beauty ai 퍼스널컬러 vision gemini render supabase admin 관측성 매거진 올리브영 무신사 라이브 live 대표 flagship 추천'
        },
        {
            id: 'proj-emoticon',
            category: 'project',
            pageId: 'pemoticon',
            titleKo: 'Emoticon Studio (Live Creative Tool)',
            titleEn: 'Emoticon Studio (Live Creative Tool)',
            summaryKo: '유료 이미지 API 없이 프롬프트 내보내기 아키텍처로 10개 플랫폼 규격 이모티콘·인스타툰을 제작하는 라이브 서비스입니다. Studio Tooling Light 모노크롬 UI, 순수 Pillow 배경제거, /api/validate 자동 검수·/api/optimize 보정, 1클릭 JSON 백업/복원, PWA, 105 tests를 지원합니다.',
            summaryEn: 'Live $0-cost emoticon & Instatoon studio supporting 10 platform specs and 17 art styles via prompt-export architecture, Studio Tooling Light UI, pure Pillow background removal, /api/validate & /api/optimize, 1-click JSON backup, PWA, 105 tests.',
            metrics: ['LIVE', '10종 규격 · 17화풍', 'pytest 105건', 'PWA'],
            keywords: 'emoticon studio 이모티콘 인스타툰 pillow 배경제거 validate optimize pwa json 백업 live 라이브'
        },
        {
            id: 'proj-fintech',
            category: 'project',
            pageId: 'p1',
            titleKo: 'Fintech Intelligence (경영 인텔리전스 대시보드)',
            titleEn: 'Fintech Intelligence (Executive BI & Simulator)',
            summaryKo: 'DuckDB↔BigQuery 환경변수 분기 아키텍처로 마케팅·프로덕트·경영(MRR/번레이트/런웨이)·12개월 What-if 시나리오 시뮬레이터 4탭 대시보드와 18개월 가상 데이터(유저 7.5만·이벤트 190만)를 구축했습니다.',
            summaryEn: 'Executive BI dashboard with DuckDB↔BigQuery abstraction across 4 tabs (Marketing, Product, Finance MRR/Runway, 12-month What-if Simulator) backed by 18 months of synthetic data (75K users, 1.9M events) and n8n workflow design.',
            metrics: ['4탭 BI', '7.5만 유저·190만 이벤트', 'DuckDB↔BigQuery'],
            keywords: 'fintech intelligence 핀테크 대시보드 duckdb bigquery streamlit 시뮬레이터 런웨이 mrr n8n 데이터 분석'
        },
        {
            id: 'proj-jobmate',
            category: 'project',
            pageId: 'p6',
            titleKo: 'JobMate AI (채용공고 파싱 · 이력서 A/B · 면접 준비)',
            titleEn: 'JobMate AI (Job Parsing · Resume A/B · Interview Prep)',
            summaryKo: '원티드·사람인·잡코리아·그룹바이 전용 파서 + Gemini 폴백으로 채용공고를 수집하고, Clean Productivity Workspace UI에서 이력서 A/B 매칭, STAR 면접 준비, Google Sheets·Slack D-2 알림 및 오프라인 샘플 폴백을 제공합니다.',
            summaryEn: 'Multi-site job parser (Wanted/Saramin/JobKorea/GroupBy + Gemini fallback) with Clean Productivity Workspace UI, Resume A/B matching, interview prep, Google Sheets & Slack D-2 alerts, offline sample fallback, and 81 tests.',
            metrics: ['94건+ 수집', '이력서 A/B · 면접', 'pytest 81건'],
            keywords: 'jobmate 채용 공고 이력서 매칭 면접 playwright gemini sheets slack 자동화 파서'
        },
        {
            id: 'proj-finscraper',
            category: 'project',
            pageId: 'p4',
            titleKo: 'Fin Scraper (국내 전종목 비동기 수집 · Quant 스크리너)',
            titleEn: 'Fin Scraper (KRX/Naver 4,286-Stock Async Screener)',
            summaryKo: 'KOSPI+KOSDAQ 4,286 전종목을 비동기 수집하고, Modern Quant Terminal 테마 실시간 스크리너 대시보드·네이버 모바일 JSON API 라이브 갱신 서버·스냅샷 변동 추적·시장 대비 상대 PER·Watchlist를 구현했습니다.',
            summaryEn: 'Async scraper for all 4,286 KOSPI/KOSDAQ stocks featuring a Modern Quant Terminal HTML screener, Naver mobile JSON API live refresh server, snapshot diff tracking, relative PER, watchlist, and 47 tests.',
            metrics: ['4,286종목', 'Quant Terminal UI', 'pytest 47건'],
            keywords: 'fin scraper 주식 전종목 크롤링 asyncio beautifulsoup quant terminal 스크리너 per roe watchlist 데이터'
        },
        {
            id: 'proj-stock',
            category: 'project',
            pageId: 'p5',
            titleKo: 'Stock Signal AI (반도체 7종목 LSTM 매매신호)',
            titleEn: 'Stock Signal AI (Semiconductor 7-Stock LSTM Signals)',
            summaryKo: '국내 반도체 7종목 3년 데이터 기반 2층 LSTM(F1 64.2%), Walk-Forward 시계열 검증, 수수료·슬리피지 반영 7종목 리밸런싱 포트폴리오·Sharpe 히트맵, Institutional Research Desk 다크 테마 및 Mock 자동 폴백을 구현했습니다.',
            summaryEn: '2-layer LSTM (F1 64.2%) for 7 semiconductor stocks with Walk-Forward validation, transaction-cost backtesting, 7-stock rebalancing portfolio & Sharpe heatmap, Institutional Research Desk dark UI, Mock fallback, and 73 tests.',
            metrics: ['F1 64.2%', 'Walk-Forward', 'pytest 73건'],
            keywords: 'stock signal ai lstm pytorch 반도체 매매신호 백테스트 walk-forward sharpe 히트맵 딥러닝'
        },
        {
            id: 'proj-pet',
            category: 'project',
            pageId: 'p3',
            titleKo: 'Raising Pet (Play Live · 레트로 핸드헬드 펫 게임)',
            titleEn: 'Raising Pet (Play Live · Retro Handheld Pet Game)',
            summaryKo: '정통 레트로 핸드헬드(게임기) UI로 리디자인한 바이럴 펫 게임입니다. 연쇄붕괴·피로도 밸런스 튜닝, 5종×4기분 픽셀아트, PWA, 오늘의 챌린지(결정적 시드), 8비트 Web Audio SFX, 106개 테스트를 지원합니다.',
            summaryEn: 'Viral retro handheld pet game live on GitHub Pages with tuned cascade/fatigue difficulty curves, 5×4 pixel art moods, PWA, deterministic Daily Challenge, 8-bit Web Audio SFX, and 106 tests.',
            metrics: ['PLAY LIVE', 'PWA · 8-bit SFX', 'pytest 106건'],
            keywords: 'raising pet 게임 펫 pwa 레트로 핸드헬드 챌린지 바이럴 javascript live play'
        },
        {
            id: 'proj-mbti',
            category: 'project',
            pageId: 'pmbti',
            titleKo: 'MBTI Persona Chat (16 페르소나 SSE AI 대화 · $0 Vercel)',
            titleEn: 'MBTI Persona Chat (16-Persona SSE AI Chat · $0 Vercel)',
            summaryKo: '4축 양극 스펙트럼 MBTI 진단을 로컬 0-LLM으로 즉시 산출하고, 네이티브 Canvas PNG 공유 카드 및 16 페르소나 SSE 스트리밍 대화(서버사이드 프롬프트 조립·3단계 Gemini 폴백·친밀도 Lv·강점 미션)를 $0 Vercel Serverless와 Vitest 64건으로 구현했습니다.',
            summaryEn: '4-axis bipolar MBTI diagnosis with 0-LLM local scoring, native Canvas PNG share card, and 16-persona SSE streaming AI chat (server-side prompt assembly, 3-tier Gemini fallback, affinity Lv & strength missions) on $0 Vercel Serverless with 64 Vitest tests.',
            metrics: ['React 19 · Vercel', 'SSE · 3-Tier Fallback', 'Vitest 64건', '$0 Serverless'],
            keywords: 'mbti persona chat 페르소나 대화 react 19 typescript vite vercel serverless sse 스트리밍 gemini 폴백 canvas png 공유 친밀도 미션 vitest 64 720 테스트'
        },
        {
            id: 'bootcamp-projects',
            category: 'bootcamp',
            secId: 'sec-bootcamp',
            titleKo: '부트캠프 데이터 분석 4개 프로젝트 (SQL · Python · ML · Tableau)',
            titleEn: '4 Bootcamp Data Analytics Projects (SQL · Python · ML · Tableau)',
            summaryKo: '보험료 모델링(SQL, 흡연자 3배+ 격차), 배너 광고 성과(Python/RFM, +7% 수익 개선 여지), 은행 고객 이탈 예측(LightGBM Recall 80.3% + K-means), K-선케어 일본 진출 전략(한·일 1,490건 크롤링 + Tableau STP)을 수행했습니다.',
            summaryEn: 'Insurance pricing (SQL, 3x+ smoker gap), Banner ad ROI (Python/RFM, +7% upside), Bank churn prediction (LightGBM 80.3% Recall + K-means), and K-Suncare Japan entry strategy (1,490 KR/JP records + Tableau STP).',
            metrics: ['LightGBM 80.3%', '1,490건 크롤링', 'SQL · Tableau'],
            keywords: '부트캠프 bootcamp 보험 배너 이탈 예측 lightgbm 선케어 일본 tableau sql rfm ml 머신러닝'
        }
    ];

    function tokenize(text) {
        const clean = String(text || '').toLowerCase().replace(/[^a-z0-9가-힣+#.\-/\s]/g, ' ');
        const words = clean.split(/\s+/).filter(Boolean);
        const tokens = [];
        for (let i = 0; i < words.length; i++) {
            const w = words[i];
            tokens.push(w);
            // Add Korean 2-char bigrams for flexible Korean compound matching
            if (/[가-힣]{3,}/.test(w)) {
                for (let j = 0; j < w.length - 1; j++) {
                    tokens.push(w.slice(j, j + 2));
                }
            }
        }
        return tokens;
    }

    // Precompute BM25 index
    const DOC_TOKENS = KB.map(function (doc) {
        const body = [
            doc.titleKo, doc.titleEn, doc.summaryKo, doc.summaryEn,
            doc.metrics.join(' '), doc.keywords
        ].join(' ');
        const toks = tokenize(body);
        const tf = Object.create(null);
        for (let i = 0; i < toks.length; i++) {
            tf[toks[i]] = (tf[toks[i]] || 0) + 1;
        }
        return { len: toks.length, tf: tf };
    });

    const AVG_DL = DOC_TOKENS.reduce(function (s, d) { return s + d.len; }, 0) / Math.max(1, DOC_TOKENS.length);
    const DF = Object.create(null);
    DOC_TOKENS.forEach(function (d) {
        Object.keys(d.tf).forEach(function (t) { DF[t] = (DF[t] || 0) + 1; });
    });

    function searchKB(query) {
        const qTokens = tokenize(query);
        const qLower = String(query || '').toLowerCase();
        const k1 = 1.5;
        const b = 0.75;
        const N = KB.length;

        const scored = KB.map(function (doc, idx) {
            const dt = DOC_TOKENS[idx];
            let score = 0;
            for (let i = 0; i < qTokens.length; i++) {
                const t = qTokens[i];
                const f = dt.tf[t] || 0;
                if (!f) continue;
                const df = DF[t] || 0;
                const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
                score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + b * (dt.len / AVG_DL))));
            }

            // Intent boosts for recruiter shortcuts
            if ((/대표|추천|flagship|top ai|best/.test(qLower)) && (doc.id === 'proj-doxa' || doc.id === 'proj-beauty' || doc.id === 'proj-emoticon')) {
                score += 4.5;
            }
            if ((/야몬|yamon|현재|재직/.test(qLower)) && doc.id === 'career-yamon') {
                score += 5.0;
            }
            if ((/rag|에이전트|agent|mcp|langflow|검색/.test(qLower)) && (doc.id === 'proj-doxa' || doc.id === 'career-yamon')) {
                score += 4.0;
            }
            if ((/스택|stack|기술|skill/.test(qLower)) && doc.id === 'skills-overview') {
                score += 5.0;
            }
            if ((/마케팅|자동화|roi|성과|에이원/.test(qLower)) && (doc.id === 'career-a1' || doc.id === 'career-yamon')) {
                score += 3.5;
            }

            return { doc: doc, score: score };
        });

        scored.sort(function (a, b) { return b.score - a.score; });
        const hits = scored.filter(function (x) { return x.score > 0.35; }).slice(0, 3);
        return hits;
    }

    let currentLang = (document.documentElement.lang === 'en') ? 'en' : 'ko';
    let isOpen = false;
    let els = {};

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    }

    function t(key) {
        return (I18N[currentLang] || I18N.ko)[key];
    }

    function appendUserMessage(text) {
        const msg = el('div', 'ra-msg ra-msg-user');
        msg.textContent = text;
        els.messages.appendChild(msg);
        els.messages.scrollTop = els.messages.scrollHeight;
    }

    function navigateToDoc(doc) {
        if (doc.pageId && typeof window.go === 'function') {
            window.go(doc.pageId);
        } else if (doc.secId && typeof window.goSection === 'function') {
            window.goSection(doc.secId);
        }
        if (window.innerWidth <= 768) {
            closePanel();
        }
    }

    function appendBotAnswer(query, hits) {
        const wrap = el('div', 'ra-msg ra-msg-bot');
        const isFallback = hits.length === 0;
        const results = isFallback
            ? [{ doc: KB[0] }, { doc: KB[4] }, { doc: KB[5] }]
            : hits;

        if (isFallback) {
            wrap.appendChild(el('p', 'ra-bot-lead', t('fallback')));
        } else {
            const top = results[0].doc;
            const leadText = currentLang === 'en' ? top.summaryEn : top.summaryKo;
            wrap.appendChild(el('p', 'ra-bot-lead', leadText));
        }

        const list = el('div', 'ra-cards');
        results.forEach(function (item) {
            const doc = item.doc;
            const card = el('div', 'ra-card');
            const title = el('div', 'ra-card-title', currentLang === 'en' ? doc.titleEn : doc.titleKo);
            card.appendChild(title);

            if (doc.metrics && doc.metrics.length) {
                const mRow = el('div', 'ra-card-metrics');
                doc.metrics.forEach(function (m) {
                    mRow.appendChild(el('span', 'ra-chip-metric', m));
                });
                card.appendChild(mRow);
            }

            if (isFallback || results[0].doc.id !== doc.id) {
                const desc = el('div', 'ra-card-desc', currentLang === 'en' ? doc.summaryEn : doc.summaryKo);
                card.appendChild(desc);
            }

            const jumpBtn = el('button', 'ra-jump', t('jumpPrefix'));
            jumpBtn.type = 'button';
            jumpBtn.addEventListener('click', function () {
                navigateToDoc(doc);
            });
            card.appendChild(jumpBtn);
            list.appendChild(card);
        });
        wrap.appendChild(list);

        if (!isFallback) {
            const meta = el('div', 'ra-meta', t('evidenceLabel') + ' · ' + results.length);
            wrap.appendChild(meta);
        }

        els.messages.appendChild(wrap);
        els.messages.scrollTop = els.messages.scrollHeight;
    }

    function handleQuery(raw) {
        const q = String(raw || '').trim();
        if (!q) return;
        appendUserMessage(q);
        const hits = searchKB(q);
        appendBotAnswer(q, hits);
    }

    function renderChips() {
        if (!els.chips) return;
        while (els.chips.firstChild) els.chips.removeChild(els.chips.firstChild);
        const chips = t('chips');
        chips.forEach(function (label) {
            const btn = el('button', 'ra-chip', label);
            btn.type = 'button';
            btn.addEventListener('click', function () {
                handleQuery(label);
            });
            els.chips.appendChild(btn);
        });
    }

    function openPanel() {
        isOpen = true;
        els.panel.classList.add('open');
        els.fab.setAttribute('aria-expanded', 'true');
        setTimeout(function () {
            if (els.input) els.input.focus();
        }, 60);
    }

    function closePanel() {
        isOpen = false;
        els.panel.classList.remove('open');
        els.fab.setAttribute('aria-expanded', 'false');
    }

    function togglePanel() {
        if (isOpen) closePanel();
        else openPanel();
    }

    function updateTexts() {
        if (!els.root) return;
        els.fabText.textContent = t('fabLabel');
        els.fab.setAttribute('aria-label', t('fabAria'));
        els.title.textContent = t('title');
        els.subtitle.textContent = t('subtitle');
        els.closeBtn.setAttribute('aria-label', t('closeAria'));
        els.input.setAttribute('placeholder', t('placeholder'));
        els.sendBtn.textContent = t('send');
        if (els.welcomeMsg) els.welcomeMsg.textContent = t('welcome');
        renderChips();
    }

    function mount() {
        if (document.getElementById('rena-ai-root')) return;

        const root = el('div', 'ra-root');
        root.id = 'rena-ai-root';

        // Floating Action Button
        const fab = el('button', 'ra-fab');
        fab.type = 'button';
        fab.setAttribute('aria-expanded', 'false');
        fab.setAttribute('aria-controls', 'rena-ai-panel');
        const dot = el('span', 'ra-fab-dot');
        dot.setAttribute('aria-hidden', 'true');
        const fabText = el('span', 'ra-fab-text', t('fabLabel'));
        fab.appendChild(dot);
        fab.appendChild(fabText);
        fab.addEventListener('click', togglePanel);

        // Assistant Panel
        const panel = el('section', 'ra-panel');
        panel.id = 'rena-ai-panel';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'Ask Rena AI');

        const header = el('div', 'ra-head');
        const headLeft = el('div', 'ra-head-info');
        const titleRow = el('div', 'ra-title-row');
        const headDot = el('span', 'ra-fab-dot');
        headDot.setAttribute('aria-hidden', 'true');
        const title = el('span', 'ra-title', t('title'));
        titleRow.appendChild(headDot);
        titleRow.appendChild(title);
        const subtitle = el('div', 'ra-sub', t('subtitle'));
        headLeft.appendChild(titleRow);
        headLeft.appendChild(subtitle);

        const closeBtn = el('button', 'ra-close', '×');
        closeBtn.type = 'button';
        closeBtn.addEventListener('click', closePanel);
        header.appendChild(headLeft);
        header.appendChild(closeBtn);

        const messages = el('div', 'ra-messages');
        messages.setAttribute('aria-live', 'polite');
        const welcomeMsg = el('div', 'ra-msg ra-msg-bot', t('welcome'));
        messages.appendChild(welcomeMsg);

        const chips = el('div', 'ra-chips');

        const form = el('form', 'ra-form');
        const input = el('input', 'ra-input');
        input.type = 'text';
        input.maxLength = 200;
        input.autocomplete = 'off';
        const sendBtn = el('button', 'ra-send', t('send'));
        sendBtn.type = 'submit';
        form.appendChild(input);
        form.appendChild(sendBtn);
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const val = input.value;
            input.value = '';
            handleQuery(val);
        });

        panel.appendChild(header);
        panel.appendChild(messages);
        panel.appendChild(chips);
        panel.appendChild(form);

        root.appendChild(panel);
        root.appendChild(fab);
        document.body.appendChild(root);

        els = {
            root: root,
            fab: fab,
            fabText: fabText,
            panel: panel,
            title: title,
            subtitle: subtitle,
            closeBtn: closeBtn,
            messages: messages,
            welcomeMsg: welcomeMsg,
            chips: chips,
            input: input,
            sendBtn: sendBtn
        };

        updateTexts();

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen) closePanel();
        });
    }

    window.RenaAssistant = {
        open: openPanel,
        close: closePanel,
        setLang: function (lang) {
            currentLang = lang === 'en' ? 'en' : 'ko';
            updateTexts();
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }
})();
