# 历史档案馆 · 数据规范 (Schema v2.0)

> 本规范定义了"历史档案馆"项目的全部数据结构。
> 任何朝代、战争、人物等历史主题，只需按此规范提供 JSON 数据，
> 前端引擎即可自动渲染出完整的图文页面。

---

## 一、顶层数据 (WAR_DATA)

```js
const WAR_DATA = {
  // 朝代数据（按 ID 索引）
  ming: { /* Dynasty 类型 */ },
  // ...
  
  // 战争数据（按 ID 索引）
  chishui: { /* War 类型 */ },
  stalingrad: { /* War 类型 */ },
  poyang: { /* War 类型 */ },
  // ...
};
```

每个顶层键对应一个**朝代**或**战争**，由 `type` 字段区分。

---

## 二、朝代数据 (Dynasty)

```typescript
interface Dynasty {
  type: 'dynasty';                    // 固定值，区分朝代和战争
  
  // === 基本信息 ===
  id: string;                         // 唯一标识，如 'ming'
  name: string;                       // '明朝'
  nameEn: string;                     // 'Ming Dynasty'
  dateRange: string;                  // '1368年 — 1644年'
  summary: string;                    // 概述（2-3句话）
  summaryDetail: string;              // 概述（详细版，可含分段）
  
  // === 皇帝世系 ===
  emperorList: Emperor[];
  
  // === 疆域与地理 ===
  territory: {
    maxArea: string;                  // '约997万平方公里（永乐年间）'
    capitals: { name: string, period: string }[];
    introduction: string;            // 疆域概述
  };
  
  // === 时间轴（大事记）===
  timeline: TimelineItem[];
  
  // === 分类事件 ===
  events: {
    political: HistoryEvent[];        // 政治事件
    economic: HistoryEvent[];         // 经济事件
    military: HistoryEvent[];         // 军事/战争
    cultural: HistoryEvent[];         // 文化科技
    diplomacy: HistoryEvent[];        // 外交
  };
  
  // === 多维度概览 ===
  overview: {
    government: string;               // 政治制度概述
    economy: string;                  // 经济概述
    military: string;                 // 军事制度概述
    culture: string;                  // 文化概述
    technology: string;               // 科技概述
  };
  
  // === 关联战争 ===
  wars: string[];                     // 关联的战争 ID 列表
  
  // === 参考来源 ===
  references: string[];
}
```

### Emperor（皇帝）

```typescript
interface Emperor {
  id: string;                         // 唯一标识
  name: string;                       // 姓名，如 '朱元璋'
  title: string;                      // 庙号，如 '明太祖'
  reign: string;                      // 在位时间，如 '1368-1398'
  eraNames: string[];                 // 年号列表，如 ['洪武']
  summary: string;                    // 生平简介（100-200字）
  achievements: string[];             // 主要成就
  failures?: string[];                // 过失/问题
  image?: string;                     // 肖像路径
}
```

### TimelineItem（时间轴条目）

```typescript
interface TimelineItem {
  date: string;                       // 日期，如 '1368-01-23' 或 '1405年'
  title: string;                      // 标题
  description: string;                // 详细描述
  type: 'milestone' | 'war' | 'reform' | 'culture' | 'diplomacy';
  relatedWars?: string[];             // 关联战争 ID
}
```

### HistoryEvent（分类事件）

```typescript
interface HistoryEvent {
  date: string;
  title: string;
  description: string;
  significance: string;              // 历史意义/影响
}
```

---

## 三、战争数据 (War)

```typescript
interface War {
  type: 'war';                        // 固定值
  
  // === 基本信息 ===
  id: string;
  name: string;
  nameEn: string;
  era: string;                        // 所属时代，如 '明朝'/'第二次世界大战'
  dateRange: string;
  summary: string;
  
  // === 方对比 ===
  belligerents: {
    red: Belligerent;                 // 甲方（红方）
    blue: Belligerent;                // 乙方（蓝方）
    neutral?: Belligerent[];          // 中立/其他势力
  };
  
  // === 战役阶段详解 ===
  phases: WarPhase[];
  
  // === 地图配置 ===
  mapConfig: MapConfig;               // 坐标系统
  
  // === 时间轴 ===
  timeline: TimelineItem[];
  
  // === 参考来源 ===
  references: string[];
}
```

