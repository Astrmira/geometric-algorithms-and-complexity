# 高维半空间与球的强网准确首项和门槛分布

[具名预印本](main.pdf) · [独立 TeX 源码](main.tex) · [投稿字段](submission-fields.txt)

从 $N$ 个点中最少要选多少个，才能命中每个含至少 $r$ 个点的半空间？记所有 $N$ 点集中的最坏答案为 $H(N,r)$。对 $D\ge 4$ 维半空间和 $D-1$ 维球，令 $b=\lfloor D/2\rfloor-1$，$R=N/r$。当 $R\to\infty$ 时，定理 2 给出

$$
H(N,r)=(1+o(1))N\bigl(1-\exp(-b\ln R/r)\bigr).
$$

例如在四维取 $r=\lceil\ln N\rceil$，最坏情况下需要留下约 $63.2\%$ 的点。同一个构造可以同时达到任意预先固定的紧区间 $0<c_1\le r/(b\ln R)\le c_2<\infty$ 内所有门槛的渐近下界。区间外的逐门槛结论允许点集依赖于 $r$。

## 证明索引

| 稿件位置 | 主要内容 | 研究笔记 |
|---|---|---|
| 定理 1 和第 2 节 | 不限样本量时的准确首项 $b\varepsilon^{-1}\ln(1/\varepsilon)$，浅层点集计数与抽样上界 | [44](../../notes/44_halfspace_leading_constants.md) |
| 第 3–6 节 | 区间选择、初始分数的一致估计、共享输入和单位球实现 | [108](../../notes/108_interval_switches.md) · [110](../../notes/110_threshold_profile.md) |
| 定理 2 和第 7 节 | 稀疏构造、临界区和两端极限 | [110](../../notes/110_threshold_profile.md) |
| 第 8 节 | 固定相对精度下的对数坐标位长与对偶椭圆 | [109](../../notes/109_short_interval_tables.md) |
| 定理 3 和第 9 节 | $b=1$ 时可省下的点数，递增路径和条件熵估计 | [78](../../notes/78_mixed_radix_paths.md) · [99](../../notes/99_permuted_digit_paths.md) |

[笔记 116](../../notes/116_interval_review.md) 记录了对区间构造和概率论证的独立复核。正文给出渐近定理的数学证明。附件用精确算术检查有限实例，包括条件概率、分数递推、换表前后的路径与严格几何符号。

## 构建与核验

从仓库根目录运行以下命令。需要 Python 3.10 及以上版本和带 TikZ 的 pdfLaTeX。

~~~sh
python -B paper/strong-net-asymptotics/build.py --check
~~~

脚本收集正文和四个核验程序，在新的临时目录里解包，运行程序并从包中编译具名 PDF。题名、作者和摘要取自同一份 TeX。去掉 `--check` 可跳过有限实例，使用 `--archive-only` 可跳过 PDF 编译。

脚本在本目录生成 `strong-net-asymptotics-arxiv.zip`，只保留在本地。包内根目录的 `main.tex` 包含图和参考文献，单独编译即可。解压后也可以按[附件说明](supplement.md)在 `anc/` 下逐项运行核验程序，仅需 Python 标准库。
