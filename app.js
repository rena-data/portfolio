// Carousel
function initCarousel(id){
    const el=document.getElementById(id);if(!el)return;
    const slides=el.querySelectorAll('.carousel-slide');
    const thumbsWrap=el.querySelector('[id$="-thumbs"]');
    if(!slides.length)return;
    el._idx=0;el._total=slides.length;
    var counter=el.querySelector('.carousel-counter');
    if(!counter){
        counter=document.createElement('div');
        counter.className='carousel-counter';
        el.appendChild(counter);
    }
    counter.textContent='1 / '+el._total;
    thumbsWrap.innerHTML='';
    slides.forEach((s,i)=>{
        const img=s.querySelector('img');
        const t=document.createElement('div');t.className='carousel-thumb'+(i===0?' active':'');
        t.setAttribute('role','button');t.setAttribute('tabindex','0');t.setAttribute('aria-label',(i+1)+'번 슬라이드로 이동');t.setAttribute('aria-current',i===0?'true':'false');
        t.innerHTML='<img src="'+img.src+'" alt="">';
        const goTo=()=>{el._idx=i;updateCarousel(id)};
        t.onclick=goTo;
        t.onkeydown=(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goTo();}};
        thumbsWrap.appendChild(t);
    });
}
function updateCarousel(id){
    const el=document.getElementById(id);if(!el)return;
    el.querySelector('.carousel-track').style.transform='translateX(-'+el._idx*100+'%)';
    var counter=el.querySelector('.carousel-counter');
    if(counter) counter.textContent=(el._idx+1)+' / '+el._total;
    el.querySelectorAll('.carousel-thumb').forEach((t,i)=>{
        var on=i===el._idx;
        t.classList.toggle('active',on);
        t.setAttribute('aria-current',on?'true':'false');
        if(on && typeof t.scrollIntoView==='function'){
            t.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
        }
    });
}
function slideCarousel(id,dir){
    const el=document.getElementById(id);if(!el)return;
    el._idx=(el._idx+dir+el._total)%el._total;updateCarousel(id);
}

// P1 UX: reduced-motion flag
const REDUCE_MOTION = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches);

// P1 UX: Hero typing animation (starts once, only when landing is active)
let _typingStarted=false;
function typeRoles(){
    const el=document.getElementById('typed-role');
    if(!el||_typingStarted)return;
    const landing=document.getElementById('page-landing');
    if(!landing||!landing.classList.contains('active'))return;
    _typingStarted=true;
    const roles=['AI Engineer','AI Automation Engineer','AX Engineer','AI Service Builder'];
    el.textContent=roles[0];
    if(REDUCE_MOTION)return;
    let r=0,c=roles[0].length,deleting=true;
    function tick(){
        const word=roles[r];
        if(!deleting){
            el.textContent=word.slice(0,++c);
            if(c===word.length){deleting=true;return setTimeout(tick,1500);}
        }else{
            el.textContent=word.slice(0,--c);
            if(c===0){deleting=false;r=(r+1)%roles.length;}
        }
        setTimeout(tick,deleting?45:95);
    }
    setTimeout(tick,1500);
}

// P1.5 UX: per-page scroll reveal (landing keeps inline .reveal; detail blocks auto-tagged)
const REVEAL_BLOCKS='.ph,.story,.tb,.future,.ec,.skill-group';
function prepareReveal(pageEl){
    if(!pageEl)return;
    pageEl.querySelectorAll(REVEAL_BLOCKS).forEach(function(el){el.classList.add('reveal');});
}
function observeReveal(pageEl){
    if(!pageEl)return;
    const els=Array.prototype.slice.call(pageEl.querySelectorAll('.reveal'));
    if(!els.length)return;
    const groups=new Map();
    els.forEach(function(el){
        const p=el.parentElement;
        if(p&&(p.classList.contains('cg')||p.classList.contains('summary')||p.classList.contains('exp-col'))){
            const a=groups.get(p)||[];a.push(el);groups.set(p,a);
        }
    });
    groups.forEach(function(a){a.forEach(function(el,i){el.style.transitionDelay=(i*55)+'ms';});});
    if(REDUCE_MOTION||!('IntersectionObserver' in window)){
        els.forEach(function(el){el.classList.add('in');});return;
    }
    const io=new IntersectionObserver(function(ents){
        ents.forEach(function(en){
            if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}
        });
    },{threshold:0.05,rootMargin:'0px 0px -2% 0px'});
    els.forEach(function(el){io.observe(el);});
}