### Belligerent（参战方）

```typescript
interface Belligerent {
  name: string;
  shortName: string;
  color: string;                      // 十六进制颜色
  commander: { [role: string]: string };  // 指挥层
  strength: { 
    label: string;
    value: string;
    detail: string;
  }[];
}
```

### WarPhase（战役阶段）

```typescript
interface WarPhase {
  id: string;
  title: string;
  date: string;
  subTitle?: string;                  // 副标题
  summary: string;                    // 阶段概述
  details?: string[];                 // 详情要点列表
  segments?: {                        // 时间线（更细粒度的事件序列）
    date: string;
    event: string;
  }[];
  result: string;                     // 阶段结果
  casualties?: { red: string, blue: string };  // 伤亡
}
```

### 地图坐标系 (MapConfig)

> 坐标系统采用**百分比坐标系**，范围 0-100，不依赖具体像素尺寸。
> 前端渲染时自动缩放到容器尺寸。

```typescript
interface MapConfig {
  width: number;                       // 建议画布宽高比（如 700）
  height: number;                      // 建议画布宽高比（如 500）
  
  terrain?: {                         // 地形标注
    type: 'region' | 'mountain' | 'plain';
    label: string;
    path: string;                     // SVG path 命令（用百分比坐标）
    fill?: string;                    // 填充色
    opacity?: number;
  }[];
  
  rivers?: {                          // 河流
    id: string;
    name: string;
    path: string;                     // SVG path（百分比坐标）
    labelX?: number;
    labelY?: number;
  }[];
  
  cities: {                           // 城市/地点
    id: string;
    name: string;
    x: number;                        // 0-100
    y: number;                        // 0-100
    type: 'capital' | 'city' | 'fortress' | 'crossing' | 'battle';
  }[];
  
  routes?: {                          // 路线（行军/补给等）
    id: string;
    name: string;
    path: string;                     // SVG path
    color: string;
    dashed?: boolean;
  }[];
  
  phases: {                           // 各阶段标注
    [phaseId: string]: {
      units: {                        // 军队标注
        id: string;
        label: string;
        x: number;
        y: number;
        rx: number;                   // 椭圆宽
        ry: number;                   // 椭圆高
        color: string;
        opacity: number;
      }[];
      arrows: {                       // 箭头（军队移动方向）
        id: string;
        path: string;
        color: string;
        thick?: boolean;
        dashed?: boolean;
        label?: string;
      }[];
      highlights?: {                  // 高亮区域
        path: string;
        color: string;
        label?: string;
      }[];
    }
  };
}
```

---

## 四、通用配置

### 战役卡片展示配置

每个数据条目（朝代/战争）在首页卡片中展示时需要的配置：

```typescript
interface CardConfig {
  id: string;
  type: 'dynasty' | 'war';
  title: string;
  subtitle: string;
  brief: string;
  color: string;                      // banner 渐变色
  tags: { label: string, class?: string }[];
  era?: string;                       // 所属时代
}
```

---

## 五、使用示例

### 添加新朝代

```js
// 在 data.js 中添加
const WAR_DATA = {
  // ... 已有数据
  
  tang: {
    type: 'dynasty',
    id: 'tang',
    name: '唐朝',
    nameEn: 'Tang Dynasty',
    dateRange: '618年 — 907年',
    // ... 按 Dynasty 接口填充完整
  }
};
```

### 添加新战争

```js
// 在 data.js 中添加
const WAR_DATA = {
  // ... 已有数据
  
  poyang: {
    type: 'war',
    id: 'poyang',
    name: '鄱阳湖之战',
    // ... 按 War 接口填充完整
  }
};
```