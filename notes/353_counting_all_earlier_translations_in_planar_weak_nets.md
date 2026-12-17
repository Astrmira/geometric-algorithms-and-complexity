# 353　平面弱网中同一标号的多次平移

2026-12-17 · [English proof](#english) · [行的几何提取](301_planar_weak_nets_without_horizontal_spread.md#geometry) · [改进上界](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main)

<a id="main"></a>

## 1　保留重数的行表

设 $R\to\infty$，$L=\log(2R)$，平面有 $n$ 个标号，允许重合。所有正横距占 $B=R^{o(1)}$ 个二进档，空时取 $B=1$。本篇不用横坐标的算术表示。固定 $0<a<1$，考察至少含 $k=\lceil n/R\rceil$ 个标号的凸集。写
$$
 m_0=\lfloor k/(10^6 B^2)\rfloor,\qquad
 R_0=5n L^2/m_0,\qquad K=\lceil L^{20}R_0^a\rceil .
$$
若 $m_0=0$，直接取全表。以下 $m_0>0$，$R_0\le R^{1+o(1)}$，$K=R^{a+o(1)}$。

**命题 1。** 给定 $R\le M\le R^{O(1)}$ 为整数。或者有大小 $O(R^{1+a+o(1)}+M\log(2M))$ 的弱 $1/R$ 网，或者存在下列行表。

* $n_0\le R_0 K$ 个新标号，各取自原表，允许共同反射纵坐标。$M$ 行 $S_i$ 各有 $K$ 个横坐标不同的新标号，附非递减的 $H_i>0$。
* 各行在一条仿射函数的竖直半宽 $H_i/100$ 的带内。行跨度为 $w_i$ 时，行内所有点对斜率与某个 $s_i$ 相差至多 $5H_i/w_i$。
* 令
  $$
         d_i(u,w)=\#\{j<i:u\in S_j,\ H_j\ge16w\}.
  $$
  对每个 $i$、仿射函数 $g$、$w\ge0$ 和正整数 $t$，
  $$
     \boxed{\#\{u\in S_i: |y_u-g(x_u)|\le w,\ d_i(u,w)\ge t\}
          \le C(KL^2/t+L).}                                      \tag{1}
  $$
  常数允许依赖 $M$ 的多项式指数。删行、删各行中的标号后，(1) 仍以原来的 $K$ 成立。

与 [301 式 (3)](301_planar_weak_nets_without_horizontal_spread.md#table) 相比，新的信息在 $t$ 大时。若各行后来只留 $m\gg L$ 项，就把重复门槛提高到略大于 $K L^2/m$。这正好允许把密度选择中的行长降到 $K$ 的一个负幂比例。

<a id="greedy"></a>

## 2　贪心时一并计算全部平移

若 $m_0<K L^2$，则 $n\le R^{1+a+o(1)}$，取全表即可。否则先用 [301 第 4 节](301_planar_weak_nets_without_horizontal_spread.md#geometry) 的三角形强网，门槛 $m_0/(K L^2)$，费用 $R^{1+a+o(1)}$。只需对所有指定 $k$ 项的凸包 $Q$ 作网。对每个未命中的 $Q$，同一节给出一份长 $m_0$ 的候选行，在可能的反射后，每个标号向下长 $4H_i$ 的竖段在 $Q$ 中，整行落在所述窄带中。横距分档及后续的斜率论证原样使用。

按反射方向分别处理，行按 $H_i$ 非递减排列。保留一行时，把它的所有标号向下平移 $H_i$，逐项加入记录表。当前行若存在仿射函数 $g$ 和 $w\ge0$，使
$$
       \sum_{u\text{ 在当前行},\ |y_u-g(x_u)|\le w} d_i(u,w)
                              \ge m_0/2,                            \tag{2}
$$
就跳过。其中 $d_i$ 暂按此前已保留的原行计算。由正贡献知 $16w\le H_i$。在贡献标号的两个极端横坐标之间，区域
$$
                     g(x)-2H_i\le y\le g(x)-2w
$$
落在 $Q$ 中。确实，两端都落在相应的竖段中，再用凸性。每次计入的平移量都属于 $[16w,H_i]$，故这些记录**全部**落在此区域内。即使 $w=0$、两端重合或不同记录得到同一个点也成立。保留行自身用本行窄带及全部新记录也可这样做。

若两侧各不足 $M$ 行，将记录还原到原坐标，对至多 $2Mm_0$ 条记录作平行四边形强网，允许退化及重数，代价 $O(M\log(2M))$。否则截取某侧前 $M$ 个保留行。对每个带，保留条件给出 (2) 的严格反向不等式，特别是其中具有至少 $t$ 次合格平移的原标号比例小于 $1/(2t)$。

<a id="sample"></a>

## 3　抽样时只查第 $t$ 次

与 [301 第 5 节](301_planar_weak_nets_without_horizontal_spread.md#sample) 相同，在全表有放回等概率抽取
$$
                    n_0=\lceil 4n K L^2/m_0\rceil\le R_0 K
$$
次。每次抽取作一个新标号，在各行间保持身份。以概率趋于一，每行抽中 $2K L^2$ 至 $6K L^2$ 项。且每行中任一抽中项 $v$ 与构造该行的基边所张成的三角形内只有 $O(L)$ 个该行抽中项。这两条仍分别由二项尾界及固定 $v$ 的条件二项尾界得出。

固定保留行和 $1\le t\le M$。给行中每一原标号附第三坐标，取它在先前保留行中第 $t$ 大的平移量，不足 $t$ 次取 $-1$。于是 (1) 左侧使用的筛选是三个半空间的交。在给定行抽中次数 $s$ 后，抽中项在行内独立均匀。下面说明，以任意所需的 $1-R^{-A}$ 概率，所有这些筛选在样本上都只保留 $O_A(s/t+L)$ 项。

取独立等长的第二份样本。若第一份有一个筛选留下 $z\ge C_A(s/t+L)$ 项，固定这样的一个筛选。它在第二份上留下至多 $z/2$ 项的条件概率至少为一半，由期望上界 $s/(2t)$ 和 Markov 不等式即知。给定混合的 $2s$ 个位置后均匀平分。由有界 VC 维，在这些位置上只有 $s^{O(1)}$ 种迹。对一份大小 $b$ 的迹，第一半含至少 $2b/3$ 的概率为 $\exp(-\Omega(b))$ 以内，由无放回抽样的尾界即得。再对 $b\ge C_A L$ 的迹取并并将 $C_A$ 取大，得到断言。选择足够大的 $A$，可对所有行和所有 $t$ 取并。$t>M$ 时无需检查。

最后用 301 中同一个三角形删点法。每行将两个抽中项在其中一个落入另一个的基边三角形时连边，任意诱导子图平均度 $O(L)$，故可取 $K$ 个两两不连边的项。它们横坐标互异，且由到两个基边端点的横距各在同一档得到所述斜率界。三坐标筛选在删点前已同时成立，删点只可能降低 $d_i$。这证明了 (1)。$\square$

<a id="english"></a>

## English proof

Use the notation of Section 1. We can take all the labels if $m_0=0$ or $m_0<KL^2$, since then $n\le R^{1+a+o(1)}$. Otherwise the triangle net and the two horizontal distance bins of [301, Section 4](301_planar_weak_nets_without_horizontal_spread.md#geometry) cost $R^{1+a+o(1)}$ and give a candidate row of length $m_0$ in each surviving hull of $k$ labels. After a possible vertical reflection its labels have downward segments of length $4H_i$ in the hull and lie in a band of vertical half-width $H_i/100$.

Treat the two signs separately, in order of increasing $H_i$. When retaining a row, record the downward translates of all its labels by $H_i$, with multiplicities. Skip a row if (2) holds for some affine function $g$ and $w\ge0$, counting earlier retained rows. Then $16w\le H_i$. Between the extreme abscissae of the contributing labels the parallelogram from $g-2H_i$ to $g-2w$ is in the hull by convexity and the two available vertical segments. Every counted record lies in it, since its shift is between $16w$ and $H_i$. This also covers zero width, coincident extreme abscissae and repeated records. A retained row has such a parallelogram using its own band and translations. If there are fewer than $M$ retained rows of each sign, take a strong net for parallelograms on the at most $2Mm_0$ records in the original coordinates. The threshold is $m_0/2$ and the cost is $O(M\log(2M))$.

Otherwise keep the first $M$ retained rows of one sign. For each row, band and positive integer $t$, fewer than a $1/(2t)$ fraction of the labels are in the band with $d_i(u,w)\ge t$, by the strict reverse of (2). Attach to each label its $t$-th largest previous shift for this row, using $-1$ when it has fewer than $t$ shifts. Membership in the band together with the multiplicity test is an intersection of three halfspaces in these augmented coordinates.

Make $n_0=\lceil4nKL^2/m_0\rceil\le R_0 K$ independent uniform draws with replacement. Each new label has a common identity across rows. The binomial estimates of [301, Section 5](301_planar_weak_nets_without_horizontal_spread.md#sample) still give between $2KL^2$ and $6KL^2$ draws per row and $O(L)$ draws of that row in the triangle spanned by its baseline and any one of its sampled labels, with probability tending to one.

Conditional on the sample size $s$ in a row, the draws there are independent and uniform. For fixed row and $t\le M$, the chance that some augmented range contains $z\ge C_A(s/t+L)$ draws is at most $R^{-A}$ for any fixed $A$ and sufficiently large $C_A$. Indeed, for a witness chosen from the first sample the expected count in an independent second sample of equal size is at most $s/(2t)$, so with probability at least one half its second count is at most $z/2$. Randomly split the pooled sample into equal halves. There are $s^{O(1)}$ traces by bounded VC dimension. For any trace of size $b\ge C_A L$, the probability that the first half gets at least $2b/3$ of it is at most $\exp(-\Omega(b))$ by the hypergeometric tail bound. The union bound proves the claim and allows all rows and all relevant $t$ simultaneously.

Join sampled labels of each row when either lies in the baseline triangle of the other. Every induced graph has average degree $O(L)$, so we can keep an independent set of size $K$. As in 301, its abscissae are distinct and the two horizontal bins give the slope error $5H_i/w_i$. Deletions can only decrease the number of earlier qualifying uses. Thus the table has all the asserted properties, including (1). $\square$
