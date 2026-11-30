/**
 * ================================================================
 * 战争档案馆 · 主应用逻辑
 * ================================================================
 */
const App = {
  currentCampaign: null,

  /**
   * 初始化
   */
  init() {
    // 隐藏详情面板，显示战役列表
    document.getElementById('campaign-detail').style.display = 'none';
    document.getElementById('campaigns').style.display = 'block';

    // 默认加载第一个战役的数据到各组件（但详情页不显示）
    const defaultCampaign = 'chishui';
    this.currentCampaign = defaultCampaign;
    MapEngine.reload('map-canvas', defaultCampaign);
    TimelineComponent.render('timeline-container', defaultCampaign);
    CompareComponent.init('compare-view', defaultCampaign);  // ← 改用 init，绑定 tab 事件
    this.renderReferences(defaultCampaign);

    // 绑定战役卡片按钮（用 btn.dataset 而不是 e.target.dataset）
    document.querySelectorAll('.load-campaign').forEach(btn => {
      btn.addEventListener('click', () => {
        const campaignId = btn.dataset.campaign;
        if (campaignId) {
          this.loadCampaign(campaignId);
        }
      });
    });

    // 绑定返回按钮
    document.getElementById('btn-back').addEventListener('click', () => {
      this.showCampaignList();
    });

    // 绑定导航链接
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.target.getAttribute('href');
        if (target && target.startsWith('#')) {
          const section = document.querySelector(target);
          if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });

    // 滚动时更新导航高亮
    window.addEventListener('scroll', () => this.updateNavHighlight());
  },

  /**
   * 加载战役
   */
  loadCampaign(campaignId) {
    this.currentCampaign = campaignId;

    // 显示详情面板
    document.getElementById('campaign-detail').style.display = 'block';
    document.getElementById('campaigns').style.display = 'none';

    // 渲染详情
    this.renderDetail(campaignId);

    // 重新初始化各组件
    MapEngine.reload('map-canvas', campaignId);
    TimelineComponent.render('timeline-container', campaignId);
    CompareComponent.reload('compare-view', campaignId);

    // 渲染参考来源
    this.renderReferences(campaignId);

    // 滚动到详情
    document.getElementById('campaign-detail').scrollIntoView({ behavior: 'smooth', block: 'start' });

    // 更新导航高亮
    this.updateNavHighlight();
  },

  /**
   * 返回战役列表
   */
  showCampaignList() {
    this.currentCampaign = null;
    document.getElementById('campaign-detail').style.display = 'none';
    document.getElementById('campaigns').style.display = 'block';
    document.getElementById('campaigns').scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  /**
   * 渲染战役详情
   */
  renderDetail(campaignId) {
    const campaign = WAR_DATA[campaignId];
    if (!campaign) return;

    const container = document.getElementById('detail-content');
    let html = '';

    // 战役头
    html += `<div class="campaign-header">
      <h2>${campaign.name} <small style="font-size:1rem;color:#8a7a6a;font-style:italic;">${campaign.nameEn}</small></h2>
      <span class="campaign-era-tag">${campaign.era}</span>
      <span class="campaign-date">${campaign.dateRange}</span>
      <p class="campaign-summary">${campaign.summary}</p>
    </div>`;

    // 逐阶段渲染
    campaign.phases.forEach(phase => {
      const phaseClass = phase.id;

      html += `<div class="phase-section ${phaseClass}">
        <div class="phase-header">
          <h3>${phase.title}</h3>
          <div class="phase-subtitle">${phase.subTitle || ''}</div>
          <div class="phase-date">${phase.date}</div>
        </div>
        <p class="phase-summary">${phase.summary}</p>`;

      // 详情列表
      if (phase.details && phase.details.length > 0) {
        html += '<ul class="phase-details">';
        phase.details.forEach(d => {
          html += `<li>${d}</li>`;
        });
        html += '</ul>';
      }

      // 阶段内的时间线（segments）
      if (phase.segments && phase.segments.length > 0) {
        html += '<div class="segment-timeline">';
        phase.segments.forEach(seg => {
          html += `<div class="segment-item">
            <div class="segment-date">${seg.date}</div>
            <div class="segment-event">${seg.event}</div>
          </div>`;
        });
        html += '</div>';
      }

      // 结果
      if (phase.result) {
        html += `<div class="phase-result">
          <h4>战役结果</h4>
          <p>${phase.result}</p>`;

        if (phase.casualties) {
          html += '<div class="phase-casualties">';
          if (phase.casualties.red) {
            const side = campaign.belligerents.red;
            html += `<span>${side.shortName}：${phase.casualties.red}</span>`;
          }
          if (phase.casualties.blue) {
            const side = campaign.belligerents.blue;
            html += `<span>${side.shortName}：${phase.casualties.blue}</span>`;
          }
          html += '</div>';
        }

        html += '</div>';
      }

      html += '</div>';
    });

    container.innerHTML = html;
  },

  /**
   * 渲染参考来源
   */
  renderReferences(campaignId) {
    const campaign = WAR_DATA[campaignId];
    if (!campaign || !campaign.references) return;

    const container = document.getElementById('ref-list');
    container.innerHTML = campaign.references.map(ref =>
      `<li>${ref}</li>`
    ).join('');
  },

  /**
   * 更新导航高亮
   */
  updateNavHighlight() {
    const sections = ['campaigns', 'map', 'compare', 'timeline'];
    const scrollY = window.scrollY + 200;

    let activeId = sections[0];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) {
        activeId = id;
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + activeId);
    });
  }
};

// 启动
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});