// P1.5 UX: count-up for [data-count] within a page
function initCountUp(pageEl){
    if(!pageEl)return;
    const els=Array.prototype.slice.call(pageEl.querySelectorAll('[data-count]:not(.counted)'));
    if(!els.length)return;
    function fmt(el,n){
        const dec=parseInt(el.getAttribute('data-decimals')||'0',10);
        let v=dec>0?n.toFixed(dec):String(Math.round(n));
        const parts=v.split('.');parts[0]=parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');
        return (el.getAttribute('data-prefix')||'')+parts.join('.')+(el.getAttribute('data-suffix')||'');
    }
    function run(el){
        if(el.classList.contains('counted'))return;
        el.classList.add('counted');
        const target=parseFloat(el.getAttribute('data-count'))||0;
        if(REDUCE_MOTION){el.textContent=fmt(el,target);return;}
        const dur=900;let start=null;
        function step(ts){
            if(start===null)start=ts;
            const p=Math.min((ts-start)/dur,1);
            el.textContent=fmt(el,target*(1-Math.pow(1-p,3)));
            if(p<1)requestAnimationFrame(step);else el.textContent=fmt(el,target);
        }
        requestAnimationFrame(step);
    }
    if(REDUCE_MOTION||!('IntersectionObserver' in window)){els.forEach(run);return;}
    const io=new IntersectionObserver(function(ents){
        ents.forEach(function(en){if(en.isIntersecting){io.unobserve(en.target);run(en.target);}});
    },{threshold:0.1});
    els.forEach(function(el){
        if(el.classList.contains('stat')){
            var w=el.getBoundingClientRect().width;
            if(w>0){el.style.display='inline-block';el.style.textAlign='right';el.style.minWidth=w+'px';}
        }
        var sr=document.createElement('span');sr.className='sr-only';sr.textContent=el.textContent;
        el.setAttribute('aria-hidden','true');el.parentNode.insertBefore(sr,el.nextSibling);
        var rect=el.getBoundingClientRect();
        if(rect.top>=0 && rect.top<window.innerHeight){run(el);}
        else{io.observe(el);}
    });
}

// P1.5 UX: reading progress bar (non-landing pages)
let _progressEl=null,_pTick=false;
function ensureProgressBar(){
    if(!_progressEl){
        _progressEl=document.createElement('div');
        _progressEl.id='progress-bar';
        _progressEl.setAttribute('aria-hidden','true');
        document.body.appendChild(_progressEl);
    }
    return _progressEl;
}
function updateProgress(){
    if(!_progressEl||!_progressEl.classList.contains('on'))return;
    const max=document.documentElement.scrollHeight-window.innerHeight;
    _progressEl.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
}
function setProgressActive(on){
    const bar=ensureProgressBar();
    bar.classList.toggle('on',on);
    if(on)updateProgress();else bar.style.width='0';
}
window.addEventListener('scroll',function(){
    if(_pTick)return;_pTick=true;
    requestAnimationFrame(function(){updateProgress();_pTick=false;});
},{passive:true});

function go(id){
    if(location.hash.slice(1)===id) showPage(id);
    else location.hash = id;
}
function showPage(id){
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    const el = document.getElementById('page-'+id) || document.getElementById('page-landing');
    const firstShow = !el.dataset.fxInit;
    if(firstShow) prepareReveal(el);
    el.classList.add('active');
    window.scrollTo({top:0,behavior:REDUCE_MOTION?'auto':'smooth'});
    if(firstShow){ el.dataset.fxInit='1'; observeReveal(el); initCountUp(el); }
    typeRoles();
    setProgressActive(el.id!=='page-landing');
}
window.addEventListener('hashchange', ()=>{
    const id = location.hash.slice(1) || 'landing';
    showPage(id);
});
// Sticky Nav: jump to landing section
function goSection(secId){
    const landing=document.getElementById('page-landing');
    const scrollToSec=()=>{
        const target=document.getElementById(secId);
        if(target) target.scrollIntoView({behavior:REDUCE_MOTION?'auto':'smooth',block:'start'});
    };
    if(!landing.classList.contains('active')){
        go('landing');
        setTimeout(scrollToSec,60);
    }else{
        scrollToSec();
    }
}

// Side Projects category filter (supports Featured 2-col + Standard 3x2 grids)
function filterProjects(cat,btn){
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.toggle('active',b===btn));
    document.querySelectorAll('#side-projects-grid .cd').forEach(card=>{
        const cats=(card.dataset.cat||'').split(' ');
        const show=(cat==='all'||cats.includes(cat));
        card.classList.toggle('is-hidden',!show);
        if(show) card.classList.add('in');
    });
    const feat=document.getElementById('side-projects-featured');
    if(feat){
        const vis=feat.querySelectorAll('.cd:not(.is-hidden)').length;
        feat.classList.toggle('is-hidden',vis===0);
        feat.classList.toggle('is-single',vis===1);
        feat.classList.toggle('is-two',vis===2);
    }
    const std=document.getElementById('side-projects-standard');
    if(std){
        const vis=std.querySelectorAll('.cd:not(.is-hidden)').length;
        std.classList.toggle('is-hidden',vis===0);
    }
}

