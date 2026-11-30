/**
 * 历史档案馆 · 统一渲染引擎 v5
 *
 * 数据源: window.DB (data.js)
 * 实体类型: war | person | tech | topic | dynasty
 * 关系系统: 自动从 relations 字段建立双向索引
 *
 * 渲染流程:
 *   init() → buildIndex() → show('home')
 */
const App = {
  db: {},

  init() {
    this.db = typeof DB !== 'undefined' ? DB : {};
    this.buildIndex();
    this.bindNav();
    this.show('home');
    document.getElementById('loader')?.classList.add('hidden');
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
    // 反向关系
    Object.entries(this.idx).forEach(([id, info]) => {
      info.rels.forEach(rid => {
        if (!this.idx[rid]) return;
        if (!this.idx[rid].rels.includes(id)) this.idx[rid].rels.push(id);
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

  show(view, id) {
    const el = document.getElementById('main');
    el.style.opacity = '0';
    setTimeout(() => {
      if (view === 'home') this.home(el);
      else if (view === 'wars') this.list(el, 'war', '战役库');
      else if (view === 'people') this.list(el, 'person', '人物');
      else if (view === 'tech') this.list(el, 'tech', '技术装备');
      else if (view === 'topics') this.list(el, 'topic', '专题');
      else if (view === 'entity' && id) this.entity(el, id);
      el.style.opacity = '1';
      el.style.transition = 'opacity.25s';
      window.scrollTo({ top: 0 });
    }, 100);
  },

  /* ===== 首页 ===== */
  home(el) {
    const wars = Object.values(this.db).filter(e => e.type === 'war');
    const people = Object.values(this.db).filter(e => e.type === 'person');
    const techs = Object.values(this.db).filter(e => e.type === 'tech');
    const topics = Object.values(this.db).filter(e => e.type === 'topic');
    const dynasties = Object.values(this.db).filter(e => e.type === 'dynasty');

    let h = `<section class="hero">
      <h1>历史档案馆</h1>
      <div class="hs">ARCHIVE OF HISTORY</div>
      <p class="hd">以严谨的史学态度构建历史知识图谱<br>不只记录发生了什么，更追问为什么发生</p>
    </section>`;

    // 全部入口
    h += `<div class="cat-nav">`;
    if (dynasties.length) h += `<span class="cat-btn" onclick="App.show('entity','${dynasties[0].id}')">🏛 朝代</span>`;
    h += `<span class="cat-btn" onclick="App.show('wars')">⚔ 战役 (${wars.length})</span>`;
    h += `<span class="cat-btn" onclick="App.show('people')">🧑 人物 (${people.length})</span>`;
    h += `<span class="cat-btn" onclick="App.show('tech')">🔧 技术 (${techs.length})</span>`;
    if (topics.length) h += `<span class="cat-btn" onclick="App.show('topics')">📋 专题 (${topics.length})</span>`;
    h += `</div>`;

    if (dynasties.length) {
      h += `<div class="sec-t"><h2>🏛 朝代</h2></div><div class="cg c2">`;
      dynasties.forEach(d => h += this.card(d));
      h += `</div>`;
    }

    h += `<div class="sec-t"><h2>⚔ 战役</h2><span class="st-sub">${wars.length} 场</span><span class="sec-more" onclick="App.show('wars')">全部 →</span></div>
      <div class="cg c3">`;
    wars.slice(0, 6).forEach(w => h += this.card(w));
    h += `</div>`;

    if (people.length) {
      h += `<div class="sec-t"><h2>🧑 人物</h2><span class="st-sub">${people.length} 位</span><span class="sec-more" onclick="App.show('people')">全部 →</span></div>
        <div class="cg c4">`;
      people.slice(0, 8).forEach(p => h += this.card(p));
      h += `</div>`;
    }

    if (techs.length) {
      h += `<div class="sec-t"><h2>🔧 技术装备</h2><span class="st-sub">${techs.length} 项</span><span class="sec-more" onclick="App.show('tech')">全部 →</span></div>
        <div class="cg c4">`;
      techs.slice(0, 8).forEach(t => h += this.card(t));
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
      <div class="cb" style="background:${colors[e.type]||'var(--bg2)'}"><span class="bdg">${labels[e.type]||'条目'}</span></div>
      <div class="cbody">
        <h3>${e.name}${e.nameEn?'<span style="font-weight:400;color:var(--t3);font-size:.72rem;"> '+e.nameEn+'</span>':''}</h3>
        <div class="csub">${sub}</div>
        <div class="cbrief">${e.summary||''}</div>
      </div>
    </div>`;
  },

  bindCards() {
    document.querySelectorAll('.card').forEach(c => {
      c.addEventListener('click', () => this.show('entity', c.dataset.id));
    });
  },

  /* ===== 实体详情 ===== */
  entity(el, id) {
    const e = this.db[id];
    if (!e) { el.innerHTML = '<p style="color:var(--t3);padding:2rem;">数据不存在</p>'; return; }

    const labels = { war:'战役', person:'人物', tech:'技术装备', topic:'专题', dynasty:'朝代' };
    let h = `<div class="entity">
      <span class="back" onclick="App.show('home')">← 返回</span>
      <div class="ehdr">
        <span class="ebdg">${labels[e.type]||'条目'}</span>
        <h2>${e.name}${e.nameEn?' <span style="font-weight:400;color:var(--t3);font-size:1rem;">'+e.nameEn+'</span>':''}</h2>`;

    if (e.type === 'person') h += `<div class="emeta">${e.lifetime||''} · ${e.role||''}</div>`;
    else if (e.dateRange) h += `<div class="emeta">${e.era||''} · ${e.dateRange}</div>`;
    else if (e.era) h += `<div class="emeta">${e.era}</div>`;

    h += `</div>`;

    if (e.description || e.summaryDetail) h += `<div class="edesc">${e.description||e.summaryDetail}</div>`;
    if (e.biography) h += `<div class="edesc">${e.biography}</div>`;

    // 关联面板
    const rels = this.getRel(id);
    if (rels.length) {
      h += `<div class="sec-t"><h2>🔗 关联</h2></div><div class="rcg">`;
      rels.forEach(r => {
        const icons = { war:'⚔', person:'🧑', tech:'🔧', topic:'📋', dynasty:'🏛' };
        h += `<span class="rc" onclick="App.show('entity','${r.id}')">
          <span class="rc-t">${icons[r.type]||''}</span>
          <span class="rc-n">${r.name}</span>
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
  },

  /* ===== 战争详情 ===== */
  renderWar(e) {
    let h = '';
    if (e.belligerents) {
      h += `<div class="sec-t"><h2>⚖ 双方对比</h2></div>
        <div class="ctabs" id="ct">
          <button class="active" data-tab="military">军事力量</button>
          <button data-tab="command">指挥体系</button>
          <button data-tab="political">政治态势</button>
        </div><div id="cp">${this.cmp(e,'military')}</div>`;
      setTimeout(() => {
        document.querySelectorAll('#ct button').forEach(btn => {
          btn.addEventListener('click', () => {
            document.querySelectorAll('#ct button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('cp').innerHTML = this.cmp(e, btn.dataset.tab);
          });
        });
      }, 0);
    }

    // 阶段 + 地图
    if (e.phases && e.phases.length) {
      h += `<div class="sec-t"><h2>📅 战役阶段</h2></div>`;
      // 如果 mapConfig 存在，先渲染地图
      if (e.mapConfig && e.mapConfig.cities) {
        h += `<div id="map-wrap" data-id="${e.id}"></div>`;
        setTimeout(() => this.renderMap(e), 50);
      }
      const colors = ['#c9a84c','#d35400','#b8483c','#2980b9','#27ae60','#8e44ad'];
      e.phases.forEach((p, i) => {
        h += `<div class="wp" style="border-left-color:${colors[i%colors.length]}">
          <div class="wpt">${p.title}</div>
          <div class="wps">${p.subTitle||''}</div>
          <div class="wpd">${p.date}</div>
          <div class="wpsum">${p.summary}</div>`;
        if (p.details) h += `<ul style="margin-top:.4rem;padding-left:1.2rem;">${p.details.map(d=>`<li style="font-size:.82rem;color:var(--t2);line-height:1.7;">${d}</li>`).join('')}</ul>`;
        if (p.segments) {
          h += `<div class="wpsegs">`;
          p.segments.forEach(s => h += `<div class="wpseg"><span class="wsd">${s.date}</span><span class="wse">${s.event}</span></div>`);
          h += `</div>`;
        }
        if (p.result) h += `<div class="wpr"><strong>结果</strong>：${p.result}</div>`;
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
        const lb = { name:'最高指挥', political:'政治委员','de facto':'实际指挥', frontline:'前线指挥', formations:'编成', deputy:'副指挥', reserve:'总预备队', city:'守城司令', army:'集团军', panzer:'装甲集团军', allies:'盟军', remark:'备注' };
        Object.entries(s.commander).forEach(([k,v]) => {
          if (k === 'remark') return;
          h += `<div style="margin-bottom:.3rem;"><div style="font-size:.7rem;color:var(--t3);font-family:sans-serif;">${lb[k]||k}</div><div style="font-size:.8rem;">${v}</div></div>`;
        });
        if (s.commander.remark) h += `<div style="margin-top:.4rem;padding:.4rem.6rem;background:rgba(0,0,0,0.2);border-radius:4px;font-size:.75rem;color:var(--t3);border-left:2px solid var(--gold);">${s.commander.remark}</div>`;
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

  /* ===== 地图渲染 ===== */
  renderMap(e) {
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

      let svg = `<svg viewBox="0 0 ${W} ${H}" class="map-svg">
        <defs><marker id="mr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#b8483c"/></marker><marker id="mb" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#4a7a95"/></marker></defs>
        <rect width="${W}" height="${H}" fill="#1a1814"/>`;

      if (cfg.terrain) cfg.terrain.forEach(t => svg += `<text x="${tx(t.x||50)}" y="${ty(t.y||50)}" fill="#3a3a2a" font-size="12">${t.label}</text>`);
      if (cfg.rivers) cfg.rivers.forEach(r => {
        svg += `<path d="${r.path}" fill="none" stroke="#2a4a5a" stroke-width="2" opacity=".4"/>`;
        if (r.name) svg += `<text x="${tx(r.labelX||50)}" y="${ty(r.labelY||50)}" fill="#3a6a7a" font-size="9" font-style="italic">${r.name}</text>`;
      });
      cfg.cities.forEach(c => {
        const rx=tx(c.x), ry=ty(c.y);
        svg += `<circle cx="${rx}" cy="${ry}" r="${c.type==='capital'?4:3}" fill="#e8ddd0" stroke="#5a4a3a" stroke-width="1"/>`;
        svg += `<text x="${rx}" y="${ry-7}" text-anchor="middle" fill="#e8ddd0" font-size="${c.type==='capital'?10:8}" font-weight="600">${c.name}</text>`;
      });
      if (active && cfg.phases[active]) {
        const p = cfg.phases[active];
        if (p.units) p.units.forEach(u => svg += `<ellipse cx="${tx(u.x)}" cy="${ty(u.y)}" rx="${u.rx*sx}" ry="${u.ry*sy}" fill="${u.color}" opacity="${u.opacity||.4}"/><text x="${tx(u.x)}" y="${ty(u.y)+3}" text-anchor="middle" fill="#fff" font-size="7">${u.label}</text>`);
        if (p.arrows) p.arrows.forEach(a => svg += `<path d="${a.path}" fill="none" stroke="${a.color}" stroke-width="${a.thick?3:2}" stroke-dasharray="${a.dashed?'6,3':'none'}" marker-end="${a.color==='#b8483c'?'url(#mr)':'url(#mb)'}" opacity=".8"/>`);
      }
      svg += `<text x="${W-10}" y="${H-10}" text-anchor="end" fill="#3a3a2a" font-size="8" font-style="italic">示意</text></svg>`;

      wrap.innerHTML = btns + info + svg;
      wrap.querySelectorAll('.map-btns button').forEach(btn => btn.addEventListener('click', () => draw(btn.dataset.phase)));
    };
    draw(active);
  },

  /* ===== 人物详情 ===== */
  renderPerson(e) {
    let h = '';
    if (e.relations?.participatedIn && e.relations.participatedIn.length) {
      const wars = e.relations.participatedIn.map(id => this.db[id]).filter(Boolean);
      if (wars.length) {
        h += `<div class="sec-t"><h2>⚔ 参战战役</h2></div><div class="cg c3">`;
        wars.forEach(w => h += this.card(w));
        h += `</div>`;
      }
    } else if (e.relations?.appliedIn && e.relations.appliedIn.length) {
      const wars = e.relations.appliedIn.map(id => this.db[id]).filter(Boolean);
      if (wars.length) {
        h += `<div class="sec-t"><h2>⚔ 使用于战役</h2></div><div class="cg c3">`;
        wars.forEach(w => h += this.card(w));
        h += `</div>`;
      }
    }
    return h;
  },

  /* ===== 技术详情 ===== */
  renderTech(e) {
    let h = '';
    // 查找应用于哪些战役
    const wars = Object.values(this.db).filter(x => {
      if (x.type !== 'war') return false;
      const rels = x.relations || {};
      const techs = rels.techs || [];
      return techs.includes(e.id);
    });
    if (wars.length) {
      h += `<div class="sec-t"><h2>⚔ 使用于战役</h2></div><div class="cg c3">`;
      wars.forEach(w => h += this.card(w));
      h += `</div>`;
    }
    return h;
  },

  /* ===== 朝代详情 ===== */
  renderDynasty(e) {
    let h = '';
    // 概述维度
    if (e.overview) {
      h += `<div class="sec-t"><h2>📊 概览维度</h2></div><div class="dim-grid">`;
      const dims = { government:'🏛 政治', economy:'💰 经济', military:'⚔ 军事', culture:'📚 文化', technology:'🔧 科技' };
      Object.entries(e.overview).forEach(([k,v]) => {
        h += `<div class="dim-card"><div class="dm-title">${dims[k]||k}</div><div class="dm-desc">${v}</div></div>`;
      });
      h += `</div>`;
    }

    // 皇帝世系
    if (e.emperorList && e.emperorList.length) {
      h += `<div class="sec-t"><h2>皇帝世系</h2></div><div class="cg c2">`;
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

  /* ===== 专题详情 ===== */
  renderTopic(e) {
    let h = '';
    
    // 关联战役
    if (e.relations?.wars && e.relations.wars.length) {
      const wars = e.relations.wars.map(id => this.db[id]).filter(Boolean);
      if (wars.length) {
        h += `<div class="sec-t"><h2>⚔ 相关战役</h2><span class="st-sub">${wars.length}</span></div>
          <div class="cg c3">`;
        wars.forEach(w => h += this.card(w));
        h += `</div>`;
      }
    }

    // 关联人物
    if (e.relations?.people && e.relations.people.length) {
      const people = e.relations.people.map(id => this.db[id]).filter(Boolean);
      if (people.length) {
        h += `<div class="sec-t"><h2>🧑 相关人物</h2><span class="st-sub">${people.length}</span></div>
          <div class="cg c4">`;
        people.forEach(p => h += this.card(p));
        h += `</div>`;
      }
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
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());