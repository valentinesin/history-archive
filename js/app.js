/**
 * 历史档案馆 · 主渲染引擎
 *
 * 通用模板，朝代和战争统一由数据驱动渲染。
 * 数据来源：data.js (WAR_DATA)
 */
const HistoryApp = {
  currentView: 'home',
  currentId: null,

  init() {
    this.bindNav();
    this.showView('home');
  },

  /* ===== 导航 ===== */
  bindNav() {
    document.querySelectorAll('#topbar-nav a').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        document.querySelectorAll('#topbar-nav a').forEach(x => x.classList.remove('active'));
        a.classList.add('active');
        this.showView(a.dataset.view);
      });
    });
  },

  showView(view, id) {
    this.currentView = view;
    this.currentId = id || null;
    const container = document.getElementById('main-content');
    container.style.opacity = '0';

    setTimeout(() => {
      if (view === 'home') this.renderHome(container);
      else if (view === 'dynasties') this.renderDynastyList(container);
      else if (view === 'wars') this.renderWarList(container);
      else if (view === 'detail') this.renderDetail(container, id);
      container.style.opacity = '1';
      container.style.transition = 'opacity 0.25s ease';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);
  },

  /* ===== 首页 ===== */
  renderHome(container) {
    const dynasties = Object.values(WAR_DATA).filter(d => d.type === 'dynasty');
    const wars = Object.values(WAR_DATA).filter(d => d.type === 'war');

    let h = `
      <section class="hero">
        <h1>历史档案馆<small>ARCHIVES OF HISTORY</small></h1>
        <p>以严谨的史学态度，还原每一个时代的全貌。<br>
        从经济基础到军事博弈，从政治制度到文化科技，<br>
        不只讲述发生了什么，更追问为什么发生。</p>
      </section>`;

    // 朝代数
    if (dynasties.length) {
      h += `<div class="section-label"><h2>朝代<small>DYNASTIES</small></h2></div><div class="card-grid cols-${Math.min(dynasties.length, 3)}">`;
      dynasties.forEach(d => {
        h += this.cardHTML(d);
      });
      h += '</div>';
    }

    // 战争
    if (wars.length) {
      h += `<div class="section-label"><h2>战争<small>WARS &amp; CAMPAIGNS</small></h2></div><div class="card-grid cols-${Math.min(wars.length, 3)}">`;
      wars.forEach(w => {
        h += this.cardHTML(w);
      });
      h += '</div>';
    }

    container.innerHTML = h;
    this.bindCards();
  },

  /* ===== 朝代列表 ===== */
  renderDynastyList(container) {
    const dynasties = Object.values(WAR_DATA).filter(d => d.type === 'dynasty');
    let h = `<div class="section-label"><h2>朝代<small>DYNASTIES</small></h2></div>
      <p style="color:var(--text-muted);margin-bottom:1.5rem;font-size:0.85rem;">点击朝代查看完整通史</p>
      <div class="card-grid cols-${Math.min(dynasties.length, 3)}">`;
    dynasties.forEach(d => { h += this.cardHTML(d); });
    h += '</div>';
    container.innerHTML = h;
    this.bindCards();
  },

  /* ===== 战争列表 ===== */
  renderWarList(container) {
    const wars = Object.values(WAR_DATA).filter(d => d.type === 'war');
    let h = `<div class="section-label"><h2>战争<small>WARS &amp; CAMPAIGNS</small></h2></div>
      <p style="color:var(--text-muted);margin-bottom:1.5rem;font-size:0.85rem;">点击战争查看深度分析</p>
      <div class="card-grid cols-${Math.min(wars.length, 3)}">`;
    wars.forEach(w => { h += this.cardHTML(w); });
    h += '</div>';
    container.innerHTML = h;
    this.bindCards();
  },

  /* ===== 卡片 HTML ===== */
  cardHTML(entry) {
    const isDynasty = entry.type === 'dynasty';
    const colors = {
      ming: 'linear-gradient(135deg, #2d1810, #4a2818, #8b4513)',
      chishui: 'linear-gradient(135deg, #1a1a2e, #4a1a1a, #2d1810)',
      stalingrad: 'linear-gradient(135deg, #1a1a2e, #2a2a3a, #3a3a2a)',
    };
    const bg = colors[entry.id] || 'linear-gradient(135deg, #242120, #3a3530)';
    const tags = isDynasty
      ? [{ label: entry.dateRange }, { label: `${entry.emperorList.length}帝` }, { label: '通史' }]
      : [{ label: entry.era }, { label: entry.dateRange }];

    return `<div class="entry-card" data-id="${entry.id}" data-type="${entry.type}">
      <div class="cb" style="background:${bg}">
        <span class="badge">${isDynasty ? '朝代' : '战争'}</span>
      </div>
      <div class="cd-body">
        <h3>${entry.name}</h3>
        <div class="cd-sub">${isDynasty ? entry.dateRange : entry.era + ' · ' + entry.dateRange}</div>
        <div class="cd-brief">${entry.summary}</div>
        <div class="cd-tags">${tags.map(t => `<span>${t.label}</span>`).join('')}</div>
      </div>
    </div>`;
  },

  bindCards() {
    document.querySelectorAll('.entry-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const type = card.dataset.type;
        this.showView('detail', { id, type });
      });
    });
  },

  /* ===== 详情页 ===== */
  renderDetail(container, { id, type }) {
    const data = WAR_DATA[id];
    if (!data) { container.innerHTML = '<p>数据不存在</p>'; return; }

    const isDynasty = type === 'dynasty';

    let h = `<div id="detail-view" style="display:block;">`;
    h += `<div class="detail-header">
      <a href="#" class="back-btn" id="back-btn">← 返回</a>
      <h2>${data.name}</h2>
      <div class="dm">${isDynasty ? data.dateRange : data.era + ' · ' + data.dateRange}</div>
      <div class="ds">${data.summary}${data.summaryDetail ? '<br><br>' + data.summaryDetail : ''}</div>
    </div>`;

    if (isDynasty) {
      h += this.renderDynastyDetail(data);
    } else {
      h += this.renderWarDetail(data);
    }

    // 参考来源
    if (data.references && data.references.length) {
      h += `<div class="ref-list"><h3>参考来源</h3><ul>`;
      data.references.forEach(r => { h += `<li>${r}</li>`; });
      h += `</ul></div>`;
    }

    h += `</div>`;
    container.innerHTML = h;

    // ===== 事件绑定 =====
    // 返回按钮
    document.getElementById('back-btn').addEventListener('click', e => {
      e.preventDefault();
      this.showView(this.currentView === 'detail' ? 'home' : this.currentView);
    });

    // 对比 tab 切换（战争详情）
    const cTabs = container.querySelectorAll('#ctabs button');
    if (cTabs.length) {
      cTabs.forEach(btn => {
        btn.addEventListener('click', () => {
          cTabs.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const pane = document.getElementById('cpane');
          if (pane) pane.innerHTML = this.renderCompareTab(data, btn.dataset.tab);
        });
      });
    }

    // 朝代大事记 tab 切换
    const eTabs = container.querySelectorAll('#evtabs button');
    if (eTabs.length) {
      eTabs.forEach(btn => {
        btn.addEventListener('click', () => {
          eTabs.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          container.querySelectorAll('.evlist').forEach(el => {
            el.style.display = el.dataset.cat === btn.dataset.cat ? 'flex' : 'none';
          });
        });
      });
    }

    // 关联战争卡片绑定
    this.bindCards();

    // 地图阶段切换
    const mapContainer = document.getElementById('map-container');
    if (mapContainer) {
      const campaignId = mapContainer.dataset.campaign;
      const campaign = WAR_DATA[campaignId];
      mapContainer.querySelectorAll('.map-phase-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const phaseId = btn.dataset.phase;
          // 重新绘制地图
          const html = this.renderWarMap(campaign, phaseId);
          // 替换 map-container 内容但保留容器自身
          mapContainer.innerHTML = html;
          // 重新绑定按钮
          mapContainer.querySelectorAll('.map-phase-btn').forEach(b => {
            b.addEventListener('click', () => {
              const newPhase = b.dataset.phase;
              mapContainer.innerHTML = this.renderWarMap(campaign, newPhase);
            });
          });
        });
      });
    }
  },

  /* ===== 朝代详情 ===== */
  renderDynastyDetail(data) {
    let h = '';

    // 皇帝世系
    if (data.emperorList && data.emperorList.length) {
      h += `<div class="section-label"><h2>皇帝世系<small>EMPERORS</small></h2></div>`;
      h += `<div class="emperor-list cols-2">`;
      data.emperorList.forEach(emp => {
        h += `<div class="emperor-card">
          <div class="ept">${emp.title}</div>
          <div class="epn">${emp.name}</div>
          <div class="epr">在位 ${emp.reign}</div>
          <div class="epe">${emp.eraNames.join('、')}</div>
          <div class="eps">${emp.summary}</div>`;
        if (emp.achievements && emp.achievements.length) {
          h += `<ul class="achv">`;
          emp.achievements.forEach(a => { h += `<li>${a}</li>`; });
          h += `</ul>`;
        }
        if (emp.failures && emp.failures.length) {
          h += `<ul class="achv">`;
          emp.failures.forEach(f => { h += `<li style="color:var(--accent-red);">${f}</li>`; });
          h += `</ul>`;
        }
        h += `</div>`;
      });
      h += `</div>`;
    }

    // 疆域
    if (data.territory) {
      h += `<div class="section-label"><h2>疆域<small>TERRITORY</small></h2></div>`;
      h += `<div class="overview-grid" style="grid-template-columns:1fr;">`;
      h += `<div class="overview-card"><h4>最大疆域</h4><p>${data.territory.maxArea}</p>`;
      if (data.territory.capitals) {
        h += `<p style="margin-top:0.5rem;">`;
        data.territory.capitals.forEach(c => { h += `${c.name}（${c.period}）<br>`; });
        h += `</p>`;
      }
      if (data.territory.introduction) {
        h += `<p style="margin-top:0.5rem;">${data.territory.introduction}</p>`;
      }
      h += `</div></div>`;
    }

    // 多维度概览
    if (data.overview) {
      h += `<div class="section-label"><h2>多维概览<small>OVERVIEW</small></h2></div>`;
      h += `<div class="overview-grid">`;
      Object.entries(data.overview).forEach(([key, val]) => {
        const labels = { government: '政治制度', economy: '经济', military: '军事', culture: '文化', technology: '科技' };
        h += `<div class="overview-card"><h4>${labels[key] || key}</h4><p>${val}</p></div>`;
      });
      h += `</div>`;
    }

    // 分类事件
    if (data.events) {
      h += `<div class="section-label"><h2>大事记<small>EVENTS</small></h2></div>`;
      h += `<div class="events-section" id="events-section">`;
      h += `<div class="evtabs" id="evtabs">`;
      const labels = { political: '政治', economic: '经济', military: '军事', cultural: '文化', diplomacy: '外交' };
      let first = true;
      Object.entries(data.events).forEach(([key, evs]) => {
        if (evs && evs.length) {
          h += `<button class="${first ? 'active' : ''}" data-cat="${key}">${labels[key] || key}</button>`;
          first = false;
        }
      });
      h += `</div>`;
      first = true;
      Object.entries(data.events).forEach(([key, evs]) => {
        if (evs && evs.length) {
          h += `<div class="evlist" data-cat="${key}" style="display:${first ? 'flex' : 'none'}">`;
          evs.forEach(ev => {
            h += `<div class="evitem">
              <div class="evd">${ev.date}</div>
              <div class="evt">${ev.title}</div>
              <div class="evdesc">${ev.description}</div>
              <div class="evsig">${ev.significance}</div>
            </div>`;
          });
          h += `</div>`;
          first = false;
        }
      });
      h += `</div>`;
    }

    // 时间轴
    if (data.timeline && data.timeline.length) {
      h += `<div class="section-label"><h2>时间轴<small>TIMELINE</small></h2></div>`;
      h += `<div class="dynasty-timeline">`;
      data.timeline.forEach(t => {
        h += `<div class="tl-item">
          <div class="tld ${t.type}"></div>
          <div class="tldate">${t.date}</div>
          <div class="tltitle">${t.title}</div>
          <div class="tldesc">${t.description}</div>
        </div>`;
      });
      h += `</div>`;
    }

    // 关联战争
    if (data.wars && data.wars.length) {
      h += `<div class="section-label"><h2>关联战争<small>RELATED WARS</small></h2></div>`;
      h += `<div class="card-grid cols-${Math.min(data.wars.length, 3)}">`;
      data.wars.forEach(wid => {
        const w = WAR_DATA[wid];
        if (w) h += this.cardHTML(w);
      });
      h += `</div>`;
    }

    return h;
  },

  /* ===== 地图引擎（基于坐标数据自动绘制 SVG）===== */
  renderWarMap(data, activePhaseId) {
    const cfg = data.mapConfig;
    if (!cfg || !cfg.cities) return '';

    const W = cfg.width || 700, H = cfg.height || 500;
    const pad = 40; // padding
    const scaleX = (W - 2 * pad) / 100;
    const scaleY = (H - 2 * pad) / 100;
    const tx = x => pad + x * scaleX;
    const ty = y => pad + y * scaleY;

    // 获取当前激活的阶段（默认第一个）
    const phaseKeys = Object.keys(cfg.phases || {});
    const activePhase = activePhaseId || (phaseKeys.length ? phaseKeys[0] : null);

    let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;background:var(--bg-elevated);border-radius:var(--radius);margin-bottom:1rem;">
      <defs>
        <marker id="ar-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0,10 3.5,0 7" fill="#b8483c"/>
        </marker>
        <marker id="ar-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0,10 3.5,0 7" fill="#4a7a95"/>
        </marker>
      </defs>`;

    // 河流
    if (cfg.rivers) {
      cfg.rivers.forEach(r => {
        svg += `<path d="${r.path}" fill="none" stroke="#3a6a7a" stroke-width="2" opacity="0.6"/>`;
        if (r.name) {
          svg += `<text x="${tx(r.labelX || 50)}" y="${ty(r.labelY || 50)}" fill="#4a7a95" font-size="9" font-style="italic" font-family="sans-serif">${r.name}</text>`;
        }
      });
    }

    // 城市
    cfg.cities.forEach(c => {
      const rx = tx(c.x), ry = ty(c.y);
      svg += `<circle cx="${rx}" cy="${ry}" r="${c.type === 'capital' ? 4 : 3}" fill="#e8ddd0" stroke="#8a7a6a" stroke-width="1"/>`;
      svg += `<text x="${rx}" y="${ry - 8}" text-anchor="middle" fill="#e8ddd0" font-size="${c.type === 'capital' ? 10 : 8}" font-weight="600" font-family="sans-serif">${c.name}</text>`;
    });

    // 地形标注
    if (cfg.terrain) {
      cfg.terrain.forEach(t => {
        svg += `<text x="${tx(t.x || 50)}" y="${ty(t.y || 50)}" fill="#5a5a4a" font-size="11" font-family="sans-serif" opacity="0.4">${t.label}</text>`;
      });
    }

    // 当前阶段的军队和箭头
    if (activePhase && cfg.phases[activePhase]) {
      const phase = cfg.phases[activePhase];
      if (phase.arrows) {
        phase.arrows.forEach(a => {
          svg += `<path d="${a.path}" fill="none" stroke="${a.color}" stroke-width="${a.thick ? 3 : 2}" stroke-dasharray="${a.dashed ? '6,3' : 'none'}" marker-end="${a.color === '#b8483c' ? 'url(#ar-red)' : 'url(#ar-blue)'}" opacity="0.8"/>`;
          if (a.label) {
            const mid = this.midPoint(a.path);
            svg += `<text x="${mid.x}" y="${mid.y}" fill="${a.color}" font-size="9" font-weight="600" font-family="sans-serif">${a.label}</text>`;
          }
        });
      }
      if (phase.units) {
        phase.units.forEach(u => {
          svg += `<ellipse cx="${tx(u.x)}" cy="${ty(u.y)}" rx="${u.rx * scaleX}" ry="${u.ry * scaleY}" fill="${u.color}" opacity="${u.opacity || 0.5}"/>`;
          svg += `<text x="${tx(u.x)}" y="${ty(u.y) + 3}" text-anchor="middle" fill="#fff" font-size="8" font-weight="600" font-family="sans-serif">${u.label}</text>`;
        });
      }
    }

    // 阶段切换按钮（显示在地图上方）
    let controls = '';
    if (phaseKeys.length > 1) {
      controls = `<div style="display:flex;flex-wrap:wrap;gap:0.3rem;margin-bottom:0.5rem;">`;
      phaseKeys.forEach((pk) => {
        const label = (cfg.phases[pk] && cfg.phases[pk].label) || pk;
        const isActive = pk === activePhase;
        controls += `<button class="map-phase-btn" data-phase="${pk}" style="padding:0.25rem 0.6rem;font-size:0.75rem;background:${isActive ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)'};color:${isActive ? '#1a1814' : 'var(--text-muted)'};border:none;border-radius:3px;cursor:pointer;font-family:sans-serif;transition:all 0.2s;">${label}</button>`;
      });
      controls += `</div>`;
    }

    svg += `<text x="${W - 10}" y="${H - 10}" text-anchor="end" fill="#5a5a4a" font-size="8" font-style="italic" font-family="sans-serif">示意 · 非精确比例</text>`;
    svg += `</svg>`;

    // 地图信息面板
    let info = '';
    if (activePhase && cfg.phases[activePhase]) {
      const p = cfg.phases[activePhase];
      info = `<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:0.8rem;margin-bottom:1rem;">
        <div style="font-size:0.85rem;font-weight:700;color:var(--accent-gold);">${p.label}</div>
        <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;">${p.description}</div>
      </div>`;
    }

    return `<div id="map-container" data-campaign="${data.id}">${controls}${info}${svg}</div>`;
  },

  /* 获取 SVG path 的大致中点 */
  midPoint(path) {
    const nums = path.match(/[\d.]+/g);
    if (nums && nums.length >= 4) {
      const xs = parseFloat(nums[0]), ys = parseFloat(nums[1]);
      const xe = parseFloat(nums[nums.length - 2]), ye = parseFloat(nums[nums.length - 1]);
      return { x: (xs + xe) / 2, y: (ys + ye) / 2 - 10 };
    }
    return { x: 350, y: 250 };
  },

  /* ===== 战争详情 ===== */
  renderWarDetail(data) {
    let h = '';

    // 双方对比
    if (data.belligerents) {
      h += `<div class="section-label"><h2>双方对比<small>ORDER OF BATTLE</small></h2></div>`;
      h += `<div class="compare-section">`;
      h += `<div class="ctabs" id="ctabs">`;
      h += `<button class="active" data-tab="military">军事力量</button>`;
      h += `<button data-tab="command">指挥体系</button>`;
      h += `<button data-tab="economy">后勤经济</button>`;
      h += `<button data-tab="political">政治态势</button>`;
      h += `</div>`;
      h += `<div id="cpane">${this.renderCompareTab(data, 'military')}</div>`;
      h += `</div>`;
    }

    // 战役阶段
    if (data.phases && data.phases.length) {
      h += `<div class="section-label"><h2>战役阶段<small>PHASES</small></h2></div>`;

      // 如果有地图配置，渲染地图
      if (data.mapConfig) {
        h += this.renderWarMap(data);
      }

      data.phases.forEach((p, i) => {
        const colors = ['#c9a84c', '#d35400', '#b8483c', '#2980b9', '#27ae60', '#8e44ad'];
        h += `<div class="war-phase" style="border-left-color:${colors[i % colors.length]}">
          <h3>${p.title}</h3>
          <div class="wps">${p.subTitle || ''}</div>
          <div class="wpd">${p.date}</div>
          <div class="wpsum">${p.summary}</div>`;

        if (p.details && p.details.length) {
          h += `<div class="wpsum" style="margin-top:0.5rem;">`;
          p.details.forEach(d => { h += `• ${d}<br>`; });
          h += `</div>`;
        }
        if (p.segments && p.segments.length) {
          h += `<div class="wpsegs">`;
          p.segments.forEach(s => {
            h += `<div class="wpseg"><div class="sgd">${s.date}</div><div class="sge">${s.event}</div></div>`;
          });
          h += `</div>`;
        }
        if (p.result) {
          h += `<div class="wpr">`;
          h += `<strong>结果：</strong> ${p.result}`;
          if (p.casualties) {
            h += `<br><span style="color:var(--text-muted);font-size:0.78rem;">`;
            if (p.casualties.red) h += `红方：${p.casualties.red} `;
            if (p.casualties.blue) h += `蓝方：${p.casualties.blue}`;
            h += `</span>`;
          }
          h += `</div>`;
        }
        h += `</div>`;
      });
    }

    // 时间轴
    if (data.timeline && data.timeline.length) {
      h += `<div class="section-label"><h2>时间轴<small>TIMELINE</small></h2></div>`;
      h += `<div class="dynasty-timeline">`;
      data.timeline.forEach(t => {
        h += `<div class="tl-item">
          <div class="tld ${t.type}"></div>
          <div class="tldate">${t.date}</div>
          <div class="tltitle">${t.title}</div>
          <div class="tldesc">${t.description}</div>
        </div>`;
      });
      h += `</div>`;
    }

    return h;
  },

  /* ===== 对比标签页 ===== */
  renderCompareTab(data, tab) {
    const red = data.belligerents.red;
    const blue = data.belligerents.blue;

    let h = `<div class="cpane">`;

    if (tab === 'military' || tab === 'economy') {
      h += this.sidePanel(red, 'red');
      h += `<div class="cvs">VS</div>`;
      h += this.sidePanel(blue, 'blue');
    } else if (tab === 'command') {
      h += this.cmdPanel(red, 'red');
      h += `<div class="cvs">VS</div>`;
      h += this.cmdPanel(blue, 'blue');
    } else if (tab === 'political') {
      h += this.polPanel(data, 'red');
      h += `<div class="cvs">VS</div>`;
      h += this.polPanel(data, 'blue');
    }

    h += `</div>`;
    return h;
  },

  sidePanel(side, cls) {
    let h = `<div class="cside">
      <h4 style="color:${cls === 'red' ? '#b8483c' : '#4a7a95'}">${side.shortName}</h4>
      <div class="css">${side.name}</div>`;
    (side.strength || []).forEach(s => {
      h += `<div class="cstat">
        <span class="csl">${s.label}</span>
        <span class="csv"><span class="m">${s.value}</span><span class="d">${s.detail}</span></span>
      </div>`;
    });
    h += `</div>`;
    return h;
  },

  cmdPanel(side, cls) {
    let h = `<div class="cside">
      <h4 style="color:${cls === 'red' ? '#b8483c' : '#4a7a95'}">${side.shortName}</h4>
      <div class="css">${side.name}</div>`;
    if (side.commander) {
      const labels = {
        name: '最高指挥', political: '政治委员', 'de facto': '实际指挥',
        frontline: '前线指挥', deputy: '副指挥 / 参谋长',
        formations: '主要编成', units: '参战部队', army: '主力部队', allies: '盟国部队'
      };
      Object.entries(side.commander).forEach(([k, v]) => {
        if (k === 'remark') return;
        h += `<div class="cmd-block"><div class="cl">${labels[k] || k}</div><div class="cv">${v}</div></div>`;
      });
      if (side.commander.remark) {
        h += `<div class="cmd-remark">${side.commander.remark}</div>`;
      }
    }
    h += `</div>`;
    return h;
  },

  polPanel(data, side) {
    const politics = this.getPolitics(data.id, side);
    const sideObj = data.belligerents[side === 'red' ? 'red' : 'blue'];
    let h = `<div class="cside">
      <h4 style="color:${side === 'red' ? '#b8483c' : '#4a7a95'}">${sideObj.shortName}</h4>
      <div class="css">${sideObj.name}</div>`;
    politics.forEach(p => {
      h += `<div class="cstat"><span class="csl">${p.label}</span>
        <span class="csv"><span class="m">${p.value}</span><span class="d">${p.detail}</span></span></div>`;
    });
    h += `</div>`;
    return h;
  },

  getPolitics(campaignId, side) {
    const key = campaignId + '_' + side;
    const db = {
      chishui_red: [
        { label: '领导核心', value: '遵义会议后的新领导层', detail: '毛泽东重新获得军事指挥权。三人军事小组（毛泽东、周恩来、王稼祥）形成有效决策核心。' },
        { label: '政治目标', value: '生存与北上抗日', detail: '跳出包围圈、寻找新根据地。"北上抗日"争取民心。' },
        { label: '军民关系', value: '纪律严明', detail: '红军沿途打土豪分田地，获得部分群众支持。但经过多民族地区，沟通有障碍。' },
        { label: '内部状况', value: '逐步弥合分歧', detail: '遵义会议后"左"倾军事路线的错误得到纠正，党内团结恢复。' }
      ],
      chishui_blue: [
        { label: '领导核心', value: '蒋介石统一指挥', detail: '蒋介石亲任追剿总司令。但川、黔、滇、湘各军阀表面服从，实则保存实力。' },
        { label: '政治意图', value: '一石二鸟', detail: '表面消灭红军，实则借追击之机削弱各地方军阀势力。' },
        { label: '内部矛盾', value: '中央与地方矛盾突出', detail: '黔军王家烈、川军刘湘、滇军龙云各怀心思。薛岳中央军与地方军存在摩擦。' }
      ],
      stalingrad_red: [
        { label: '最高决策', value: '斯大林直接领导', detail: '国防委员会主席斯大林拥有最终决定权。朱可夫和华西列夫斯基为最高统帅部代表协调方面军。' },
        { label: '战略意图', value: '从防御转入大规模反攻', detail: '最高统帅部决心以天王星计划扭转整个南线战局。' },
        { label: '士气动员', value: '第227号命令', detail: '"不准后退一步"。设立惩戒营和阻击队，以极端手段维持纪律。' }
      ],
      stalingrad_blue: [
        { label: '最高决策', value: '希特勒直接干预', detail: '拒绝保卢斯在受威胁时突围，严令"坚守"。后禁止尚有突围能力时行动，致第6集团军覆灭。' },
        { label: '战略错误', value: '双线作战', detail: '蓝色方案同时进攻高加索和斯大林格勒，兵力分散。斯大林格勒原为次要目标。' },
        { label: '盟国问题', value: '轴心国友军战力低下', detail: '两翼罗马尼亚、意大利、匈牙利军队装备训练不足，缺乏反坦克武器。' }
      ]
    };
    return db[key] || [
      { label: '暂无详细政治数据', value: '待补充', detail: '后续版本将完善此维度数据。' }
    ];
  }
};