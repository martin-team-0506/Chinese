/* ============ 詩脈 · 應用邏輯 ============ */
(function(){
  'use strict';

  const app = document.getElementById('app');
  const nav = document.getElementById('siteNav');
  const navToggle = document.getElementById('navToggle');

  function esc(s){
    return String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function poetById(id){ return POETS.find(p => p.id === id); }
  function workCount(){ return Object.keys(WORKS).length; }

  /* ---------- 實體識別：把正文中的詩句與人名變成可點選節點 ---------- */
  const MATCHERS = buildMatchers();
  function escapeRe(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  const MATCH_RE = new RegExp(MATCHERS.map(m => escapeRe(m.key)).join('|'), 'g');

  function linkify(text){
    const s = String(text==null?'':text);
    if(!MATCHERS.length) return esc(s);
    let out = '', last = 0, m;
    MATCH_RE.lastIndex = 0;
    while((m = MATCH_RE.exec(s)) !== null){
      out += esc(s.slice(last, m.index));
      const hit = MATCHERS.find(x => x.key === m[0]);
      if(hit){
        const attr = hit.type === 'poem' ? 'data-poem' : 'data-person';
        const cls  = hit.type === 'poem' ? 'ent-poem' : 'ent-person';
        out += `<button class="entity ${cls}" ${attr}="${esc(hit.id)}" title="${hit.type==='poem'?'查看出處':'查看人物'}">${esc(m[0])}</button>`;
      } else {
        out += esc(m[0]);
      }
      last = m.index + m[0].length;
    }
    out += esc(s.slice(last));
    return out;
  }

  /* ---------- 原文全文與名句標示 ----------
     名句來源：作品自帶的 famous，以及正文裡被標為可點選、指向本篇的詩句 */
  function famousFor(w){
    const set = new Set(w.famous || []);
    Object.keys(POEM_SOURCES).forEach(k => {
      const e = POEM_SOURCES[k];
      if(e.work !== w.id || /[《》]/.test(k)) return;
      // 一條詩句入口有時用省略號串起前後幾段，拆開後逐段高亮，避免整條失效
      k.split(/…+|\.{3,}/).forEach(part => {
        const t = part.trim().replace(/^[，,。；;、]+/, '').replace(/[，,。；;、]+$/, '');
        if(t.length >= 4) set.add(t);
      });
    });
    return Array.from(set)
      .filter(s => w.original.some(l => l.includes(s)))
      .sort((a,b) => b.length - a.length);
  }
  /* 名句標示按句讀對齊：只劃七個字不算一句，向兩側補到完整的分句 */
  const HL_SEP = '，,、；;。！？!?：:';
  const HL_END = '。！？!?；;';
  const HL_QUOTE = '「」『』“”"\'';
  function alignSentence(line, s, e, verse){
    const stopLeft = HL_SEP + HL_QUOTE;
    let a = s;
    while(a > 0 && stopLeft.indexOf(line[a-1]) === -1) a--;
    while(a < s && HL_QUOTE.indexOf(line[a]) !== -1) a++;
    let b = e;
    while(b < line.length && HL_END.indexOf(line[b]) === -1) b++;
    if(b < line.length) b++;
    const longProse = !verse && line.length > 26;
    const maxLen = longProse ? 18 : 40;
    const maxGrow = longProse ? 12 : 26;
    // 散文長句裡的成語、短語不強行擴成整段，保持精煉的高亮
    if(b - a <= maxLen && (b - a) - (e - s) <= maxGrow) return [a, b];
    return [s, e];
  }
  function renderOriginalLines(w, cls){
    const famous = famousFor(w);
    const lineCls = cls === undefined ? 'poem-line' : cls;
    const verse = /詩|詞|曲|歌行|樂府|絕句|律詩|小令|慢詞|楚辭|吟|行|引|謠|散曲|帶過曲/.test(w.form || '');
    return w.original.map(line => {
      const taken = [];
      famous.forEach(f => {
        let at = line.indexOf(f);
        while(at !== -1){
          if(!taken.some(t => at < t[1] && at + f.length > t[0])){ taken.push([at, at + f.length]); break; }
          at = line.indexOf(f, at + 1);
        }
      });
      const merged = [];
      taken.map(t => alignSentence(line, t[0], t[1], verse)).sort((a,b) => a[0] - b[0]).forEach(t => {
        const last = merged[merged.length - 1];
        if(last && t[0] < last[1]) last[1] = Math.max(last[1], t[1]);
        else merged.push(t.slice());
      });
      let html = '', last = 0;
      merged.forEach(t => {
        html += esc(line.slice(last, t[0])) + '<mark class="famous" title="傳誦名句">' + esc(line.slice(t[0], t[1])) + '</mark>';
        last = t[1];
      });
      html += esc(line.slice(last));
      return `<div class="${lineCls}${merged.length ? ' has-famous' : ''}">${html}</div>`;
    }).join('');
  }

  /* ---------- 水墨插畫 ---------- */
  function mountainArt(variant){
    const v = variant || 'hero';
    const id = 'm' + Math.random().toString(36).slice(2,8);
    if(v === 'poet'){
      return `<svg class="ink-art" viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="水墨遠山插畫">
        <defs>
          <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fbf9f3"/><stop offset="1" stop-color="#ece4d4"/>
          </linearGradient>
        </defs>
        <rect width="300" height="260" fill="url(#${id}a)"/>
        <circle cx="212" cy="72" r="30" fill="#e8d9c6" opacity=".75"/>
        <path d="M0 205 Q40 150 82 186 Q120 130 168 180 Q210 138 248 182 Q276 158 300 186 L300 260 L0 260 Z" fill="#cfc6b4" opacity=".55"/>
        <path d="M0 228 Q52 178 104 214 Q150 172 206 216 Q256 186 300 220 L300 260 L0 260 Z" fill="#a9a191" opacity=".45"/>
        <path d="M0 250 Q80 222 150 246 Q220 224 300 250 L300 260 L0 260 Z" fill="#6f6a5e" opacity=".32"/>
        <path d="M62 196 q6 -18 12 0 M74 200 q4 -12 8 0" stroke="#5f594d" stroke-width="1" fill="none" opacity=".4"/>
      </svg>`;
    }
    return `<svg class="scene-art" viewBox="0 0 700 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="水墨江山插畫">
      <defs>
        <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fbf9f3"/><stop offset="1" stop-color="#f0e9da"/>
        </linearGradient>
      </defs>
      <rect width="700" height="480" fill="url(#${id}b)"/>
      <circle cx="500" cy="120" r="50" fill="#e9d8c4" opacity=".6"/>
      <circle cx="500" cy="120" r="38" fill="#f4e9db" opacity=".7"/>
      <path d="M0 340 Q90 250 170 300 Q250 220 340 292 Q420 236 500 300 Q590 250 700 316 L700 480 L0 480 Z" fill="#d8cfbd" opacity=".45"/>
      <path d="M0 390 Q110 320 210 372 Q300 310 400 374 Q510 320 600 378 Q660 350 700 380 L700 480 L0 480 Z" fill="#b9b09d" opacity=".4"/>
      <path d="M0 440 Q140 396 280 436 Q420 400 560 440 Q640 420 700 442 L700 480 L0 480 Z" fill="#847c6c" opacity=".3"/>
      <g stroke="#6b6456" stroke-width="1.2" fill="none" opacity=".5">
        <path d="M120 430 q10 -34 20 0 M132 434 q8 -24 14 0"/>
        <path d="M560 442 q8 -28 16 0 M570 446 q6 -20 10 0"/>
      </g>
      <path d="M330 442 q30 -8 60 0" stroke="#6b6456" stroke-width="1" fill="none" opacity=".35"/>
      <path d="M356 438 l0 -22 l16 8 z" fill="#6b6456" opacity=".35"/>
    </svg>`;
  }

  /* ---------- 導航 ---------- */
  function renderNav(){
    nav.innerHTML = NAV.map(n => `<a href="#/${n.id}" data-nav="${n.id}">${esc(n.label)}</a>`).join('');
  }
  function updateNav(route){
    nav.querySelectorAll('a').forEach(a => {
      const id = a.getAttribute('data-nav');
      a.classList.toggle('active', id === route || (route === '' && id === 'home'));
    });
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
  }

  /* ---------- 頁面：首頁 ---------- */
  function viewHome(){
    const entries = [
      {num:'01', title:'從詩人進入', desc:'順著一個人的一生，看他如何在際遇裡寫下詩句——先讀懂人，再讀懂詩。', href:'#/poets'},
      {num:'02', title:'從時代進入', desc:'詩文盛世裡群星同臺。看同一個時代，如何造就截然不同的命運與歌聲。', href:'#/eras'},
      {num:'03', title:'從課文篇目進入', desc:'按朝代、體裁、季節、學段或意象（春天、樹木、建築）查找作品，直達逐篇精講。', href:'#/works'}
    ];
    const featuredPoets = POETS.slice(0,3).map(p => poetCard(p)).join('');
    return `
      <section class="hero">
        <div class="wrap hero-inner">
          <div class="hero-text">
            <div class="eyebrow">臺灣國中・國語文 · 詩文情感判讀</div>
            <h1 class="hero-title">先讀人生，<br>再讀<em>詩</em></h1>
            <p class="hero-desc">杜甫寫過「感時花濺淚」，也寫過「初聞涕淚滿衣裳」。同樣是流淚，為什麼一次悲、一次喜？沿著生平找出兩次落淚的處境，再回到詩句找證據。</p>
            <div class="hero-actions"><a class="btn btn-primary" href="#/study">國中選讀 · 12 篇</a><a class="btn btn-ghost" href="#/quiz">會考情感題 · 12 題</a></div>
            <div class="hero-stats">
              <div><div class="num">${POETS.length}</div><div class="lbl">位詩人</div></div>
              <div><div class="num">${workCount()}</div><div class="lbl">篇作品精講</div></div>
              <div><div class="num">${ERAS.length}</div><div class="lbl">個時代現場</div></div>
            </div>
          </div>
          <div class="hero-art">${mountainArt('hero')}</div>
        </div>
      </section>

      <section class="section wrap">
        <div class="eyebrow">三種讀法</div>
        <h2 class="h-section">從哪裡開始，由你決定</h2>
        <p class="section-lead">無論你是想認識一個人、一個時代，還是直接找課本裡的那一篇，都能找到入口。</p>
        <div class="entries">
          ${entries.map(e => `<a class="entry-card" href="${e.href}">
            <div class="entry-num">${e.num}</div>
            <div class="entry-title">${esc(e.title)}</div>
            <div class="entry-desc">${esc(e.desc)}</div>
            <span class="entry-arrow">→</span>
          </a>`).join('')}
        </div>
      </section>

      <div class="divider"></div>

      <section class="section wrap">
        <div class="eyebrow">詩人譜</div>
        <h2 class="h-section">先認識他們，再讀他們的詩</h2>
        <p class="section-lead">每一個人都有屬於自己的人生線索。點開一位詩人，看他這一生走過的地方、遇見的事。</p>
        <div class="poet-grid">${featuredPoets}</div>
        <div style="margin-top:28px"><a class="btn" href="#/poets">查看全部詩人 →</a></div>
      </section>
    `;
  }

  function poetCard(p){
    const colorMap = {ink:'cinnabar',red:'cinnabar',blue:'jade',teal:'jade',gold:'gold',cinnabar:'cinnabar',jade:'jade'};
    const count = p.stages.reduce((n,s) => n + (s.works||[]).length, 0);
    return `<a class="poet-card" href="#/poet/${p.id}">
      <div class="poet-card-top" style="background:var(--${colorMap[p.color]||'jade'}-soft)">
        ${mountainArt('poet')}
      </div>
      <div class="poet-card-content">
        <div class="poet-card-name">${esc(p.name)} <small>${esc(p.dynasty)}</small></div>
        <div class="poet-card-quote">${esc(p.quote)}</div>
        <div class="poet-card-foot">
          <span class="year">${esc(p.years)} · ${count} 篇作品</span>
          <span class="more">讀他的一生 →</span>
        </div>
      </div>
    </a>`;
  }

  /* ---------- 頁面：詩人譜 ---------- */
  function viewPoets(){
    let filter = 'all';
    const dynasties = ['all'].concat(TAXONOMY.dynasties.filter(d => POETS.some(p => p.dynastyGroup === d)));
    const countOf = d => d === 'all' ? POETS.length : POETS.filter(p => p.dynastyGroup === d).length;
    function html(){
      const list = filter === 'all' ? POETS : POETS.filter(p => p.dynastyGroup === filter);
      return `
        <section class="section-tight wrap">
          <div class="eyebrow">詩人譜</div>
          <h2 class="h-section">把詩人放回他們的人生</h2>
          <p class="section-lead">每個人都是一條獨立的線索。沿著時間往前走，你會看到詩句是怎樣從經歷裡一點點長出來的。</p>
          <div class="filter-bar">
            <div class="filter-group" id="dynastyFilter">
              <span class="filter-label">朝代</span>
              ${dynasties.map(d => `<button class="chip ${d===filter?'active':''}" data-filter="${esc(d)}">${d==='all'?'全部':esc(d)}<span class="chip-count">${countOf(d)}</span></button>`).join('')}
            </div>
          </div>
          <div class="poet-grid" id="poetGrid">${list.map(poetCard).join('')}</div>
        </section>`;
    }
    function bindPoetFilter(){
      document.getElementById('dynastyFilter').addEventListener('click', e => {
        const b = e.target.closest('[data-filter]');
        if(!b) return;
        filter = b.getAttribute('data-filter');
        app.innerHTML = html();
        bindPoetFilter();
      });
    }
    app.innerHTML = html();
    bindPoetFilter();
  }

  /* ---------- 頁面：詩人生平 ---------- */
  function viewPoet(id){
    const p = poetById(id);
    if(!p) return viewNotFound();
    const stagesHtml = p.stages.map((s,i) => {
      const hasWorks = (s.works||[]).length > 0;
      const hasDetail = Array.isArray(s.detail) && s.detail.length > 0;
      return `<div class="stage ${hasWorks?'highlight':''}">
        <div class="stage-year">${esc(s.year)}<div class="stage-age">${esc(s.age||'')}</div></div>
        <div class="stage-node"></div>
        <div class="stage-body">
          <div class="stage-title">${esc(s.title)}<span class="stage-mood">${esc(s.mood)}</span></div>
          <div class="stage-event">${linkify(s.event)}</div>
          ${hasDetail ? `<div class="stage-detail">${s.detail.map(d => `<p>${linkify(d)}</p>`).join('')}</div>` : ''}
          ${s.insight ? `<div class="stage-insight"><span class="si-mark">轉折</span>${linkify(s.insight)}</div>` : ''}
          ${hasWorks ? `<div class="stage-works">${s.works.map(w => {
            const wk = WORKS[w];
            return wk ? `<button class="work-pill" data-work="${w}">${esc(wk.title)}</button>` : '';
          }).join('')}</div>` : ''}
        </div>
      </div>`;
    }).join('');
    const linked = new Set();
    p.stages.forEach(s => (s.works||[]).forEach(x => linked.add(x)));
    const extra = Object.values(WORKS).filter(w => w.poetId === id && !linked.has(w.id));
    const extraHtml = extra.length ? `
      <section class="section wrap">
        <div class="eyebrow">其餘作品</div>
        <h2 class="h-section">時間線之外，他也寫過這些</h2>
        <p class="section-lead">正文裡出現的詩句，同樣可以點開讀完整原文與解讀。共 ${extra.length} 篇。</p>
        <div class="poet-extra-works">${extra.map(w => `<button class="work-pill" data-work="${w.id}">${esc(w.title)}</button>`).join('')}</div>
      </section>` : '';
    return `
      <section class="poet-hero">
        <div class="wrap poet-hero-inner">
          <div>
            <a class="back-link" href="#/poets">← 返回詩人譜</a>
            <div class="eyebrow">${esc(p.dynasty)} · ${esc(p.years)}</div>
            <h1 class="poet-hero-name">${esc(p.name)}</h1>
            <div class="poet-hero-zi">${esc(p.zi)} · ${esc(p.birthplace)}</div>
            <div class="poet-hero-quote">${linkify(p.quote)}</div>
            <div class="poet-hero-bio">${linkify(p.bio)}</div>
            <div class="poet-hero-tags">${p.tags.map(t => `<span class="tag jade">${esc(t)}</span>`).join('')}</div>
          </div>
          <div class="poet-hero-art">${mountainArt('poet')}</div>
        </div>
      </section>
      <section class="section wrap">
        <div class="eyebrow">一生時間線</div>
        <h2 class="h-section">詩，是人生的回聲</h2>
        <p class="section-lead">沿著時間讀下去：每一段際遇、一種心境，都對應著他寫下的詩句。標紅的節點有作品可以直接點開。</p>
        <div class="timeline">${stagesHtml}</div>
      </section>
      ${extraHtml}
    `;
  }

  /* ---------- 頁面：時代現場 ---------- */
  function viewEras(){
    const cards = ERAS.map(e => {
      const poets = e.poetIds.map(id => poetById(id)).filter(Boolean);
      return `<article class="era-card">
        <div class="era-year" style="color:var(--${e.color})">${esc(e.years)}</div>
        <h3 class="era-name">${esc(e.name)}</h3>
        <div class="era-sub">${linkify(e.subtitle)}</div>
        <p class="era-desc">${linkify(e.desc)}</p>
        <div class="era-poets">${poets.map(p => `<a class="tag" href="#/poet/${p.id}" style="color:var(--${e.color});border-color:var(--line)">${esc(p.name)} ↗</a>`).join('')}</div>
        <div class="era-contrast">${linkify(e.contrast)}</div>
      </article>`;
    }).join('');
    return `
      <section class="section-tight wrap">
        <div class="eyebrow">時代現場</div>
        <h2 class="h-section">當一個時代，遇見一群詩人</h2>
        <p class="section-lead">詩文盛世裡，從不是一個人的獨角戲。同一片天空下，有人縱酒，有人憂國，有人至死不肯放下——把他們放在一起看，才看得懂那個時代。</p>
        <div class="era-grid">${cards}</div>
      </section>
      <section class="section-tight wrap">
        <div class="divider" style="margin-bottom:36px"></div>
        <h2 class="h-section" style="font-size:26px">同臺，意味著互相照亮</h2>
        <p class="section-lead" style="margin-bottom:0">從《詩經》的關雎與漢樂府，到屈原、曹操、陶淵明，再到盛唐群星、中唐韓柳、晚唐小李杜、北宋文章大家、兩宋之交的李清照、南宋的陸游辛棄疾與姜夔，元代的關漢卿、馬致遠與張養浩，明代的宋濂、于謙、歸有光、湯顯祖，以及清代諸家——他們彼此未必時時相見，卻共享同一個時代的命題：一個讀書人該如何面對自己的命運。把這些名字放在一起，答案就變得清楚了。</p>
      </section>
    `;
  }

  /* ---------- 頁面：作品庫 ---------- */
  function viewWorks(){
    const state = {dynasty:'all', form:'all', season:'all', school:'all', q:''};
    const workList = Object.values(WORKS);
    const dynasties = ['all'].concat(TAXONOMY.dynasties.filter(d => workList.some(w => w.dynastyGroup === d)));
    const forms = ['all'].concat(TAXONOMY.forms.filter(f => workList.some(w => w.formGroup === f)));
    const seasons = ['all'].concat(SEASONS.filter(s => workList.some(w => (w.seasons || []).includes(s))));
    const schoolOrder = ['小學', '國中', '高中', '大學'];
    const schools = ['all'].concat(schoolOrder.filter(s => workList.some(w => w.school === s))
      .concat(workList.map(w => w.school).filter((s, i, a) => s && a.indexOf(s) === i && !schoolOrder.includes(s))));

    /* 搜尋口徑：篇名、主題、詩人、原文 + 季節（含「春天/秋季」等同義寫法）+ 意象標籤（樹木/建築等） */
    function searchText(w){
      const p = poetById(w.poetId);
      const seasonText = (w.seasons || []).map(s => (SEASON_WORDS[s] || [s]).join(' ')).join(' ');
      return [w.title, w.theme, w.original.join(''), p ? p.name : '', seasonText, (w.tags || []).join(' ')].join(' ');
    }
    /* skip 傳某個篩選維度時，忽略該維度自身的選擇，用於計算每個選項在當前其他條件下的可選數量 */
    function matches(w, skip){
      if(skip !== 'dynasty' && state.dynasty !== 'all' && w.dynastyGroup !== state.dynasty) return false;
      if(skip !== 'form' && state.form !== 'all' && w.formGroup !== state.form) return false;
      if(skip !== 'season' && state.season !== 'all' && !(w.seasons || []).includes(state.season)) return false;
      if(skip !== 'school' && state.school !== 'all' && w.school !== state.school) return false;
      if(state.q && searchText(w).indexOf(state.q) === -1) return false;
      return true;
    }
    function matchesValue(w, key, value){
      if(value === 'all') return true;
      if(key === 'dynasty') return w.dynastyGroup === value;
      if(key === 'form') return w.formGroup === value;
      if(key === 'season') return (w.seasons || []).includes(value);
      if(key === 'school') return w.school === value;
      return true;
    }
    function countFor(key, value){
      return workList.filter(w => matches(w, key) && matchesValue(w, key, value)).length;
    }
    function filtered(){
      return workList.filter(w => matches(w));
    }
    function group(title, key, values){
      return `<div class="filter-group" data-group="${key}"><span class="filter-label">${title}</span>${
        values.map(v => `<button class="chip" type="button" data-key="${key}" data-value="${esc(v)}">${v==='all'?'全部':esc(v)}<span class="chip-count"></span></button>`).join('')
      }</div>`;
    }
    function buildGrid(){
      const list = filtered();
      if(!list.length) return '<div class="empty">沒有找到符合條件的作品，試試調整篩選條件。</div>';
      return '<div class="works-grid">' + list.map(w => {
        const p = poetById(w.poetId);
        return `<button class="work-card" data-work="${w.id}" style="text-align:left;width:100%">
          <div class="work-card-title">${esc(w.title)}</div>
          <div class="work-card-poet">${esc(p?p.name:'')} · ${esc(w.dynasty)} · ${esc(w.year)}</div>
          <div class="work-card-excerpt">${esc(w.original[0])}</div>
          <div class="work-card-foot">
            <span class="tag">${esc(w.form)}</span>
            <span class="tag jade">${esc(w.school)}</span>
            <span class="tag">${esc(w.theme)}</span>
          </div>
        </button>`;
      }).join('') + '</div>';
    }
    function updateChips(){
      document.querySelectorAll('#workFilters .chip[data-key]').forEach(btn => {
        const key = btn.getAttribute('data-key');
        const val = btn.getAttribute('data-value');
        const n = countFor(key, val);
        const active = state[key] === val;
        btn.classList.toggle('active', active);
        btn.disabled = n === 0 && !active; // 當前組合下無結果的選項置灰不可點，避免點出空頁
        btn.querySelector('.chip-count').textContent = n;
      });
      const reset = document.getElementById('workReset');
      const dirty = state.dynasty !== 'all' || state.form !== 'all' || state.season !== 'all' || state.school !== 'all' || !!state.q;
      reset.hidden = !dirty;
      reset.textContent = dirty ? `清除篩選（${filtered().length} 篇）` : '清除篩選';
    }
    function refresh(){
      document.getElementById('workResults').innerHTML = buildGrid();
      updateChips();
    }
    function html(){
      return `
        <section class="section-tight wrap">
          <div class="eyebrow">作品庫</div>
          <h2 class="h-section">課本裡的每一篇，都有來處</h2>
          <p class="section-lead"><a href="#/study" style="color:var(--cinnabar)">臺灣國中選讀 →</a>　全庫按朝代、體裁、季節、原站學段篩選，或直接搜尋意象（如 春天、樹木、建築），找到你要讀的那一篇。共收錄 ${workCount()} 篇精講，一律為完整原文，名句以底色標示。</p>
          <div class="filter-bar" id="workFilters">
            <div class="filter-search-row">
              <div class="search-box">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
                <input id="workSearch" type="search" placeholder="搜尋作品、詩人、季節或意象（如 春天 / 樹木 / 建築）" value="${esc(state.q)}">
              </div>
              <button class="chip chip-reset" id="workReset" type="button" hidden>清除篩選</button>
            </div>
            ${group('朝代','dynasty',dynasties)}
            ${group('體裁','form',forms)}
            ${group('季節','season',seasons)}
            ${group('原站學段','school',schools)}
          </div>
          <div id="workResults">${buildGrid()}</div>
        </section>`;
    }
    app.innerHTML = html();
    updateChips();
    document.getElementById('workFilters').addEventListener('click', e => {
      const b = e.target.closest('.chip[data-key]');
      if(!b || b.disabled) return;
      state[b.getAttribute('data-key')] = b.getAttribute('data-value');
      refresh();
    });
    document.getElementById('workReset').addEventListener('click', () => {
      state.dynasty = 'all';
      state.form = 'all';
      state.season = 'all';
      state.school = 'all';
      state.q = '';
      document.getElementById('workSearch').value = '';
      refresh();
    });
    document.getElementById('workSearch').addEventListener('input', e => {
      state.q = e.target.value.trim();
      refresh();
    });
  }

  /* 作品裡的季節與意象標籤（季節已單獨顯示，這裡只列意象；最多展示 10 個，其餘摺疊） */
  function tagLine(w){
    const tags = w.tags || [];
    if(!tags.length) return '';
    const shown = tags.slice(0, 10).map(t => `<span class="tag-soft">${esc(t)}</span>`).join('');
    const more = tags.length > 10 ? `<span class="tag-soft muted">+${tags.length - 10}</span>` : '';
    return `<div class="entity-tags-line"><span class="filter-label">意象</span>${shown}${more}</div>`;
  }

  /* ---------- 頁面：作品詳情 ---------- */
  function viewWork(id){
    const w = WORKS[id];
    if(!w) return viewNotFound();
    const p = poetById(w.poetId);
    const keys = Object.keys(WORKS);
    const idx = keys.indexOf(id);
    const next = WORKS[keys[(idx+1) % keys.length]];
    const nextPoet = poetById(next.poetId);
    return `
      <div class="wrap work-detail">
        <div class="detail-hero">
          <a class="back-link" style="display:inline-flex;margin-bottom:20px" href="#/poet/${p.id}">← 返回${esc(p.name)}的生平</a>
          <div class="detail-kicker">${esc(p.name)} · ${esc(w.dynasty)} · ${esc(w.year)} · ${esc(w.stage)}</div>
          <h1 class="detail-title">${esc(w.title)}</h1>
          <div class="detail-tags">
            <span class="tag cinnabar">${esc(w.form)}</span>
            <span class="tag jade">${esc(w.theme)}</span>
            <span class="tag gold">${esc(w.school)}</span>
            ${(w.seasons || []).map(s => `<span class="tag">${esc(s)}季</span>`).join('')}
          </div>
          ${tagLine(w)}
        </div>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">1</div><h3>原文</h3><span class="hint">全文誦讀 · 淺金底為傳誦名句</span></div>
          <div class="poem-original">${renderOriginalLines(w)}</div>
        </section>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">2</div><h3>釋義</h3><span class="hint">這首詩在說什麼</span></div>
          <div class="notes-grid" style="margin-bottom:20px">${w.notes.map(n => `<div class="note"><div class="note-term">${esc(n[0])}</div><div class="note-desc">${linkify(n[1])}</div></div>`).join('')}</div>
          <p class="prose">${linkify(w.translation)}</p>
        </section>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">3</div><h3>人物故事</h3><span class="hint">寫這首詩的人，當時在經歷什麼</span></div>
          <div class="story-card"><p class="prose">${linkify(w.story)}</p></div>
        </section>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">4</div><h3>創作背景</h3><span class="hint">這一年，發生了什麼</span></div>
          <p class="prose">${linkify(w.background)}</p>
        </section>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">5</div><h3>為什麼會有這首</h3><span class="hint">把人和時代串起來</span></div>
          <div class="why-card"><p class="prose">${linkify(w.why)}</p></div>
        </section>

        ${w.video ? `<section class="detail-section">
          <div class="detail-heading"><div class="detail-num">6</div><h3>延伸影片</h3></div>
          <a class="video-card" href="${esc(w.video)}" target="_blank" rel="noopener noreferrer">
            <div class="video-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>
            <div><div class="video-title">${esc(w.videoLabel||'相關講解影片')}</div><div class="video-sub">微信影片號 · 點選前往觀看</div></div>
            <span style="margin-left:auto;color:var(--ink-3)">↗</span>
          </a>
        </section>` : ''}

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">→</div><h3>繼續讀</h3></div>
          <a class="next-work" href="#/work/${next.id}">
            <div><div class="next-work-title">${esc(next.title)}</div><div class="next-work-sub">${esc(nextPoet?nextPoet.name:'')} · ${esc(next.dynasty)}</div></div>
            <span style="color:var(--cinnabar);font-size:20px">→</span>
          </a>
        </section>
      </div>
    `;
  }

  /* ---------- 頁面：關於 ---------- */
  function viewAbout(){
    return `
      <section class="section wrap">
        <div class="eyebrow">關於詩脈</div>
        <h2 class="h-section">為什麼要把詩人放在前面</h2>
        <p class="section-lead">我們背過很多詩，卻常常不知道它為什麼被寫出來。一旦知道作者是在怎樣的處境裡寫下某個句子，那些字就不再是考點，而是一個活人的心聲。</p>
        <div class="about-grid">
          <div class="about-card"><div class="about-card-num">01</div><h3>先讀人，再讀詩</h3><p>每位詩人有獨立的一生時間線。順著際遇與心境往下讀，作品自然出現在它該出現的位置。</p></div>
          <div class="about-card"><div class="about-card-num">02</div><h3>把詩放回現場</h3><p>原文、釋義、人物故事、創作背景、"為什麼會有這首"——五層遞進，回答從"什麼意思"到"為何而來"。</p></div>
          <div class="about-card"><div class="about-card-num">03</div><h3>讓詩人們同臺</h3><p>詩文盛世從不是獨角戲。時代現場把同代詩人並置，看見他們共同的命題與不同的回答。</p></div>
        </div>
      </section>
      <section class="section-tight wrap">
        <div class="divider"></div>
        <p class="muted" style="font-size:13px;margin-top:28px;line-height:2">
          本站為公開學習平臺，內容持續補充中。當前收錄 ${POETS.length} 位詩人、${workCount()} 篇作品、${ERAS.length} 個時代現場。
          本站以 OpenCC 轉為繁體，古文異體字與一字多義處請對照課本。詩文原文以通行版本為準，釋義與講解為學習參考，如有出入歡迎指正。
        </p>
      </section>
    `;
  }

  function viewNotFound(){
    return `<section class="section wrap"><div class="empty">這個頁面不存在。<a href="#/home" style="color:var(--cinnabar);margin-left:8px">回到首頁</a></div></section>`;
  }

  /* ---------- 作品抽屜 ---------- */
  const drawer = document.getElementById('workDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const drawerContent = document.getElementById('drawerContent');

  function drawerHtml(w){
    const p = poetById(w.poetId);
    return `
      <div class="drawer-top">
        <span class="dt-label">作品解讀</span>
        <button class="drawer-close" id="drawerClose" aria-label="關閉">×</button>
      </div>
      <div class="drawer-hero">
        <div class="drawer-hero-kicker"><a href="#/poet/${p.id}" data-close-drawer>${esc(p.name)}</a> · ${esc(w.dynasty)} · ${esc(w.year)} · ${esc(w.stage)}</div>
        <h2 class="drawer-title" id="drawerTitle">${esc(w.title)}</h2>
        <div class="drawer-tags">
          <span class="tag cinnabar">${esc(w.form)}</span>
          <span class="tag jade">${esc(w.theme)}</span>
          <span class="tag gold">${esc(w.school)}</span>
          ${(w.seasons || []).map(s => `<span class="tag">${esc(s)}季</span>`).join('')}
        </div>
        ${tagLine(w)}
      </div>
      <div class="drawer-body">
        ${bank.some(q=>q[0]===w.id) && !location.hash.startsWith('#/quiz')?'<a data-close-drawer class="btn btn-primary" href="#/quiz/q'+bank.findIndex(q=>q[0]===w.id)+'">挑戰本篇情感題 →</a>':''}
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">1</div><h4>原文</h4><span class="hint">全文誦讀 · 淺金底為傳誦名句</span></div>
          <div class="d-poem">${renderOriginalLines(w)}</div>
        </section>
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">2</div><h4>釋義</h4><span class="hint">這首詩在說什麼</span></div>
          <div class="d-notes">${w.notes.map(n => `<div class="d-note"><div class="term">${esc(n[0])}</div><div class="desc">${linkify(n[1])}</div></div>`).join('')}</div>
          <p class="d-prose">${linkify(w.translation)}</p>
        </section>
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">3</div><h4>人物故事</h4><span class="hint">寫這首詩時，他在經歷什麼</span></div>
          <div class="d-story"><p class="d-prose">${linkify(w.story)}</p></div>
        </section>
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">4</div><h4>創作背景</h4><span class="hint">這一年，發生了什麼</span></div>
          <p class="d-prose">${linkify(w.background)}</p>
        </section>
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">5</div><h4>為什麼會有這首</h4><span class="hint">把人和時代串起來</span></div>
          <div class="d-why"><p class="d-prose">${linkify(w.why)}</p></div>
        </section>
        ${w.video ? `<section class="dsec">
          <div class="dsec-head"><div class="dsec-num">6</div><h4>延伸影片</h4></div>
          <a class="d-video" href="${esc(w.video)}" target="_blank" rel="noopener noreferrer">
            <div class="vi"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>
            <div><div class="vt">${esc(w.videoLabel||'相關講解影片')}</div><div class="vs">微信影片號 · 點選前往觀看</div></div>
            <span style="margin-left:auto;color:var(--ink-3)">↗</span>
          </a>
        </section>` : ''}
      </div>`;
  }

  /* ---------- 實體彈窗：詩詞出處卡 / 人物簡介卡 ---------- */
  function personById(id){ return PERSONS.find(p => p.id === id); }
  function personByName(name){ return PERSONS.find(p => p.name === name || (p.aliases||[]).indexOf(name) !== -1); }
  function poemsByPoet(name){
    return Object.keys(POEM_SOURCES).filter(k => {
      const e = POEM_SOURCES[k];
      return e.poet === name || (e.work && WORKS[e.work] && poetById(WORKS[e.work].poetId) && poetById(WORKS[e.work].poetId).name === name);
    });
  }

  function entityTop(label){
    return `<div class="drawer-top">
      <span class="dt-label">${label}</span>
      <button class="drawer-close" id="drawerClose" aria-label="關閉">×</button>
    </div>`;
  }

  function entityPoemHtml(key){
    const e = POEM_SOURCES[key];
    if(!e) return '';
    let title, meta, body, actions = '';
    if(e.work){
      const w = WORKS[e.work];
      title = w.title;
      meta = `${poetById(w.poetId).name} · ${w.dynasty} · ${w.year} · ${w.form}`;
      body = `<div class="ep-lines">${renderOriginalLines(w, '')}</div>`;
      actions = `<button class="ent-primary" data-work="${e.work}">查看完整解讀 →</button>`;
    } else {
      title = e.title;
      meta = `${e.poet} · ${e.dynasty} · ${e.year} · ${e.form}`;
      body = `<div class="ep-lines">${e.lines.map(l => `<div>${esc(l)}</div>`).join('')}</div>
        <div class="ep-source"><span class="ep-source-mark">出處</span>${linkify(e.source)}</div>`;
      const person = personByName(e.poet);
      if(person) actions += `<button class="ent-secondary" data-person="${esc(person.id)}">認識${esc(person.name)} →</button>`;
    }
    // 圖譜關聯：同一作者的其他詩句
    const poetName = e.poet || (WORKS[e.work] && poetById(WORKS[e.work].poetId) ? poetById(WORKS[e.work].poetId).name : '');
    const seen = new Set();
    const related = [];
    poemsByPoet(poetName).filter(k => k !== key).forEach(k => {
      const pe = POEM_SOURCES[k];
      const label = pe.work ? WORKS[pe.work].title : pe.title;
      if(seen.has(label)) return;
      seen.add(label);
      related.push({ key:k, label });
    });
    const relList = related.slice(0,5);
    const relHtml = relList.length ? `<section class="dsec">
      <div class="dsec-head"><div class="dsec-num">◇</div><h4>${esc(poetName)}的其他詩句</h4></div>
      <div class="ent-chips">${relList.map(r => `<button class="ent-chip" data-poem="${esc(r.key)}">${esc(r.label)}</button>`).join('')}</div>
    </section>` : '';
    return `${entityTop('詩詞出處')}
      <div class="drawer-hero">
        <div class="drawer-hero-kicker">詩文圖譜 · 出處</div>
        <h2 class="drawer-title" id="drawerTitle">${esc(title)}</h2>
        <div class="ep-meta">${esc(meta)}</div>
      </div>
      <div class="drawer-body">
        ${bank.some(q=>q[0]===w.id) && !location.hash.startsWith('#/quiz')?'<a data-close-drawer class="btn btn-primary" href="#/quiz/q'+bank.findIndex(q=>q[0]===w.id)+'">挑戰本篇情感題 →</a>':''}
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">1</div><h4>原文</h4></div>
          ${body}
        </section>
        <div class="ent-actions">${actions}</div>
        ${relHtml}
      </div>`;
  }

  function entityPersonHtml(id){
    const p = personById(id);
    if(!p) return '';
    const related = (p.related||[]).map(personById).filter(Boolean);
    const relHtml = related.length ? `<section class="dsec">
      <div class="dsec-head"><div class="dsec-num">◇</div><h4>相關人物</h4><span class="hint">點名字繼續跳轉</span></div>
      <div class="ent-chips">${related.map(r => `<button class="ent-chip" data-person="${esc(r.id)}">${esc(r.name)}</button>`).join('')}</div>
    </section>` : '';
    const hisWorks = Object.values(WORKS).filter(w => {
      const po = poetById(w.poetId);
      return po && (po.name === p.name || (p.aliases||[]).indexOf(po.name) !== -1);
    });
    const workHtml = hisWorks.length ? `<section class="dsec">
      <div class="dsec-head"><div class="dsec-num">2</div><h4>相關作品</h4></div>
      <div class="ent-chips">${hisWorks.map(w => `<button class="ent-chip" data-work="${w.id}">${esc(w.title)}</button>`).join('')}</div>
    </section>` : '';
    const enter = p.poetId ? `<a class="ent-primary" href="#/poet/${p.poetId}" data-close-drawer>進入${esc(p.name)}的生平時間線 →</a>` : '';
    return `${entityTop('人物簡介')}
      <div class="drawer-hero">
        <div class="drawer-hero-kicker">人物圖譜 · ${esc(p.dynasty)}</div>
        <h2 class="drawer-title" id="drawerTitle">${esc(p.name)}</h2>
        <div class="ep-meta">${esc(p.role)}</div>
      </div>
      <div class="drawer-body">
        ${bank.some(q=>q[0]===w.id) && !location.hash.startsWith('#/quiz')?'<a data-close-drawer class="btn btn-primary" href="#/quiz/q'+bank.findIndex(q=>q[0]===w.id)+'">挑戰本篇情感題 →</a>':''}
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">1</div><h4>簡介</h4></div>
          <p class="d-prose">${linkify(p.bio)}</p>
          ${enter ? `<div class="ent-actions">${enter}</div>` : `<div class="ep-note">此人在本站暫無獨立生平線。</div>`}
        </section>
        ${workHtml}
        ${relHtml}
      </div>`;
  }

  function openEntity(type, id){
    const html = type === 'poem' ? entityPoemHtml(id) : entityPersonHtml(id);
    if(!html) return;
    drawerContent.innerHTML = html;
    drawer.classList.add('open');
    overlay.classList.add('show');
    drawer.setAttribute('aria-hidden','false');
    overlay.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    drawer.scrollTop = 0;
    const closeBtn = document.getElementById('drawerClose');
    if(closeBtn) closeBtn.focus();
  }

  function openWork(id){
    const w = WORKS[id];
    if(!w) return;
    drawerContent.innerHTML = drawerHtml(w);
    drawer.classList.add('open');
    overlay.classList.add('show');
    drawer.setAttribute('aria-hidden','false');
    overlay.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    drawer.scrollTop = 0;
    const closeBtn = document.getElementById('drawerClose');
    if(closeBtn) closeBtn.focus();
  }
  function closeDrawer(){
    drawer.classList.remove('open');
    overlay.classList.remove('show');
    drawer.setAttribute('aria-hidden','true');
    overlay.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  overlay.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', e => {
    if(e.target.closest('#drawerClose')) { closeDrawer(); return; }
    if(e.target.closest('[data-close-drawer]')) closeDrawer();
  });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeDrawer(); });
  document.addEventListener('click', e => {
    const poem = e.target.closest('[data-poem]');
    if(poem){ e.preventDefault(); openEntity('poem', poem.getAttribute('data-poem')); return; }
    const person = e.target.closest('[data-person]');
    if(person){ e.preventDefault(); openEntity('person', person.getAttribute('data-person')); return; }
    const trigger = e.target.closest('[data-work]');
    if(trigger){ e.preventDefault(); openWork(trigger.getAttribute('data-work')); }
  });

  /* ---------- 路由 ---------- */
  NAV.splice(1,0,{id:'study',label:'國中選讀'},{id:'quiz',label:'會考情感題'});
  const bank=[
['zaofabaidi','動作與速度','千里江陵一日還。／輕舟已過萬重山。','若要讀出詩人的暢快，朗讀時最值得強調哪一組詞？','千里、萬重山|一日、已過|江陵、白帝|猿聲、兩岸',1,'路遠山多，單看距離還無法判斷心情。|那麼遠的路，一天就到。「已」讓人感覺還沒回過神，船已飛快穿過群山。|兩個地名交代行程，沒有說明心情。|兩岸的聲音提供背景，速度感來自船已越過群山。'],
['songyuaner','言外之意','勸君更盡一杯酒，西出陽關無故人。','朋友已經喝過酒，詩人為何還要再勸一杯？','慶賀友人即將衣錦還鄉|希望友人留下欣賞雨景|擔心自己從此無人陪伴|不捨友人遠行，掛念他日後孤單',3,'「西出」說的是遠行，沒有歸鄉的消息。|雨景出現在開頭，勸酒的原因在下一句。|「無故人」是替遠行的朋友設想。|「更」讓道別多延長一刻，「無故人」點出對朋友的牽掛。'],
['tianjingsha_qiusi','景物對照','小橋流水人家，古道西風瘦馬。夕陽西下，斷腸人在天涯。','「人家」放在這一連串景物中，有何作用？','以有人安居的畫面反襯遊子的孤單|暗示遊子已走到自家門前|表達遊子嫌棄村落過於冷清|說明遊子留戀旅途的自由',0,'眼前有人家可歸，自己卻還在天涯，對照讓思鄉更深。|「天涯」顯示他仍在遠方。|「斷腸」寫旅人的愁，沒有批評村落。|「瘦馬」和「斷腸」呈現疲憊與愁苦。'],
['yeyujibei','想像與現實','君問歸期未有期，巴山夜雨漲秋池。何當共剪西窗燭，卻話巴山夜雨時。','第二次提到「巴山夜雨」，與第一次有何不同？','由害怕雨勢轉為欣賞風景|由回憶家鄉轉為擔心趕路|設想重聚後，回頭談起此刻的雨夜|表示兩人已團聚，正聽著同一場雨',2,'沒有害怕雨勢的描述。|開頭的夜雨就在眼前，並非回憶。|「何當」是何時才能。詩人盼望日後能一起談起今天的孤單。|「未有期」表示歸期未定，團圓仍是想像。'],
['chunwang','情景交融','感時花濺淚，恨別鳥驚心。烽火連三月，家書抵萬金。','同學說「花鳥代表春天的喜悅」。哪一個回應最能修正他的判讀？','花鳥象徵戰爭已結束，作者喜極而泣|家書值錢，作者憂心日後生活費用|戰火與離別讓花鳥也觸動憂傷和思念|鳥聲打斷賞花的興致，作者感到煩躁',2,'「烽火連三月」指出戰事延續。|「抵萬金」強調音訊難得。|「感時」對應戰亂，「恨別」對應家人分離，兩種心情同時出現。|忽略了「恨別」明說的離愁。'],
['jichengtiansi','語氣與自況','月色入戶，欣然起行。……何夜無月？何處無竹柏？但少閒人如吾兩人者耳。','蘇軾被貶黃州時，與友人夜遊。末句如何回應開頭的「欣然」？','以閒人自嘲，也珍惜有同伴懂得賞月|埋怨朋友深夜來訪，耽誤休息|感嘆只有黃州才有這樣的月色|自責整日遊玩，荒廢了公務',0,'「閒」可帶出被閒置的自嘲，「吾兩人」又流露與知己共享月色的欣喜。|作者主動出門找朋友。|兩句反問說明月色與竹柏並不難得。|文中沒有後悔，開頭反而寫「欣然」。'],
['xiaoshitanji','情感轉折','似與遊者相樂。……寂寥無人，悽神寒骨，悄愴幽邃。以其境過清，不可久居。','同一座小潭，為什麼作者後來不想久留？','魚兒游走，讓他失去觀察的興致|遊人漸多，破壞原本的幽靜|潭水太冷，使他無法繼續游泳|看魚的樂趣漸退，四周幽靜反引出淒涼',3,'「過清」說的是環境過於清幽。|「寂寥無人」與人多相反。|作者坐在潭邊，「寒骨」寫內心感受。|從「樂」到「悽」，景物帶來的感受由有趣轉為孤寂。'],
['loushiming','借物言志','斯是陋室，惟吾德馨。……孔子云：何陋之有？','把「何陋之有」改成「屋子雖小，我也只好忍耐」，會少了什麼？','對屋舍破舊的無奈|以品德自許、安於簡樸的自信|希望受人接濟的期待|對鄰居生活的羨慕',1,'無奈是改寫後才出現的。|反問等於說「哪裡簡陋呢」，呼應開頭的德馨，肯定自己的生活。|並未求助。|沒有拿自己的物質條件與鄰居相比。'],
['wenguanjun','跨篇比較','甲　感時花濺淚，恨別鳥驚心。〈春望〉／乙　初聞涕淚滿衣裳。卻看妻子愁何在，漫卷詩書喜欲狂。〈聞官軍收河南河北〉','杜甫在兩首詩中都流淚。哪一項最能解釋兩次落淚的差異？','甲因離亂而悲，乙因收復失地而喜|甲乙都因久別親人而悲|甲因見花而喜，乙因遺失書卷而悲|甲乙都因戰後歸鄉而喜',0,'「恨別」寫分離的痛，「喜欲狂」說明第二次流的是喜淚。|乙的「愁何在」表示愁緒消散。|「漫卷」是隨手捲起，沒有丟書。|甲仍在經歷戰亂。'],
['shuidiaogetou','由問到願','不應有恨，何事長向別時圓？……人有悲歡離合，月有陰晴圓缺，此事古難全。但願人長久，千里共嬋娟。','作者先問月亮，後來又藉月表達祝願，心情如何改變？','由期待相聚轉為拒絕往來|由賞月的欣喜轉為憤恨難平|由感嘆離別轉為理解缺憾、祝願平安|由擔心親人轉為確知歸期',2,'「共」保留了彼此的牽繫。|結尾的祝願使怨意緩和。|「古難全」接受相聚不易，「但願」把思念化為祝福。|祝願並不等於有了確切消息。'],
['yinjiu','因果推論','結廬在人境，而無車馬喧。問君何能爾？心遠地自偏。','若住處附近依然有人車往來，詩人的說法還能成立嗎？','不能，因為必須住在荒山才能安靜|能，因為內心遠離世俗紛擾，自能感到安適|不能，因為詩人正渴望車馬迎接|能，因為詩人要求他人不得通行',1,'「在人境」明說住在人群中。|「心遠」是原因，「地自偏」是感受，寧靜來自心境。|「無車馬喧」是詩人滿意的狀態。|原文寫內心的選擇，沒有管制交通。'],
['yueyanglouji','觀點辨析','不以物喜，不以己悲。……居廟堂之高則憂其民，處江湖之遠則憂其君。','某生認為「古仁人沒有喜怒哀樂」。哪一項最能指出他的誤讀？','古仁人只在仕途順利時才關心百姓|古仁人不在朝廷時就能放下所有責任|古仁人的悲喜完全取決於眼前天氣|古仁人能超越個人得失，依然心繫天下',3,'身在朝廷與遠離朝廷都會憂心。|「處江湖之遠則憂其君」正好相反。|「不以物喜」表明不任由外物左右心情。|「不以」限制的是悲喜的原因，兩個「憂」則點出仍有公共關懷。']
  ];
  const grades=['七年級','八年級','九年級'],focus=['找出關鍵字，說明人物的心情。','從景物、語氣與前後文讀出轉折。','比較不同觀點，用原文檢驗推論。'];
  const byline=i=>{const w=WORKS[bank[i][0]];return esc(poetById(w.poetId).name+'〈'+w.title+'〉')};
  const indices=bank.map((_,i)=>i);
  function reading(i){
    const w=WORKS[bank[i][0]];
    return '<a href="#/poet/'+w.poetId+'">讀生平</a><button data-work="'+w.id+'">看全文</button>'+(i===8?'<button data-work="chunwang">對讀〈春望〉</button>':'');
  }
  function study(){
    return `<section class="wrap tw"><div class="eyebrow">臺灣國中　／　國語文第四學習階段</div><h1>國中選讀</h1>
    <p>先讀作者在作品寫成時的處境，再圈出能證明心情的字詞。若兩者看似矛盾，回到上下文找原因。</p>
    <details><summary>108 課綱對照與選篇說明</summary><p>5-IV-2　理解句段與主旨，指出作者的目的和觀點。練習時先找證據，再用自己的話解釋。</p><p>5-IV-3　理解內容、形式與寫作特色。留意反問、對比、借景抒情如何傳達心情。</p><p>依教育部《十二年國民基本教育課程綱要・語文領域－國語文》規劃。年級為本站教學建議，各校進度與教材版本可能不同。作品庫沿用來源分類。</p></details>
    ${grades.map((g,j)=>`<div class="twhead"><h2>${g}</h2><a href="#/quiz/g${j}">練習本組 4 題 →</a></div><p>${focus[j]}</p><div class="twgrid">${indices.slice(j*4,j*4+4).map(i=>`<article><small>0${i%4+1}　／　${bank[i][1]}</small><h3>${byline(i)}</h3><p>${bank[i][3]}</p><div class="twlinks">${reading(i)}<a href="#/quiz/q${i}">試答 →</a></div></article>`).join('')}</div>`).join('')}</section>`
  }
  function quiz(mode){
    let queue=indices.slice(),pos=0,answers=[];
    if(/^g[012]$/.test(mode))queue=queue.filter(i=>Math.floor(i/4)==mode[1]);
    if(/^q([0-9]|1[01])$/.test(mode))queue=[Number(mode.slice(1))];
    function draw(){
      const i=queue[pos], [id,skill,lines,question,opts,right,why]=bank[i];
      app.innerHTML=`<section class="wrap tw exam"><div class="eyebrow">會考情感題　／　原創模擬・非歷屆試題</div>
      <div class="twhead"><b>第 ${pos+1} / ${queue.length} 題　·　${skill}</b><a href="#/study">國中選讀</a></div><progress value="${pos}" max="${queue.length}"></progress>
      <blockquote>${lines.split('／').join('<br>')}<cite>${i===8?'杜甫・兩詩對讀':byline(i)}</cite></blockquote>
      <h2 tabindex="-1">${question}</h2><div class="choices">${opts.split('|').map((o,n)=>`<button><b>${'ABCD'[n]}</b>${o}</button>`).join('')}</div>
      <div id="result" aria-live="polite"></div></section>`;
      const buttons=app.querySelectorAll('.choices button'),box=app.querySelector('#result');
      buttons.forEach((el,n)=>el.onclick=()=>{
        if(answers.length>pos)return;
        answers.push(n);
        buttons.forEach((b,k)=>{b.disabled=true;if(k===right)b.className='yes';else if(k===n)b.className='no'});
        app.querySelector('progress').value=pos+1;
        box.innerHTML=`<article><h3 tabindex="-1">${n===right?'答對了':'再看看原文'}　·　正解 ${'ABCD'[right]}</h3><p>${why.split('|')[right]}</p>
        ${n!==right?'<p>你選了 '+ 'ABCD'[n]+'。'+why.split('|')[n]+'</p>':''}
        <details><summary>逐項解析</summary>${why.split('|').map((w,k)=>'<p>'+ 'ABCD'[k]+'　'+w+'</p>').join('')}</details>
        <div class="twlinks">${reading(i)}<button class="btn btn-primary" id="advance">${pos+1===queue.length?'查看成績':'下一題 →'}</button></div></article>`;
        box.querySelector('h3').focus({preventScroll:true});box.scrollIntoView({block:'nearest'});
        box.querySelector('#advance').onclick=()=>{pos++;if(pos===queue.length)finish();else draw();window.scrollTo(0,0)};
      });
    }
    function finish(){
      const wrong=queue.filter((i,j)=>answers[j]!==bank[i][5]);
      app.innerHTML=`<section class="wrap tw exam"><div class="eyebrow">本次練習　／　答對題數</div><h1>${queue.length-wrong.length} / ${queue.length} 題</h1>
      <p>${wrong.length?'建議複習「'+wrong.map(i=>bank[i][1]).join('、')+'」。':'全部答對！試著不看選項，用一句原文說明你的判斷。'}</p>
      <div class="twlinks">${wrong.length?'<button id="retry" class="btn btn-primary">錯題重練</button>':''}<button id="again">再練一次</button><a href="#/study">回選讀</a>${mode?'<a href="#/quiz">完整 12 題</a>':''}</div>
      ${queue.map((i,j)=>`<details><summary>${answers[j]===bank[i][5]?'✓':'✗'}　${byline(i)}　作答 ${'ABCD'[answers[j]]} ／ 正解 ${'ABCD'[bank[i][5]]}</summary><p>${bank[i][2]}</p><p>${bank[i][3]}</p><p>${bank[i][4].split('|')[bank[i][5]]}。 ${bank[i][6].split('|')[bank[i][5]]}</p></details>`).join('')}</section>`;
      if(wrong.length)app.querySelector('#retry').onclick=()=>{queue=wrong;answers=[];pos=0;draw();window.scrollTo(0,0)};
      app.querySelector('#again').onclick=()=>{quiz(mode);window.scrollTo(0,0)};
    }
    draw();
  }
  function router(){
    const hash = location.hash.replace(/^#\/?/, '');
    const parts = hash.split('/');
    const route = parts[0] || 'home';
    switch(route){
      case 'study': app.innerHTML=study(); break;
      case 'quiz': quiz(parts[1]); break;
      case 'home': app.innerHTML = viewHome(); break;
      case 'poets': viewPoets(); break;
      case 'poet': app.innerHTML = viewPoet(parts[1]); break;
      case 'eras': app.innerHTML = viewEras(); break;
      case 'works': viewWorks(); break;
      case 'work': app.innerHTML = viewWork(parts[1]); break;
      case 'about': app.innerHTML = viewAbout(); break;
      default: app.innerHTML = viewNotFound();
    }
    updateNav(route);
    window.scrollTo({top:0, behavior:'instant'});
  }

  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  window.addEventListener('hashchange', router);
  renderNav();
  router();
})();
