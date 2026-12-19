# 基督教神学地图 (Christian Theology Atlas) · v1.0

基于真实书库与学术引证数据构建的全时代基督教神学引用图谱（与「基督教护教学地图」采用同一套客观实证引擎）。

- **在线访问**: https://christian-theology-map.moieecoffee01.workers.dev
- **数据规模 (v1.0)**:
  - **292 位神学家与思想家**
  - **1,362 条去偏有向引证边**（100% `citing -> cited`，0 自环，按时间轴核验）
    - **原著层 (`book`)**: 819 条，直接抽取自 5 部历史神学原著（Justo L. González《基督教思想史》全 3 卷、Alister E. McGrath《历史神学》第 2 版、Gregg R. Allison《历史神学》）
    - **学术文献层 (`openalex_direct`)**: 459 条，来自 OpenAlex 真实神学学术文献
    - **师承与影响层 (`wikidata_p737`)**: 84 条，来自 Wikidata P737 / P1066
  - **7 大算法自发星云**（无预设 Louvain 社区发现）
  - **15 次大公会议与关键信条里程碑**（AD 325 尼西亚至 1962 梵二）
- **交互引擎特性**:
  - 100% 无失真线性时间轴 + 真实引文耦合比例纵向间距
  - 纯被引 (`cited_count = in_degree`) 节点缩放
  - 双轴同步缩放（1.0×–4.5×）与自由拖拽
  - 研究导引内置「神学史主干脉络实测图」与「7 大对话圈引力拓扑」
