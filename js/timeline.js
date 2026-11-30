/**
 * ================================================================
 * 战争档案馆 · 时间轴组件
 * ================================================================
 */
const TimelineComponent = {
  /**
   * 渲染战役时间轴
   */
  render(containerId, campaignId) {
    const container = document.getElementById(containerId);
    const campaign = WAR_DATA[campaignId];
    if (!campaign || !campaign.timeline) return;

    container.innerHTML = '';

    campaign.timeline.forEach(item => {
      const typeClass = item.type || 'milestone';
      const dateStr = this.formatDate(item.date);

      const el = document.createElement('div');
      el.className = 'timeline-item';
      el.innerHTML = `
        <div class="timeline-dot ${typeClass}"></div>
        <div class="timeline-content">
          <div class="timeline-date">${dateStr}</div>
          <div class="timeline-title">${item.title}</div>
          <div class="timeline-desc">${item.description}</div>
          <span class="timeline-type ${typeClass}">${this.typeLabel(item.type)}</span>
        </div>
      `;
      container.appendChild(el);
    });
  },

  /**
   * 格式化日期
   */
  formatDate(dateStr) {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[0]}年${parseInt(parts[1])}月${parseInt(parts[2])}日`;
    }
    return dateStr;
  },

  /**
   * 事件类型标签
   */
  typeLabel(type) {
    const map = {
      'milestone': '重要节点',
      'battle': '战斗',
      'crossing': '渡河/机动'
    };
    return map[type] || type;
  }
};