// ═══ FULL EN I18N FOR DETAIL PAGES, ABOUT ME & LANDING KPI UNITS ═══
// Caches original Korean HTML/text in dataset.koHtml / dataset.koText on first EN switch
// so toggling back to KO restores 100% lossless original Korean.
(function () {
    'use strict';

    function setHtml(el, enHtml, lang) {
        if (!el || enHtml == null) return;
        if (el.dataset.koHtml === undefined) el.dataset.koHtml = el.innerHTML;
        el.innerHTML = lang === 'en' ? enHtml : el.dataset.koHtml;
    }

    function setText(el, enText, lang) {
        if (!el || enText == null) return;
        if (el.dataset.koText === undefined) el.dataset.koText = el.textContent;
        el.textContent = lang === 'en' ? enText : el.dataset.koText;
    }

    function applyList(root, selector, enItems, lang, useHtml) {
        if (!root || !enItems || !enItems.length) return;
        var nodes = root.querySelectorAll(selector);
        var len = Math.min(nodes.length, enItems.length);
        for (var i = 0; i < len; i++) {
            if (enItems[i] == null) continue;
            if (useHtml) setHtml(nodes[i], enItems[i], lang);
            else setText(nodes[i], enItems[i], lang);
        }
    }

    // ─── Landing KPI units & non-data-i18n landing chrome ───
    function applyLandingUnits(lang) {
        var kpi6 = document.querySelector('#page-landing .sum-num[data-count="6"]');
        if (kpi6) {
            if (kpi6.dataset.koSuffix === undefined) {
                kpi6.dataset.koSuffix = kpi6.getAttribute('data-suffix') || '년+';
            }
            var s6 = lang === 'en' ? '+ Yrs' : kpi6.dataset.koSuffix;
            kpi6.setAttribute('data-suffix', s6);
            kpi6.textContent = '6' + s6;
            kpi6.style.minWidth = '';
            if (kpi6.nextElementSibling && kpi6.nextElementSibling.classList.contains('sr-only')) {
                kpi6.nextElementSibling.textContent = '6' + s6;
            }
        }

        var kpi4 = document.querySelector('#page-landing .sum-num[data-count="4"]');
        if (kpi4) {
            if (kpi4.dataset.koSuffix === undefined) {
                kpi4.dataset.koSuffix = kpi4.getAttribute('data-suffix') || '개';
            }
            var s4 = lang === 'en' ? '' : kpi4.dataset.koSuffix;
            kpi4.setAttribute('data-suffix', s4);
            kpi4.textContent = '4' + s4;
            kpi4.style.minWidth = '';
            if (kpi4.nextElementSibling && kpi4.nextElementSibling.classList.contains('sr-only')) {
                kpi4.nextElementSibling.textContent = '4' + s4;
            }
        }

        // Print summary KPI
        var psKpi = document.querySelector('#print-summary .ps-kpis .ps-kpi strong');
        if (psKpi) setText(psKpi, '6+ Yrs', lang);

        // Landing card "상세 보기 →" links
        document.querySelectorAll('#page-landing .cd-more').forEach(function (el) {
            setText(el, 'View Details →', lang);
        });

        // Landing Work cards badges & metrics
        var workCards = document.querySelectorAll('#page-landing .wc');
        var workEn = [
            {
                cn: 'WORK 01 · API AUTOMATION',
                metrics: ['<b>Segments 80%</b>↓', '<b>Files 50%</b>↓', 'Reports · Bulk CRUD']
            },
            {
                cn: 'WORK 02 · WEB SCRAPING',
                metrics: ['<b>7</b> Commerce Sites', 'Top 100 Bestsellers', 'Broadcast Matching']
            },
            {
                cn: 'WORK 03 · PRODUCTION OPS',
                metrics: ['<b>&lt;1h</b> Recovery', 'Data Integrity', 'Zero-Downtime Ops']
            }
        ];
        workCards.forEach(function (card, idx) {
            var cfg = workEn[idx];
            if (!cfg) return;
            setText(card.querySelector('.cn'), cfg.cn, lang);
            applyList(card, '.wc-m', cfg.metrics, lang, true);
        });

        // Landing Flagship KPI chips (order-independent via data-proj-id for Role View Presets)
        var featKpiByProj = {
            pdoxa: ['<b>Recall@3</b> 1.000', '<b>P95</b> 72.8ms', '<b>pytest</b> 138'],
            p2: ['<b>/health</b> 200', '<b>pytest</b> 114', '<b>Ops Cost</b> $0'],
            pemoticon: ['<b>/health</b> 200', '<b>Specs</b> 10', '<b>pytest</b> 105']
        };
        Object.keys(featKpiByProj).forEach(function (projId) {
            var card = document.querySelector('#side-projects-grid .cd[data-proj-id="' + projId + '"]');
            if (card) applyList(card, '.cd-kpi', featKpiByProj[projId], lang, true);
        });

        // Landing Bootcamp cards
        var bootCards = document.querySelectorAll('#page-landing .cg-4 .cd');
        var bootEn = [
            {
                kpi: '3x+',
                sub: 'Smoker premium gap identified',
                title: 'Insurance Pricing Analytics',
                desc: 'Medical insurance premium modeling and risk-based marketing strategy via SQL'
            },
            {
                kpi: '+7%',
                sub: 'Hybrid ad revenue upside',
                title: 'Banner Ad Performance Analytics',
                desc: 'Internal vs. external banner ROI comparison — ~7% revenue upside with hybrid mix'
            },
            {
                kpi: '80.3%',
                sub: 'LightGBM Churn Recall',
                title: 'Bank Customer Churn Prediction',
                desc: 'ML churn prediction model (80.3% Recall) paired with K-means retention strategy'
            },
            {
                kpi: '1,490',
                sub: 'Items scraped across 6 KR/JP sites',
                title: 'K-Suncare Japan Market Entry',
                desc: 'Cross-border beauty platform scraping + Tableau dashboard for STP entry strategy'
            }
        ];
        bootCards.forEach(function (card, idx) {
            var cfg = bootEn[idx];
            if (!cfg) return;
            setText(card.querySelector('.bc-kpi'), cfg.kpi, lang);
            setText(card.querySelector('.bc-kpi-sub'), cfg.sub, lang);
            setText(card.querySelector('.ct'), cfg.title, lang);
            setText(card.querySelector('.cdesc'), cfg.desc, lang);
        });
    }

    // ─── Common detail page chrome ───
    var PH_LINK_MAP = {
        'GitHub 레포지토리 ↗': 'GitHub Repo ↗',
        '라이브 서비스 ↗': 'Live Service ↗',
        '플레이하기 ↗': 'Play Live ↗',
        'Live Service ↗': 'Live Service ↗',
        'Play Live ↗': 'Play Live ↗'
    };

    var PAGER_TITLE_MAP = {
        'W1 · 네이버 검색광고 API 자동화': 'W1 · Naver Search Ads API Automation',
        'W2 · 웹 크롤링·경쟁사/시장 분석': 'W2 · Web Scraping & Competitor Intelligence',
        'W3 · 운영·안정화·데이터 정합성': 'W3 · Production Ops & Data Integrity',
        'B1 · 보험 데이터 분석': 'B1 · Insurance Pricing Analytics',
        'B2 · 배너 광고 성과 분석': 'B2 · Banner Ad Performance Analytics',
        'B3 · 은행 고객 이탈 예측': 'B3 · Bank Customer Churn Prediction',
        'B4 · K-선케어 일본 진출 전략': 'B4 · K-Suncare Japan Market Entry'
    };

    function applyCommonDetailChrome(lang) {
        document.querySelectorAll('.page .back').forEach(function (el) {
            setText(el, '← Back', lang);
        });

        document.querySelectorAll('.page .ph-link').forEach(function (el) {
            if (el.dataset.koText === undefined) el.dataset.koText = el.textContent.trim();
            var enLabel = PH_LINK_MAP[el.dataset.koText];
            if (enLabel) setText(el, enLabel, lang);
        });

        document.querySelectorAll('.page .future-title').forEach(function (el) {
            setText(el, 'Roadmap & Next Steps', lang);
        });

        document.querySelectorAll('.detail-pager .pager-dir').forEach(function (el) {
            if (el.dataset.koText === undefined) el.dataset.koText = el.textContent.trim();
            var isPrev = el.dataset.koText.indexOf('이전') !== -1 || el.parentElement.classList.contains('prev');
            setText(el, isPrev ? '← Previous' : 'Next →', lang);
        });

        document.querySelectorAll('.detail-pager .pager-title').forEach(function (el) {
            if (el.dataset.koText === undefined) el.dataset.koText = el.textContent.trim();
            var enTitle = PAGER_TITLE_MAP[el.dataset.koText];
            if (enTitle) setText(el, enTitle, lang);
        });

        document.querySelectorAll('.carousel-prev').forEach(function (el) {
            el.setAttribute('aria-label', lang === 'en' ? 'Previous slide' : '이전 슬라이드');
        });
        document.querySelectorAll('.carousel-next').forEach(function (el) {
            el.setAttribute('aria-label', lang === 'en' ? 'Next slide' : '다음 슬라이드');
        });
    }

    // ─── #page-about ───
    function applyAboutPage(lang) {
        var page = document.getElementById('page-about');
        if (!page) return;

        setText(page.querySelector('.aname'), 'Lee Gippeum (Rena)', lang);

        var infoVals = page.querySelectorAll('.ainfo .ai .av');
        if (infoVals[3]) {
            setHtml(
                infoVals[3],
                'Sparta Coding Club — Data Analytics Bootcamp<br><span style="color:var(--sub);font-size:.78rem">2024.11–2025.02 | SQL, Python, Machine Learning, Tableau</span>',
                lang
            );
        }
        if (infoVals[4]) {
            setText(infoVals[4], 'Google Analytics (GA4) — 2026.04', lang);
        }

        var expCards = page.querySelectorAll('.exp-col .ec');
        var expEn = [
            {
                t: 'Yamon',
                s: 'AI Engineer — 2026.08–Present',
                items: [
                    'Architected <strong>Langflow</strong>-based AI workflow & multi-agent pipelines and delivered production service PoCs',
                    'Built multi-agent coding/review automation and MCP tool integrations across <strong>Claude Code · Codex · ChatGPT</strong>',
                    'Designed and operated <strong>FastAPI · RAG · local LLM (Ollama)</strong> automation services with <strong>Dokploy · GitOps</strong> deployments'
                ]
            },
            {
                t: 'A1 Performance Factory',
                s: 'Data Intelligence Team | Manager — 2025.03–2025.12 (10 mos)',
                items: [
                    'Solo-designed, built, and operated marketing automation solutions for 4 enterprise advertisers using AI coding tools (Claude Code)',
                    'Automated bulk audience segment updates — cut manual processing time by <strong>80%</strong> (20h → 4h/mo), saving ~KRW 1.9M/yr',
                    'Automated cross-account ad performance reporting — saved <strong>20 hours/month</strong> of manual report compilation',
                    'Stabilized production data pipelines — maintained &lt;1h incident recovery and &lt;3 data-integrity issues per month'
                ]
            },
            {
                t: 'Jeunesse Global Korea',
                s: 'Finance & Accounting Dept | Associate — 2018.12–2024.03 (5 yrs 4 mos)',
                items: [
                    'Managed treasury, monthly/annual closing, and tax compliance; led company-wide paperless transformation and closing standardization'
                ]
            },
            {
                t: 'Woongji Dormitory Mgmt · Korea Testing Certification (KTC)',
                s: 'Accounting & Administration — 2015.06–2018.11',
                items: [
                    'Handled financial closing, executive reporting, workforce coordination, and general administrative operations'
                ]
            },
            {
                t: 'Bootcamp Highlights',
                s: 'Sparta Coding Club — 2024.11–2025.02',
                items: [
                    'Medical insurance claims analysis & risk-weighted premium modeling (SQL)',
                    'Online store banner ad ROI & RFM customer behavior analysis (Python)',
                    'Bank customer churn prediction (80.3% Recall) & retention strategy (LightGBM)',
                    'K-Suncare trend analysis & Japan market entry strategy (Scraping + Tableau)'
                ]
            }
        ];

        expCards.forEach(function (card, idx) {
            var cfg = expEn[idx];
            if (!cfg) return;
            setText(card.querySelector('.et2'), cfg.t, lang);
            setText(card.querySelector('.es2'), cfg.s, lang);
            applyList(card, '.el2 li', cfg.items, lang, true);
        });

        applyList(
            page,
            '.filter-bar .filter-btn',
            ['All', 'AI · Automation', 'Backend · Infra', 'Data · Analytics', 'Tools · Collab'],
            lang,
            false
        );
    }

    // ─── All project / work / bootcamp detail pages ───
    var DETAIL_PAGES = {
        'page-w1': {
            pt: 'Naver Search Ads API Automation',
            ps: 'A1 Performance Factory · 4 Enterprise Advertisers · 2025',
            storyTitles: ['Why Automate This Workflow?', 'Implementation', 'Results'],
            storyTexts: [
                'Enterprise home-shopping and e-commerce advertisers run Naver Search Ads across dozens of accounts. Marketers manually downloaded and merged performance reports per account and updated creatives/keywords one by one, causing heavy repetition and input errors.',
                '* Client names, internal data, and screenshots are anonymized and reconstructed with sample mockups for security.'
            ],
            callouts: [
                '<strong>Problem:</strong> Manual per-account report aggregation and creative/keyword uploads led to delays, repetitive toil, and human input errors.',
                '<strong>Solution:</strong> Integrated the Naver Search Ads API with HMAC-SHA256 authentication to automate report downloads/merges, bulk Excel-to-account CRUD for creatives and keywords, and scheduled bulk bid &amp; audience segment updates.'
            ],
            captions: [
                'Automated Report Downloader — Multi-account &amp; date selection with real-time progress tracking',
                'Bulk Creative &amp; Keyword CRUD — Live success/failure counts and completion rate'
            ],
            fct: ['Report Automation', 'Bulk CRUD & Scheduling', 'Quantitative Impact', 'Qualitative Impact'],
            fcItems: [
                'Automated download &amp; merge of ad performance, multi-dimensional, and shopping search reports',
                'Converted .xlsx exports to .txt, cutting file size by 50%',
                'Switched related-keyword extraction from sequential to async concurrency (~70% faster)',
                'Bulk creative &amp; keyword create/update/delete from Excel uploads',
                'Bulk bid, ON/OFF status, and audience segment updates',
                'Automatic per-account splitting with scheduled execution',
                'Cut bulk audience segment update effort by 80% (~KRW 1.9M/yr labor savings)',
                'Zero production incidents caused by manual input errors',
                'Reduced related-keyword extraction time by ~70% via async concurrency',
                'Reduced report file footprint by 50% (.xlsx → .txt)',
                'Turned repetitive report &amp; creative operations into one-click workflows',
                'Reused and scaled as a shared module across 4 enterprise advertisers'
            ]
        },

        'page-w2': {
            pt: 'Web Scraping & Competitor Intelligence',
            ps: 'A1 Performance Factory · 4 Enterprise Advertisers · 2025',
            storyTitles: ['Why Was This Automation Needed?', 'Implementation', 'Results'],
            storyTexts: [
                'Advertisers manually checked owned and competitor bestseller rankings to track market trends, and matched broadcast-scheduled products against ad inventory by hand.',
                '* Client names, internal data, and screenshots are anonymized and reconstructed with sample mockups for security.'
            ],
            callouts: [
                '<strong>Problem:</strong> Manual bestseller checks across 7 malls, hand-matched broadcast products, and delayed visibility into competitor trends.',
                '<strong>Solution:</strong> Combined headless browser automation with direct internal API calls to collect Top 100 bestsellers across 3 owned and 4 competitor malls, plus automated broadcast product matching and top-keyword exposure image extraction.'
            ],
            captions: [
                'Bestseller Collector — Top 100 rankings across owned &amp; competitor malls with normalized price/rating schemas',
                'Top-Keyword Exposure Image Extractor — Automated capture of ranked product creatives'
            ],
            fct: ['Collection & Normalization', 'Matching & Speedup', 'Quantitative Impact', 'Qualitative Impact'],
            fcItems: [
                'Automated Top 100 bestseller scraping across 3 owned malls and 4 competitor malls',
                'Normalized heterogeneous site schemas into a single unified data format',
                'Extracted and archived product exposure images for top-performing keywords',
                'Automated broadcast-schedule product collection, matching, and merging',
                'Replaced slow DOM scraping with direct internal API calls for higher throughput',
                'Delivered structured datasets for side-by-side competitor trend tracking',
                'Automated bestseller collection across 7 commerce platforms',
                'Eliminated manual broadcast-to-ad product matching',
                'Enabled proactive response to competitor and market shifts',
                'Designed modular crawlers reusable across multiple advertisers'
            ]
        },

        'page-w3': {
            pt: 'Production Ops, Stability & Data Integrity',
            ps: 'A1 Performance Factory · 4 Enterprise Advertisers · 2025',
            storyTitles: ['Why Build an Operations Framework?', 'Operations & Incident Response', 'Results'],
            storyTexts: [
                'Running daily automation across 4 enterprise advertisers introduced scheduler failures, external API changes, scraper breakages, and missing rows. Reactive manual triage delayed downstream marketing teams.',
                '* Client names, internal data, and screenshots are anonymized and reconstructed with sample mockups for security.'
            ],
            callouts: [
                '<strong>Problem:</strong> Scheduler, API, and crawler failures plus data-integrity gaps caused operational bottlenecks when handled manually.',
                '<strong>Solution:</strong> Parallelized ingestion jobs, tuned scheduler windows, automated Kakao alert token renewal, built data-integrity checks with automatic backfills, and delivered fast hotfixes for recurring edge cases.'
            ],
            captions: [
                'Scheduler &amp; Ingestion Monitor — Per-job success/failure status and next scheduled run',
                'Data Integrity Check &amp; Backfill — Automated lag detection triggering targeted reloads'
            ],
            fct: ['Stability & Performance', 'Data Integrity', 'Quantitative Impact', 'Qualitative Impact'],
            fcItems: [
                'Parallelized multi-account ingestion pipelines with asyncio',
                'Tuned and operated daily scheduler execution windows',
                'Automated Kakao OAuth token renewal to keep alerting unbroken',
                'Audited missing/mismatched records and ran automated backfills',
                'Shipped hotfixes for missing first rows in ad reports and creative export mismatches',
                'Monitored DOM changes and patched crawler selectors promptly',
                'Maintained mean time to recovery (MTTR) under 1 hour',
                'Kept data-integrity incidents below 3 per month',
                'Standardized incident triage and recovery runbooks',
                'Delivered continuous zero-downtime operations for 4 enterprise clients'
            ]
        },

        'page-pemoticon': {
            ps: 'Sketch/idea → 10-platform emoticons &amp; Instatoons · <span style="color:var(--accent)">$0 Cost</span> without paid image APIs · Personal Project',
            storyTitles: ['Why Build This Project?', 'Sketch → Spec Pack · Instatoon · QA Validator', 'Key Results', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'Emoticon creators face <strong>fragmented platform specs (dimensions, counts, file limits)</strong> and <strong>paid AI image APIs</strong> that create a high barrier to entry.<br>This project started from one question: can an end-to-end creator pipeline run completely free at $0?'
            ],
            callouts: [
                '<strong>Problem:</strong> KakaoTalk (32 pcs · 360×360 · 150KB), OGQ (24 pcs · 740×640), LINE, Telegram… every platform enforces different specs, while Gemini/GPT image generation APIs have no free tier.',
                '<strong>Solution:</strong> <strong>Prompt-Export Architecture</strong> — the backend uses free Gemini text/vision to analyze sketches and generate spec-tailored prompts; users generate images in free ChatGPT/Gemini web UIs and upload them back for automatic slicing, validation, and spec-compliant PNG/ZIP packaging at $0 cost.'
            ],
            captions: [
                '<strong>✨ Sketch to Pack</strong> — Upload a sketch and pick from 10 platform specs (5×2 chips). Free Gemini Vision extracts character DNA and generates scenario prompts',
                '<strong>📖 Instatoon Studio</strong> — Turn a story into up to 10 AI-split panels with per-panel prompts and 4:5 carousel composition with speech-bubble guides',
                '<strong>🖼️ Art Image Prompt</strong> — Combine any topic with 17 art styles (photorealistic, oil painting, pencil, enamel pin, cyborg…) into a single tailored prompt',
                '<strong>🧼 Background Removal</strong> — Pure Pillow flood-fill removes solid backgrounds from edges while preserving internal text pixels (light/dark preview), alongside grid slicing, white outlines, resizing, and motion WebP tools',
                '<strong>🔍 QA Validator &amp; Preview</strong> — <code>POST /api/validate</code> automated checks (dimensions, duplicates, uncolored pixels) + messenger chat preview',
                '<strong>🔖 Platform Guides</strong> — Official submission links plus a Kakao-first superset registration strategy based on domain research',
                '<strong>💡 Revenue &amp; Checklist</strong> — Payout simulator factoring platform splits/fees plus a pre-submission approval checklist'
            ],
            fct: ['Sketch → Spec Pack', 'Instatoon & Art Prompts', 'Image Tooling', 'Automated QA', 'Quantitative', 'Engineering'],
            fcItems: [
                'Free Gemini Vision extracts character DNA and scenario prompts',
                'Exports spec-compliant PNG/ZIP packs for 10 platforms with auto grid slicing',
                'Splits stories into AI panels and composites 4:5 Instagram carousels',
                'Generates single-image prompts across 17 curated art styles',
                'Pure Pillow background removal (preserves text, lightweight), white outlines &amp; resizing',
                'Animated emoticon generator converting motion presets into looping WebP',
                '<code>POST /api/validate</code> checks dimensions, dominant colors, duplicates &amp; gaps',
                'Messenger preview across light, dark, and transparent backgrounds',
                'Supports 10 platform specs and 17 art styles',
                '$0 image generation cost via prompt-export architecture',
                '105 pytest cases verified automatically on GitHub Actions CI',
                'FastAPI + zero-build Vanilla JS frontend · <code>POST /api/validate</code> auto-validator',
                'Pure Pillow image pipeline: background removal, motion WebP &amp; carousel compositing',
                'PWA offline support, security headers, rate limiting &amp; 6 clean atomic commits'
            ],
            decisions: [
                '<strong>$0 Cost via Prompt-Export Architecture</strong> — Bypassed paid-only image APIs by restricting the server to free text/vision analysis and delegating pixel generation to users’ free web chats, enforcing a strict $0 constraint by design.',
                '<strong>Single Source of Truth in specs.py</strong> — Centralized all platform pixel/size specs in one module and served them to the frontend via <code>/api/specs</code> so changes propagate everywhere without hardcoded drift.',
                '<strong>Pure Pillow Background Removal for Text Preservation &amp; Low RAM</strong> — Dropped heavy ML segmentation models in favor of Pillow edge flood-fill, keeping internal lettering intact while fitting inside free-tier memory limits.',
                '<strong>Kakao-First Superset Strategy</strong> — Modeled defaults around KakaoTalk’s strictest submission requirements so creators can cross-publish to OGQ and LINE with minimal rework.'
            ],
            future: [
                '<strong>Shipped Recently:</strong> Studio Tooling Light monochrome UI &amp; SVG nav · 1-click JSON backup/restore · Live Render deployment (<code>/health</code> 200) · <code>POST /api/validate</code> &amp; <code>POST /api/optimize</code> auto-fix · Live animation FPS/loop preview',
                'Validate Kakao animated WebP submissions in production and expand presets from creator feedback'
            ]
        },

        'page-pdoxa': {
            ps: '<span style="color:var(--accent)">DoXA</span> = Doc + AI · Greek doxa (δόξα) “shared knowledge” — turning scattered files into searchable knowledge<br>Enterprise Document Search + Citation-Backed RAG · 100% Local &amp; $0 Ops · Personal Project',
            storyTitles: ['Why Build This Project?', 'Index → Search → AI Answer Pipeline', 'Key Results', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'While I had production experience with Python automation and Streamlit, I had never built <strong>OCR, Elasticsearch, multi-format document parsing, and citation-backed RAG</strong> end to end.<br>Tutorials never show the real architectural tradeoffs of enterprise search, so I built the entire stack from scratch.'
            ],
            callouts: [
                '<strong>Problem:</strong> Enterprise files (PDF, Word, Excel, scans, HWP) mix formats, Korean text, and scanned images that break naive search—while commercial LLM/OCR APIs raise cost and data-leakage concerns.',
                '<strong>Solution:</strong> Built the full pipeline—parsing → OCR → embeddings → hybrid search → streaming RAG—<strong>100% locally at $0 cost</strong> in structured sprints from an empty repo.'
            ],
            captions: [
                '<strong>Workspace Login</strong> — RBAC &amp; HS256 JWT authentication portal with Cobalt/Slate enterprise UI',
                '<strong>Dashboard</strong> — Live overview of indexed documents, chunk counts, format distribution, cumulative trend, and API/ES/Ollama health chips',
                '<strong>Hybrid Search</strong> — Combines semantic (Dense) and keyword (BM25) retrieval with highlighted excerpts and full document previews',
                '<strong>Document Manager</strong> — Indexed file list with preview, delete/restore, and MD5 content deduplication',
                '<strong>4-Way Retrieval Benchmark</strong> — Quantitative comparison across BM25, Dense, Hybrid RRF, and Rerank (MRR@5 0.9808, Recall@3 1.0000, P95 17.9ms)'
            ],
            fct: ['10-Format Parser + OCR', 'Hybrid Search + 4-Way Eval', 'SSE Streaming RAG + Citations', 'Enterprise Auth · ACL/RBAC', 'Quantitative', 'Engineering'],
            fcItems: [
                'Parses PDF, Word, PPT, Excel, CSV, MD, TXT, HWP, Jupyter, and images',
                'Tesseract OCR with grayscale, contrast &amp; upscale preprocessing for higher Korean accuracy',
                'BM25 + Dense vector search + RRF fusion + cross-encoder reranking',
                '4-Way quantitative benchmark (Recall/MRR/NDCG/P95) on 32 golden QAs with CI regression gate',
                '<code>/ask/stream</code> real-time token streaming with <code>[1]</code> inline chunk citations',
                'Local LLM (Ollama qwen2.5) with fast-path handling for metadata queries',
                'FastAPI API Key + HS256 JWT authentication (<code>POST /auth/token</code>)',
                'Department/role-based document ACL enforced natively via ES <code>knn.filter</code>',
                'Indexed 130+ real documents across 10 formats · 12-doc eval corpus / 32 golden QAs',
                'OCR preprocessing fixed broken Korean spacing (e.g., “매 출” → “매출”)',
                'Automatic content-hash (MD5) deduplication eliminates duplicate indexing',
                'Clean Architecture · FastAPI Auth/RBAC/OIDC (JWKS RS256) · ACL-isolated LRU/TTL cache · SSE citations',
                '138 pytest cases · 0 ruff errors · GitHub Actions CI + Eval gate + 1,000-doc scale benchmark',
                'Full-stack Docker Compose (ES + Ollama + API + UI) with custom nori ES image'
            ],
            decisions: [
                '<strong>100% Local Zero-Cost Stack</strong> — Zero API spend and zero external data egress by running ko-sroberta embeddings, Ollama LLM, Tesseract OCR, and Elasticsearch entirely on-premise.',
                '<strong>Upgraded Small LLM → qwen2.5:7b</strong> — 3B models dumped raw chunks on performance/metric queries; benchmarking confirmed 7B delivers reliable instruction-following and synthesis while keeping 3B as an option.',
                '<strong>Tackled Broken Korean OCR Directly</strong> — Combined 300dpi grayscale/contrast/upscale preprocessing with post-processing regex to repair split Korean syllables in scanned documents.',
                '<strong>Content-Hash Deduplication</strong> — MD5 fingerprinting keeps distinct files with the same name and skips identical content under different names, eliminating folder-indexing noise.'
            ],
            future: [
                '<strong>Shipped Recently:</strong> Enterprise Knowledge Search Streamlit UI redesign · 4-Way CI Eval benchmark · FastAPI Auth/ES ACL · OIDC/JWKS RS256 hook · 1,000+ synthetic corpus benchmark (7,542 docs/s, RRF P95 22.3ms) · MD5 incremental manifest &amp; layout-preserving OCR',
                'Validate live IdP integration (Keycloak/Okta) and tune Elasticsearch sharding at scale'
            ]
        },

        'page-p1': {
            ps: 'Executive Business Intelligence & Runway Simulator for Early-Stage Fintech',
            storyTitles: ['Why Build This Project?', '4-Tab Executive Dashboard', 'Key Results', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'Early-stage fintech startups have fragmented data: marketing lives in ad platforms, user behavior in server logs, and finance in spreadsheets.<br>Analysts spend 1–2 hours daily just aggregating data, leaving no time for actual decision support.'
            ],
            callouts: [
                '<strong>Problem:</strong> 90% of analyst time went to manual data collection and merging, blocking timely executive decisions.',
                '<strong>Solution:</strong> Built a unified system spanning automated ingestion, 4-tab KPI dashboards, anomaly alert design, and a 12-month what-if cash runway simulator.'
            ],
            captions: [
                '<strong>Overview</strong> — Interactive 4-tab Streamlit BI architecture (Marketing · Product · Executive · Simulator)',
                '<strong>Marketing Tab</strong> — Compare channel CPC, CAC, ROAS, and budget efficiency in one view to optimize spend allocation',
                '<strong>Product Tab</strong> — Conversion funnels and cohort retention matrices pinpoint exact drop-off stages',
                '<strong>Executive Tab</strong> — Track MRR, burn rate, and cash runway to assess financial health at a glance',
                '<strong>Runway Simulator</strong> — Adjust marketing spend, headcount, revenue growth, and churn sliders for instant 12-month cash forecasts'
            ],
            fct: ['Marketing Performance', 'Product Metrics', 'Executive Health', 'Scenario Simulator', 'Quantitative', 'Technical'],
            fcItems: [
                'Channel-level CPC / CAC / ROAS comparison',
                'Answers “Where should we allocate ad budget?”',
                'Conversion funnel + cohort retention analysis',
                'Answers “Where are we losing users?”',
                'MRR, monthly burn rate &amp; cash runway tracking',
                'Answers “How many months can we operate?”',
                'Interactive sliders → 12-month cash projection',
                'Answers “What happens if we change spend or hiring?”',
                'Designed &amp; generated realistic synthetic dataset (75K users · 1.9M events · 18 months)',
                'Fully working 4-tab BI dashboard and interactive scenario simulator',
                '<span style="color:var(--muted)">90% collection time cut &amp; 1-day → 10-min anomaly detection remain architecture targets (not yet deployed)</span>',
                'Swappable DuckDB ↔ BigQuery connector using one shared SQL codebase',
                'Structured 3-layer KPI metric hierarchy',
                'Designed 4 n8n automation workflows'
            ],
            decisions: [
                '<strong>Env-Switched DuckDB (Dev) ↔ BigQuery (Prod)</strong> — Kept portfolio cost at $0 while preserving production BigQuery readiness by isolating only the database connector behind an environment flag.',
                '<strong>18-Month Story-Driven Synthetic Data (75K Users · 1.9M Events)</strong> — Without access to proprietary fintech data, seeded intentional growth, retention, and burn narratives so the analytics tell a coherent story.',
                '<strong>Scoped n8n Automation as Phase 2</strong> — Prioritized a working dashboard and simulator for MVP while documenting n8n ingestion and Slack anomaly workflows for the next phase.',
                '<strong>Single-App Streamlit Frontend</strong> — Demonstrated how an analytics engineer can ship and maintain an interactive internal BI tool purely in Python.'
            ],
            future: [
                'Activate DuckDB Z-score/IQR anomaly detection rules and deploy publicly on Streamlit Community Cloud',
                'Automate weekly Slack executive digests and connect live BigQuery datasets'
            ]
        },

        'page-p2': {
            ps: 'AI Personal Color Diagnosis & Beauty/Fashion Commerce Service · $0/mo Live Production',
            storyTitles: ['Why Build This Project?', 'Service Walkthrough (8 Tabs + Sub-Views)', 'Technical Challenges & Production Hardening', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'In-person personal color consultations cost KRW 50K–150K per session. Despite surging Gen-Z demand, no free instant web service connected diagnosis directly to real purchasable products.'
            ],
            callouts: [
                '<strong>Problem:</strong> High cost and time barriers despite massive demand—even Olive Young and Musinsa filter by personal color, yet most shoppers do not know their tone.',
                '<strong>Solution:</strong> Upload 1 photo → 10-second AI Vision diagnosis linked to real commerce items at $0/mo ops cost. Scoped 30% of the original roadmap to ship a real live MVP first.',
                '<strong>Production Impact:</strong> Live on Render (<code>/health</code> 200) | $0/mo ops | 114 pytest cases · GitHub Actions CI | 6 magazine-style result pages · Olive Young/Musinsa commerce cards | Supabase observability &amp; <code>/admin</code> CTR/CSV dashboard'
            ],
            captions: [
                'Landing Page — Photo upload, lighting guide &amp; quick profile input',
                'Profile &amp; Diagnosis — 4-season match scores with confidence tier',
                'Color Draping — 4-season comparison, Best/Worst simulation &amp; curated colors',
                'Facial Feature Analysis — Skin/eye/contrast radar chart with strengths &amp; tips',
                'Color Palette — 4-tier palette (Base/Main/Accent/Neutral) + Best/Worst swatches',
                'Styling Guide — Coordinated makeup, hair, fashion &amp; accessory palettes',
                'Beauty Picks — Tailored lip &amp; eye makeup recommendations with buy links',
                'Fashion Picks — Matched tops &amp; bottoms with direct store links',
                'Deep-Dive Report — Undertone reasoning, analysis logic &amp; celebrity matches',
                'Outfit Matcher — Upload a clothing photo for live AI color compatibility check',
                'Outfit Match Result — Grade A (88 pts), wearing effect &amp; styling suggestions',
                'Result Sharing — Report preview + KakaoTalk, Threads, X, Facebook &amp; URL share',
                'Full Magazine Report — 8-subtype draping, eyeshadow/lip picks &amp; styling',
                'Admin Observability Dashboard (/admin) — 7/14/30-day filters, AI health, funnel, recommendation CTR &amp; CSV export'
            ],
            fct: ['AI Analysis', 'Commerce & Actions', 'Model Fallback + Schema Validation', '$0 Infra + Observability · CI'],
            fcItems: [
                '4-season comparison with star ratings and S/A/B/C grades',
                '5-axis radar chart (brightness, saturation, contrast, warmth, clarity)',
                '4-category palette (Base / Main / Accent / Neutral)',
                'Personalized eyeshadow and lip color diagnostics',
                'Curated Olive Young &amp; Musinsa product cards (80 beauty + 37 fashion items)',
                '6 editorial magazine-style result pages + outfit matcher (S/A/B/C) + UTM tracking',
                'Downloadable report image + 5-channel SNS sharing',
                'Unified <code>gemini_client</code> with 4-model fallback + 2-key rotation (3,000 req/day capacity)',
                'Pydantic v2 schema validation + 3-stage JSON auto-repair',
                'EXIF orientation fix + Pillow image quality &amp; lighting pre-check',
                'Render Free (<code>/health</code> 200 + <code>prompt_version</code>) + UptimeRobot + Supabase + Docker',
                'Supabase funnel observability + <code>/admin</code> date filters, CSV export &amp; mobile sticky CTA',
                '114 offline-mocked pytest cases · ruff · GitHub Actions CI · security fixes (XSS/UUID/RateLimiter)'
            ],
            decisions: [
                '<strong>Pivoted from Streamlit to Vanilla JS</strong> — Streamlit’s iframe constraints broke custom 4-season draping and radar chart layouts, so I rebuilt the UI in pure HTML/CSS/JS.',
                '<strong>Chose Gemini Vision + Single FastAPI App over OpenCV / Dual Codebase</strong> — OpenCV skin-tone heuristics lacked accuracy and Next.js + FastAPI added unnecessary overhead; a single FastAPI + Gemini Vision stack stayed fast and free.',
                '<strong>4-Model Fallback + Separate API Projects</strong> — Free Gemini endpoints frequently hit 503/429 limits; rotating across 4 models and isolated GCP projects unlocked ~3,000 daily diagnoses reliably.',
                '<strong>Anti-Inflation Confidence Prompting</strong> — Prevented Gemini from defaulting to ~90% confidence by enforcing photo-condition bands (natural light 0.80–0.92 vs. poor lighting 0.45–0.65) in the prompt.'
            ],
            future: [
                '<strong>Shipped Recently:</strong> 6 magazine-style result pages · Olive Young/Musinsa product media &amp; commerce cards · Real-time photo quality checklist · 9:16 summary card · Supabase funnel views · <code>/admin</code> dashboard &amp; CTR panel',
                'Review live fallback rates and conversion funnels once production traffic matures, then connect affiliate partner IDs'
            ]
        },

        'page-p3': {
            ps: '“No Matter How Well You Play, It Dies” — Difficulty-Tuned Viral Retro Pet Game',
            storyTitles: ['Why Build This Project?', 'Gameplay & Viral Loop', 'Key Results', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'In casual gaming, emotional hooks drive the strongest organic sharing. By designing a hilariously unforgiving pet that eventually dies no matter how hard you try, players naturally share their memorial cards at $0 ad spend.'
            ],
            callouts: [
                '<strong>Hypothesis:</strong> Emotion-triggering game-over artifacts (memorial card + sarcastic title) motivate organic SNS sharing and $0 viral growth.',
                '<strong>Design:</strong> Cascading stat collapse (one low stat drags down the others) + action fatigue create strategic tension; game-over generates a shareable memorial card across 5 SNS channels.'
            ],
            captions: [
                'Pet Selection — 5 animals with custom naming &amp; difficulty modes',
                'Active Play — Manage 3 core stats with strategic action choices',
                'Danger State — Low-stat alerts, distressed expressions &amp; cascading collapse',
                'Game Over — Auto-generated memorial card &amp; 5-channel SNS sharing',
                'Codex — 5 species × 5 evolution branches (25 forms) with deterministic replay verification'
            ],
            fct: ['Game Mechanics', 'Viral Loop Design', 'Engineering', 'Growth Plan (Pre-Launch)'],
            fcItems: [
                '3 core stats (Hunger / Happiness / Hygiene) × 4 growth stages',
                'Cascading stat collapse + action fatigue + random events',
                'Unlockable titles from “Abuser (0 turns)” to “Legendary Butler (100+)”',
                'Auto-generated game-over memorial card (PNG export)',
                '5-channel SNS sharing with challenge copy',
                'Title &amp; ending codex competition driving repeat visits',
                'Complete MVP + 106 tests passing 100% on GitHub Actions CI',
                'Zero-build static web (<code>docs/</code>) + PWA + <strong>🗓️ Daily Challenge</strong> + 8-bit Web Audio SFX',
                '5 species × 4 moods = 20 retro pixel-art renders + 100% legacy save compatibility',
                '4-stage growth roadmap ($0 viral loop → ad monetization)',
                'Pre-launch estimate: KRW 150K–450K/mo projected at 1,000 DAU (unverified)',
                'Compared 6 deployment options and documented release roadmap'
            ],
            decisions: [
                '<strong>Pure HTML/CSS/JS Frontend + Python State Engine</strong> — Separated interactive Tamagotchi UI from Streamlit limitations, enabling zero-build static web and PWA deployment.',
                '<strong>Browser localStorage (Multi-Slot) Instead of a Backend DB</strong> — Eliminated server and auth overhead for a viral prototype, allowing $0 GitHub Pages hosting.',
                '<strong>Versioned Saves with Default Backfilling</strong> — Added a save schema version field and fallback defaults so game updates never break existing players’ localStorage saves.',
                '<strong>Tuned Late-Game Difficulty Curves</strong> — Scaled negative events (15% → 45%) and cascade multipliers (1.5×) so late-game collapse reliably triggers the comedic “must share this” moment.'
            ],
            future: [
                '<strong>Shipped Recently:</strong> Retro handheld UI redesign · Balance tuning · Live GitHub Pages deploy · PWA (<code>manifest.json</code>·<code>sw.js</code>) · PNG memorial card export · Title/Ending Codex · Hall of Fame Top 5 · <strong>🗓️ Daily Challenge</strong> deterministic seed mode',
                'Tune late-game difficulty curves from real player telemetry and add seasonal events'
            ]
        },

        'page-p4': {
            ps: 'Full-Market Korean Equity Scraper & Quant Terminal Screener · Personal Project',
            storyTitles: ['Why Build This Project?', 'Implementation', 'Results', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'Equity screening requires full-market data, but KRX (Korea Exchange) switched its data portal to mandatory login, blocking direct automated collection. I studied HTTP sessions, auth flows, and JS encryption to engineer a clean alternative pipeline.'
            ],
            callouts: [
                '<strong>Problem:</strong> KRX (data.krx.co.kr) enforced login walls (returning alert/LOGOUT), breaking direct full-market scraping.',
                '<strong>Solution:</strong> After studying HTTP sessions, CSRF tokens, and JS encryption (Base64/AES/RSA), pivoted to login-free Naver Finance market-cap static HTML pages to scrape all 4,000+ KOSPI &amp; KOSDAQ tickers cleanly.'
            ],
            captions: [
                'Full-Market Scraper — Collects 4,286 KOSPI &amp; KOSDAQ stocks across 12 fields into CSV/JSON',
                'Factor Screener — Filters Low-PER, High-ROE, and top foreign-ownership stocks automatically',
                'Live Quant Terminal Dashboard — Naver Mobile JSON API refresh, snapshot deltas, relative PER &amp; Watchlist',
                'Sector Relative Valuation &amp; Backtest — SQLite time-series DB tracking sector discounts &amp; forward rebalancing alpha'
            ],
            fct: ['Collection Pipeline', 'Reverse Engineering & Quality', 'Quantitative', 'Qualitative'],
            fcItems: [
                'Static HTML parsing of Naver Finance rankings with shared rate-limiter &amp; <code>asyncio.Semaphore</code>',
                'Explicit <code>N/A</code> → <code>None</code> handling and loss-maker exclusion (PER ≤ 0) to prevent screening skew',
                'Parses price-change signs via <code>img alt</code> and strips divider rows before CSV/JSON export',
                'Reproduced HTTP sessions, cookies, CSRF &amp; JS encryption (Base64/AES/RSA) in Python',
                'Modern Quant Terminal screener + live Naver Mobile JSON refresh server, snapshot deltas, relative PER &amp; Watchlist',
                '47 pytest cases (parsing, async, screening, snapshots, relative PER) · ruff · GitHub Actions CI',
                'Scraped all 4,286 KOSPI + KOSDAQ equities (2,464 + 1,822)',
                'Automated Low-PER (0&lt;PER≤10, cap ≥1T KRW), High-ROE (≥15%, cap ≥500B), and foreign-ownership screens',
                'Diagnosed KRX auth blockage, pivoted cleanly, and hardened async &amp; null-handling quality',
                'Documented 4-stage study modules, 59-cell notebook, analysis.md &amp; CI pipeline'
            ],
            decisions: [
                '<strong>Pivoted from Blocked KRX to Naver Finance</strong> — Once KRX locked non-authenticated requests behind login walls, switched to Naver Finance’s public market-cap tables carrying the same universe.',
                '<strong>requests + BeautifulSoup over Selenium</strong> — Because target pages are static HTML without login, avoided heavy headless browsers and scraped 87 pages in ~36 seconds.',
                '<strong>User-Agent Headers + 0.3s Delay + Exponential Backoff</strong> — Prioritized reliability over raw speed to avoid 403 blocks and server throttling.',
                '<strong>Regex + img alt Sign Parsing</strong> — Handled Naver’s <code>&lt;img alt="상승"&gt;13,500</code> markup that caused a “0 stocks parsed” bug on naive numeric conversion.'
            ]
        },

        'page-p5': {
            ps: '7-Stock Semiconductor LSTM Trading Signal & Backtest Lab · Research Project',
            storyTitles: ['Why Build This Project?', 'Implementation', 'Results (Research Perspective)', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'Built as a hands-on research lab to implement time-series deep learning (LSTM), realistic transaction-cost backtesting, and risk management from scratch using 3 years of data across 7 Korean semiconductor stocks.'
            ],
            callouts: [
                '<strong>⚠️ Honest Disclaimer:</strong> Educational research experiment—<strong>does not guarantee real trading profits.</strong> Even with Walk-Forward validation and fee/tax/slippage modeling, 7 stocks over 3 years remains a historical simulation.',
                '<strong>Approach:</strong> Collected 3 years of data (5,110 rows) via pykrx → engineered 27 technical indicators over 60-day sequences → trained a 2-layer LSTM (128) → added rule-based risk management, FastAPI signal API, and Streamlit Research Desk UI.'
            ],
            captions: [
                'Streamlit Research Desk — Market overview, semiconductor trading signals &amp; entry strategy',
                'Paper Trading &amp; ATR Dynamic Risk — Multi-factor ensemble signal score, SQLite ledger &amp; KIS Dry-Run bridge',
                'Realistic Backtest Simulator — 1-click strategy presets with fee/tax/slippage &amp; stop-loss/take-profit controls'
            ],
            fct: ['Model', 'Backtest & Risk Engine', 'Model · Validation · CI', 'Cost-Aware Backtest'],
            fcItems: [
                '2-layer LSTM (128 hidden units) over 27 technical indicators &amp; 60-day windows',
                'Weighted loss function to counter rare buy-signal class imbalance',
                'Tuned decision threshold (0.02 → 0.01), lifting F1 score from 0% to 64.2%',
                'Cost-aware backtest (fees, sell tax, slippage) + <strong>7-stock rebalancing portfolio &amp; Stop-Loss × Take-Profit Sharpe heatmap</strong>',
                'Stop-loss -5%, take-profit +10%, trailing stop -20%, hysteresis &amp; Walk-Forward validation',
                'Institutional Research Desk dark UI · FastAPI signal API (auto mock fallback) · 73 pytest cases · CI',
                'Achieved 64.2% F1 (1%p threshold calibration was the key lever)',
                'Walk-Forward validation + 7-stock rebalancing portfolio &amp; grid search · 73 pytest cases · CI',
                'Risk rules increased active trade participation from 1 to 57.7 trades',
                'Evaluated risk-adjusted returns (Sharpe, MDD) against Buy &amp; Hold after fees, tax &amp; slippage',
                '※ 7-stock, 3-year historical simulation <b>(research only, not live trading returns)</b>'
            ],
            decisions: [
                '<strong>Scoped from 14 Global Stocks / 90% Target → 7 Correlated Semi Stocks / F1 64%</strong> — Rejected unrealistic 90% accuracy goals under EMH and focused on validating synchronized dip detection within one correlated sector.',
                '<strong>Threshold 0.02 → 0.01 + WeightedBCELoss</strong> — Buy signals were too sparse at 6:1 imbalance (0% F1); lowering the threshold by 1%p shifted ratio to 3:1 (64.2% F1) while weighted loss handled remaining skew.',
                '<strong>Walk-Forward Validation (No Random Shuffle)</strong> — Prevented look-ahead leakage by validating strictly forward in time across rolling periods.',
                '<strong>Transaction-Cost Model + Buy &amp; Hold Benchmark</strong> — Included brokerage fees, sell tax, and slippage alongside Sharpe and MDD to avoid inflated gross-return illusions.'
            ]
        },

        'page-p6': {
            ps: 'Multi-Site Job Posting Scraper, Resume A/B Coach & Deadline Alerter · Personal Project',
            storyTitles: ['Why Build This Project?', 'Implementation', 'Results', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'Built to eliminate manually copying job postings from multiple career portals into spreadsheets and missing application deadlines.'
            ],
            callouts: [
                '<strong>Problem:</strong> Tedious manual spreadsheet tracking across multiple job boards and missed application deadlines.',
                '<strong>Solution:</strong> Paste a URL → site-specific parsers (Wanted, Saramin, JobKorea, GroupBy) extract company, role, requirements, and deadline; unknown sites fall back to Gemini AI → auto-saved to Google Sheets with automated D-2 Slack reminders.'
            ],
            captions: [
                'Dashboard — 94+ collected postings, platform breakdown &amp; status distribution (Gemini · Sheets · Slack)',
                'Recent &amp; Urgent Deadlines — At-a-glance view of newly scraped roles and D-7 closing soon list',
                'Job Collector — Direct URL parsing + scheduled keyword scraping (Wanted · Saramin · JobKorea via cron)',
                'Saved Jobs — Toggle local cache / Google Sheets with company, role, deadline &amp; status tracking',
                'Deadline Alerts — Queries postings within D-2 and dispatches Slack notifications',
                'Application Tracker — Manage pipeline stages (Saved → Applied → Screening → Interview → Final)',
                'Tailored Resume Coach &amp; STAR Mock Interview — JD-aligned bullet rewriter, Resume A/B win-rate tracker &amp; 100-pt STAR scoring'
            ],
            fct: ['Multi-Site Parsing + Resume A/B · Interview Prep', 'Storage · Alerts · CI · Healthcheck', 'Quantitative', 'Qualitative'],
            fcItems: [
                'Dedicated parsers for Wanted (7/7), Saramin (5–7/7), JobKorea (ld+json), GroupBy + Gemini fallback',
                'Streamlit Resume A/B matcher + <strong>🎤 Interview Prep</strong> (progress checklist &amp; Markdown/CSV export)',
                'Rule-based offline auto-fallback &amp; batch ranking when API keys are absent or down',
                'Auto-saves 15 structured fields to Google Sheets + dedup cache + Kanban board (D-1/D-3 badges)',
                'D-2 Slack deadline alerts, weekly application digest &amp; weekly live parser healthcheck',
                '81 pytest cases + ruff · GitHub Actions CI verification',
                '94+ jobs auto-collected · Sheets sync · weekly digest + Resume A/B &amp; Interview Prep tabs',
                '81 pytest cases · 0 ruff errors · GitHub Actions CI + weekly live parser healthcheck',
                'Clean Productivity Workspace (Linear/Notion-inspired) Streamlit UI with automatic local-cache fallback when <code>credentials.json</code> is absent',
                'Unified job tracking, application prioritization, and early detection of broken site parsers'
            ],
            decisions: [
                '<strong>Pivoted from AI SaaS to Local Streamlit App</strong> — Render’s free 512MB tier could not host Playwright Chromium (300MB+); pivoting to a personal local tool removed server, auth, billing, and legal friction.',
                '<strong>Google Sheets over a Dedicated Database</strong> — For dozens to hundreds of job entries, Sheets is free, zero-maintenance, and lets me inspect or edit rows directly.',
                '<strong>Dedicated Parsers + Gemini Body-Only Fallback</strong> — Balances accuracy and cost by using deterministic parsers first (including JobKorea ld+json + iframe) and passing only trafilatura/BS4-cleaned body text to Gemini for new sites.',
                '<strong>WAF-Compliant Text Paste Parser</strong> — Rather than bypassing CloudFront bot protection on sites like RocketPunch, added <code>text_paste.py</code> so any copied JD parses cleanly into the same pipeline.'
            ]
        },

        'page-pmbti': {
            ps: '4-Axis Bipolar Spectrum MBTI Diagnosis · 16-Persona SSE AI Chat · $0 Vercel Serverless · Personal Project',
            storyTitles: ['Why Build This Project?', 'Diagnosis → Share Card → SSE Persona Chat', 'Key Results', 'Engineering Decisions & Tradeoffs'],
            storyTexts: [
                'Traditional MBTI quizzes end as a one-off text blurb, offering little reason to return or reflect.<br>I built a $0 serverless interactive AI service where users immediately chat with 16 MBTI personas over SSE streaming, build affinity levels, and complete strength missions.'
            ],
            callouts: [
                '<strong>Problem:</strong> Low engagement of static MBTI result pages, plus API-key exposure, prompt tampering, and free-tier 429/503 quota errors when calling LLMs directly from the browser.',
                '<strong>Solution:</strong> Run 4-axis bipolar spectrum scoring locally with 0-LLM latency/cost, and delegate chat to Vercel Serverless Functions that assemble 16-persona prompts server-side with 3-tier Gemini model fallback and SSE streaming at $0 ops cost.'
            ],
            captions: [
                '<strong>Home · 4 Temperaments · 16 Persona Previews</strong> — Browse 4 temperament groups and 16 MBTI personas before jumping into diagnosis',
                '<strong>4-Axis Bipolar Spectrum Result + Canvas PNG Share Card</strong> — Instant local 0-LLM scoring, 4-axis spectrum breakdown &amp; native browser Canvas PNG card export',
                '<strong>SSE Streaming Persona Chat + Affinity Lv · Strength Missions</strong> — Real-time token streaming with server-assembled persona prompts, turn-based affinity leveling &amp; strength mission tracker'
            ],
            fct: ['0-LLM Diagnosis · Canvas Share Card', 'SSE Streaming · Affinity · Missions', 'Quantitative', 'Engineering'],
            fcItems: [
                'Pure client-side 4-axis bipolar spectrum scoring (E/I · S/N · T/F · J/P) — zero API cost &amp; latency',
                '4-temperament · 16-persona preview explorer with native Canvas API PNG share card export',
                'Responsive React 19 + TypeScript + Vite SPA built for snappy mobile &amp; desktop interaction',
                'Vercel Serverless Functions assemble persona, affinity &amp; mission context server-side and stream via SSE',
                '3-tier Gemini model fallback chain automatically recovers from free-tier 429/503 errors',
                'Turn-accumulated Affinity Lv progression paired with a type-specific strength mission tracker',
                '64 Vitest automated tests passing (diagnosis engine, SSE parser, prompt assembly &amp; UI state)',
                '$0/mo Vercel Serverless operations combining 3-tier Gemini fallback with local 0-LLM diagnosis',
                'Complete system-prompt &amp; strength-mission dataset covering all 4 temperaments and 16 personas',
                'Server-side prompt assembly protects API keys and minimizes client prompt-injection surface',
                'Native Canvas API generates crisp PNG share cards without heavy DOM-capture libraries',
                'Graceful stream abort/error recovery and consistent UX across mobile viewports'
            ],
            decisions: [
                '<strong>Server-Side Prompt Assembly (Vercel Serverless)</strong> — Sending system prompts from the client exposes API keys and allows prompt tampering; isolating 16-persona, affinity, and mission prompt assembly inside Vercel Serverless Functions protects both.',
                '<strong>Local 0-LLM Diagnosis Engine</strong> — Because 4-axis MBTI scoring is deterministic, running it locally eliminates diagnosis latency and token spend, reserving free LLM quota for high-value streaming chat.',
                '<strong>3-Tier Gemini Model Fallback + SSE Streaming</strong> — Chained 3 Gemini models to handle free-tier 429/503 spikes automatically, while SSE streaming minimizes perceived time-to-first-token.',
                '<strong>Native Canvas API PNG Share Card</strong> — Chose direct Canvas drawing over heavy libraries like <code>html2canvas</code> to keep bundle size lean and avoid cross-OS font rendering glitches.'
            ],
            future: [
                'Expand deep conversation scenarios, cross-type compatibility mode, and strength-mission rewards across all 16 personas',
                'Add local chat history export, shareable deep links, and prompt tuning from real user feedback'
            ]
        },

        'page-bp1': {
            pt: 'Medical Insurance Premium Modeling',
            ps: 'US Medical Insurance Dataset · SQL Analytics · Team Project (4 Members)',
            storyTitles: ['Why Run This Analysis?', 'Findings & Insights'],
            storyTexts: [
                'Post-pandemic insurance demand has grown alongside inflation and rising medical costs, making accurate risk-based pricing essential.<br>We analyzed how policyholder attributes (age, BMI, smoking status, etc.) drive medical charges to derive fair pricing weights and targeted marketing strategies.'
            ],
            callouts: [
                '<strong>Problem:</strong> Unclear weightings across risk factors made data-backed premium pricing difficult.',
                '<strong>Approach:</strong> Used SQL aggregations to measure correlation across age, sex, BMI, children, smoking, and region → cross-analyzed with smoking held constant → derived risk weights and marketing proposals.'
            ],
            captions: [
                '<strong>Average Charges by Age</strong> — SQL GROUP BY &amp; AVG analysis quantifying steady premium increases from ages 20s to 60s',
                '<strong>Smoking, Children &amp; Region Breakdown</strong> — Smokers averaged $32,050 vs. $8,434 for non-smokers (~3.8x gap), identifying the #1 risk driver',
                '<strong>Risk Factor Weighting Model</strong> — Derived premium pricing weights: Smoking (35), Age (20), BMI (20), Region (10), Children (10), Sex (5)',
                '<strong>Cross-Factor Visualization</strong> — Combined smoker × BMI × age analysis pinpointing sharp premium surge thresholds',
                '<strong>Targeted Marketing Strategy</strong> — Proposed anti-smoking prevention campaigns and onboarding discount promotions to drive acquisition'
            ],
            fct: ['Key Findings', 'My Role & Contributions'],
            fcItems: [
                'Smoking status is the #1 cost driver (3x+ higher charges than non-smokers)',
                'Charges increase steadily with age due to rising health risk',
                'Entering the obese BMI tier triggers a sharp jump in medical charges',
                'Gender and number of dependents have comparatively minor impact',
                'Derived a factor-weighted premium estimation model',
                'Wrote SQL aggregation &amp; segmentation queries (CASE WHEN, GROUP BY, pivots)',
                'Designed smoking × secondary-variable cross-tabulation analysis',
                'Co-authored data-backed marketing proposal',
                'Proposed targeted smoking-cessation discount campaigns'
            ]
        },

        'page-bp2': {
            pt: 'Banner Ad Performance & Optimal Mix Strategy',
            ps: 'Online Store Banner Ad Dataset · Python Analytics · Team Project (4 Members)',
            storyTitles: ['Why Run This Analysis?', 'Findings & Insights'],
            storyTexts: [
                'Evaluated the ROI gap between internal and external banner ads for an online store to design a cost-optimal ad mix.<br>Compared profitability using unit CPC (internal KRW 100 vs. external KRW 500) alongside CTR and CVR.'
            ],
            callouts: [
                '<strong>Hypothesis:</strong> “Internal banner ads yield higher profitability than external banner ads.”',
                '<strong>Measured Result:</strong> Internal revenue KRW 83M vs. External KRW 74M. <strong>Proposal:</strong> Segment-based hybrid allocation estimated to reach up to KRW 88M (~+7% upside, projected scenario).'
            ],
            captions: [
                '<strong>Daily CTR &amp; CVR Time Series</strong> — Across 5 product lines, Clothes consistently outperformed in both click-through and conversion rates',
                '<strong>Monthly Internal Ad Trend</strong> — Detected May anomaly where CTR rose to 16.03% while CVR dropped sharply to 12.36%',
                '<strong>RFM Customer Segmentation</strong> — Recency boxplot and Frequency heatmap identifying Champions, At-Risk, and Hibernating cohorts',
                '<strong>Internal vs. External ROI Comparison</strong> — Internal CPC KRW 100 (KRW 83M) vs. External CPC KRW 500 (KRW 74M), demonstrating hybrid upside',
                '<strong>Hybrid Banner Optimization Strategy</strong> — Retaining internal ads for core users (5.6%) and shifting non-core to external projects up to KRW 88M (+7%)'
            ],
            fct: ['Key Findings', 'My Role & Contributions'],
            fcItems: [
                'Clothes category led both CTR and CVR → keep internal banners',
                'Company banners showed 0% CVR → shift external or sunset',
                'Mobile: strong CTR but weak CVR → streamline checkout flow',
                'Desktop: lower CTR but strong CVR → upgrade banner creative quality',
                'May CVR drop attributed to targeting mismatch and seasonal shift',
                'Designed behavior-based customer segmentation',
                'Ran RFM (Recency, Frequency, Monetary) analysis to isolate buyer tiers',
                'Proposed segment-specific marketing actions',
                'Modeled internal/external hybrid optimization scenarios',
                'Reinforced the impact of domain context on actionable analytics'
            ]
        },

        'page-bp3': {
            pt: 'Bank Customer Churn Prediction & Retention',
            ps: '160,000 Bank Customer Records · Machine Learning · Team Project (5 Members)',
            storyTitles: ['Why Run This Analysis?', 'Findings & Insights'],
            storyTexts: [
                'Retaining existing customers is critical for stable bank revenue. Using credit score, age, balance, and tenure features, we built an ML churn prediction model and paired it with segment-tailored retention strategies.'
            ],
            callouts: [
                '<strong>Goals:</strong> (1) Build a high-recall ML churn prediction model (2) Translate predictions into targeted customer retention playbooks.',
                '<strong>Result:</strong> Final LightGBM model achieved <strong>80.3% Recall</strong> (catching 4 out of 5 churning customers). K-means clustering segmented 4 churn personas with tailored retention plans.'
            ],
            captions: [
                '<strong>Key EDA Finding</strong> — Discovered a counter-intuitive spike in churn as product count increases, directly informing feature engineering',
                '<strong>6-Model Baseline Recall Benchmark</strong> — Evaluated Logistic Regression, KNN, GBM, XGBoost, CatBoost, and LightGBM (0.41–0.58 initial Recall)',
                '<strong>Upgraded Tree Model Results</strong> — Derived features, SMOTE, Optuna tuning, and threshold optimization lifted LightGBM Recall from 0.5776 to 0.8031',
                '<strong>4 Churn Personas via K-Means</strong> — Segmented predicted churners by tenure and drivers into 4 actionable customer cohorts',
                '<strong>Phased Retention Roadmap</strong> — Set progressive churn reduction targets from 21% baseline → 18% (short-term) → 15% (mid-term) → &lt;10% (long-term)'
            ],
            fct: ['Model Performance', 'Churn Personas & Strategy', 'My Role & Contributions', 'Limitations & Next Steps'],
            fcItems: [
                'Benchmarked 6 classifiers (Logistic, KNN, GBM, XGBoost, LightGBM, CatBoost)',
                'Selected LightGBM as final model (80.3% Recall)',
                'Engineered features: tenure ≤1 yr flag, zero-balance flag, customer value index',
                'Balanced 8:2 class skew via SMOTE oversampling',
                'Tuned hyperparameters with Optuna and calibrated classification threshold',
                'Early-Exit (&lt;1 yr): strengthen onboarding and first-year experience',
                'Fickle (1–5 yrs): personalized offers and brand differentiation',
                'Fatigued (6–9 yrs): VIP consulting and tailored wealth management',
                'Silent Risk (10 yrs): loyalty tiers and premium add-on perks',
                'Target trajectory: cut churn from 21% → 18% (short) → 15% (mid) → &lt;10% (long)',
                'Engineered domain features including Customer Value Index',
                'Led feature selection and hyperparameter tuning experiments',
                'Built K-means clustering to define actionable churn personas',
                'Co-designed persona-specific retention campaigns',
                'Lower recall among younger cohorts (20s–40s) → build age-stratified models',
                'Missed some high-value churners → add behavioral activity weights',
                'Need longitudinal financial-pattern change data for future iterations'
            ]
        },

        'page-bp4': {
            pt: 'K-Suncare Trend Analysis & Japan Market Entry',
            ps: 'KR/JP Beauty Platform Scraping · Tableau Dashboard · Team Project (4 Members)',
            storyTitles: ['Why Run This Analysis?', 'Findings & Insights'],
            storyTexts: [
                'Japan’s cosmetics market is rebounding alongside growing K-beauty demand, while extreme heat has elevated UV care in both markets.<br>We scraped ~1,500 products across 4 Korean platforms (Olive Young, Hwahae, Musinsa, Naver Shopping) and 2 Japanese platforms (LIPS, Qoo10) and built a Tableau dashboard to identify niche Japan entry opportunities.'
            ],
            callouts: [
                '<strong>Goal:</strong> Compare KR vs. JP suncare markets → build age-group personas → recommend optimal K-suncare products and Japan entry strategy.',
                '<strong>Approach:</strong> Scraped 1,490 items across 6 platforms → engineered composite sentiment scores → built KR/JP Tableau comparison dashboards → derived STP (Segmentation, Targeting, Positioning) strategy.'
            ],
            fct: ['KR vs. JP Trends', 'STP Strategy & Picks', 'My Role & Contributions', 'Limitations & Next Steps'],
            fcItems: [
                'Korea demand order: Sun Cream &gt; Sun Stick &gt; Sun Spray',
                'Japan focuses heavily on acne, pore care, and dry-skin concerns',
                'Korea differentiates on “non-irritating, hydrating, tone-up” keywords',
                'Japan price preference: Teens (budget), 20s/40s (mid-high), 30s (premium)',
                'Top tier (e.g., La Roche-Posay) dominates Japan → target underserved niches',
                'Targeted IQR 25–75% mid-tier brands (top brands already entered Japan)',
                'Teens: Goodal (affordable, clean ingredients, sensitive-skin friendly)',
                '20s–30s Women: Benton Skin Fit (makeup-friendly, lightweight finish)',
                '20s–30s Men: AHC Sun Stick (high UV protection, matte non-greasy finish)',
                '40s: HERA UV Protector (UV + anti-aging + brightening + tone-up)',
                'Scraped 4 Korean beauty platforms (Olive Young, Hwahae, Musinsa, Naver)',
                'Engineered sentiment features (like/dislike classification &amp; composite score)',
                'Built interactive KR vs. JP Tableau comparison dashboards',
                'Created age-group customer personas',
                'Co-authored STP positioning and product recommendation deck',
                'Smaller Japan sample (200 items) vs. Korea (1,290 items)',
                'Conservative Japanese buyer habits raise entry friction for new brands',
                'Next: deeper Japanese e-commerce channel analysis and retail distribution',
                'Next: inbound tourism marketing via duty-free &amp; Olive Young promotions'
            ]
        }
    };

    // Extra table/note translations specific to DoXA benchmark box
    function applyDoxaBenchmark(lang) {
        var page = document.getElementById('page-pdoxa');
        if (!page) return;
        setText(page.querySelector('.bench-sub'), '32 Golden QAs · GitHub Actions Eval Gate', lang);
        setHtml(
            page.querySelector('.bench-note'),
            '<strong>Tradeoff:</strong> <code>hybrid_rrf_rerank</code> reaches <strong>1.0000</strong> Recall@3 via Cross-Encoder reranking, but CPU P95 latency rises from 72.8ms to 977.4ms—so <code>hybrid_rrf</code> (highest MRR@5) is the default with reranking enabled on demand for high-precision queries.',
            lang
        );
        var rows = page.querySelectorAll('.bench-table tbody tr');
        if (rows.length >= 4) {
            var r0 = rows[0].querySelectorAll('td');
            setText(r0[3], 'Ultra-low', lang);
            setText(r0[4], 'nori Korean morphological lexical baseline', lang);

            var r1 = rows[1].querySelectorAll('td');
            setText(r1[3], 'Low', lang);
            setText(r1[4], 'ko-sroberta semantic vector kNN baseline', lang);

            var r2 = rows[2].querySelectorAll('td');
            setHtml(r2[0], '<code>hybrid_rrf</code><span class="bench-tag">Default</span>', lang);
            setText(r2[4], 'BM25 + Dense RRF fusion · Best speed/accuracy balance', lang);

            var r3 = rows[3].querySelectorAll('td');
            setHtml(r3[0], '<code>hybrid_rrf_rerank</code><span class="bench-tag alt">High-Precision</span>', lang);
            setText(r3[4], 'Cross-Encoder reranking · 100% Recall@3', lang);
        }
    }

    function applyDetailPage(pageId, cfg, lang) {
        var page = document.getElementById(pageId);
        if (!page || !cfg) return;

        if (cfg.pt) setText(page.querySelector('.ph .pt'), cfg.pt, lang);
        if (cfg.ps) setHtml(page.querySelector('.ph .ps'), cfg.ps, lang);
        if (cfg.storyTitles) applyList(page, '.story-title', cfg.storyTitles, lang, false);
        if (cfg.storyTexts) applyList(page, '.story-text', cfg.storyTexts, lang, true);
        if (cfg.callouts) applyList(page, '.sh p', cfg.callouts, lang, true);
        if (cfg.captions) applyList(page, '.gi-cap', cfg.captions, lang, true);
        if (cfg.fct) applyList(page, '.fct', cfg.fct, lang, false);
        if (cfg.fcItems) applyList(page, '.fc li', cfg.fcItems, lang, true);
        if (cfg.decisions) applyList(page, '.dlist li', cfg.decisions, lang, true);
        if (cfg.future) applyList(page, '.future li', cfg.future, lang, true);
    }

    window.applyDetailTranslations = function (lang) {
        var safeLang = lang === 'en' ? 'en' : 'ko';
        applyLandingUnits(safeLang);
        applyCommonDetailChrome(safeLang);
        applyAboutPage(safeLang);
        Object.keys(DETAIL_PAGES).forEach(function (pageId) {
            applyDetailPage(pageId, DETAIL_PAGES[pageId], safeLang);
        });
        applyDoxaBenchmark(safeLang);
    };
})();
