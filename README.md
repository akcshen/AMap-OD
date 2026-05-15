# 高德地图 OD 双向流线图可视化项目 (AMap + Deck.gl)

本项目是一个基于 **高德地图 (AMap JSAPI 2.0)** 和 **Deck.gl** 的高性能 OD（Origin-Destination）流线图可视化方案。它能够处理中大规模的地理空间流量数据，并支持动态聚合、双向流向展示以及与高德地图底图的深度同步。

## 🌟 核心特性

-   **高性能渲染**：利用 WebGL (Deck.gl) 进行硬件加速渲染，支持数万级规模的 OD 线条流畅显示。
-   **动态点聚合**：集成 `@flowmap.gl/layers`，支持随地图缩放级别自动聚合地理点位，并实时重新计算聚合后的流向。
-   **双向流展示**：支持 A -> B 和 B -> A 的双向流量可视化，自动处理线条偏移以避免重叠。
-   **高德地图深度集成**：通过自定义 WebGL 图层 (`GLCustomLayer`) 实现 Deck.gl 与高德地图的坐标系同步、缩放同步和平移同步。
-   **坐标系兼容**：内置 GCJ-02 (火星坐标系) 与 WGS84 坐标系的转换与适配逻辑。
-   **流量驱动视觉**：线条粗细和颜色深浅根据流量大小自动映射，直观展示热点路径。

## 🛠 技术栈

-   **前端框架**: Vue 3 (Composition API) + TypeScript
-   **构建工具**: Vite
-   **地图引擎**: 高德地图 JSAPI 2.0
-   **可视化库**: 
    -   [Deck.gl](https://deck.gl/): 高性能 WebGL 可视化框架
    -   [Flowmap.gl](https://flowmap.gl/): 专门用于流向图的 Deck.gl 图层扩展
-   **坐标转换**: `coordtransform`

## 🚀 快速开始

### 1. 环境准备
确保你已经安装了 [Node.js](https://nodejs.org/)。

### 2. 获取高德地图 API Key
前往 [高德开放平台](https://console.amap.com/) 创建应用并获取 Key。

### 3. 配置环境变量
在项目根目录创建 `.env` 文件（或修改 `.env.example`）：
```env
VITE_AMAP_KEY=你的高德地图KEY
VITE_AMAP_SECURITY_CONFIG_JS_CODE=你的安全密钥(如果开启了安全验证)
```

### 4. 安装与运行
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产环境
npm run build
```

## 📊 数据格式说明

项目主要依赖两个 JSON 数据文件，存放在 `public/` 目录下：

### `locations.json` (位置数据)
定义所有节点的坐标。
```json
[
  { "id": "loc_1", "lon": 116.397, "lat": 39.908, "name": "北京" },
  ...
]
```

### `flows.json` (流量数据)
定义点与点之间的流量关系。
```json
[
  { "origin": "loc_1", "dest": "loc_2", "count": 150 },
  ...
]
```

## 🏗 项目架构

-   **`src/App.vue`**: 主入口，负责初始化地图、加载数据和配置图层。
-   **`src/lib/amapDeckSync.ts`**: 核心逻辑，实现高德地图相机参数到 Deck.gl 视口状态的转换同步。
-   **`src/lib/flowmapFromJson.ts`**: 数据处理工具，负责将原始 JSON 转换为 Flowmap 所需的数据结构。
-   **`src/lib/gcj02WebMercatorViewport.ts`**: 自定义视口类，解决高德 GCJ-02 坐标系在 WebGL 渲染中的偏移问题。

## ⚙️ 进阶配置

在 `App.vue` 或 `.env` 中，你可以调整以下参数：
-   `clusteringEnabled`: 是否开启点聚合。
-   `maxTopFlowsDisplayNum`: 最大显示的流线数量。
-   `colorScheme`: 切换颜色主题（如 `Teal`, `Blues`, `Reds` 等）。

## 📝 许可证

MIT License