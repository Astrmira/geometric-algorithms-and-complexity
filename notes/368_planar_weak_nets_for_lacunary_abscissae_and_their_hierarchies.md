# 368　稀疏横坐标及其多层推广的平面弱网

2026-12-17 · [English proof](#english) · [分散子集](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#main) · [端点计数](364_disjoint_intervals_with_two_endpoint_measures.md#main) · [随机扰动的另一种条件](361_near_linear_weak_nets_after_horizontal_perturbations.md#main)

<a id="main"></a>

## 1　按到直线的距离递归分组

给定平面 $n$ 个标号，允许重合。在每个内部节点选一非恒定实仿射函数 $x$，把本节点的标号分为以下非空孩子
$$
       x=0,\qquad 2^j\le x<2^{j+1},\qquad
                    2^j\le -x<2^{j+1}\quad(j\in\mathbb Z).         \tag{1}
$$
下一层可按节点重新选函数，包括改变方向和原点。深度为任一路径上分组次数的最大值。若每个叶节点的标号共线，称该树以直线结束。

**定理 1。** 令 $R\to\infty$，$L=\log(2R)$。若存在深度 $d=o(L/\log L)$、以直线结束的树，则平面凸集的弱 $1/R$ 网大小至多
$$
       \boxed{R\exp\big(O(\sqrt{(d+1)L}+(d+1)\log L)\big)
                          =R^{1+o(1)}.}                           \tag{2}
$$
常数绝对。树与坐标可依赖 $R$，点数任意。

特别地，所有不同正横坐标组成公比至少二的递增序列时，深度一即够，纵坐标及每列点数任意。更一般地，若每个非负横坐标都是至多 $d$ 个不同整数次幂 $2^j$ 之和，则每次按已确定的前缀平移，(1) 确定剩余最高位，深度至多 $d$。指数可负，无需限制位置或间隔。若所有横坐标具有共同原点和单位也可先变换。该结论对任意纵坐标确定性成立。

<a id="scale"></a>

## 2　先把两种代价分开

令 $U=R^2$，$t\to\infty$，$t=o(L)$，$T=e^t\log(2U)$。给定 $N$ 个标号，$1\le K\le N$，$N/K\le U$，在当前坐标下 $x>0$。存在一组
$$
                 (N/K)\exp\big(O(\log T+L/t)\big)                 \tag{3}
$$
个点，同时刺中所有含有一份 $K$ 元子集、该子集每个横坐标档至多有 $K/T^{20}$ 项的凸集。

具体地，在 [365](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) 中取 $M\le U^5$，$\theta=e^{-t}$，斜率和截距各有 $O(T)$ 个活跃档，三种特殊档表各长至多 $T^4$。[364 引理 1](364_disjoint_intervals_with_two_endpoint_measures.md#main) 给出的不交数至多 $\exp(O(1+L/t))$。搜索路径代价是 $\log(2U)$ 的常数次幂。这两项分开计算。

沿用 [367](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#main) 的几何步骤，以 $K$ 作门槛，基线数为 $O((N/K)^2\log^2(2U))\le U^5$。若有合格子集，必有 $K\ge T^{20}$。用 $K/T^6$ 检测重高度档和重高度比档，用 $m=\lfloor K/T^8\rfloor$ 取行。此时每个横坐标档在行中至多占 $2K/T^{20}\le m/T^6$。删去特殊横坐标档只损失至多 $m/T^2$ 项。[366 引理 1](366_local_slope_comparison_for_ordered_affine_bands.md#main) 对前 $M\le U^5$ 个保留行，以 $B\le Mm/2$ 及 $W\le N\exp(O(1+L/t))$ 给出
$$
         M\le (N/m)\exp(O(\log T+L/t))
            \le (N/K)\exp(O(\log T+L/t))<\lfloor U^5\rfloor .
$$
最后一步用 $\log T+L/t=o(L)$。故前缀足够。在没有重档的情形，删去至多 $T^4(K/T^{20}+2K/T^6)$ 个标号，用至多 $N\exp(O(\log T+L/t))$ 份直线记录，按 $\Omega(K/\log^2(2U))$ 作网。平移后的平行四边形网和各线段网中的对数因子都可吸收进 (3)。这里用的是共同上限 $U$，并不要求 $N/K$ 随 $R$ 增长。

<a id="transfer"></a>

## 3　各层使用相同参数

取
$$
       t=\sqrt{L/(d+1)},\qquad A=3T^{20},\qquad
       k_j=\left\lceil\frac{n}{R A^j}\right\rceil
                           \quad(0\le j\le d).
$$
于是 $t\to\infty$，$d\log A=O(\sqrt{(d+1)L}+d\log L)=o(L)$，$3RA^d\le U$ 对充分大的 $R$ 成立。

对第 $j$ 层每个至少有 $k_j$ 个标号的节点，记其标号数为 $N$。叶节点沿直线按顺序每 $k_j$ 项取一点即可。内部节点对正负两侧分别以 $K=\lceil k_j/3\rceil$ 用 (3)，标号不足的侧略过。变量 $x$ 或 $-x$ 配以独立仿射纵坐标，所得点变回原坐标。所有比值均至多 $3N/k_j\le U$。

若一个凸集含本节点至少 $k_j$ 个标号，或者零侧含至少 $K$ 项，或者有一非零侧含至少 $K$ 项。在后一种情形取其中任意 $K$ 项。若未被本节点击中，则有一档多于 $K/T^{20}$ 项。两种情况下都有某个孩子含至少
$$
                    \left\lceil k_j/(3T^{20})\right\rceil
                           \ge k_{j+1}
$$
个标号。递归直至击中。这里始终在同一凸集内选标号，子节点无需识别上层曾选的子集。

每层节点标号互不相交，所以 $\sum N/k_j\le RA^j$。总费用为
$$
        O\big(RA^d\exp(O(\log T+L/t))\big)
$$
由等比求和即知，代入 $t$ 得 (2)。$\square$

**推论 2。** 对任意按 (1) 构造的树，可省去叶节点的网。以 (2) 的代价，所有没被击中的重凸集都在某个第 $j$ 层叶节点中含至少 $k_j$ 个标号。若改用任一类叶节点上界，按各叶实际标号数和这个绝对门槛相加即可。这个归约保留了纵坐标的全部自由度。

(2) 没有给出任意平面点表的近线性上界。对等距横坐标，按横轴常规二分可能需要很多层。要去掉深度条件，需要另外控制点数集中的孩子，或在分组时同时利用不同孩子之间的几何关系。

<a id="english"></a>

## English proof

At an internal node partition the labels by (1), using any nonconstant real affine functional at that node. Keep the nonempty children, including the zero set if present. The depth is the largest number of splits on a path. The functionals, including their directions, may change at every node.

**Theorem 1.** Put $L=\log(2R)$ with $R\to\infty$. If a labelled planar table admits such a tree of depth $d=o(L/\log L)$ with collinear leaves, it has a weak $1/R$ net for convex sets of size
$$
                   R\exp\big(O(\sqrt{(d+1)L}+(d+1)\log L)\big)
                            = R^{1+o(1)} .
$$
The constants are absolute and independent of the number of labels and of the coordinate magnitudes.

Depth one suffices when successive distinct positive abscissae have ratios at least two. More generally, suppose each abscissa is a sum of at most $d$ distinct powers $2^j$ with integer exponents. Translate by the already fixed prefix at each node. The next bin determines the largest remaining power, so depth $d$ suffices. Exponents may be negative and have arbitrary gaps. A common change of origin and unit is allowed. The ordinates and column multiplicities are unrestricted.

**Separate the two losses.** Put $U=R^2$, let $t\to\infty$ with $t=o(L)$, and set $T=e^t\log(2U)$. For $N$ labels in $x>0$ and $1\le K\le N$ with $N/K\le U$, all convex sets containing a choice of $K$ labels with at most $K/T^{20}$ chosen abscissae per bin can be pierced with
$$
                    (N/K)\exp\big(O(\log T+L/t)\big)
$$
points. To see this, take $M\le U^5$ and $\theta=e^{-t}$ in [365](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main). There are $O(T)$ active bins for each slope and intercept and at most $T^4$ entries in each exceptional list. [Lemma 1 of 364](364_disjoint_intervals_with_two_endpoint_measures.md#main) bounds the disjoint family by $\exp(O(1+L/t))$. Search paths cost powers of $\log(2U)$.

In [367](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#main) use threshold $K$, giving $O((N/K)^2\log^2(2U))\le U^5$ baselines. A qualifying choice requires $K\ge T^{20}$. Test height and ratio bins at $K/T^6$ and use rows of size $m=\lfloor K/T^8\rfloor$. An abscissa bin contributes at most $2K/T^{20}\le m/T^6$, including after reciprocation. Exceptional abscissa bins cost at most $m/T^2$ labels. Apply [Lemma 1 of 366](366_local_slope_comparison_for_ordered_affine_bands.md#main) to every prefix of $M\le U^5$ retained rows with $B\le Mm/2$ and $W\le N\exp(O(1+L/t))$. Then
$$
        M\le (N/m)\exp(O(\log T+L/t))
           \le (N/K)\exp(O(\log T+L/t))<\lfloor U^5\rfloor
$$
since $\log T+L/t=o(L)$. The cutoff is never reached. Without a heavy bin, discard at most $T^4(K/T^{20}+2K/T^6)$ labels, and use at most $N\exp(O(\log T+L/t))$ line records at threshold $\Omega(K/\log^2(2U))$. Logarithmic factors for the parallelogram and segment nets are absorbed. This argument works even when individual values of $N/K$ are bounded.

**Transfer down the tree.** Use the same parameters at all levels:
$$
      t=\sqrt{L/(d+1)},\qquad A=3T^{20},\qquad
      k_j=\left\lceil n/(R A^j)\right\rceil
                       \quad(0\le j\le d).
$$
We have $t\to\infty$, $d\log A=O(\sqrt{(d+1)L}+d\log L)=o(L)$ and $3RA^d\le U$ for large $R$.

At a depth-$j$ node with $N\ge k_j$ labels, a collinear leaf uses every $k_j$-th label in order. At an internal node apply the preceding bound separately on each nonzero side with $K=\lceil k_j/3\rceil$, omitting sides with too few labels. Complete each signed functional to an invertible affine coordinate system and map back. The ratios are bounded by $3N/k_j\le U$.

If a convex set has at least $k_j$ labels here, one of the zero, positive and negative parts has at least $K$. On a nonzero side take any $K$ of them. Unless hit, some bin contains more than $K/T^{20}$. Thus in every unhit case some child contains at least $\lceil k_j/(3T^{20})\rceil\ge k_{j+1}$ labels of the same convex set. This proves coverage by descent.

The nodes at one depth have disjoint labels, so $\sum N/k_j\le RA^j$. Geometric summation gives total cost $O(RA^d\exp(O(\log T+L/t)))$, as claimed. $\square$

**Corollary 2.** For any such partition tree of the stated depth, omitting the leaf nets leaves only convex sets containing at least $k_j$ labels in some depth-$j$ leaf. Other leaf estimates can be inserted at those absolute thresholds. Controlling the depth or the interaction of siblings for arbitrary planar tables remains open.
