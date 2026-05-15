````md
# 高德地图 OD 双向流线图方案说明

# 一、项目目标

基于高德地图实现一个 OD（Origin-Destination）双向流线图系统，支持：

- 地图缩放时点位自动聚合
- 聚合后自动重新计算 OD 关系
- 双向流向展示
- 线宽、颜色根据流量动态变化
- 使用高德地图原生 API 绘制流向线
- 支持中等规模数据量可视化

适用于：

- 人口迁徙
- 城市交通
- 物流运输
- 用户流向分析
- 区域流量分析

---

# 二、整体技术方案

整体采用：

```text
高德地图 + MarkerCluster + Polyline
````

系统架构：

```text
原始OD数据
   ↓
高德点聚合（MarkerCluster）
   ↓
生成 Cluster 聚合节点
   ↓
建立 点 → Cluster 映射
   ↓
重新生成 Cluster → Cluster OD
   ↓
使用高德 Polyline 绘制双向流向线
```

---

# 三、技术选型

## 1. 地图底图

使用：

```text
高德地图 JSAPI 2.0
```

作用：

* 地图展示
* 缩放
* 平移
* 经纬度转换
* 点聚合

核心 API：

```js
AMap.Map
```

---

## 2. 点聚合

使用：

```js
AMap.MarkerCluster
```

作用：

* 根据地图缩放级别自动聚合点
* 动态生成 Cluster 节点
* 提供聚合后的点集合

特点：

* 与高德地图原生兼容
* 聚合性能高
* 支持动态缩放

---

## 3. OD 聚合引擎（核心）

核心思想：

```text
先聚合点
再重建 OD 关系
```

而不是直接聚合线。

---

## 聚合流程

原始 OD：

```text
A → B
C → D
```

聚合后：

```text
Cluster1 → Cluster2
```

并自动累计流量：

```text
value += flow
```

---

# 四、双向流向实现方案

系统支持：

```text
A → B
B → A
```

双向流。

内部结构：

```js
{
  source,
  target,
  forwardValue,
  reverseValue
}
```

---

## 双向线绘制方案

为了避免双向线重叠：

* 正向线：向一侧偏移
* 反向线：向另一侧偏移

形成：

```text
双平行流线
```

效果类似：

```text
⇄
```

---

# 五、流向线渲染方案

## 使用高德原生 API

采用：

```js
AMap.Polyline
```

绘制流向线。

原因：

| 技术       | 优点          |
| -------- | ----------- |
| Polyline | 原生兼容、实现简单   |
| Canvas   | 性能更高但需要自行维护 |
| deck.gl  | 性能强但复杂度高    |

当前方案优先：

```text
高德原生生态
```

---

# 六、流量可视化规则

## 1. 线宽控制

流量越大：

```text
线越粗
```

计算方式：

```js
lineWidth = Math.sqrt(value)
```

或：

```js
lineWidth = Math.log(value + 1)
```

目的：

* 避免大流量差异过大
* 提高视觉可读性

---

## 2. 颜色控制

流量越大：

```text
颜色越深
```

方向规则：

| 方向 | 颜色  |
| -- | --- |
| 正向 | 红色系 |
| 反向 | 蓝色系 |

示例：

```js
strokeColor: 'rgba(255,0,0,0.8)'
strokeColor: 'rgba(0,0,255,0.8)'
```

---

# 七、Polyline 绘制方案

## 正向线

```js
new AMap.Polyline({
  path,
  strokeColor,
  strokeWeight
})
```

---

## 反向线

使用：

```text
反向 path
```

并进行：

```text
偏移绘制
```

避免与正向线重叠。

---

# 八、地图交互逻辑

监听地图事件：

```text
zoomchange
moveend
```

触发：

```text
重新聚合
   ↓
重新生成OD
   ↓
重新绘制Polyline
```

实现：

* 缩放联动
* 动态聚合
* 实时更新流向线

---

# 九、性能方案

## 当前方案适用范围

| 数据量  | 表现  |
| ---- | --- |
| 1k   | 流畅  |
| 5k   | 可接受 |
| 10k+ | 需优化 |

---

## 后续优化方向

### 1. Canvas 渲染

大量线条时：

```text
Canvas 替代 Polyline
```

降低 DOM 压力。

---

### 2. WebWorker

聚合计算放入 Worker：

```text
主线程
   ↓
Worker聚合
   ↓
返回结果
```

降低卡顿。

---

### 3. deck.gl GPU渲染

超大规模数据：

```text
deck.gl ArcLayer
```

实现：

* GPU加速
* 百万级流向
* 动态动画

---

# 十、方案优势

## 优势

### 1. 与高德地图完全兼容

无需额外地图引擎。

---

### 2. 开发成本低

使用高德原生能力即可实现。

---

### 3. 易于维护

无需复杂 WebGL 逻辑。

---

### 4. 可逐步升级

后续可扩展：

* Canvas
* WebWorker
* H3
* deck.gl

---

# 十一、最终总结

本方案核心思想：

```text
先聚合点
   ↓
再重建OD
   ↓
最后使用高德 Polyline 绘制双向流线
```

技术结构：

```text
高德地图
+
MarkerCluster
+
OD聚合引擎
+
AMap.Polyline
```

实现：

* 动态缩放聚合
* 双向流向展示
* 流量驱动线宽与颜色
* 中大型OD流向可视化

```
```
