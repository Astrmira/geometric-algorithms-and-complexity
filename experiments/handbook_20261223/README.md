# 手册第 2、7 问的有限复算

[两问的研究进展](../../docs/handbook/README.md) · [各组核验与逐项记录](checks.md) · [原件清单](manifest.tsv) · [独立审查](audit.md)

这里保存 2026 年 12 月 23 日接收的原件、后续复算程序和记录。专题页整理证明与尚未解决的问题。这里的结果仅覆盖程序中列出的有限输入、参数和恒等式。

## 第 2 问　平面弱网的最坏大小

一般平面凸集的紧阶仍开放。[第二问复核记录](../../docs/handbook/weak-nets/checks.md)单列本题的程序和历史输出。先查[当前上下界和主幂判据](../../docs/handbook/problem-2.md)。下界构造可复算[三层前缀参数](three_growth_factors_for_the_prefix_table.py)，上界可复算[局部三角形网](local_triangle_and_cluster_counts.py)，两种方向共用的条件见[深度装填](depth_packing_and_ordered_sampling.py)。

## 第 7 问　按真实公共点计费的单形分割

任意固定维数的存在性结果见[定理 17.4 及证明路径](../../docs/handbook/problem-7.md)。[交替细分](alternating_cuttings.py)核对特定实例和计数。早期三维构造和一般证明所用的假设请分别查阅。

## 复算

在本目录使用 Python 3.10 或更高版本，保留断言。单独核查原件用第一条命令。第二条会核对原件的散列并按清单运行全部核验。

```text
python -X utf8 -B verify.py
python -X utf8 -B replay.py
```

[原件复算](复算记录.txt) · [完整记录](全量复算.txt) · [脚本说明](checks.tsv) · [v5 双版页码](../../docs/pages.tsv)

[清单](manifest.tsv)同时记录文件和来源压缩包的 SHA-256。只收录这里直接使用的十份材料，重复文件只留一份。逐项适用范围、未复核前提和最新补件间的差别见[独立审查](audit.md)。