// Detail page sequential prev/next navigation
const DETAIL_ORDER=[
    {id:'w1',title:'W1 · 네이버 검색광고 API 자동화'},
    {id:'w2',title:'W2 · 웹 크롤링·경쟁사/시장 분석'},
    {id:'w3',title:'W3 · 운영·안정화·데이터 정합성'},
    {id:'pemoticon',title:'01 · Emoticon Studio'},
    {id:'pdoxa',title:'02 · DoXA — Enterprise AI Search'},
    {id:'p1',title:'03 · Fintech Intelligence'},
    {id:'p6',title:'04 · JobMate AI'},
    {id:'p4',title:'05 · Fin Scraper'},
    {id:'p5',title:'06 · Stock Signal AI'},
    {id:'p2',title:'07 · Beauty AI Analyze'},
    {id:'p3',title:'08 · Raising Pet'},
    {id:'pmbti',title:'09 · MBTI Persona Chat'},
    {id:'bp1',title:'B1 · 보험 데이터 분석'},
    {id:'bp2',title:'B2 · 배너 광고 성과 분석'},
    {id:'bp3',title:'B3 · 은행 고객 이탈 예측'},
    {id:'bp4',title:'B4 · K-선케어 일본 진출 전략'}
];
function initDetailPagers(){
    DETAIL_ORDER.forEach((item,idx)=>{
        const page=document.getElementById('page-'+item.id);
        if(!page)return;
        const container=page.querySelector('.container');
        if(!container||container.querySelector('.detail-pager'))return;
        const prev=idx>0?DETAIL_ORDER[idx-1]:null;
        const next=idx<DETAIL_ORDER.length-1?DETAIL_ORDER[idx+1]:null;
        const nav=document.createElement('nav');
        nav.className='detail-pager';
        nav.setAttribute('aria-label','프로젝트 이전/다음 이동');
        if(prev){
            const b=document.createElement('button');
            b.className='pager-btn prev';
            b.innerHTML='<span class="pager-dir">← 이전</span><span class="pager-title">'+prev.title+'</span>';
            b.onclick=()=>go(prev.id);
            nav.appendChild(b);
        }
        if(next){
            const b=document.createElement('button');
            b.className='pager-btn next';
            b.innerHTML='<span class="pager-dir">다음 →</span><span class="pager-title">'+next.title+'</span>';
            b.onclick=()=>go(next.id);
            nav.appendChild(b);
        }
        container.appendChild(nav);
    });
}

// Active nav highlight on landing scroll (pixel margins derived from viewport height)
let _navSpyIO=null;
function initNavSpy(){
    const sections=['sec-about','sec-work','sec-projects','sec-bootcamp'];
    const links=document.querySelectorAll('.nav-link[data-sec]');
    if(!('IntersectionObserver' in window)||!links.length)return;
    function setup(){
        if(_navSpyIO) _navSpyIO.disconnect();
        const vh=window.innerHeight||900;
        const topPx=Math.round(vh*0.25);
        const botPx=Math.round(vh*0.60);
        _navSpyIO=new IntersectionObserver(ents=>{
            ents.forEach(en=>{
                if(en.isIntersecting){
                    links.forEach(l=>l.classList.toggle('active',l.dataset.sec===en.target.id));
                }
            });
        },{rootMargin:'-'+topPx+'px 0px -'+botPx+'px 0px'});
        sections.forEach(id=>{const el=document.getElementById(id);if(el)_navSpyIO.observe(el);});
    }
    setup();
    let _rTimer=null;
    window.addEventListener('resize',()=>{clearTimeout(_rTimer);_rTimer=setTimeout(setup,150);},{passive:true});
}

window.addEventListener('load', ()=>{
    const id = location.hash.slice(1) || 'landing';
    showPage(id);
    initCarousel('emoticon-carousel');
    initCarousel('doxa-carousel');
    initCarousel('beauty-carousel');
    initCarousel('fintech-carousel');
    initCarousel('pet-carousel');
    initCarousel('jobmate-carousel');
    initCarousel('stock-carousel');
    initCarousel('finscraper-carousel');
    initCarousel('mbti-carousel');
    initCarousel('bp1-carousel');
    initCarousel('bp2-carousel');
    initCarousel('bp3-carousel');
    initLottie();
    initDetailPagers();
    initNavSpy();
    initLanguage();
    initLiveHealthBadges();

    // 카드 키보드 접근성(role/tabindex/Enter·Space) + 이미지 alt(카드 제목 기반). 스킬 아이콘은 장식(alt="").
    document.querySelectorAll('.cd, .wc').forEach(function(c){
        c.tabIndex = 0;
        c.setAttribute('role', 'button');
        c.addEventListener('keydown', function(e){
            if(e.target !== c) return;
            if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); c.click(); }
        });
        var img = c.querySelector('.ci img'), t = c.querySelector('.ct');
        if(img && !img.getAttribute('alt') && t) img.setAttribute('alt', t.textContent.trim());
    });
    document.querySelectorAll('.sk-icon').forEach(function(i){ if(!i.getAttribute('alt')) i.setAttribute('alt', ''); });
});

