# dot B2 实验与复算

[支线研究导读](../../docs/b2-dot-research.md) · [主仓实验入口](../README.md) · [批次目录](batches.md) · [复算文件索引 TSV](replay-index.tsv) · [全量文件清单](../../docs/b2-dot-manifest.tsv)

本目录是 dot 的分支级研究复算导引，原始脚本、原始行数据、日志及证书不迁移、不改名，仍在 [dot-research/np-bpp](../../dot-research/np-bpp/)。方便沿既有相对路径重放。批次 README 列明输入、适用范围和校验；不能将有限测试或 UNKNOWN 当作一般定理。

| 核验案例 | 入口 | 范围 |
| --- | --- | --- |
| 固定 N40320 原生 B2 | [原始输入与重建](../../dot-research/np-bpp/2026-12-27T2104Z/raw/) · [精确 NO 独立复算](../../dot-research/np-bpp/2026-12-27T2112Z/nav/nav-fixed-N40320-standalone-portable-exact-LP-and-DPLL-verifier-20261227.py) · [合法 D=72 物理核验](../../dot-research/np-bpp/2026-12-27T2152Z/independent/root-independent-NAV-D72.json) · [全批适用范围](../../dot-research/np-bpp/2026-12-27T2152Z/README.md) | 原始库存无精确解；72 为合法缺陷上界，最优性仅限指定读出表示；无全局固定间隙下界。 |
| 固定 N1836 原生 B2 | [原生分块复算](../../dot-research/np-bpp/2026-12-27T1432Z/controls/independent-fixed-N1836-owner-matroid.py) · [必要合并复算](../../dot-research/np-bpp/2026-12-27T1444Z/controls/independent-fixed-N1836-forced-gauge-fusion.py) | 固定原始行，合法误差下降；独立结构复算，不是精确全解。 |
| 固定 SATLIB ID0 | [独立原始投影秩](../../dot-research/np-bpp/2026-12-27T1500Z/controls/independent-Petrank-ID0-actual-projection-rank.py) · [实际诊断结果](../../dot-research/np-bpp/2026-12-27T1500Z/controls/graph_petrank_ID0_projection_recourse_replay_result.json) | 固定一份原始公式，实际 7194 三元组，残余秩 852；未确证精确解或 NO。 |
| 随机输入族 | [单一植入复算](../../dot-research/np-bpp/2026-12-27T1436Z/controls/independent-single-planted-rank-safe.py) · [无植入复算](../../dot-research/np-bpp/2026-12-27T1436Z/controls/independent-unplanted-rank-safe.py) | 小规模有限回放，不将有限 NO 等同于已证明的渐近固定间隙。 |
| 整数格精确重建 | [精确 Smith 与物理行复算](../../dot-research/np-bpp/2026-12-27T1516Z/controls/independent-saturated-signed-lattice-row-pairing.py) | 两个实际构造的明确充分条件。 |
| 真实匹配 DP | [固定结构回放结果](../../dot-research/np-bpp/2026-12-27T1452Z/controls/graph_3dm_cyclic_blind_component_DP_result.json) | 每组找到一份并独立核验精确解，不是枚举了所有目标。 |

原档案每批次有 `SHA256SUMS`，在对应目录中可执行 `sha256sum -c SHA256SUMS`（Windows 可用等价 SHA-256 工具）。运行各脚本前查看同批输入路径及依赖；涉及 SciPy、SymPy、Node.js 的复算在原件内保留说明。不在此处变更 main 的正式实验索引和生成器。
