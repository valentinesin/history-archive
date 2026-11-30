/**
 * ================================================================
 * 战争档案馆 · SVG 态势地图引擎
 * 使用纯 SVG 绘制战役态势图，支持多阶段切换
 * ================================================================
 */
const MapEngine = {
  currentCampaign: null,
  currentPhase: null,

  /**
   * 初始化地图容器
   */
  init(containerId, campaignId) {
    this.container = document.getElementById(containerId);
    this.campaignId = campaignId;
    this.currentCampaign = campaignId;

    const campaign = WAR_DATA[campaignId];
    if (!campaign) return;

    // 创建图例
    this.renderLegend(campaign);

    // 创建阶段切换按钮
    this.renderPhaseButtons(campaign);

    // 显示第一阶段
    const phases = Object.keys(campaign.mapPhases);
    if (phases.length > 0) {
      this.showPhase(phases[0]);
    }
  },

  /**
   * 重新初始化（切换战役时）
   */
  reload(containerId, campaignId) {
    // 清除旧内容
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    const controls = document.getElementById('map-phase-controls');
    const legend = document.getElementById('map-legend');
    if (controls) controls.innerHTML = '';
    if (legend) legend.innerHTML = '';

    this.init(containerId, campaignId);
  },

  /**
   * 渲染阶段切换按钮
   */
  renderPhaseButtons(campaign) {
    const controls = document.getElementById('map-phase-controls');
    if (!controls) return;

    controls.innerHTML = '';
    const phases = campaign.mapPhases;

    Object.entries(phases).forEach(([phaseId, phase], index) => {
      const btn = document.createElement('button');
      btn.className = `phase-btn${index === 0 ? ' active' : ''}`;
      btn.dataset.phase = phaseId;
      btn.textContent = phase.label;
      btn.addEventListener('click', () => this.showPhase(phaseId));
      controls.appendChild(btn);
    });
  },

  /**
   * 渲染图例
   */
  renderLegend(campaign) {
    const legend = document.getElementById('map-legend');
    if (!legend) return;

    // 根据战役不同设置不同图例
    const items = this.getLegendItems(campaign.id);
    legend.innerHTML = items.map(item =>
      `<span class="legend-item"><span class="legend-color ${item.colorClass}"></span>${item.label}</span>`
    ).join('');
  },

  /**
   * 获取图例项
   */
  getLegendItems(campaignId) {
    if (campaignId === 'chishui') {
      return [
        { label: '红军', colorClass: 'red' },
        { label: '国民党军', colorClass: 'blue' },
        { label: '红军进攻方向', colorClass: 'dashed-red' },
        { label: '国民党军调动', colorClass: 'dashed-blue' },
        { label: '战斗地点', colorClass: 'orange' },
        { label: '河流', colorClass: 'blue' }
      ];
    } else {
      return [
        { label: '苏军', colorClass: 'red' },
        { label: '德军', colorClass: 'gray' },
        { label: '罗马尼亚军', colorClass: 'blue' },
        { label: '苏军进攻方向', colorClass: 'dashed-red' },
        { label: '德军防线', colorClass: 'dashed-gray' },
        { label: '合围圈', colorClass: 'green' }
      ];
    }
  },

  /**
   * 显示指定阶段的地图
   */
  showPhase(phaseId) {
    this.currentPhase = phaseId;

    // 更新按钮状态
    document.querySelectorAll('.phase-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.phase === phaseId);
    });

    // 更新信息面板
    const campaign = WAR_DATA[this.campaignId];
    const phaseInfo = campaign.mapPhases[phaseId];
    document.getElementById('map-phase-title').textContent = phaseInfo.label;
    document.getElementById('map-phase-desc').textContent = phaseInfo.description;

    // 生成 SVG
    const svg = this.generateSVG(this.campaignId, phaseId);
    document.getElementById('map-canvas').innerHTML = svg;
  },

  /**
   * 生成 SVG 地图
   */
  generateSVG(campaignId, phaseId) {
    if (campaignId === 'chishui') {
      return this.generateChishuiMap(phaseId);
    } else {
      return this.generateStalingradMap(phaseId);
    }
  },

  // ===================================================
  // 四渡赤水地图（示意地形图）
  // 以赤水河为核心的地理示意图
  // ===================================================
  generateChishuiMap(phaseId) {
    const W = 700, H = 500;

    // 根据阶段返回不同的 SVG 内容
    const rivers = this.chishuiRivers();
    const cities = this.chishuiCities();
    const terrain = this.chishuiTerrain();
    const forces = this.chishuiForces(phaseId);
    const labels = this.chishuiLabels(phaseId);

    let arrowDefs = `<defs>
      <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#c0392b" />
      </marker>
      <marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#2c3e50" />
      </marker>
      <marker id="arrowhead-gray" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#8a7a6a" />
      </marker>
    </defs>`;

    return `<svg class="map-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      ${arrowDefs}
      <rect width="${W}" height="${H}" fill="#f0ece4" />
      ${terrain}
      ${rivers}
      ${cities}
      ${forces}
      ${labels}
      <text x="${W-10}" y="${H-10}" text-anchor="end" font-size="9" fill="#8a7a6a" font-style="italic" font-family="sans-serif">示意地图 · 非精确比例</text>
    </svg>`;
  },

  /**
   * 四渡赤水：地形元素
   */
  chishuiTerrain() {
    return `
      <!-- 贵州/四川/云南边界示意 -->
      <text x="180" y="30" class="phase-label" fill="#b8a898" font-size="12">四 川</text>
      <text x="60" y="260" class="phase-label" fill="#b8a898" font-size="12">云 南</text>
      <text x="380" y="420" class="phase-label" fill="#b8a898" font-size="12">贵 州</text>

      <!-- 山脉示意 -->
      <path d="M 280 200 Q 320 180, 360 200 Q 400 180, 440 200" fill="none" stroke="#d0c8b8" stroke-width="1.5" stroke-dasharray="4,3" />
      <path d="M 320 220 Q 360 200, 400 220" fill="none" stroke="#d0c8b8" stroke-width="1.5" stroke-dasharray="4,3" />
      <text x="350" y="195" font-size="8" fill="#b8a898" text-anchor="middle" font-family="sans-serif">娄山山脉</text>

      <path d="M 100 100 Q 150 80, 200 100 Q 250 80, 300 100" fill="none" stroke="#d0c8b8" stroke-width="1.5" stroke-dasharray="4,3" />
      <text x="200" y="95" font-size="8" fill="#b8a898" text-anchor="middle" font-family="sans-serif">大娄山脉</text>
    `;
  },

  /**
   * 四渡赤水：河流
   */
  chishuiRivers() {
    return `
      <!-- 赤水河 -->
      <path class="river" d="M 420 60 Q 380 100, 340 130 Q 300 160, 270 180 Q 240 200, 220 230 Q 200 260, 220 290 Q 240 320, 280 340" />
      <path class="river" d="M 280 340 Q 300 350, 310 380 Q 320 400, 330 420" />
      <text class="river-label" x="250" y="230" transform="rotate(-30, 250, 230)">赤水河</text>

      <!-- 长江（北侧边界） -->
      <path class="river" d="M 0 50 Q 200 30, 400 50 Q 600 30, 700 50" stroke-width="3" />
      <text class="river-label" x="650" y="42" font-size="11">长江</text>

      <!-- 乌江 -->
      <path class="river" d="M 450 350 Q 420 380, 400 410 Q 380 440, 420 470 Q 460 490, 500 500" />
      <text class="river-label" x="430" y="440" transform="rotate(-20, 430, 440)">乌江</text>
    `;
  },

  /**
   * 四渡赤水：城市/渡口标注
   */
  chishuiCities() {
    return `
      <!-- 主要城市 -->
      <circle cx="350" cy="350" r="4" class="city" />
      <text x="350" y="342" text-anchor="middle" class="city-label">遵义</text>

      <circle cx="270" cy="180" r="3" class="city" />
      <text x="270" y="172" text-anchor="middle" class="city-label-small">土城</text>

      <circle cx="150" cy="140" r="3" class="city" />
      <text x="150" y="132" text-anchor="middle" class="city-label-small">扎西</text>

      <circle cx="210" cy="210" r="3" class="city" />
      <text x="194" y="218" text-anchor="end" class="city-label-small">太平渡</text>

      <circle cx="225" cy="225" r="2.5" class="city" />
      <text x="208" y="235" text-anchor="end" class="city-label-small">二郎滩</text>

      <circle cx="215" cy="280" r="3" class="city" />
      <text x="215" y="272" text-anchor="middle" class="city-label-small">茅台</text>

      <circle cx="80" cy="290" r="3" class="city" />
      <text x="56" y="290" text-anchor="end" class="city-label-small">云南</text>

      <circle cx="320" cy="120" r="3" class="city" />
      <text x="310" y="112" text-anchor="end" class="city-label-small">古蔺</text>

      <circle cx="350" cy="480" r="3.5" class="city" />
      <text x="330" y="488" text-anchor="end" class="city-label-small">贵阳</text>

      <!-- 乌江南岸标识 -->
      <circle cx="400" cy="370" r="2.5" class="city" />
      <text x="390" y="375" text-anchor="end" class="city-label-small">梯子岩</text>
    `;
  },

  /**
   * 四渡赤水：各阶段兵力与箭头
   */
  chishuiForces(phaseId) {
    const phases = {
      prelude: `
        <!-- 红军在遵义地区 -->
        <ellipse cx="340" cy="360" rx="35" ry="25" class="army-red" opacity="0.5" />
        <text x="340" y="357" text-anchor="middle" font-size="10" fill="#fff" font-weight="600" font-family="sans-serif">红军</text>
        <text x="340" y="369" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">~3万</text>

        <!-- 国民党军包围态势 -->
        <path d="M 400 280 Q 480 300, 520 380 Q 540 440, 480 480 Q 400 500, 300 480 Q 200 460, 180 400 Q 160 340, 200 280 Q 240 240, 300 220" fill="none" class="army-blue-outline" />
        <text x="450" y="290" font-size="9" fill="#2c3e50" font-family="sans-serif">国民党军 约40万</text>

        <!-- 红军意图（北渡长江） -->
        <path d="M 340 340 Q 340 250, 340 150" class="attack-arrow-red" stroke-dasharray="8,4" />
        <text x="350" y="250" font-size="8" fill="#c0392b" font-family="sans-serif">意图北渡长江</text>
      `,
      first: `
        <!-- 一渡：红军从遵义向西→土城→西渡赤水→扎西 -->
        <path d="M 340 350 L 290 280 L 270 190 L 220 180 L 150 150" class="attack-arrow-red-thick" />
        <text x="280" y="250" font-size="9" fill="#c0392b" font-weight="600" font-family="sans-serif">①</text>

        <!-- 红军在扎西 -->
        <ellipse cx="150" cy="150" rx="25" ry="18" class="army-red" opacity="0.5" />
        <text x="150" y="148" text-anchor="middle" font-size="9" fill="#fff" font-family="sans-serif">红军</text>

        <!-- 国民党追兵 -->
        <path d="M 350 380 Q 320 350, 300 320 Q 280 290, 270 250" class="attack-arrow-blue" stroke-dasharray="6,3" />
        <text x="290" y="310" font-size="8" fill="#2c3e50" font-family="sans-serif">薛岳纵队</text>

        <path d="M 340 200 Q 280 200, 220 200" class="attack-arrow-blue" stroke-dasharray="6,3" />
        <text x="280" y="195" font-size="8" fill="#2c3e50" font-family="sans-serif">川军</path>

        <!-- 青杠坡战斗标记 -->
        <text x="285" y="230" font-size="10" fill="#e67e22" font-weight="700" font-family="sans-serif">⚔</text>
        <text x="295" y="230" font-size="8" fill="#e67e22" font-family="sans-serif">青杠坡</text>
      `,
      second: `
        <!-- 二渡：红军从扎西回师东进 -->
        <path d="M 150 150 L 190 190 L 210 215 L 240 240 L 280 280 L 320 320 L 350 350" class="attack-arrow-red-thick" />
        <text x="200" y="200" font-size="9" fill="#c0392b" font-weight="600" font-family="sans-serif">②</text>

        <!-- 红军占领遵义 -->
        <ellipse cx="340" cy="350" rx="30" ry="22" class="army-red" opacity="0.5" />
        <text x="340" y="348" text-anchor="middle" font-size="9" fill="#fff" font-weight="600" font-family="sans-serif">红军</text>

        <!-- 娄山关战斗标记 -->
        <text x="310" y="295" font-size="12" fill="#e67e22" font-weight="700" font-family="sans-serif">⚔</text>
        <text x="323" y="300" font-size="9" fill="#e67e22" font-weight="600" font-family="sans-serif">娄山关 2.25</text>

        <!-- 吴奇伟被击溃 -->
        <path d="M 380 380 L 420 420" class="attack-arrow-blue" stroke-dasharray="4,2" opacity="0.4" />
        <text x="385" y="410" font-size="8" fill="#2c3e50" font-family="sans-serif">吴奇伟部溃退</text>
      `,
      third: `
        <!-- 三渡：红军西进茅台 -->
        <path d="M 340 350 L 280 310 L 230 280" class="attack-arrow-red-thick" />
        <text x="290" y="320" font-size="9" fill="#c0392b" font-weight="600" font-family="sans-serif">③</text>

        <!-- 红军在茅台渡河后继续西进 -->
        <path d="M 230 280 L 190 240 L 160 200 L 130 170 L 120 140" class="attack-arrow-red" stroke-dasharray="6,3" opacity="0.5" />

        <ellipse cx="200" cy="250" rx="20" ry="15" class="army-red" opacity="0.4" />
        <text x="200" y="248" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">红军</text>

        <!-- 国民党军被吸引向西 -->
        <path d="M 400 300 Q 350 280, 300 280 Q 250 280, 200 290" class="attack-arrow-blue" stroke-dasharray="6,3" />
        <text x="300" y="275" font-size="8" fill="#2c3e50" font-family="sans-serif">国民党大军西调</text>

        <!-- 鲁班场 -->
        <text x="270" y="310" font-size="10" fill="#e67e22" font-weight="700" font-family="sans-serif">⚔</text>
        <text x="250" y="318" font-size="8" fill="#e67e22" font-family="sans-serif">鲁班场 3.15</text>
      `,
      fourth: `
        <!-- 四渡：主力突然掉头东进，南渡乌江 -->
        <path d="M 150 150 L 200 200 L 220 230 L 240 260 L 260 290 L 300 330 L 350 360" class="attack-arrow-red-thick" />
        <text x="220" y="230" font-size="9" fill="#c0392b" font-weight="600" font-family="sans-serif">④</text>

        <!-- 四渡后主力迅速南下 -->
        <path d="M 350 360 L 370 390 L 390 410" class="attack-arrow-red-thick" />
        <text x="360" y="390" font-size="9" fill="#c0392b" font-weight="600" font-family="sans-serif">⑤</text>

        <!-- 渡过乌江 -->
        <text x="395" y="395" font-size="10" fill="#27ae60" font-weight="700" font-family="sans-serif">▷ 3.29-31强渡乌江</text>

        <!-- 威逼贵阳 -->
        <path d="M 390 420 L 360 460" class="attack-arrow-red" stroke-dasharray="6,3" />
        <text x="360" y="450" font-size="9" fill="#c0392b" font-weight="600" font-family="sans-serif">威逼贵阳</text>

        <!-- 国民党军仍在川南 -->
        <ellipse cx="250" cy="150" rx="50" ry="35" class="army-blue" opacity="0.2" />
        <text x="250" y="148" text-anchor="middle" font-size="9" fill="#2c3e50" font-family="sans-serif">国民党军仍在川南搜寻</text>

        <!-- 箭头：国民党军被甩在后方 -->
        <text x="290" y="180" font-size="8" fill="#8a7a6a" font-style="italic" font-family="sans-serif">← 敌军被远远甩开</text>
      `
    };

    return phases[phaseId] || phases.prelude;
  },

  chishuiLabels(phaseId) {
    return '';
  },

  // ===================================================
  // 斯大林格勒/天王星计划地图
  // ===================================================
  generateStalingradMap(phaseId) {
    const W = 700, H = 550;

    let arrowDefs = `<defs>
      <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#c0392b" />
      </marker>
      <marker id="arrowhead-gray" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#8a7a6a" />
      </marker>
      <marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#2c3e50" />
      </marker>
    </defs>`;

    const rivers = this.stalingradRivers();
    const cities = this.stalingradCities();
    const terrain = this.stalingradTerrain();
    const forces = this.stalingradForces(phaseId);

    return `<svg class="map-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      ${arrowDefs}
      <rect width="${W}" height="${H}" fill="#f0ece4" />
      ${terrain}
      ${rivers}
      ${cities}
      ${forces}
      <text x="${W-10}" y="${H-10}" text-anchor="end" font-size="9" fill="#8a7a6a" font-style="italic" font-family="sans-serif">示意地图 · 非精确比例</text>
    </svg>`;
  },

  stalingradTerrain() {
    return `
      <!-- 方向标识 -->
      <text x="350" y="20" text-anchor="middle" class="phase-label" fill="#b8a898" font-size="12">苏德战场 · 斯大林格勒地域</text>

      <!-- 地形区域 -->
      <path d="M 100 80 Q 300 60, 500 80 L 550 300 Q 350 320, 100 300 Z" fill="#e4dcc8" opacity="0.3" />
      <text x="200" y="180" font-size="10" fill="#b8a898" font-family="sans-serif" opacity="0.6">草原地带</text>

      <path d="M 50 350 Q 200 340, 350 350 L 400 550 L 50 550 Z" fill="#d8e0c0" opacity="0.2" />
      <text x="150" y="450" font-size="10" fill="#b8a898" font-family="sans-serif" opacity="0.6">卡尔梅克草原</text>
    `;
  },

  stalingradRivers() {
    return `
      <!-- 伏尔加河 -->
      <path class="river" d="M 620 50 Q 640 150, 620 250 Q 600 350, 620 450 Q 640 500, 620 550" stroke-width="4" />
      <text class="river-label" x="645" y="280" font-size="12">伏尔加河</text>

      <!-- 顿河 -->
      <path class="river" d="M 200 50 Q 180 120, 220 180 Q 280 240, 320 280 Q 280 320, 200 350 Q 150 400, 100 450" stroke-width="3" />
      <text class="river-label" x="100" y="200" font-size="11" transform="rotate(-40, 100, 200)">顿河</text>

      <!-- 奇尔河 -->
      <path class="river" d="M 100 200 Q 180 220, 250 250 Q 320 280, 350 320" stroke-width="1.5" opacity="0.5" />
      <text class="river-label" x="180" y="240" font-size="8" transform="rotate(-10, 180, 240)">奇尔河</text>
    `;
  },

  stalingradCities() {
    return `
      <!-- 斯大林格勒 -->
      <rect x="580" y="220" width="16" height="30" fill="#1a1a2e" rx="2" />
      <text x="588" y="215" text-anchor="middle" class="city-label">斯大林格勒</text>
      <text x="588" y="260" text-anchor="middle" font-size="7" fill="#8a7a6a" font-family="sans-serif">(厂区/市区)</text>

      <!-- 卡拉奇 -->
      <circle cx="340" cy="290" r="3.5" class="city" />
      <text x="340" y="282" text-anchor="middle" class="city-label">卡拉奇</text>

      <!-- 其他城市 -->
      <circle cx="150" cy="100" r="3" class="city" />
      <text x="150" y="92" text-anchor="middle" class="city-label-small">谢拉菲莫维奇</text>

      <circle cx="240" cy="130" r="3" class="city" />
      <text x="240" y="122" text-anchor="middle" class="city-label-small">克列茨卡亚</text>

      <circle cx="380" cy="410" r="3" class="city" />
      <text x="380" y="402" text-anchor="middle" class="city-label-small">沙尔平斯基地</text>

      <circle cx="480" cy="490" r="3" class="city" />
      <text x="480" y="483" text-anchor="middle" class="city-label-small">库伯</text>

      <circle cx="100" cy="60" r="2.5" class="city" />
      <text x="90" y="54" text-anchor="end" class="city-label-small">上马蒙</text>
    `;
  },

  stalingradForces(phaseId) {
    const phases = {
      background: `
        <!-- 德军第6集团军在斯大林格勒市区 -->
        <ellipse cx="580" cy="240" rx="35" ry="25" class="army-gray" opacity="0.6" />
        <text x="580" y="238" text-anchor="middle" font-size="9" fill="#fff" font-weight="600" font-family="sans-serif">第6集团军</text>
        <text x="580" y="250" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">保卢斯</text>

        <!-- 罗马尼亚第3集团军（北翼） -->
        <ellipse cx="250" cy="150" rx="45" ry="20" class="army-blue" opacity="0.4" />
        <text x="250" y="148" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">罗第3集团军</text>

        <!-- 罗马尼亚第4集团军（南翼） -->
        <ellipse cx="420" cy="430" rx="40" ry="18" class="army-blue" opacity="0.4" />
        <text x="420" y="428" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">罗第4集团军</text>

        <!-- 意大利第8集团军 -->
        <ellipse cx="130" cy="80" rx="30" ry="15" class="army-gray" opacity="0.3" />
        <text x="130" y="80" text-anchor="middle" font-size="7" fill="#fff" font-family="sans-serif">意第8集团军</text>

        <!-- 苏军集结地域 -->
        <ellipse cx="160" cy="180" rx="30" ry="20" class="army-red" opacity="0.25" />
        <text x="160" y="178" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">西南方面军</text>
        <text x="160" y="190" text-anchor="middle" font-size="7" fill="#fff" font-family="sans-serif">瓦图京</text>

        <ellipse cx="240" cy="220" rx="25" ry="18" class="army-red" opacity="0.2" />
        <text x="240" y="218" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">顿河方面军</text>
        <text x="240" y="230" text-anchor="middle" font-size="7" fill="#fff" font-family="sans-serif">罗科索夫斯基</text>

        <ellipse cx="460" cy="360" rx="35" ry="22" class="army-red" opacity="0.25" />
        <text x="460" y="358" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">斯大林格勒方面军</text>
        <text x="460" y="370" text-anchor="middle" font-size="7" fill="#fff" font-family="sans-serif">叶廖缅科</text>

        <!-- 标注 -->
        <text x="250" y="185" font-size="8" fill="#8a7a6a" font-style="italic" text-anchor="middle" font-family="sans-serif">德军两翼薄弱点</text>
        <path d="M 250 180 L 250 160" stroke="#8a7a6a" stroke-width="1" stroke-dasharray="3,2" />
      `,
      north: `
        <!-- 北翼：苏军大箭头南下 -->
        <path d="M 150 180 Q 200 220, 280 280" class="attack-arrow-red-thick" />
        <path d="M 200 200 Q 250 230, 300 270" class="attack-arrow-red-thick" />

        <text x="220" y="210" font-size="11" fill="#c0392b" font-weight="700" font-family="sans-serif">B</text>
        <text x="230" y="210" font-size="9" fill="#c0392b" font-family="sans-serif">第5坦克集团军</text>

        <!-- 罗马尼亚军被击溃 -->
        <ellipse cx="260" cy="160" rx="45" ry="20" fill="#8a7a6a" opacity="0.3" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="4,2" />
        <text x="260" y="158" text-anchor="middle" font-size="8" fill="#8a7a6a" font-family="sans-serif">罗第3集团军崩溃</text>

        <!-- 德军反应 -->
        <path d="M 400 200 Q 350 220, 320 250" class="attack-arrow-gray" stroke-dasharray="6,3" opacity="0.5" />
        <text x="360" y="215" font-size="7" fill="#8a7a6a" font-family="sans-serif">第48装甲军（迟缓）</text>

        <!-- 第6集团军还在城里 -->
        <ellipse cx="580" cy="240" rx="30" ry="20" class="army-gray" opacity="0.5" />
        <text x="580" y="240" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">第6集团军</text>
      `,
      south: `
        <!-- 南翼：苏军北上的大箭头 -->
        <path d="M 420 430 Q 400 380, 370 330" class="attack-arrow-red-thick" />
        <path d="M 460 400 Q 430 360, 390 320" class="attack-arrow-red-thick" />

        <text x="420" y="380" font-size="11" fill="#c0392b" font-weight="700" font-family="sans-serif">C</text>
        <text x="432" y="380" font-size="9" fill="#c0392b" font-family="sans-serif">第51集团军</text>
        <text x="432" y="392" font-size="9" fill="#c0392b" font-family="sans-serif">第57集团军</text>

        <!-- 罗马尼亚第4集团军崩溃 -->
        <ellipse cx="430" cy="440" rx="40" ry="18" fill="#8a7a6a" opacity="0.3" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="4,2" />
        <text x="430" y="438" text-anchor="middle" font-size="8" fill="#8a7a6a" font-family="sans-serif">罗第4集团军崩溃</text>

        <!-- 北翼苏军也在推进 -->
        <path d="M 180 200 Q 250 250, 310 290" class="attack-arrow-red-thick" opacity="0.6" />
        <text x="220" y="230" font-size="8" fill="#c0392b" font-family="sans-serif">A 西南方面军继续南下</text>
      `,
      encircle: `
        <!-- 南北夹击箭头 -->
        <path d="M 200 210 Q 280 270, 340 290" class="attack-arrow-red-thick" />
        <path d="M 450 400 Q 400 340, 360 300" class="attack-arrow-red-thick" />

        <!-- 合围圈 -->
        <ellipse cx="450" cy="260" rx="70" ry="60" fill="none" class="line-encircle" stroke-width="3" />
        <ellipse cx="450" cy="260" rx="70" ry="60" fill="#27ae60" opacity="0.08" />

        <text x="450" y="250" text-anchor="middle" font-size="11" fill="#27ae60" font-weight="700" font-family="sans-serif">合围圈</text>
        <text x="450" y="265" text-anchor="middle" font-size="8" fill="#27ae60" font-family="sans-serif">11月23日形成</text>

        <!-- 被围的德军 -->
        <ellipse cx="500" cy="250" rx="25" ry="20" fill="#4a4a4a" opacity="0.5" stroke="#27ae60" stroke-width="2" />
        <text x="500" y="246" text-anchor="middle" font-size="8" fill="#fff" font-family="sans-serif">第6集团军</text>
        <text x="500" y="258" text-anchor="middle" font-size="7" fill="#fff" font-family="sans-serif">~30万人</text>

        <!-- 卡拉奇会师 -->
        <ellipse cx="340" cy="290" rx="10" ry="8" fill="#27ae60" opacity="0.6" stroke="#c0392b" stroke-width="2" />
        <text x="340" y="305" text-anchor="middle" font-size="9" fill="#27ae60" font-weight="700" font-family="sans-serif">卡拉奇</text>
        <text x="340" y="316" text-anchor="middle" font-size="8" fill="#c0392b" font-family="sans-serif">11.23 会师</text>

        <!-- 会师说明 -->
        <text x="420" y="150" font-size="10" fill="#c0392b" font-weight="600" text-anchor="middle" font-family="sans-serif">A：西南方面军南下</text>
        <text x="420" y="165" font-size="10" fill="#c0392b" font-weight="600" text-anchor="middle" font-family="sans-serif">C：斯大林格勒方面军北上</text>

        <!-- 合围德军 -->
        <text x="580" y="160" font-size="8" fill="#27ae60" font-family="sans-serif">← 被合围的第6集团军</text>
        <path d="M 560 165 L 530 250" stroke="#27ae60" stroke-width="1" stroke-dasharray="3,2" />

        <!-- 德军外围救援方向（标注为遏制） -->
        <path d="M 200 380 Q 300 350, 380 320" class="attack-arrow-gray" stroke-dasharray="6,3" opacity="0.3" />
        <text x="260" y="360" font-size="7" fill="#8a7a6a" font-family="sans-serif">曼施坦因"冬季风暴"12.12（被阻）</text>
      `
    };

    return phases[phaseId] || phases.background;
  }
};