// Contact Modal
let _contactType = '일반 문의';
function openContact(){
    document.getElementById('contact-modal').style.display='flex';
    // 문의 유형 버튼 이벤트
    document.querySelectorAll('.c-type-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.c-type-btn').forEach(b => {
                b.style.background = 'var(--bg)'; b.style.color = 'var(--text)'; b.style.borderColor = 'var(--border)';
            });
            btn.style.background = 'var(--accent)'; btn.style.color = 'var(--bg)'; btn.style.borderColor = 'var(--accent)';
            _contactType = btn.dataset.type;
        };
    });
    // 기본 선택 표시
    const first = document.querySelector('.c-type-btn.active');
    if (first) { first.style.background = 'var(--accent)'; first.style.color = 'var(--bg)'; first.style.borderColor = 'var(--accent)'; }
    // 이메일 도메인 드롭다운 연동
    const sel = document.getElementById('c-email-domain');
    const custom = document.getElementById('c-email-custom');
    if (sel && custom) {
        sel.onchange = () => {
            if (sel.value === 'custom') {
                sel.style.display = 'none';
                custom.style.display = 'block';
                custom.value = '';
                custom.focus();
            }
        };
        custom.onblur = () => {
            if (!custom.value.trim()) {
                custom.style.display = 'none';
                sel.style.display = 'block';
                sel.value = '';
            }
        };
    }
}
function closeContact(){document.getElementById('contact-modal').style.display='none';document.getElementById('c-status').style.display='none';var w=document.getElementById('contact-success-wrap');if(w)w.style.display='none';}

const SHEET_URL = "https://script.google.com/macros/s/AKfycbzhqx1mQ2XOO1meOzfFQaF3glbCAvvpUY5VGF6Cgn2Q4VS6ZMFQD0bIzNa8YEHZIWQUVQ/exec";

async function submitContact(){
    const eid=document.getElementById('c-email-id').value.trim();
    const sel=document.getElementById('c-email-domain');
    const edom = sel.value === 'custom' ? document.getElementById('c-email-custom').value.trim() : sel.value;
    const email = eid && edom ? eid + '@' + edom : '';
    const content=document.getElementById('c-content').value.trim();
    const status=document.getElementById('c-status');
    const btn=document.getElementById('c-submit');
    const subject = _contactType;

    if(!content){
        status.textContent='문의 내용을 입력해주세요.';status.style.color='#FF6B6B';status.style.display='block';return;
    }

    var _hp=document.getElementById('c-website');
    if(_hp && _hp.value){ status.textContent='전송 완료!';status.style.color='var(--accent)';status.style.display='block';setTimeout(function(){closeContact();},1500);return; }
    try{ var _last=parseInt(localStorage.getItem('c-last')||'0',10); if(Date.now()-_last<30000){ status.textContent='잠시 후 다시 시도해 주세요.';status.style.color='#FF6B6B';status.style.display='block';return; } }catch(_e){}

    btn.disabled=true;btn.textContent='전송 중...';status.style.display='none';

    if(navigator.onLine===false){
        status.textContent='네트워크 연결을 확인해 주세요.';status.style.color='#FF6B6B';status.style.display='block';
        btn.disabled=false;btn.textContent='문의 보내기';return;
    }
    // 느린 Apps Script 응답을 기다리지 않고 백그라운드로 전송 → 전송완료 즉시 표시 (no-cors라 응답 내용은 어차피 못 읽음)
    fetch(SHEET_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/json'},body:JSON.stringify({email: email || '(미입력)',subject,content})}).catch(function(){});
    try{ localStorage.setItem('c-last', String(Date.now())); }catch(_e){}

    status.textContent='전송 완료! 이메일을 남기셨다면 빠른 시일 내 회신드리겠습니다.';status.style.color='var(--accent)';status.style.display='block';
    playContactSuccess();
    document.getElementById('c-email-id').value='';document.getElementById('c-email-domain').value='';document.getElementById('c-email-domain').style.display='block';document.getElementById('c-email-custom').value='';document.getElementById('c-email-custom').style.display='none';document.getElementById('c-content').value='';
    btn.disabled=false;btn.textContent='문의 보내기';
    setTimeout(()=>closeContact(),3000);
}

// ═══ Lottie motion graphics (lottie-web / bodymovin) ═══
var _lotties={};
function buildLottie(container,file,opts){
    opts=opts||{};
    if(!window.lottie||!container)return null;
    var anim=lottie.loadAnimation({
        container:container,renderer:'svg',loop:opts.loop!==false,autoplay:false,
        path:'lottie/'+file+'.json'
    });
    anim.addEventListener('DOMLoaded',function(){
        if(REDUCE_MOTION){var f=opts.still!=null?Math.min(opts.still,anim.totalFrames-1):(anim.totalFrames-1);anim.goToAndStop(f,true);return;}
        if(!opts.playOnView)anim.play();
    });
    return anim;
}
function initLottie(){
    if(!window.lottie)return;
    var hero=document.getElementById('lottie-hero');
    if(hero&&!hero.dataset.init){hero.dataset.init='1';buildLottie(hero,'hero-flow',{loop:true,still:175});var poster=document.querySelector('.hero-poster');if(poster&&!REDUCE_MOTION)poster.style.display='none';}
    var cs=document.getElementById('lottie-contact');
    if(cs&&!cs.dataset.init){cs.dataset.init='1';_lotties.contact=buildLottie(cs,'contact-success',{loop:false,playOnView:true,still:9999});}
}
function playContactSuccess(){
    var wrap=document.getElementById('contact-success-wrap');if(wrap)wrap.style.display='flex';
    if(_lotties.contact&&!REDUCE_MOTION)_lotties.contact.goToAndPlay(0,true);
}

// 이미지 라이트박스 (Work 갤러리 이미지 클릭 확대)
document.addEventListener('click',function(e){var box=document.getElementById('img-lightbox');if(!box)return;var g=e.target.closest?e.target.closest('.gi img, .carousel-slide-frame img'):null;if(g){box.querySelector('img').src=g.currentSrc||g.src;box.classList.add('on');return;}if(box.classList.contains('on')&&box.contains(e.target)){box.classList.remove('on');}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var b=document.getElementById('img-lightbox');if(b)b.classList.remove('on');}});

