# 欧氏导航图的 LP 整数间隙

[具名预印本](main.pdf) · [独立 TeX 源码](main.tex) · [投稿字段](submission-fields.txt) · [附件说明](supplement.md)

要让贪心路由从任意源点走到任意目标，每一步都得能找到一个离目标严格更近的邻居。在 $N$ 个欧氏点上，用自然覆盖线性规划（LP）估算所需的最少边数，最坏会低估多少？

对单源最少邻居数、有向全图最少弧数和无向全图最少边数，定理 1 给出同一个最坏比值。当 $d$ 和 $N$ 都趋向无穷时，这个比值为

$$
(1+o(1))\min\left\{\ln N,\ \frac d2\ln\kappa(d)\right\}.
$$

这里 $\kappa(d)$ 是 $d$ 维吻数，即两两夹角至少为 $60^\circ$ 的单位向量最多能有多少个。三种下界同时在一份恰好有 $N$ 个点的整数样本上成立。固定相对精度时，每个坐标只需 $O(\log N)$ 位。

若单源 LP 最优值至多为 $w$ 且 $w\to\infty$，定理 2 在最小值里再加入 $(d/2)\ln w$。第 5.3 节给出所有点对距离互异的单源版本。全图证明保留了不同源点到同一核心目标的等距关系。整数间隙衡量的是整数最优值与 LP 最优值之比。

## 阅读与复核

第 2 节末尾用半空间加权强网给出单源显式上界。单源 LP 最优值为 $W$、维数 $d\ge4$ 时，间隙至多为

$$
(\lfloor d/2\rfloor-1)\ln W+80d(1+\ln\ln(4W)).
$$

[Lean 核验入口](Checks.lean)把单源分数最优解归一化为概率分布，证明候选点反演后的带权半空间网可覆盖全部目标。另列出吻数界、浅层迹计数、小预算结论和趋近 $33/14$ 的三维单源例子。共享无向边的取整和三个模型的匹配渐近下界见正文。

| 位置 | 要核对的论证 | 研究记录 |
|---|---|---|
| 第 1.3 节 | 七点平面例子中，各源的两个最优值相同。共享无向边后的比值为 $16/15$ | [精确证书](seven_sites.py) |
| 第 2 节 | 全图抽样与逐点补边。舍入使用实际 LP 权重和按距离贪心得到的度数，无需计算吻数 | [44](../../notes/44_halfspace_leading_constants.md) · [111](../../notes/111_navigation_leading_terms.md) · [116](../../notes/116_interval_review.md) |
| 第 3 节及附录 A | 共用一个输入地址，给每个分量留两个私有坐标。附录给出所需表格的独立证明 | [强网论文](../strong-net-asymptotics/main.pdf) · [108](../../notes/108_interval_switches.md) · [109](../../notes/109_short_interval_tables.md) |
| 第 4 节 | 分块方向的使用次数、切空间中的覆盖关系和整数圆整 | [64](../../notes/64_kissing_navigation_blocks.md) · [111](../../notes/111_navigation_leading_terms.md) |
| 第 5 节 | 维数和点数的取整、分数预算、补到恰好 $N$ 个点、区分单源与全图的距离条件 | [40](../../notes/40_quadratic_euclidean_self_cover.md) · [111](../../notes/111_navigation_leading_terms.md) |

## 构建

[Lean 核验记录](lean-audit.txt)保留定理类型和公理查询输出，投稿包中也附有这份记录。

需要 Python 3.10 及以上版本和带 TikZ 的 pdfLaTeX。在总仓根目录运行

~~~sh
python -B paper/navigation-lp/build.py --check
~~~

脚本将正文、三份独立核验程序和附件说明打包，在临时目录中解包，执行核验并编译具名稿。题名、作者、摘要、页数和图数由构建脚本提取。ZIP 只在本地生成，Git 忽略它。去掉 `--check` 可跳过程序核验，加 `--archive-only` 可跳过 PDF 编译。

图和参考文献均已内嵌，可以单独编译 `main.tex`。解包后在 `anc/lean/analysis` 运行 `python -B replay.py`，用 Lean 4.36.0 和锁定的 Mathlib 构建并检查公理依赖。构建脚本的 `--check` 只执行有限实例核验。
