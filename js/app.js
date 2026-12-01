/**
 * 历史档案馆 · 渲染引擎 v6
 *
 * 数据源: window.DB (data.js)
 * 视图: home | wars | people | tech | topics | timeline | techtree | entity(id)
 * 实体类型: war | person | tech | topic | dynasty
 */
const App = {
  db: {},

  init() {
    this.db = typeof DB !== 'undefined' ? DB : {};
    this.buildIndex();
    this.bindNav();
    this.applyTheme(localStorage.getItem('hist-theme') || 'dark');
    // 标题连点5次彩蛋
    let clickC = 0;
    document.querySelector('.brand')?.addEventListener('click', () => {
      clickC++;
      if (clickC >= 5) {
        clickC = 0;
        this.easterEgg('elsa');
      }
    });
    // 点击页面消除所有彩蛋
    document.addEventListener('click', (e) => {
      if (e.target.closest('.eg-card, .eg-btn, #searchBox')) return;
      this._clearAllEggs();
    });
    this.show('home');
    document.getElementById('loader')?.classList.add('hidden');
  },

  applyTheme(t) {
    const el = document.body;
    el.className = '';
    if (t !== 'dark') el.classList.add('theme-' + t);
    localStorage.setItem('hist-theme', t);
    const labels = {dark:'🎨 暗金', russian:'🎨 蓝白', china:'🎨 红金', frozen:'🎨 冰雪'};
    document.getElementById('themeBtn').textContent = labels[t] || '🎨';
  },

  /* ===== 关系索引 ===== */
  idx: {},
  buildIndex() {
    this.idx = {};
    Object.values(this.db).forEach(e => {
      this.idx[e.id] = { type: e.type, rels: [] };
      const rels = e.relations || {};
      Object.values(rels).forEach(ids => {
        if (Array.isArray(ids)) ids.forEach(id => {
          if (this.db[id]) this.idx[e.id].rels.push(id);
        });
      });
    });
    Object.entries(this.idx).forEach(([id, info]) => {
      info.rels.forEach(rid => {
        if (!this.idx[rid] || this.idx[rid].rels.includes(id)) return;
        this.idx[rid].rels.push(id);
      });
    });
  },

  getRel(id) {
    const info = this.idx[id];
    return info ? info.rels.map(rid => this.db[rid]).filter(Boolean).slice(0, 15) : [];
  },

  /* ===== 导航 ===== */
  bindNav() {
    document.querySelectorAll('#nav a').forEach(a => {
      a.addEventListener('click', () => {
        document.querySelectorAll('#nav a').forEach(x => x.classList.remove('active'));
        a.classList.add('active');
        this.show(a.dataset.view);
      });
    });
  },

  toggleTheme() {
    const themes = ['dark', 'russian', 'china', 'frozen'];
    const cur = localStorage.getItem('hist-theme') || 'dark';
    const next = themes[(themes.indexOf(cur) + 1) % themes.length];
    this.applyTheme(next);
  },

  // ===== 彩蛋系统 =====
  _eg: [
    { id:'elsa', name:'艾莎', line:'Let it go~ 让历史的冰雪也绽放光芒！' },
    { id:'anna', name:'安娜', line:'有些人值得我融化冰封的心～' },
    { id:'mulan', name:'花木兰', line:'守护历史，就是守护我们的家！' },
    { id:'po', name:'阿宝', line:'历史不是故事，是… 是汤里的秘方！' },
    { id:'mickey', name:'米奇', line:'嗷嚯嚯！翻开历史的每一页都有魔法哦！' },
    { id:'simba', name:'辛巴', line:'历史告诉我们的，就是我们是誰。' },
    { id:'ariel', name:'爱丽儿', line:'我收集的每一件文物，背后都有一个故事。' },
    { id:'belle', name:'贝儿', line:'在过去的世界里，我发现了一个全新的世界。' },
    { id:'judy', name:'朱迪', line:'让历史变得更美好，从了解它开始！' },
    { id:'baymax', name:'大白', line:'我检测到你对历史的兴趣值为 100%，建议继续探索。' },
    { id:'moana', name:'莫阿娜', line:'海洋在召唤，历史也在呼唤你去探索！' },
  ],
  _egTimer: null,

  // 画角色头像 Canvas
  _drawEggAvatar(id) {
    const c = document.createElement('canvas');
    c.width = 100; c.height = 100;
    const ctx = c.getContext('2d');
    const cx = 50, cy = 50, r = 44;
    // 背景圆
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#1a2a48'; ctx.fill();
    ctx.strokeStyle = 'rgba(127,200,232,.3)'; ctx.lineWidth = 2; ctx.stroke();

    function face(skin) {
      ctx.beginPath(); ctx.arc(cx, cy + 4, 28, 0, Math.PI * 2); ctx.fillStyle = skin; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy + 6, 28, Math.PI, 0); ctx.fillStyle = skin; ctx.fill();
    }
    function eyes() {
      ctx.fillStyle = '#1a1a2a';
      ctx.beginPath(); ctx.arc(cx - 10, cy - 4, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 10, cy - 4, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    function mouth(w) {
      ctx.beginPath(); ctx.arc(cx, cy + 10, w || 6, 0, Math.PI); ctx.strokeStyle = '#8a4a3a'; ctx.lineWidth = 2; ctx.stroke();
    }

    switch (id) {
      case 'elsa': {
        // 冰蓝发 + 辫子
        ctx.fillStyle = '#b0d8e8';
        ctx.beginPath(); ctx.arc(cx, cy - 12, 30, Math.PI, 0); ctx.fill();
        // 辫子
        ctx.fillStyle = '#8ac0d8';
        ctx.beginPath(); ctx.ellipse(cx + 28, cy + 10, 10, 22, 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx - 28, cy + 10, 10, 22, -0.5, 0, Math.PI * 2); ctx.fill();
        face('#d8e8f0'); eyes();
        // 蓝眼
        ctx.fillStyle = '#4a8ab8';
        ctx.beginPath(); ctx.arc(cx - 10, cy - 4, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 10, cy - 4, 2, 0, Math.PI * 2); ctx.fill();
        mouth(5);
        // 冰晶
        ctx.fillStyle = 'rgba(180,220,240,.5)';
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3 + Date.now() * 0.001;
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 38, cy + Math.sin(a) * 38 + 4, 3, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }
      case 'anna': {
        // 棕发
        ctx.fillStyle = '#8a5a3a';
        ctx.beginPath(); ctx.arc(cx, cy - 14, 30, Math.PI, 0); ctx.fill();
        // 双辫子
        ctx.fillStyle = '#a07050';
        ctx.beginPath(); ctx.ellipse(cx - 24, cy + 2, 8, 18, -0.3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 24, cy + 2, 8, 18, 0.3, 0, Math.PI * 2); ctx.fill();
        face('#e8d0c0'); eyes(); mouth(6);
        break;
      }
      case 'mulan': {
        // 黑发 + 发髻
        ctx.fillStyle = '#1a1a2a';
        ctx.beginPath(); ctx.arc(cx, cy - 14, 30, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 8, cy - 32, 10, 0, Math.PI * 2); ctx.fill();
        face('#e8c8a0'); eyes();
        // 红色发带
        ctx.strokeStyle = '#c03030'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy - 12, 26, Math.PI + 0.2, -0.2); ctx.stroke();
        mouth(5);
        // 红色战袍
        ctx.fillStyle = '#c03030';
        ctx.beginPath(); ctx.moveTo(cx - 20, cy + 32); ctx.lineTo(cx, cy + 18); ctx.lineTo(cx + 20, cy + 32); ctx.fill();
        break;
      }
      case 'po': {
        // 熊猫黑白脸
        ctx.fillStyle = '#2a2a2a';
        ctx.beginPath(); ctx.arc(cx, cy - 8, 34, Math.PI, 0); ctx.fill();
        face('#e8d8b0');
        ctx.fillStyle = '#2a2a2a';
        ctx.beginPath(); ctx.arc(cx - 14, cy - 10, 10, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 14, cy - 10, 10, 0, Math.PI * 2); ctx.fill();
        eyes();
        ctx.fillStyle = '#e8d8b0';
        ctx.beginPath(); ctx.arc(cx - 14, cy - 8, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 14, cy - 8, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1a1a2a';
        ctx.beginPath(); ctx.arc(cx - 14, cy - 8, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 14, cy - 8, 3, 0, Math.PI * 2); ctx.fill();
        mouth(8);
        break;
      }
      case 'mickey': {
        // 大耳朵
        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath(); ctx.arc(cx - 30, cy - 28, 18, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 30, cy - 28, 18, 0, Math.PI * 2); ctx.fill();
        face('#e8c8a0');
        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath(); ctx.arc(cx, cy + 8, 30, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx, cy + 38, 14, 6, 0, 0, Math.PI * 2); ctx.fill(); // 下巴
        eyes();
        ctx.beginPath(); ctx.arc(cx - 8, cy + 4, 4, 0, Math.PI); ctx.strokeStyle = '#c03030'; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.arc(cx + 8, cy + 4, 4, 0, Math.PI); ctx.stroke();
        mouth(6);
        break;
      }
      case 'simba': {
        // 金色鬃毛 + 狮子脸
        ctx.fillStyle = '#d4a030';
        ctx.beginPath(); ctx.arc(cx, cy - 2, 40, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e8c850';
        ctx.beginPath(); ctx.arc(cx, cy - 2, 32, 0, Math.PI * 2); ctx.fill();
        face('#e8c850');
        ctx.fillStyle = '#f0e0a0';
        ctx.beginPath(); ctx.arc(cx, cy - 6, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1a1a2a';
        ctx.beginPath(); ctx.arc(cx - 10, cy - 8, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 10, cy - 8, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#8a4a3a';
        ctx.beginPath(); ctx.arc(cx, cy + 4, 6, 0, Math.PI); ctx.fill();
        break;
      }
      case 'ariel': {
        // 红发 + 贝壳
        ctx.fillStyle = '#c03030';
        ctx.beginPath(); ctx.arc(cx, cy - 16, 32, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#e04040';
        for (let i = 0; i < 5; i++) {
          ctx.beginPath(); ctx.ellipse(cx - 24 + i * 12, cy + 2 + i % 2 * 8, 6, 16, 0.3, 0, Math.PI * 2); ctx.fill();
        }
        face('#e8d0c0'); eyes(); mouth(5);
        // 绿色贝壳
        ctx.fillStyle = '#50b0a0';
        ctx.beginPath(); ctx.arc(cx - 6, cy + 28, 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 6, cy + 28, 6, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'belle': {
        // 棕发 + 蝴蝶结
        ctx.fillStyle = '#6a3a2a';
        ctx.beginPath(); ctx.arc(cx, cy - 16, 32, Math.PI, 0); ctx.fill();
        face('#e8d0b8'); eyes(); mouth(5);
        // 黄蝴蝶结
        ctx.fillStyle = '#e8c040';
        ctx.beginPath(); ctx.moveTo(cx + 34, cy - 20); ctx.lineTo(cx + 26, cy - 26); ctx.lineTo(cx + 26, cy - 14); ctx.fill();
        // 蓝裙子
        ctx.fillStyle = '#4060b0';
        ctx.beginPath(); ctx.moveTo(cx - 22, cy + 32); ctx.lineTo(cx, cy + 18); ctx.lineTo(cx + 22, cy + 32); ctx.fill();
        break;
      }
      case 'judy': {
        // 灰兔脸 + 长耳朵
        ctx.fillStyle = '#b8a898';
        ctx.beginPath(); ctx.ellipse(cx - 14, cy - 40, 6, 18, -0.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 14, cy - 40, 6, 18, 0.2, 0, Math.PI * 2); ctx.fill();
        face('#c8b8a8'); eyes();
        ctx.fillStyle = '#e8d8c8';
        ctx.beginPath(); ctx.ellipse(cx - 14, cy - 40, 3, 12, -0.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 14, cy - 40, 3, 12, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f0e0d0';
        ctx.beginPath(); ctx.ellipse(cx, cy + 6, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
        mouth(4);
        // 鼻子
        ctx.fillStyle = '#e09080';
        ctx.beginPath(); ctx.arc(cx, cy - 2, 4, 0, Math.PI); ctx.fill();
        break;
      }
      case 'baymax': {
        // 白色圆胖子
        ctx.fillStyle = '#f0f0f0';
        ctx.beginPath(); ctx.arc(cx, cy + 10, 36, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e0e0e0';
        ctx.beginPath(); ctx.arc(cx, cy + 10, 36, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#2a2a2a';
        ctx.beginPath(); ctx.arc(cx - 10, cy, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 10, cy, 3, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4a4a4a'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(cx, cy + 12, 6, 0, Math.PI); ctx.stroke();
        // 红色护理标志
        ctx.fillStyle = '#c03030';
        ctx.beginPath(); ctx.moveTo(cx, cy + 30); ctx.lineTo(cx + 4, cy + 24); ctx.lineTo(cx + 8, cy + 30); ctx.lineTo(cx + 4, cy + 36); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx - 8, cy + 24); ctx.lineTo(cx, cy + 20); ctx.lineTo(cx + 8, cy + 24); ctx.lineTo(cx, cy + 28); ctx.fill();
        break;
      }
      case 'moana': {
        // 黑卷发 + 卷花环
        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath(); ctx.arc(cx, cy - 16, 32, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#2a2a1a';
        ctx.beginPath(); ctx.arc(cx - 18, cy - 30, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 20, cy - 30, 12, 0, Math.PI * 2); ctx.fill();
        face('#c8a070'); eyes();
        ctx.fillStyle = '#2a2a1a';
        ctx.beginPath(); ctx.arc(cx - 10, cy - 4, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 10, cy - 4, 2, 0, Math.PI * 2); ctx.fill();
        mouth(6);
        // 花环
        ctx.fillStyle = '#e07050';
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 32, cy + 8 + Math.sin(a) * 4, 4, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }
    }
    return c.toDataURL();
  },

  easterEgg(id) {
    document.getElementById('egBtn').classList.remove('pop');
    void document.getElementById('egBtn').offsetWidth;
    document.getElementById('egBtn').classList.add('pop');
    setTimeout(() => document.getElementById('egBtn').classList.remove('pop'), 500);
    const list = this._eg;
    const eg = id ? list.find(e => e.id === id) || list[Math.floor(Math.random() * list.length)] : list[Math.floor(Math.random() * list.length)];
    const left = Math.random() > 0.5 ? Math.random() * 30 + 5 : window.innerWidth - 220;
    const top = Math.random() * 40 + 25;
    const card = document.createElement('div');
    card.className = 'eg-card';
    card.style.left = left + 'px';
    card.style.top = top + '%';
    const dataUrl = this._drawEggAvatar(eg.id);
    card.innerHTML = '<div class="eg-avatar"><img src="' + dataUrl + '" alt="' + eg.name + '"></div><div class="eg-bubble"><div class="eg-bubble-inner">' + eg.line + '</div></div><div class="eg-name">— ' + eg.name + '</div>';
    document.body.appendChild(card);
    if (document.body.classList.contains('theme-frozen')) {
      for (let i = 0; i < 12; i++) {
        const flake = document.createElement('div');
        flake.textContent = '❄';
        flake.style.cssText = 'position:fixed;pointer-events:none;z-index:10002;font-size:' + (Math.random() * 10 + 8) + 'px;opacity:.6;left:' + (left + Math.random() * 120 - 20) + 'px;top:' + (top + Math.random() * 140 - 20) + '%;animation:egFloat ' + (Math.random() * 2 + 1) + 's ease-in-out infinite;animation-delay:' + (Math.random() * 2) + 's';
        document.body.appendChild(flake);
        setTimeout(() => flake.remove(), 3000);
      }
    }
    clearTimeout(this._egTimer);
    // 标记本张卡片的定时器，互不干扰
    const timerId = setTimeout(() => {
      if (card.parentNode) {
        card.style.transition = 'opacity .4s, transform .4s';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8) translateY(20px)';
        setTimeout(() => { if (card.parentNode) card.remove(); }, 500);
      }
    }, 4000);
    // 卡片上存timerId，点页面任一位置也清除所有彩蛋
    card.dataset.timer = timerId;
  },

  // 点击页面清除彩蛋
  _clearAllEggs() {
    document.querySelectorAll('.eg-card').forEach(c => {
      c.style.transition = 'opacity .3s, transform .3s';
      c.style.opacity = '0';
      c.style.transform = 'scale(0.5)';
      setTimeout(() => { if (c.parentNode) c.remove(); }, 400);
    });
  },

  search(q) {
    // 彩蛋暗号检测——匹配就弹出对应角色
    const egMap = { 'let it go':'elsa', 'elsa':'elsa', 'elena':'elsa', '爱莎':'elsa', '艾莎':'elsa', '安娜':'anna', 'anna':'anna', '木兰':'mulan', 'mulan':'mulan', '花木兰':'mulan', 'po':'po', '功夫熊猫':'po', '阿宝':'po', 'mickey':'mickey', '米奇':'mickey', '辛巴':'simba', 'simba':'simba', '狮子王':'simba', 'ariel':'ariel', '爱丽儿':'ariel', '小美人鱼':'ariel', '贝儿':'belle', 'belle':'belle', '美女与野兽':'belle', '朱迪':'judy', 'judy':'judy', 'zootopia':'judy', '疯狂动物城':'judy', '大白':'baymax', 'baymax':'baymax', '超能陆战队':'baymax', 'moana':'moana', '莫阿娜':'moana', '海洋奇缘':'moana' };
    const qMatch = (q || '').toLowerCase().trim();
    if (egMap[qMatch]) {
      this.easterEgg(egMap[qMatch]);
      const hint = document.createElement('div');
      hint.className = 'eg-hint';
      hint.textContent = '✨ 彩蛋触发！';
      document.body.appendChild(hint);
      setTimeout(() => hint.remove(), 2500);
      document.getElementById('searchBox').value = '';
      return;
    }
    clearTimeout(this._searchTimer);
    if (!q || q.length < 1) { document.getElementById('searchResults')?.remove(); return; }
    this._searchTimer = setTimeout(() => {
      const ql = q.toLowerCase();
      const results = Object.values(this.db).filter(e =>
        e.name.toLowerCase().includes(ql) ||
        (e.nameEn || '').toLowerCase().includes(ql) ||
        (e.summary || '').toLowerCase().includes(ql)
      ).slice(0, 12);
      let old = document.getElementById('searchResults');
      if (old) old.remove();
      if (!results.length) return;
      let div = document.createElement('div');
      div.id = 'searchResults';
      div.className = 'sr-panel';
      div.innerHTML = results.map(r => `<div class="sr-item" onclick="App.show('entity','${r.id}')">${r.type === 'war' ? '⚔' : r.type === 'person' ? '🧑' : r.type === 'tech' ? '🔧' : '📋'}<span class="sr-name">${r.name}</span><span class="sr-type">${r.type}</span></div>`).join('');
      document.getElementById('navExtras')?.after(div);
    }, 200);
  },

  show(view, id) {
    const el = document.getElementById('main');
    el.style.opacity = '0';
    setTimeout(() => {
      if (view === 'home') this.home(el);
      else if (view === 'wars') this.list(el, 'war', '⚔ 战役库');
      else if (view === 'people') this.list(el, 'person', '🧑 人物');
      else if (view === 'tech') this.list(el, 'tech', '🔧 技术装备');
      else if (view === 'topics') this.list(el, 'topic', '📋 专题');
      else if (view === 'timeline') this.timelineGlobal(el);
      else if (view === 'techtree') this.techTree(el);
      else if (view === 'entity' && id) this.entity(el, id);
      el.style.opacity = '1';
      el.style.transition = 'opacity .25s';
      window.scrollTo({ top: 0 });
    }, 100);
  },

  /* ===== 首页 ===== */
  home(el) {
    const wars = Object.values(this.db).filter(e => e.type === 'war');
    const people = Object.values(this.db).filter(e => e.type === 'person');
    const techs = Object.values(this.db).filter(e => e.type === 'tech');
    const topics = Object.values(this.db).filter(e => e.type === 'topic');
    const featured = this.db['stalingrad'];
    const ming = this.db['ming'];

    let h = `<section class="hero">
      <h1>历史档案馆</h1>
      <div class="hs">ARCHIVE OF HISTORY</div>
      <p class="hd">不只记录发生了什么，更追问为什么。</p>
    </section>`;

    // 入口按钮——精简，不重复
    h += `<div class="cat-nav">
      <span class="cat-btn" onclick="App.show('wars')">⚔ 战役 (${wars.length})</span>
      <span class="cat-btn" onclick="App.show('people')">🧑 人物 (${people.length})</span>
      <span class="cat-btn" onclick="App.show('tech')">🔧 技术 (${techs.length})</span>
      <span class="cat-btn" onclick="App.show('topics')">📋 专题 (${topics.length})</span>
      <span class="cat-btn" onclick="App.show('timeline')">⏳ 时间轴</span>
      <span class="cat-btn" onclick="App.show('techtree')">🌳 科技树</span>
    </div>`;

    // 精选位+明朝并排
    h += `<div class="home-feat">`;
    if (featured) {
      h += `<div class="featured-card card" data-id="stalingrad"><div class="fc-badge">📌 精选</div><div class="fc-body">
        <h2>${featured.name}</h2><div class="fc-meta">${featured.era} · ${featured.dateRange}</div>
        <div class="fc-brief">${this.shorten(featured.summary, 120)}</div>
        <div class="fc-tags"><span class="c-tag">${(featured.phases||[]).length} 个阶段</span><span class="c-tag">${(featured.relations?.people||[]).length} 位关键人物</span></div>
      </div></div>`;
    }
    if (ming) {
      h += `<div class="featured-card card" data-id="ming"><div class="fc-badge" style="background:#8b5e3c">🏛 朝代</div><div class="fc-body">
        <h2>${ming.name}</h2><div class="fc-meta">${ming.dateRange}</div>
        <div class="fc-brief">${this.shorten(ming.summary, 120)}</div>
        <div class="fc-tags"><span class="c-tag">${(ming.emperorList||[]).length} 位皇帝</span><span class="c-tag">${(ming.timeline||[]).length} 个节点</span></div>
      </div></div>`;
    }
    h += `</div>`;

    // 快速入口：大历史专题
    const timelineTopics = topics.filter(t => t.timeline && t.timeline.length > 5).slice(0, 6);
    if (timelineTopics.length) {
      h += `<div class="sec-t"><h2>📋 历史脉络</h2><span class="st-sub">${timelineTopics.length} 个专题</span></div>
        <div class="cg c3">`;
      timelineTopics.forEach(t => h += this.card(t));
      h += `</div>`;
    }

    el.innerHTML = h;
    this.bindCards();
  },

  /* ===== 列表 ===== */
  list(el, type, title) {
    const items = Object.values(this.db).filter(e => e.type === type);
    let h = `<div class="sec-t"><h2>${title}</h2><span class="st-sub">${items.length} 项</span></div>
      <div class="cg ${type === 'war' ? 'c3' : 'c4'}">`;
    items.forEach(item => h += this.card(item));
    h += `</div>`;
    el.innerHTML = h;
    this.bindCards();
  },

  /* ===== 卡片 ===== */
  card(e) {
    const colors = { war:'linear-gradient(135deg,#2a1a1a,#4a2a2a)', person:'linear-gradient(135deg,#1a1a2a,#2a2a4a)', tech:'linear-gradient(135deg,#1a2a1a,#2a4a2a)', topic:'linear-gradient(135deg,#2a2a1a,#4a4a2a)', dynasty:'linear-gradient(135deg,#2a1a10,#4a2a18)' };
    const labels = { war:'战役', person:'人物', tech:'装备', topic:'专题', dynasty:'朝代' };
    let sub = '';
    if (e.type === 'war') sub = `${e.era||''} · ${e.dateRange||''}`;
    else if (e.type === 'person') sub = `${e.lifetime||''} · ${e.role||''}`;
    else if (e.type === 'tech') sub = `${e.category||''}`;
    else if (e.type === 'dynasty') sub = e.dateRange||'';

    return `<div class="card" data-id="${e.id}">
      <div class="cb" style="background:${colors[e.type]||'var(--bg2)'}">
        <span class="cb-badge">${labels[e.type]||'条目'}</span>
        <span class="cb-type">${e.type === 'war' ? '⚔️' : e.type === 'person' ? '🧑' : e.type === 'tech' ? '🔧' : '📋'}</span>
      </div>
      <div class="cbody">
        ${e.type === 'person' ? '<div class="c-avatar"><img src="images/people/'+e.id+'.jpg" loading="lazy" onerror="this.parentNode.innerHTML=\''+(e.name||'?')[0]+'\'"></div>' : ''}
        <h3>${e.name}${e.nameEn?'<span class="en-sub"> '+e.nameEn+'</span>':''}</h3>
        <div class="csub">${sub}</div>
        <div class="cbrief">${e.summary||''}</div>
      </div>
    </div>`;
  },

  shorten(s, n) {
    if (!s || s.length <= n) return s || '';
    // 按最后一个标点或空格截断
    const cut = s.slice(0, n);
    const last = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('，'), cut.lastIndexOf('. '), cut.lastIndexOf(' '));
    return (last > n/2 ? cut.slice(0, last + 1) : cut) + '…';
  },

  bindCards() {
    document.querySelectorAll('.card').forEach(c => c.addEventListener('click', () => this.show('entity', c.dataset.id)));
  },

  /* ===== 实体详情 ===== */
  entity(el, id) {
    const e = this.db[id];
    if (!e) { el.innerHTML = '<p style="color:var(--t3);padding:2rem;">数据不存在</p>'; return; }

    const labels = { war:'战役', person:'人物', tech:'技术装备', topic:'专题', dynasty:'朝代' };
    const icons = { war:'⚔', person:'🧑', tech:'🔧', topic:'📋', dynasty:'🏛' };
    let h = `<div class="entity">
      <span class="back" onclick="App.show('home')">← 返回</span>
      <div class="ehdr">
        ${e.type === 'person' ? '<div class="e-avatar-lg"><img src="images/people/'+e.id+'.jpg" loading="lazy" onerror="this.parentNode.innerHTML=\''+(e.name||'?')[0]+'\'"></div>' : ''}
        <div class="ehdr-text">
        <span class="ebdg">${icons[e.type]||''} ${labels[e.type]||'条目'}</span>
        <h2>${e.name}${e.nameEn?' <span class="en-sub">'+e.nameEn+'</span>':''}</h2>`;

    if (e.type === 'person') h += `<div class="emeta">${e.lifetime||''} · ${e.role||''}</div>`;
    else if (e.dateRange) h += `<div class="emeta">${e.era||''} · ${e.dateRange}</div>`;
    else if (e.era) h += `<div class="emeta">${e.era}</div>`;

    h += `</div></div>`; // .ehdr-text + .ehdr

    if (e.description || e.summaryDetail) h += `<div class="edesc">${e.description||e.summaryDetail}</div>`;
    if (e.biography) h += `<div class="edesc">${e.biography}</div>`;

    // 关联面板（带人物角色注）
    const rels = this.getRel(id);
    if (rels.length) {
      h += `<div class="sec-t"><h2>🔗 关联</h2></div><div class="rcg">`;
      rels.forEach(r => {
        let note = '';
        // 如果当前实体有 personRoles，且关联实体是人，显示角色注
        if (e.personRoles && e.personRoles[r.id]) note = e.personRoles[r.id];
        else if (r.role) note = r.role;
        h += `<span class="rc" onclick="App.show('entity','${r.id}')">
          <span class="rc-t">${icons[r.type]||''}</span>
          <span class="rc-n">${r.name}</span>
          ${note ? '<span class="rc-note">' + note + '</span>' : ''}
        </span>`;
      });
      h += `</div>`;
    }

    if (e.type === 'war') h += this.renderWar(e);
    else if (e.type === 'person') h += this.renderPerson(e);
    else if (e.type === 'tech') h += this.renderTech(e);
    else if (e.type === 'topic') h += this.renderTopic(e);
    else if (e.type === 'dynasty') h += this.renderDynasty(e);

    h += `</div>`;
    el.innerHTML = h;

    // 双方对比tab切换
    el.querySelectorAll('.ctabs button').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        el.querySelectorAll('.ctabs button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cp = document.getElementById('cp');
        if (cp) {
          const e0 = this.db[id];
          if (e0) cp.innerHTML = this.cmp(e0, tab);
        }
      });
    });

    // 地图渲染（复用entity开头的e）
    if (e && e.mapConfig) this.renderMap(e);
  },

  /* ===== 战争详情 ===== */
  renderWar(e) {
    let h = '';

    // 双方对比
    if (e.belligerents) {
      h += `<div class="sec-t"><h2>⚖ 双方对比</h2></div>
        <div class="ctabs" id="ct"><button class="active" data-tab="military">军事力量</button>
        <button data-tab="command">指挥体系</button>
        <button data-tab="political">政治态势</button></div>
        <div id="cp">${this.cmp(e,'military')}</div>`;
    }

    // 地图
    if (e.mapConfig && e.mapConfig.cities) {
      h += `<div id="map-wrap" data-id="${e.id}"></div>`;
    }

    // 阶段
    if (e.phases && e.phases.length) {
      h += `<div class="sec-t"><h2>📅 战役阶段</h2></div>`;
      const colors = ['#c9a84c','#d35400','#b8483c','#2980b9','#27ae60','#8e44ad','#6a4a8a','#2a8a5a'];
      e.phases.forEach((p, i) => {
        h += `<div class="wp" style="border-left-color:${colors[i%colors.length]}">
          <div class="wpt">${p.title}</div>
          <div class="wps">${p.subTitle||''}</div>
          <div class="wpd">${p.date}</div>
          <div class="wpsum">${p.summary}</div>`;
        if (p.details) h += '<ul>' + p.details.map(d => '<li>' + d + '</li>').join('') + '</ul>';
        if (p.segments) {
          h += `<div class="wpsegs">`;
          p.segments.forEach(s => h += `<div class="wpseg"><span class="wsd">${s.date}</span><span class="wse">${s.event}</span></div>`);
          h += `</div>`;
        }
        if (p.result) h += `<div class="wpr"><strong>结果</strong>：${p.result}</div>`;
        // 脚注
        if (p.notes) {
          p.notes.forEach((n, ni) => {
            h += `<details class="fn"><summary>📎 注 (${ni+1})：${n.label}</summary>
              <div class="fn-body"><p>${n.detail}</p><cite>来源：${n.source}</cite></div></details>`;
          });
        }
        h += `</div>`;
      });
    }

    // 时间轴
    if (e.timeline && e.timeline.length) {
      h += `<div class="sec-t"><h2>📋 时间轴</h2></div><div class="tl">`;
      e.timeline.forEach(t => {
        h += `<div class="tli"><div class="tld ${t.type||'milestone'}"></div>
          <div class="tldate">${t.date}</div><div class="tlt">${t.title}</div>
          <div class="tldesc">${t.description}</div></div>`;
      });
      h += `</div>`;
    }

    return h;
  },

  cmp(e, tab) {
    const sides = [e.belligerents.red, e.belligerents.blue];
    if (!sides[0] || !sides[1]) return '';
    const cls = ['#b8483c','#4a7a95'];
    let h = '<div class="cpane">';
    sides.forEach((s, i) => {
      h += `<div class="cside"><h4 style="color:${cls[i]}">${s.shortName}</h4><div class="css">${s.name}</div>`;
      if (tab === 'military' && s.strength) {
        s.strength.forEach(st => h += `<div class="cstat"><span class="csl">${st.label}</span><span class="csv"><span class="m">${st.value}</span><span class="d">${st.detail}</span></span></div>`);
      } else if (tab === 'command' && s.commander) {
        const lb = { name:'最高指挥', political:'政委','de facto':'实际指挥', frontline:'前线指挥', formations:'编成', deputy:'副指挥', reserve:'总预备队', city:'守城司令', army:'集团军', panzer:'装甲集团军', allies:'盟军' };
        Object.entries(s.commander).forEach(([k,v]) => {
          if (k === 'remark') return;
          h += `<div style="margin-bottom:.3rem;"><div style="font-size:.7rem;color:var(--t3);">${lb[k]||k}</div><div style="font-size:.8rem;">${v}</div></div>`;
        });
        if (s.commander.remark) h += `<div class="cmd-remark">${s.commander.remark}</div>`;
      } else if (tab === 'political') {
        const pol = this.pol(e.id, i===0?'red':'blue');
        pol.forEach(p => h += `<div class="cstat"><span class="csl">${p.label}</span><span class="csv"><span class="m">${p.value}</span><span class="d">${p.detail}</span></span></div>`);
      }
      h += `</div>`;
      if (i===0) h += `<div class="cvs">VS</div>`;
    });
    h += '</div>';
    return h;
  },

  pol(id, side) {
    const db = {
      stalingrad_red: [{label:'最高决策',value:'斯大林',detail:'朱可夫华西列夫斯基协调'},{label:'战略',value:'防御转反攻',detail:'天王星计划'},{label:'士气',value:'"不准后退一步"',detail:'第227号命令'}],
      stalingrad_blue: [{label:'决策',value:'希特勒拒绝突围',detail:'致第6集团军覆灭'},{label:'战略',value:'双线作战',detail:'高加索+斯大林格勒'},{label:'盟军',value:'轴心国友军弱',detail:'罗意匈军战力差'}],
      moscow_red: [{label:'决策',value:'斯大林',detail:'朱可夫接指挥'},{label:'情报',value:'佐尔格情报',detail:'远东援军大至'},{label:'士气',value:'红场阅兵',detail:'1941.11.7'}],
      moscow_blue: [{label:'决策分歧',value:'希特勒与前线',detail:'暂停装甲南下基辅'},{label:'后勤',value:'泥泞+缺冬装',detail:'12月-40℃'}],
      kursk_red: [{label:'情报',value:'准确破译',detail:'提前炮击'},{label:'防御',value:'8道防线',detail:'纵深300km'},{label:'预备队',value:'草原方面军',detail:'科涅夫'}],
      kursk_blue: [{label:'战机',value:'错过',detail:'为等虎式推迟数月'},{label:'意图',value:'暴露',detail:'苏军预判主攻方向'}]
    };
    return db[id+'_'+side] || [{label:'暂无',value:'待补充',detail:''}];
  },

  /* ===== 地图渲染（阶段切换）===== */
  renderMap(e) {
    setTimeout(() => {
      const wrap = document.getElementById('map-wrap');
      if (!wrap) return;
      const cfg = e.mapConfig;
      if (!cfg || !cfg.cities) return;
      const W = cfg.width||700, H = cfg.height||500;
      const pad=40, sx=(W-2*pad)/100, sy=(H-2*pad)/100, tx=x=>pad+x*sx, ty=y=>pad+y*sy;
      const phases = Object.keys(cfg.phases||{});
      let active = phases[0] || null;
      const draw = (pid) => {
        active = pid;
        let btns = '';
        if (phases.length > 1) {
          btns = '<div class="map-btns">';
          phases.forEach(pk => btns += `<button class="${pk===active?'on':''}" data-phase="${pk}">${cfg.phases[pk]?.label||pk}</button>`);
          btns += '</div>';
        }
        let info = '';
        if (active && cfg.phases[active]) info = `<div class="map-info">${cfg.phases[active].label}<br><span style="font-weight:400;font-size:.78rem;color:var(--t2)">${cfg.phases[active].description}</span></div>`;
        let svg = `<svg viewBox="0 0 ${W} ${H}" class="map-svg"><defs><marker id="mr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#b8483c"/></marker><marker id="mb" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#4a7a95"/></marker></defs><rect width="${W}" height="${H}" fill="#1a1814"/>`;
        if (cfg.terrain) cfg.terrain.forEach(t => svg += `<text x="${tx(t.x||50)}" y="${ty(t.y||50)}" fill="#3a3a2a" font-size="12">${t.label}</text>`);
        if (cfg.rivers) cfg.rivers.forEach(r => { svg += `<path d="${r.path}" fill="none" stroke="#2a4a5a" stroke-width="2" opacity=".4"/>`; if (r.name) svg += `<text x="${tx(r.labelX||50)}" y="${ty(r.labelY||50)}" fill="#3a6a7a" font-size="9" font-style="italic">${r.name}</text>`; });
        cfg.cities.forEach(c => { const rx=tx(c.x), ry=ty(c.y); svg += `<circle cx="${rx}" cy="${ry}" r="${c.type==='capital'?4:3}" fill="#e8ddd0" stroke="#5a4a3a" stroke-width="1"/><text x="${rx}" y="${ry-7}" text-anchor="middle" fill="#e8ddd0" font-size="${c.type==='capital'?10:8}" font-weight="600">${c.name}</text>`; });
        if (active && cfg.phases[active]) { const p = cfg.phases[active]; if (p.units) p.units.forEach(u => svg += `<ellipse cx="${tx(u.x)}" cy="${ty(u.y)}" rx="${u.rx*sx}" ry="${u.ry*sy}" fill="${u.color}" opacity="${u.opacity||.4}"/><text x="${tx(u.x)}" y="${ty(u.y)+3}" text-anchor="middle" fill="#fff" font-size="7">${u.label}</text>`); if (p.arrows) p.arrows.forEach(a => svg += `<path d="${a.path}" fill="none" stroke="${a.color}" stroke-width="${a.thick?3:2}" stroke-dasharray="${a.dashed?'6,3':'none'}" marker-end="${a.color==='#b8483c'?'url(#mr)':'url(#mb)'}" opacity=".8"/>`); }
        svg += `<text x="${W-10}" y="${H-10}" text-anchor="end" fill="#3a3a2a" font-size="8" font-style="italic">示意</text></svg>`;
        wrap.innerHTML = btns + info + svg;
        wrap.querySelectorAll('.map-btns button').forEach(btn => btn.addEventListener('click', () => draw(btn.dataset.phase)));
      };
      draw(active);
    }, 50);
    return '';
  },

  /* ===== 全球通史时间轴（大专题级）===== */
  timelineGlobal(el) {
    // 大专题定义：按时代和地区分类
    // 每个大事件可以是 type:topic(专题) 或 type:dynasty(朝代) 或 type:war(大战役)
    const timelines = [
      // 古代
      { id:'romanEmpire', region:'world', era:'ancient', color:'#8e44ad' },
      { id:'ancientEgypt', region:'world', era:'ancient', color:'#d4a050', year:-2500 },
      { id:'ancientIndia', region:'world', era:'ancient', color:'#c96b2e', year:-2600 },
      { id:'preQin', region:'china', era:'ancient', color:'#a0522d', year:-2070 },
      { id:'ancientGreece', region:'world', era:'ancient', color:'#4a82b8', year:-2000 },
      { id:'persianEmpire', region:'world', era:'ancient', color:'#6a4a8a', year:-550 },
      { id:'qinHan', region:'china', era:'ancient', color:'#b8483c', year:-221 },
      { id:'threeKingdoms', region:'china', era:'ancient', color:'#2a7a5a', year:184 },
      { id:'suiTang', region:'china', era:'ancient', color:'#c0392b', year:581 },
      { id:'songLiaoJin', region:'china', era:'ancient', color:'#2a6a9a', year:960 },
      { id:'byzantine', region:'world', era:'ancient', color:'#7a2a4a', year:330 },
      { id:'mesoamerica', region:'world', era:'ancient', color:'#6a5a2a', year:-1200 },
      // 大航海与文艺复兴
      { id:'yuanDynasty', region:'china', era:'earlyModern', color:'#8a6a3a', year:1271 },
      { id:'ming', region:'china', era:'earlyModern', color:'#b8483c', year:1368 },
      { id:'qingDynasty', region:'china', era:'earlyModern', color:'#2a6a4a', year:1644 },
      { id:'mongolEmpire', region:'world', era:'earlyModern', color:'#8a3a2a', year:1206 },
      { id:'ottomanEmpire', region:'world', era:'earlyModern', color:'#3a6a5a', year:1299 },
      { id:'renaissance', region:'world', era:'earlyModern', color:'#c9a84c', year:1300 },
      { id:'ageOfDiscovery', region:'world', era:'earlyModern', color:'#2980b9', year:1415 },
      { id:'reformation', region:'world', era:'earlyModern', color:'#6a4a3a', year:1517 },
      { id:'scientificRevolution', region:'world', era:'earlyModern', color:'#4a7a7a', year:1543 },
      // 现代
      { id:'americanRevolution', region:'world', era:'modern', color:'#3a3a8a', year:1776 },
      { id:'frenchRevolution', region:'world', era:'modern', color:'#8a2a2a', year:1789 },
      { id:'opiumWars', region:'china', era:'modern', color:'#6a4a2a', year:1840 },
      { id:'americanCivilWar', region:'world', era:'modern', color:'#6a3a3a', year:1861 },
      { id:'meijiRestoration', region:'world', era:'modern', color:'#c0392b', year:1868 },
      { id:'napoleonicWars', region:'world', era:'modern', color:'#c0392b', year:1805 },
      { id:'ww1Western', region:'world', era:'modern', color:'#8a6a4a', year:1914 },
      { id:'worldWarI', region:'world', era:'modern', color:'#8a6a4a', year:1914 },
      { id:'russianRevolution', region:'world', era:'modern', color:'#8a2a2a', year:1917 },
      { id:'greatDepression', region:'world', era:'modern', color:'#6a5a4a', year:1929 },
      { id:'sinoJapaneseWar', region:'china', era:'modern', color:'#b8483c', year:1931 },
      { id:'longMarch', region:'china', era:'modern', color:'#d35400', year:1934 },
      { id:'indianIndependence', region:'world', era:'modern', color:'#c96b2e', year:1947 },
      { id:'ww2', region:'world', era:'modern', color:'#6a4a8a', year:1939 },
      { id:'easternFront', region:'world', era:'modern', color:'#4a7a95', year:1941 },
      { id:'pacific', region:'world', era:'modern', color:'#2980b9', year:1941 },
      { id:'koreanWar', region:'world', era:'coldWar', color:'#5a7a5a', year:1950 },
      { id:'vietnamWar', region:'world', era:'coldWar', color:'#6a8a5a', year:1955 },
      { id:'middleEastWars', region:'world', era:'coldWar', color:'#8a6a3a', year:1948 },
      { id:'spaceRace', region:'world', era:'coldWar', color:'#4a5a8a', year:1957 },
      { id:'africanIndependence', region:'world', era:'coldWar', color:'#6a4a2a', year:1957 },
      { id:'coldWar', region:'world', era:'coldWar', color:'#5a7a5a', year:1947 },
      // 跨时代
      { id:'financialHistory', region:'world', era:'all', color:'#8a7a6a' },
      { id:'hexiCorridor', region:'mix', era:'all', color:'#c88a3a' },
      { id:'silkRoad', region:'mix', era:'all', color:'#c0392b' },
      { id:'religionHistory', region:'world', era:'all', color:'#6a3a5a' },
      { id:'plagueHistory', region:'world', era:'all', color:'#5a4a2a' },
      { id:'funFacts', region:'mix', era:'all', color:'#6a5a4a' },
    ];

    // 过滤出数据中存在的实体
    const entries = timelines.map(t => ({ ...t, e: this.db[t.id] })).filter(t => t.e);

    // 按时代分组
    const eraNames = { ancient:'古代·古典', earlyModern:'大航海与文艺复兴', modern:'近现代', coldWar:'冷战', all:'跨时代' };
    const eras = [...new Set(entries.map(t => t.era))];

    let h = `<div class="sec-t"><h2>⏳ 全球通史</h2><span class="st-sub">${entries.length} 个大历史专题</span></div>
      <p class="tl-intro">每一历史专题都是一扇门。点开它，进入深度阅读。</p>`;

    // 按时代展示
    eras.forEach(era => {
      if (era === 'all') return; // 跨时代放最后
      const items = entries.filter(t => t.era === era);
      if (!items.length) return;
      h += `<div class="tl-era"><div class="tle-title">${eraNames[era]||era}</div>`;

      // 每时代内分中国/世界两列，按年份排
      const chinaItems = items.filter(t => t.region === 'china').sort((a,b)=>(a.year||9999)-(b.year||9999));
      const worldItems = items.filter(t => t.region === 'world').sort((a,b)=>(a.year||9999)-(b.year||9999));
      const mixItems = items.filter(t => t.region === 'mix').sort((a,b)=>(a.year||9999)-(b.year||9999));

      if (chinaItems.length || worldItems.length) {
        const hasBoth = chinaItems.length && worldItems.length;
        h += `<div class="tle-grid ${hasBoth?'':'tle-single'}">`;

        // 中国线
        if (chinaItems.length) {
          h += `<div class="tle-col"><div class="tle-col-title">🐉 中国</div>`;
          chinaItems.forEach(t => h += this.timelineCard(t));
          h += `</div>`;
        }

        // 世界线
        if (worldItems.length) {
          h += `<div class="tle-col"><div class="tle-col-title">🌍 世界</div>`;
          worldItems.forEach(t => h += this.timelineCard(t));
          h += `</div>`;
        }

        h += `</div>`;
      }

      // 混合（不分中外）
      mixItems.forEach(t => {
        h += `<div class="tle-mix">`;
        h += this.timelineCard(t);
        h += `</div>`;
      });

      h += `</div>`;
    });

    // 跨时代
    const allItems = entries.filter(t => t.era === 'all');
    if (allItems.length) {
      h += `<div class="tl-era"><div class="tle-title">📚 跨时代专题</div><div class="tle-grid tle-single"><div class="tle-col">`;
      allItems.forEach(t => h += this.timelineCard(t));
      h += `</div></div></div>`;
    }

    el.innerHTML = h;
    // 绑定点击
    el.querySelectorAll('.tlc-card').forEach(c => c.addEventListener('click', () => this.show('entity', c.dataset.id)));
  },

  timelineCard(t) {
    const e = t.e;
    const eraStr = e.dateRange || e.era || '';
    const sub = e.type==='dynasty' ? '🏛 朝代' : '📋 专题';
    const bg = t.color || '#5a4a3a';
    return `<div class="tlc-card" data-id="${e.id}" style="border-left:3px solid ${bg};">
      <div class="tlc-top">
        <span class="tlc-badge" style="background:${bg}20;color:${bg}">${sub}</span>
        <span class="tlc-era">${eraStr}</span>
      </div>
      <div class="tlc-name">${e.name}</div>
      <div class="tlc-sum">${e.summary ? e.summary.slice(0, 100) + '…' : ''}</div>
    </div>`;
  },

  /* ===== 科技树 ===== */
  techTree(el) {
    const techs = Object.values(this.db).filter(e => e.type === 'tech');
    if (!techs.length) { el.innerHTML = '<p style="padding:2rem;color:var(--t3)">暂无技术数据</p>'; return; }

    // 拓扑排序：evolvedFrom 确定层级
    const layers = []; // 每层一个数组
    const assigned = {};

    // 先找第一层：没有 evolvedFrom 的
    const layer0 = techs.filter(t => !t.evolvedFrom || !t.evolvedFrom.length);
    layer0.forEach(t => assigned[t.id] = 0);
    layers.push(layer0);

    // 迭代分配层级
    let changed = true;
    while (changed) {
      changed = false;
      const unassigned = techs.filter(t => !(t.id in assigned));
      const nextLayer = [];
      unassigned.forEach(t => {
        const deps = t.evolvedFrom || [];
        // 如果所有依赖都已经分配，且至少有一个依赖
        if (deps.length && deps.every(d => d in assigned)) {
          const maxDep = Math.max(...deps.map(d => assigned[d]));
          assigned[t.id] = maxDep + 1;
          nextLayer.push(t);
          changed = true;
        } else if (!deps.length) {
          // 已经在 layer0
        }
      });
      if (nextLayer.length) layers.push(nextLayer);
    }
    // 把剩下的都放最后一层
    const leftover = techs.filter(t => !(t.id in assigned));
    if (leftover.length) {
      leftover.forEach(t => { assigned[t.id] = layers.length; });
      layers.push(leftover);
    }

    // 按层次计算svg位置
    const nodeW = 160, nodeH = 50, gapX = 40, gapY = 80;
    const svgW = techs.length * (nodeW + gapX);
    const svgH = layers.length * (nodeH + gapY) + gapY;

    let svg = `<svg viewBox="0 0 ${Math.max(svgW, 800)} ${Math.max(svgH, 400)}" class="tech-svg">
      <defs>
        <marker id="arr-solid" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#8a7a6a"/></marker>
        <marker id="arr-dash" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#b8483c"/></marker>
      </defs>
      <rect width="100%" height="100%" fill="#1a1814"/>`;

    // 绘制边
    techs.forEach(t => {
      const froms = t.evolvedFrom || [];
      const ctos = t.counterTo || [];
      const tx = assigned[t.id] !== undefined ? gapX : 0;
      const ty = assigned[t.id] !== undefined ? gapY : 0;

      froms.forEach(srcId => {
        const src = this.db[srcId];
        if (!src || !(srcId in assigned)) return;
        const x1 = (techs.indexOf(src) + 0.5) * (nodeW + gapX) + gapX/2;
        const y1 = (assigned[srcId] + 0.5) * (nodeH + gapY) + gapY/2;
        const x2 = tx + nodeW/2;
        const y2 = ty + nodeH/2;
        const cy = (y1 + y2) / 2;
        svg += `<path d="M ${x1} ${y1} Q ${x1} ${cy}, ${(x1+x2)/2} ${cy} Q ${x2} ${cy}, ${x2} ${y2}" fill="none" stroke="#8a7a6a" stroke-width="1.5" marker-end="url(#arr-solid)"/>`;
      });
      ctos.forEach(targetId => {
        const target = this.db[targetId];
        if (!target || !(targetId in assigned)) return;
        const x1 = tx + nodeW + 5;
        const y1 = ty + nodeH/2;
        const x2 = (techs.indexOf(target) + 0.5) * (nodeW + gapX) + gapX/2;
        const y2 = (assigned[targetId] + 0.5) * (nodeH + gapY) + gapY/2;
        svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b8483c" stroke-width="1.5" stroke-dasharray="5,3" opacity="0.6" marker-end="url(#arr-dash)"/>`;
      });
    });

    // 绘制节点
    techs.forEach((t, i) => {
      const layer = assigned[t.id] !== undefined ? assigned[t.id] : layers.length - 1;
      const x = i * (nodeW + gapX) + gapX/2;
      const y = layer * (nodeH + gapY) + gapY/2;
      const cx = x + nodeW/2;
      const cy = y + nodeH/2;
      const catMap = {'装甲战斗车辆':'坦克','军用飞机':'飞机','火炮':'火炮'};
      svg += `<rect x="${x}" y="${y}" width="${nodeW}" height="${nodeH}" rx="6" fill="#242120" stroke="#3a3530" stroke-width="1" class="tech-node" data-id="${t.id}" data-cat="${catMap[t.category]||'other'}"/>
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#e8ddd0" font-size="13" font-weight="600" class="tech-node" data-id="${t.id}" data-cat="${catMap[t.category]||'other'}">${t.name}</text>
        <text x="${cx}" y="${cy + 12}" text-anchor="middle" fill="#8a7a6a" font-size="9" class="tech-node" data-id="${t.id}" data-cat="${catMap[t.category]||'other'}">${t.category||''}</text>`;
    });

    svg += `</svg>`;

    let h = `<div class="sec-t"><h2>🌳 科技树</h2><span class="st-sub">${techs.length} 项技术 · 实线=演进 · 虚线=对抗</span></div>
      <div class="tech-filters">
        <button class="tf-btn on" data-cat="all">全部</button>
        <button class="tf-btn" data-cat="坦克">🛡 坦克</button>
        <button class="tf-btn" data-cat="飞机">✈ 飞机</button>
        <button class="tf-btn" data-cat="火炮">🔥 火炮/其他</button>
      </div>
      <div style="margin-bottom:.5rem;display:flex;gap:1rem;font-size:.72rem;color:var(--t3);">
        <span>━━━ 演进关系</span>
        <span>╌╌╌ 对抗/压制</span>
        <span class="sec-more" onclick="App.show('tech')">列表视图 →</span>
      </div>
      <div class="tech-scroll">${svg}</div>`;

    el.innerHTML = h;

    // 类别筛选
    el.querySelectorAll('.tf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.cat;
        el.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('on'));
        btn.classList.add('on');
        el.querySelectorAll('.tech-node').forEach(n => {
          const nodeCat = n.dataset.cat || 'other';
          const show = cat === 'all' || nodeCat === cat;
          n.style.display = show ? '' : 'none';
        });
        // 隐藏边——直接对svg中的path/line
        el.querySelectorAll('.tech-scroll svg path, .tech-scroll svg line').forEach(e => e.style.display = '');
        // 没有按类别过滤边，简化处理
      });
    });

    // 绑定节点点击
    el.querySelectorAll('.tech-node').forEach(n => n.addEventListener('click', () => this.show('entity', n.dataset.id)));
  },

  /* ===== 人物渲染 ===== */
  renderPerson(e) {
    let h = '';
    if (e.relations?.participatedIn && e.relations.participatedIn.length) {
      const wars = e.relations.participatedIn.map(id => this.db[id]).filter(Boolean);
      if (wars.length) {
        h += `<div class="sec-t"><h2>⚔ 参战战役</h2></div><div class="cg c3">`;
        wars.forEach(w => h += this.card(w));
        h += `</div>`;
      }
    }
    return h;
  },

  /* ===== 技术渲染 ===== */
  renderTech(e) {
    let h = '';
    // 前身/后继
    const deps = [];
    if (e.evolvedFrom) e.evolvedFrom.forEach(id => { const d = this.db[id]; if (d) deps.push({ rel:'← 前身', item:d }); });
    if (e.evolvesInto) e.evolvesInto.forEach(id => { const d = this.db[id]; if (d) deps.push({ rel:'→ 后继', item:d }); });
    if (e.counterTo) e.counterTo.forEach(id => { const d = this.db[id]; if (d) deps.push({ rel:'⚡ 对抗', item:d }); });
    if (deps.length) {
      h += `<div class="sec-t"><h2>🔗 技术关系</h2></div><div class="rcg">`;
      deps.forEach(({rel, item}) => {
        h += `<span class="rc" onclick="App.show('entity','${item.id}')"><span class="rc-t">${rel}</span><span class="rc-n">${item.name}</span></span>`;
      });
      h += `</div>`;
    }
    // 使用于战役
    const wars = Object.values(this.db).filter(x => x.type === 'war' && (x.relations?.techs||[]).includes(e.id));
    if (wars.length) {
      h += `<div class="sec-t"><h2>⚔ 使用于战役</h2></div><div class="cg c3">`;
      wars.forEach(w => h += this.card(w));
      h += `</div>`;
    }
    return h;
  },

  /* ===== 专题详情 ===== */
  renderTopic(e) {
    let h = '';
    if (e.relations?.wars && e.relations.wars.length) {
      const wars = e.relations.wars.map(id => this.db[id]).filter(Boolean);
      if (wars.length) {
        h += `<div class="sec-t"><h2>⚔ 相关战役</h2><span class="st-sub">${wars.length}</span></div><div class="cg c3">`;
        wars.forEach(w => h += this.card(w));
        h += `</div>`;
      }
    }
    if (e.relations?.people && e.relations.people.length) {
      const people = e.relations.people.map(id => this.db[id]).filter(Boolean);
      if (people.length) {
        h += `<div class="sec-t"><h2>🧑 相关人物</h2><span class="st-sub">${people.length}</span></div><div class="cg c4">`;
        people.forEach(p => h += this.card(p));
        h += `</div>`;
      }
    }
    if (e.timeline && e.timeline.length) {
      h += `<div class="sec-t"><h2>📋 时间轴</h2></div><div class="tl">`;
      e.timeline.forEach(t => {
        h += `<div class="tli"><div class="tld ${t.type||'milestone'}"></div>
          <div class="tldate">${t.date}</div><div class="tlt">${t.title}</div>
          <div class="tldesc">${t.description}</div></div>`;
      });
      h += `</div>`;
    }
    return h;
  },

  /* ===== 朝代渲染 ===== */
  renderDynasty(e) {
    let h = '';
    if (e.overview) {
      const dims = { government:'🏛 政治', economy:'💰 经济', military:'⚔ 军事', culture:'📚 文化', technology:'🔧 科技' };
      h += `<div class="sec-t"><h2>📊 概览维度</h2></div><div class="dim-grid">`;
      Object.entries(e.overview).forEach(([k,v]) => { h += `<div class="dim-card"><div class="dm-title">${dims[k]||k}</div><div class="dm-desc">${v}</div></div>`; });
      h += `</div>`;
    }
    if (e.emperorList && e.emperorList.length) {
      h += '<div class="sec-t"><h2>皇帝世系</h2></div><div class="cg c2">';
      e.emperorList.forEach(emp => {
        h += `<div style="background:var(--bg2);border:1px solid var(--brd);border-radius:6px;padding:.8rem 1rem;">
          <div style="font-size:.75rem;color:var(--gold);">${emp.title}</div>
          <div style="font-size:.95rem;font-weight:700;">${emp.name} <span style="font-weight:400;color:var(--t3);font-size:.8rem;">${emp.reign}</span></div>
          <div style="font-size:.72rem;color:var(--blue);">${(emp.eraNames||[]).join('、')}</div>
          <div style="font-size:.8rem;color:var(--t2);margin-top:.3rem;line-height:1.6;">${emp.summary}</div>
        </div>`;
      });
      h += `</div>`;
    }
    if (e.timeline && e.timeline.length) {
      h += `<div class="sec-t"><h2>📋 时间轴</h2></div><div class="tl">`;
      e.timeline.forEach(t => {
        h += `<div class="tli"><div class="tld ${t.type||'milestone'}"></div>
          <div class="tldate">${t.date}</div><div class="tlt">${t.title}</div>
          <div class="tldesc">${t.description}</div></div>`;
      });
      h += `</div>`;
    }
    return h;
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());