// Skills 카테고리 필터
function filterSkills(cat, btn){
    if(btn&&btn.parentElement){
        btn.parentElement.querySelectorAll('.filter-btn').forEach(function(b){b.classList.remove('active');});
        btn.classList.add('active');
    }
    var grid=document.getElementById('skills-grid');
    if(!grid)return;
    grid.querySelectorAll('.skill-group').forEach(function(g){
        var cats=(g.getAttribute('data-skcat')||'').split(/\s+/);
        var show=cat==='all'||cats.indexOf(cat)!==-1;
        g.style.display=show?'':'none';
        if(show)g.classList.add('in');
    });
}

// ═══ KO / EN LANGUAGE TOGGLE ═══
const I18N_TEXT = {
    ko: {
        'nav.about': 'About',
        'nav.work': 'Work',
        'nav.projects': 'Projects',
        'nav.bootcamp': 'Bootcamp',
        'nav.contact': 'Contact',
        'nav.print': '1분 요약 PDF',
        'hero.h1.l1': '숫자를 읽고, 문제를 정의하고',
        'hero.h1.l2': '',
        'hero.h1.hl': '서비스로 해결합니다',
        'hero.desc': '회계·재무 5년의 비즈니스 감각 위에, AI 에이전트·워크플로우와 자동화 솔루션을 직접 기획·개발·운영합니다. 문제 정의부터 배포·운영까지 직무 경계 없이 해결합니다.',
        'hero.tl.1': '야몬(Yamon) AI 개발자 · 멀티 에이전트·RAG 구축',
        'hero.tl.2': '$0 운영비 AI 실서비스 3종 라이브 (Beauty·Emoticon·Pet)',
        'hero.tl.3': '에이원퍼포먼스팩토리 · 광고주 4곳 자동화 1인 구축 (80%↓)',
        'hero.tl.4': '주네스글로벌코리아 재경부 5년 4개월 · 자금·결산',
        'hero.btn.about': 'About Me 상세',
        'hero.btn.print': '1분 요약 PDF',
        'hero.n1.title': '재무·회계 5년',
        'hero.n1.sub': '자금·결산·표준화 · 숫자 기반 문제 정의',
        'hero.n2.title': 'AI 자동화 · 데이터',
        'hero.n2.sub': 'Python · FastAPI · RAG · 크롤링 · CI/CD',
        'hero.n3.title': '$0 실서비스 운영',
        'hero.n3.sub': 'Render · Supabase · 로컬 LLM · 무중단',
        'hero.m1': '업무 절감',
        'hero.m2': '자동화 테스트',
        'hero.m3': '운영비',
        'hero.meta.focus': 'AI 업무 자동화',
        'hero.meta.reading': 'AI 서비스 프로덕트 설계',
        'sum.career': '총 경력',
        'sum.save': '핵심 반복업무 절감',
        'sum.cost': '실서비스 운영비',
        'sum.clients': '실무 자동화 광고주',
        'qp.role': 'AI Engineer · AI Automation & AX',
        'qp.more': '경력 상세 보기 →',
        'qp.core.1': '비동기 API · 업무 자동화',
        'qp.core.2': 'AI 에이전트 · 하이브리드 검색',
        'qp.core.3': '멀티 AI 에이전트 · 로컬 LLM',
        'qp.core.4': '데이터 파이프라인 · 정합성',
        'qp.core.5': '셀프호스팅 배포 · CI/CD',
        'qp.sk.data': '데이터',
        'qp.sk.analytics': '분석',
        'qp.sk.backend': '백엔드',
        'qp.sk.ai': 'AI',
        'qp.sk.tools': '도구',
        'sec.work.label': 'Work · 실무',
        'sec.work.title': '마케팅 자동화 솔루션',
        'sec.work.sub': '— 4개 대형 광고주 · 1인 개발',
        'work.1.title': '네이버 검색광고 API 자동화',
        'work.1.desc': '광고성과·쇼핑검색 리포트 자동 다운로드·병합 + 소재·키워드 등록/수정/삭제 + 입찰가·세그먼트 일괄 변경(예약 실행 포함).',
        'work.2.title': '웹 크롤링·경쟁사/시장 분석',
        'work.2.desc': '자사·경쟁사 베스트 상품, 방송 편성 상품, 키워드 노출 이미지를 크롤링·매칭·수집. 개발자도구 기반 API 직접 호출로 고속화.',
        'work.3.title': '운영·안정화·데이터 정합성',
        'work.3.desc': '스케줄러 운영, 카카오 토큰 재발급, 데이터 정합성 확인·재적재, 장애 핫픽스로 대규모 자동화를 안정적으로 운영.',
        'sec.proj.label': 'Side Projects',
        'sec.proj.title': '개인 프로젝트',
        'filter.all': '전체 (9)',
        'filter.ai': 'AI · RAG',
        'filter.data': '자동화 · 데이터',
        'filter.service': '웹 · 서비스',
        'proj.doxa.desc': '사내 문서(10개 포맷)를 OCR·하이브리드 검색(BM25+Dense+RRF)으로 찾고 SSE 스트리밍 RAG·인용 답변까지. Enterprise Knowledge Search UI · 전 구간 로컬·비용 $0.',
        'proj.beauty.desc': 'AI Vision 10초 퍼스널컬러 진단·매거진 결과 페이지 6종·올리브영/무신사 커머스 카드 추천까지. 실서비스 운영 중, 월 운영비 $0.',
        'proj.emoticon.desc': '스케치·아이디어 → 10개 플랫폼 규격 이모티콘·인스타툰. Studio Tooling UI · 순수 Pillow 배경제거 · JSON 백업 · pytest 105건.',
        'proj.fintech.desc': '흩어진 데이터를 한눈에. DuckDB↔BigQuery 분기 · 4탭 대시보드 + 12개월 런웨이 시뮬레이터.',
        'proj.jobmate.desc': 'Clean Workspace UI · 채용공고 AI 파싱 · 이력서 A/B · 면접 준비 · 오프라인 자동 폴백 · pytest 81건.',
        'proj.finscraper.desc': '국내 전종목(4,286) 비동기 수집 + Quant Terminal 실시간 스크리너·상대 PER·Watchlist · pytest 47건.',
        'proj.stock.desc': 'Research Desk 다크 UI · 반도체 7종목 LSTM + 리밸런싱 포트폴리오·Sharpe 히트맵 · pytest 73건.',
        'proj.pet.desc': '정통 레트로 핸드헬드 UI · 밸런스 튜닝 킹받는 펫 게임. PWA + 오늘의 챌린지 + 8비트 SFX · pytest 106건.',
        'proj.pmbti.desc': '4축 양극 스펙트럼 로컬 0-LLM 진단 · Canvas PNG 공유 카드 · 16 페르소나 SSE 스트리밍 대화 · 친밀도 Lv · 강점 미션 · Vitest 64건.',
        'sec.boot.label': 'Bootcamp Projects',
        'sec.boot.title': '데이터 분석 프로젝트',
        'print.sec.summary': 'Executive Summary',
        'print.sec.exp': 'Experience',
        'print.sec.proj': 'Selected Projects (9)',
        'print.sec.skills': 'Core Skills & Education',
        'print.summary': '회계·재무 5년+의 도메인 감각 위에 AI 에이전트·RAG·업무 자동화 솔루션을 직접 기획·개발·운영하는 AX/AI 엔지니어입니다. 현재 야몬(Yamon) AI 개발자로 Langflow·멀티 에이전트·RAG·GitOps 파이프라인을 구축하고 있으며, 이전 에이원퍼포먼스팩토리에서 4개 대형 광고주 마케팅 자동화를 1인 개발·운영해 핵심 반복업무를 80% 절감했습니다.'
    },
    en: {
        'nav.about': 'About',
        'nav.work': 'Work',
        'nav.projects': 'Projects',
        'nav.bootcamp': 'Bootcamp',
        'nav.contact': 'Contact',
        'nav.print': '1-Min PDF',
        'hero.h1.l1': 'Read the numbers,',
        'hero.h1.l2': 'frame the problem,',
        'hero.h1.hl': 'ship it as a live service',
        'hero.desc': 'Combining 5+ years of finance & accounting business sense with hands-on AI agent, RAG, and automation engineering. I own the full cycle from problem discovery to $0-cost production operations.',
        'hero.tl.1': 'Yamon AI Engineer · Multi-Agent & RAG Pipelines',
        'hero.tl.2': '3 Live $0-Ops AI Services (Beauty · Emoticon · Pet)',
        'hero.tl.3': 'A1 Performance Factory · Solo Automation for 4 Clients (80%↓)',
        'hero.tl.4': 'Jeunesse Global Korea Finance (5y 4m) · Treasury & Closing',
        'hero.btn.about': 'About Me',
        'hero.btn.print': '1-Min PDF Resume',
        'hero.n1.title': '5+ Yrs Finance',
        'hero.n1.sub': 'Treasury · Closing · Number-Driven Framing',
        'hero.n2.title': 'AI Automation & Data',
        'hero.n2.sub': 'Python · FastAPI · RAG · Scraping · CI/CD',
        'hero.n3.title': '$0 Live Production',
        'hero.n3.sub': 'Render · Supabase · Local LLM · Always-On',
        'hero.m1': 'Time Saved',
        'hero.m2': 'Automated Tests',
        'hero.m3': 'Ops Cost',
        'hero.meta.focus': 'AI Workflow Automation',
        'hero.meta.reading': 'AI Product Architecture',
        'sum.career': 'Total Experience',
        'sum.save': 'Repetitive Work Cut',
        'sum.cost': 'Live Ops Cost',
        'sum.clients': 'Enterprise Clients',
        'qp.role': 'AI Engineer · AI Automation & AX',
        'qp.more': 'View Full Career →',
        'qp.core.1': 'Async APIs · Workflow Automation',
        'qp.core.2': 'AI Agents · Hybrid Search',
        'qp.core.3': 'Multi-AI Agents · Local LLMs',
        'qp.core.4': 'Data Pipelines · Data Integrity',
        'qp.core.5': 'Self-Hosted Deploy · CI/CD',
        'qp.sk.data': 'Data',
        'qp.sk.analytics': 'Analytics',
        'qp.sk.backend': 'Backend',
        'qp.sk.ai': 'AI',
        'qp.sk.tools': 'Tools',
        'sec.work.label': 'Work · Production',
        'sec.work.title': 'Marketing Automation Solutions',
        'sec.work.sub': '— 4 Enterprise Advertisers · Solo Build',
        'work.1.title': 'Naver Search Ads API Automation',
        'work.1.desc': 'Automated ad & shopping report downloads/merges, creative/keyword CRUD, and scheduled bulk bid & audience segment updates.',
        'work.2.title': 'Web Scraping & Competitor Intelligence',
        'work.2.desc': 'Scraped and matched bestsellers, broadcast-scheduled items, and keyword exposure across 7 commerce platforms via direct API calls.',
        'work.3.title': 'Production Ops, Stability & Data Integrity',
        'work.3.desc': 'Kept large-scale automation reliable through scheduler ops, Kakao token renewal, data integrity checks/backfills, and <1h incident hotfixes.',
        'sec.proj.label': 'Side Projects',
        'sec.proj.title': 'AI & Engineering Projects',
        'filter.all': 'All (9)',
        'filter.ai': 'AI · RAG',
        'filter.data': 'Automation · Data',
        'filter.service': 'Web · Service',
        'proj.doxa.desc': 'Local $0 enterprise search across 10 document formats with OCR, BM25+Dense+RRF hybrid retrieval, and SSE streaming RAG with citations.',
        'proj.beauty.desc': '10-second AI Vision personal color diagnosis with 6 magazine-style result pages and Olive Young/Musinsa commerce cards. Live at $0/mo.',
        'proj.emoticon.desc': 'Sketch/idea to 10-platform emoticons & Instatoons. Studio Tooling UI · pure Pillow background removal · JSON backup · 105 tests.',
        'proj.fintech.desc': 'Unified executive BI with DuckDB↔BigQuery switching, 4-tab analytics dashboard, and a 12-month cash runway simulator.',
        'proj.jobmate.desc': 'Clean Workspace UI · multi-site AI job parsing · Resume A/B matching · interview prep · offline auto-fallback · 81 tests.',
        'proj.finscraper.desc': 'Async scraper for all 4,286 KRX stocks + Quant Terminal live screener, relative PER & Watchlist · 47 tests.',
        'proj.stock.desc': 'Research Desk dark UI · 7-stock semiconductor LSTM + rebalancing portfolio & Sharpe heatmap · 73 tests.',
        'proj.pet.desc': 'Retro handheld UI · difficulty-tuned viral pet game. PWA + deterministic Daily Challenge + 8-bit SFX · 106 tests.',
        'proj.pmbti.desc': 'Local 0-LLM 4-axis bipolar MBTI diagnosis · Canvas PNG share card · 16-persona SSE streaming chat · affinity Lv & strength missions · 64 tests.',
        'sec.boot.label': 'Bootcamp Projects',
        'sec.boot.title': 'Data Analytics Projects',
        'print.sec.summary': 'Executive Summary',
        'print.sec.exp': 'Experience',
        'print.sec.proj': 'Selected Projects (9)',
        'print.sec.skills': 'Core Skills & Education',
        'print.summary': 'AX & AI Engineer combining 5+ years of finance domain acumen with end-to-end AI agent, RAG, and automation engineering. Currently building Langflow multi-agent workflows, RAG services, and Dokploy GitOps pipelines at Yamon; previously solo-built marketing automation for 4 enterprise advertisers at A1 Performance Factory, cutting core manual work by 80%.'
    }
};

