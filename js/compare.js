/**
 * ================================================================
 * 战争档案馆 · 双方对比组件
 * ================================================================
 */
const CompareComponent = {
  currentTab: 'military',
  currentCampaign: null,
  _eventsBound: false,

  /**
   * 初始化对比视图
   */
  init(containerId, campaignId) {
    this.container = document.getElementById(containerId);
    this.currentCampaign = campaignId;
    this.currentTab = 'military';

    this.renderTab(this.currentTab);

    // 只绑定一次 tab 切换事件
    if (!this._eventsBound) {
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.currentTab = btn.dataset.tab;
          this.renderTab(this.currentTab);
        });
      });
      this._eventsBound = true;
    }
  },

  /**
   * 切换战役时重新初始化
   */
  reload(containerId, campaignId) {
    this.currentCampaign = campaignId;
    this.currentTab = 'military';

    // 重置标签状态
    document.querySelectorAll('.tab-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === 0);
    });

    this.renderTab(this.currentTab);
  },

  /**
   * 渲染指定标签页
   */
  renderTab(tab) {
    const campaign = WAR_DATA[this.currentCampaign];
    if (!campaign) return;

    const red = campaign.belligerents.red;
    const blue = campaign.belligerents.blue;

    let html = '<div class="compare-panel">';

    if (tab === 'military') {
      html += this.renderSide(red, 'red');
      html += '<div class="compare-vs">VS</div>';
      html += this.renderSide(blue, 'blue');
    } else if (tab === 'economy') {
      html += this.renderSide(red, 'red');
      html += '<div class="compare-vs">VS</div>';
      html += this.renderSide(blue, 'blue');
    } else if (tab === 'command') {
      html += this.renderCommand(red, 'red');
      html += '<div class="compare-vs">VS</div>';
      html += this.renderCommand(blue, 'blue');
    } else if (tab === 'political') {
      html += this.renderPolitical(red, 'red', this.currentCampaign);
      html += '<div class="compare-vs">VS</div>';
      html += this.renderPolitical(blue, 'blue', this.currentCampaign);
    }

    html += '</div>';
    this.container.innerHTML = html;
  },

  /**
   * 渲染一侧（军事/经济共用）
   */
  renderSide(side, sideClass) {
    let html = `<div class="compare-side ${sideClass}">
      <h4><span class="color-dot" style="background:${side.color}"></span>${side.name}</h4>
      <p class="side-subtitle">${side.shortName}</p>`;

    if (side.strength) {
      side.strength.forEach(stat => {
        html += `<div class="compare-stat">
          <span class="stat-label">${stat.label}</span>
          <span class="stat-value">
            <span class="main">${stat.value}</span>
            <span class="detail">${stat.detail}</span>
          </span>
        </div>`;
      });
    }

    // 如果是 tab=economy 补充经济信息
    if (this.currentTab === 'economy') {
      html += this.generateEconomyExtra(this.currentCampaign, sideClass);
    }

    html += `</div>`;
    return html;
  },

  /**
   * 渲染指挥员信息
   */
  renderCommand(side, sideClass) {
    let html = `<div class="compare-side ${sideClass}">
      <h4><span class="color-dot" style="background:${side.color}"></span>${side.name}</h4>
      <p class="side-subtitle">指挥系统 · ${side.shortName}</p>`;

    const cmd = side.commander;
    if (cmd) {
      // 遍历指挥员属性
      for (const [key, value] of Object.entries(cmd)) {
        if (key === 'remark') continue;
        const labelMap = {
          'name': '最高指挥',
          'political': '政治委员',
          'de facto': '实际指挥',
          'frontline': '前线指挥',
          'deputy': '副指挥/参谋长',
          'formations': '主要编成',
          'units': '参战部队',
          'army': '主力部队',
          'allies': '盟国部队'
        };
        const label = labelMap[key] || key;
        html += `<div class="compare-command">
          <div class="cmd-name">${label}：</div>
          <div class="cmd-detail">${value}</div>
        </div>`;
      }

      if (cmd.remark) {
        html += `<div class="compare-command"><div class="cmd-remark">${cmd.remark}</div></div>`;
      }
    }

    html += `</div>`;
    return html;
  },

  /**
   * 渲染政治态势
   */
  renderPolitical(side, sideClass, campaignId) {
    const politics = this.getPoliticalData(campaignId, sideClass);
    let html = `<div class="compare-side ${sideClass}">
      <h4><span class="color-dot" style="background:${side.color}"></span>${side.name}</h4>
      <p class="side-subtitle">政治与战略态势 · ${side.shortName}</p>`;

    politics.forEach(item => {
      html += `<div class="compare-stat">
        <span class="stat-label">${item.label}</span>
        <span class="stat-value">
          <span class="main">${item.value}</span>
          <span class="detail">${item.detail}</span>
        </span>
      </div>`;
    });

    html += `</div>`;
    return html;
  },

  /**
   * 经济后勤补充数据
   */
  generateEconomyExtra(campaignId, sideClass) {
    const data = this.getEconomyData(campaignId, sideClass);
    if (!data) return '';

    return data.map(item => `
      <div class="compare-stat">
        <span class="stat-label">${item.label}</span>
        <span class="stat-value">
          <span class="main">${item.value}</span>
          <span class="detail">${item.detail}</span>
        </span>
      </div>
    `).join('');
  },

  /**
   * 经济数据（战役特定的补充）
   */
  getEconomyData(campaignId, sideClass) {
    if (campaignId === 'chishui') {
      if (sideClass === 'red') {
        return [
          { label: '根据地', value: '无稳定后方', detail: '长征途中，无固定根据地支撑，物资全靠沿途征集和缴获' },
          { label: '财政', value: '极端困难', detail: '携带少量银元、纸币和鸦片（作为硬通货交换物资）' },
          { label: '补给方式', value: '以战养战', detail: '主要靠战斗缴获和打土豪筹款筹粮' }
        ];
      } else {
        return [
          { label: '根据地', value: '拥有稳定后方', detail: '蒋介石掌控中央政权，可调度各省军需物资' },
          { label: '财政', value: '相对充裕', detail: '中央政府拨款支撑作战，但各军阀军费自理' },
          { label: '补给方式', value: '后方供应', detail: '依托城市和交通线建立补给系统，但军阀间协调不畅' }
        ];
      }
    } else if (campaignId === 'stalingrad') {
      if (sideClass === 'red') {
        return [
          { label: '工业产能', value: '战时转产完成', detail: '1942年末苏联东部工业区（乌拉尔、西伯利亚）已全面转入军工生产，T-34月产超1,000辆' },
          { label: '租借法案', value: '物资陆续抵达', detail: '通过波斯走廊和北极航线获得美英援助的卡车、通讯器材、飞机、铝材等' },
          { label: '人力动员', value: '补充兵员充足', detail: '1942年苏联可动员兵力约800万，虽训练不足但数量充足' }
        ];
      } else {
        return [
          { label: '工业产能', value: '资源分散', detail: '德国本土军工产能上升但需同时维持北非、西欧、大西洋等多条战线' },
          { label: '后勤补给', value: '补给线过长', detail: '从德国到斯大林格勒铁路线长约2,500公里，且苏联游击队持续破坏铁路' },
          { label: '燃料危机', value: '严重短缺', detail: '1942年德军燃料严重不足，影响装甲部队机动能力' }
        ];
      }
    }
    return null;
  },

  /**
   * 政治数据
   */
  getPoliticalData(campaignId, sideClass) {
    if (campaignId === 'chishui') {
      if (sideClass === 'red') {
        return [
          { label: '领导核心', value: '遵义会议后的新领导层', detail: '毛泽东重新获得军事指挥权，结束了博古、李德的错误指挥。党内团结得到修复。' },
          { label: '政治目标', value: '生存与北上抗日', detail: '红军首要目标为跳出包围圈、寻找新的根据地，同时提出"北上抗日"的政治口号争取民心。' },
          { label: '军民关系', value: '相对良好', detail: '红军纪律严明，沿途开展群众工作，打土豪分田地，获得部分群众支持。但经过地区多为少数民族地区，语言有障碍。' },
          { label: '内部状况', value: '逐步统一', detail: '遵义会议后，中央领导层在军事路线上的分歧逐渐弥合，毛泽东、周恩来、王稼祥的"三人团"形成有效的决策核心。' }
        ];
      } else {
        return [
          { label: '领导核心', value: '蒋介石统一指挥', detail: '蒋介石亲任追剿总司令，但各地方军阀（川、黔、滇、湘）表面上服从、实则各自保存实力。' },
          { label: '政治目标', value: '消灭红军', detail: '蒋介石视红军为"心腹之患"，决心在长江以南彻底消灭中央红军。同时借追击之机削弱各地方军阀势力。' },
          { label: '内部矛盾', value: '中央与地方矛盾突出', detail: '黔军王家烈、川军刘湘、滇军龙云等各怀心思，不愿为蒋介石消耗实力。薛岳的中央军与地方军之间存在摩擦。' },
          { label: '国际影响', value: '德国顾问参与', detail: '国民党军有德国军事顾问团（塞克特/法肯豪森体系）协助训练和作战计划，但顾问团的影响力在逐步下降。' }
        ];
      }
    } else if (campaignId === 'stalingrad') {
      if (sideClass === 'red') {
        return [
          { label: '最高决策', value: '斯大林直接领导', detail: '斯大林作为国防委员会（ГКО）主席，对战役的决策有最终决定权。朱可夫和华西列夫斯基作为最高统帅部代表协调各方面军。' },
          { label: '战略意图', value: '从防御转为大规模反攻', detail: '1942年夏苏军在南线遭遇严重失利，但斯大林和最高统帅部决心在斯大林格勒实施大规模反攻，扭转整个战局。' },
          { label: '士气动员', value: '"不准后退一步"', detail: '斯大林于1942年7月28日发布第227号命令（"不准后退一步"），设立惩戒营和阻击队，以极端手段维持战场纪律。政治委员系统在部队中开展思想工作。' },
          { label: '盟国关系', value: '与美英协调', detail: '苏联在斯大林格勒战役期间与美英通过租借法案保持合作，同时要求美英在1942年开辟第二战场（但未实现）。' }
        ];
      } else {
        return [
          { label: '最高决策', value: '希特勒直接干预', detail: '希特勒拒绝第6集团军在受到合围威胁时突围，严令"坚守阵地"。此后又禁止保卢斯在尚有突围能力时行动，最终导致第6集团军覆灭。' },
          { label: '战略意图', value: '高加索与斯大林格勒双线', detail: '1942年"蓝色方案"的目标是夺取高加索油田，斯大林格勒原为掩护侧翼的次要目标，但因城市的象征意义而演变为消耗战。' },
          { label: '盟国问题', value: '轴心国盟友战力低下', detail: '两翼的罗马尼亚、意大利、匈牙利军队装备和训练不足，缺乏反坦克武器和预备队。德军高层明知其弱点，但无足够兵力填补。' },
          { label: '内部矛盾', value: 'OKW与前线将领分歧', detail: '希特勒与德军总参谋部之间在战役指挥上存在严重分歧。前线将领（如保卢斯、霍特）的合理建议常被希特勒否决。' }
        ];
      }
    }
    return [];
  }
};