function renderQuickProfileBio(lang){
    var el = document.getElementById('qp-exp-text');
    if(!el) return;
    while(el.firstChild) el.removeChild(el.firstChild);
    var parts = lang === 'en'
        ? [
            'Currently an ', ['strong', 'AI Engineer'], ' at ', ['strong', 'Yamon'],
            ', building Langflow multi-agent workflows, RAG pipelines, and GitOps-deployed AI solutions. Previously solo-built and operated marketing automation for 4 major advertisers at ',
            ['strong', 'A1 Performance Factory'], ', after 5 years 4 months in Finance & Accounting at ',
            ['strong', 'Jeunesse Global Korea'], '.'
        ]
        : [
            '현재 ', ['strong', '야몬(Yamon)'], '에서 ', ['strong', 'AI 개발자'],
            '로 Langflow·멀티 에이전트 워크플로우·RAG 기반 AI 솔루션을 개발하고 있습니다. 이전 ',
            ['strong', '에이원퍼포먼스팩토리'], '에서 마케팅 업무 자동화 솔루션을 1인 기획·개발·운영했고, ',
            ['strong', '주네스글로벌코리아'], ' 재경부에서 5년 4개월간 자금·결산을 담당했습니다.'
        ];
    parts.forEach(function(p){
        if(typeof p === 'string'){
            el.appendChild(document.createTextNode(p));
        }else{
            var node = document.createElement(p[0]);
            node.textContent = p[1];
            el.appendChild(node);
        }
    });
}

function applyLanguage(lang){
    var safeLang = lang === 'en' ? 'en' : 'ko';
    var dict = I18N_TEXT[safeLang];
    document.documentElement.lang = safeLang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
        var key = el.getAttribute('data-i18n');
        if(dict[key] !== undefined) el.textContent = dict[key];
    });
    renderQuickProfileBio(safeLang);
    var btn = document.getElementById('lang-toggle');
    if(btn){
        btn.setAttribute('data-lang', safeLang);
        btn.textContent = safeLang === 'ko' ? 'EN' : 'KO';
        btn.setAttribute('aria-label', safeLang === 'ko' ? 'Switch to English' : '한국어로 전환');
    }
    try{ localStorage.setItem('portfolio-lang', safeLang); }catch(_e){}
    if(window.applyDetailTranslations){
        window.applyDetailTranslations(safeLang);
    }
    if(window.RenaAssistant && typeof window.RenaAssistant.setLang === 'function'){
        window.RenaAssistant.setLang(safeLang);
    }
}

function toggleLanguage(){
    var next = document.documentElement.lang === 'en' ? 'ko' : 'en';
    applyLanguage(next);
}

function initLanguage(){
    var saved = 'ko';
    try{ saved = localStorage.getItem('portfolio-lang') || 'ko'; }catch(_e){}
    if(saved === 'en') applyLanguage('en');
    else applyLanguage('ko');
}

// ═══ 1-MINUTE EXECUTIVE PRINT / PDF SUMMARY ═══
function printExecutiveSummary(){
    if(window.RenaAssistant && typeof window.RenaAssistant.close === 'function'){
        window.RenaAssistant.close();
    }
    window.print();
}

// ═══ LIVE PRODUCTION HEALTH STATUS BADGES ═══
function initLiveHealthBadges(){
    var badges = document.querySelectorAll('.cd-live[data-health-url]');
    if(!badges.length || typeof window.fetch !== 'function') return;
    if(navigator.onLine === false) return;

    badges.forEach(function(badge){
        var url = badge.getAttribute('data-health-url');
        if(!url) return;
        var statusSpan = badge.querySelector('.live-status');
        var started = Date.now();
        var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var timer = setTimeout(function(){
            if(controller) controller.abort();
        }, 4500);

        fetch(url, {
            method: 'GET',
            mode: 'cors',
            cache: 'no-store',
            signal: controller ? controller.signal : undefined
        }).then(function(resp){
            clearTimeout(timer);
            if(!resp || !resp.ok){
                badge.setAttribute('title', 'Live Deployment (Standby / Unverified)');
                return;
            }
            var ms = Math.max(1, Date.now() - started);
            badge.classList.add('is-verified');
            badge.setAttribute('title', 'Production Verified (HTTP ' + resp.status + ', ' + ms + 'ms)');
            if(statusSpan) statusSpan.textContent = '· ONLINE';
        }).catch(function(){
            clearTimeout(timer);
            // Graceful fallback: keep default LIVE/PLAY badge without marking verified/online
            badge.setAttribute('title', 'Live Deployment (Standby / Offline view)');
        });
    });
}

// ═══ LIGHT / DARK THEME TOGGLE (Option C: Editorial Light Default) ═══
function applyTheme(theme){
    var next = theme === 'dark' ? 'dark' : 'light';
    if(next === 'dark'){
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    var btn = document.getElementById('theme-toggle');
    if(btn){
        btn.textContent = next === 'dark' ? '☀️' : '🌙';
        btn.setAttribute('aria-label', next === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
        btn.setAttribute('title', next === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
    }
}

function toggleTheme(){
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var next = isDark ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('portfolio_theme', next); } catch(e){}
}

(function initTheme(){
    var saved = 'light';
    try {
        var stored = localStorage.getItem('portfolio_theme');
        if(stored === 'dark' || stored === 'light') saved = stored;
    } catch(e){}
    applyTheme(saved);
})();
