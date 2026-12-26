# 1730　射影分母的空间混合与原始输入的弱网

2026-12-26 UTC · 手册第 2 问 · [原点抽取](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) · [分母组集中](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main) · [有限核对](../experiments/handbook_20261223/denominator_localization_and_mixed_input.py) · [English proof](#english)

<a id="main"></a>

## 1　适用范围

令 $\mu$ 是平面有限支撑概率，$f(\mu,R)$ 为打中所有质量至少 $1/R$ 的凸集所需的弱网最小大小。固定 $\delta>0$，允许忽略质量至多 $R^{-\delta}$ 的点。其余每个点预先选好一个表示
$$
    (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
    z_p\in[-H,H]^q\cap\mathbb Z^q,\qquad q\ge2,\ H\ge1,
$$
其中 $T$ 是同一实矩阵。取二进对数并令
$$
 V=\lceil\log(32RqH)\rceil,\quad G_j=\{p:\lfloor\log|d_p|/V\rfloor=j\},
                        \qquad K_0=\sqrt R/q^2 .
$$
$G_j$ 只含未忽略点。令 $V=R^{o(1)}$，这包含多项式高度情形。

**定理 1。** 设 $0\le\gamma\le 2$ 固定。若每个半开平行四边形 $A$ 都满足
$$
    \mu(A)\le K_0^{-2}
       \quad\Longrightarrow\quad
    \max_j\mu(G_j\cap A)\le \frac{R^{o(1)}}{q K_0^\gamma},         \tag{1}
$$
则
$$
     q\le R^{\beta(\gamma)-\delta},\quad
     \beta(\gamma)=\frac{88+39\gamma}{434+156\gamma}
        \quad\Longrightarrow\quad
      f(\mu,R)=O(R^{3/2-c})                                         \tag{2}
$$
对某个 $c>0$ 成立。若 $0\le\gamma\le1$，也可以只要求在一个预定非恒定仿射坐标的半开区间原像上检验 (1)，并把质量门槛改成 $K_0^{-1}$。各 $o(1)$ 在所考察的输入族上一致。

| 条件 | 维数指数 |
|---|---:|
| 无混合条件，沿用 [1723](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#main) | $44/217$ |
| 一个方向，$\gamma=1$ | $127/590$ |
| 平行四边形，$\gamma=2$ | $83/373$ |

条件只涉及一个质量尺度。即使换过坐标，测量的也是原输入的质量。第二、三行均有额外假设。所有平面输入的上界见 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

## 2　大弱网迫使什么

**定理 2。** 不设 (1)。设 $f(\mu,R)\ge R^{3/2-o(1)}$ 且 $q\le R^{1/4-\eta}$，其中 $\eta>0$ 固定。预先指定一个非恒定仿射坐标。存在参数 $b,t$ 使
$$
   b\ll q,\quad \sqrt b\lessapprox t\lessapprox b,\qquad
                 R^{22}t^{39}\lessapprox q^{90}b^{38},             \tag{3}
$$
此处 $\lessapprox$ 略去 $R^{o(1)}$。在原平面有一张平行四边形网格，列是所指定坐标的区间原像。可选 $\asymp_* b$ 个组，每个所选组 $G_j$ 都可配一个格 $A$，其所在列为 $I$，满足
$$
       \mu(A)\le K_0^{-2},\qquad \mu(I)\le K_0^{-1},\qquad
                       \mu(G_j\cap A)\gtrapprox 1/t^2.             \tag{4}
$$
同一格只配 $\lessapprox t^2/K_0^2$ 个组。特别地，若 $q=R^{44/217+o(1)}$，则有 $q^{1-o(1)}$ 个组分别在某个质量至多 $q^{-41/44+o(1)}$ 的格中拥有至少 $q^{-1-o(1)}$ 的质量。

**从定理 2 得定理 1。** 若没有幂次节省，取一列 $f(\mu,R)\ge R^{3/2-o(1)}$ 的输入。因 $\beta(\gamma)<1/4$ 可用定理 2。对 $A$ 或 $I$ 用假设得 $t^2\gtrapprox qK_0^\gamma$。结合 (3) 和 $b\ll q$ 有
$$
           R^{44}q^{39}K_0^{39\gamma}\lessapprox q^{256},
   \qquad R^{44+39\gamma/2}\lessapprox q^{217+78\gamma}.
$$
这与 (2) 的前提矛盾。

## 3　抽样回传

在 [1462，第 2 节](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 所用的有放回抽样中加入如下事件。记有理化后的概率为 $\nu$，总变差误差小于 $1/(4R)$，用原 $R$ 记数量级。样本大小为 $n_0\le R^{3/2+o(1)}$。同时对每个组和每个半开平行四边形之交 $U$，样本计数满足
$$
                N(U)\le 4 n_0\nu(U)+C\log^2(2R).                  \tag{5}
$$

这里给出与支撑大小无关的证明。若第一份样本违反 (5)，固定一个见证 $U$。第二份独立样本以至少一半概率在它上面的计数不超过第一份的一半，由 Markov 不等式即可。反过来，先固定两份样本合并后的 $2n_0$ 个位置，随机平分。在这些位置上所有 $U$ 至多有 $R^{O(1)}$ 种迹。确实，一个半平面的迹由三个系数空间的 $2n_0$ 个平面划分控制，边界可微移，四个半平面再乘 $O(q)$ 个组仍为多项式。若某迹总数 $r>C\log^2(2R)$ 且第一份占至少 $2r/3$，概率为 $\exp(-\Omega(r))$，可先独立公平分配再条件化为等大，两边等大事件只多耗 $O(\sqrt{n_0})$ 倍。并合即知 (5) 以趋于一的概率成立。

故 (5) 可与 [370 的抽样](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) 和 1462 的事件同时实现。各点的表示、组及坐标在抽样前选定。1462 给出在可用的不同原点上的表，$m=R^{1/2+o(1)}$。整个过程中横坐标只作共同正仿射变换。应用 [1729](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main)，其中 $V$ 可用上述原值，得 (3)。

在 1729 中选 $D=K_0 L$，$L=R^{o(1)}$ 足够大。格的原像是半开平行四边形。质量大于 $K_0^{-2}$ 的格至多 $K_0^2$ 个，质量大于 $K_0^{-1}$ 的列至多 $K_0$ 个。由 1726 的球和条带界，这些格和列共含至多
$$
               m^{3+o(1)}(L^{-2}+L^{-1})
$$
个后段点。此处可在 1729 第 3 节行秩删减之后、格内计数之前删去它们。彼时的损失与 $L$ 无关，每点度数至多 $m^{1+o(1)}$，故可先选 $L$ 使损失可略。重作格内计数得全部结论，且每个保留格和列都满足前两个质量限制。

每个保留的非空组格交 $U$ 有至少 $m^{3-o(1)}/t^2$ 个不同样本点。因 $t\lessapprox q\le R^{1/4-\eta}$，这一数目远大于 $\log^2(2R)$，且 $1/t^2$ 远大于有理化误差。由 (5) 和 $n_0$ 上界得 $\mu(U)\gtrapprox 1/t^2$。每组任选一格即得 (4)。$\square$

<a id="english"></a>

# Spatial mixing of projective denominators and weak nets on the original input

Let $\mu$ be a finitely supported planar probability, and $f(\mu,R)$ the least size of a weak net hitting every convex set of mass at least $1/R$. Fix $\delta>0$ and allow exceptions of total mass at most $R^{-\delta}$. Fix in advance one representation at each remaining site
$$
   (p,1)=Tz_p/d_p,\qquad d_p\ne0,\quad
   z_p\in[-H,H]^q\cap\mathbb Z^q,\qquad H\ge1,\quad q\ge2
$$
for a common real matrix $T$. With binary logarithms put
$$
 V=\lceil\log(32RqH)\rceil,\quad G_j=\{p:\lfloor\log |d_p|/V\rfloor=j\},
                   \qquad K_0=\sqrt R/q^2 .
$$
The $G_j$ include only available sites. Assume $V=R^{o(1)}$, which allows polynomial height.

**Theorem 1.** Fix $0\le\gamma\le2$. Suppose every half-open parallelogram $A$ satisfies
$$
    \mu(A)\le K_0^{-2}
       \quad\Longrightarrow\quad
    \max_j\mu(G_j\cap A)\le \frac{R^{o(1)}}{q K_0^\gamma}.         \tag{1}
$$
Then for some $c>0$,
$$
     q\le R^{\beta(\gamma)-\delta},\quad
     \beta(\gamma)=\frac{88+39\gamma}{434+156\gamma}
        \quad\Longrightarrow\quad
      f(\mu,R)=O(R^{3/2-c}).                                        \tag{2}
$$
For $0\le\gamma\le1$ it also suffices to test (1) just on preimages of half-open intervals under one fixed nonconstant affine coordinate, using mass threshold $K_0^{-1}$. The subpower factors are uniform over the family in question.

Thus mixing at just one mass scale gives $127/590$ at $\gamma=1$ for one coordinate and $83/373$ at $\gamma=2$ for parallelograms. Both gains over $44/217$ in [1723](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#english) require additional hypotheses. For unrestricted planar input see [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).

**Theorem 2.** Drop (1). Assume $f(\mu,R)\ge R^{3/2-o(1)}$ and $q\le R^{1/4-\eta}$, for fixed $\eta>0$. Prescribe a nonconstant affine coordinate. There exist parameters $b,t$ with
$$
   b\ll q,\quad \sqrt b\lessapprox t\lessapprox b,\qquad
                 R^{22}t^{39}\lessapprox q^{90}b^{38},             \tag{3}
$$
now ignoring $R^{o(1)}$ factors. There is a parallelogram grid on the original plane whose columns are preimages of intervals in this coordinate. Each of $\asymp_*b$ selected groups $G_j$ can be assigned a cell $A$ with column $I$ such that
$$
       \mu(A)\le K_0^{-2},\qquad \mu(I)\le K_0^{-1},\qquad
                       \mu(G_j\cap A)\gtrapprox 1/t^2.             \tag{4}
$$
At most $\lessapprox t^2/K_0^2$ groups are assigned to any cell. In particular at $q=R^{44/217+o(1)}$ there are $q^{1-o(1)}$ groups each having mass at least $q^{-1-o(1)}$ in some cell of mass at most $q^{-41/44+o(1)}$.

**Deduction of Theorem 1.** Failure gives a sequence requiring $R^{3/2-o(1)}$ net points. As $\beta(\gamma)<1/4$ we can use Theorem 2. Apply the hypothesis to $A$ or $I$ to get $t^2\gtrapprox qK_0^\gamma$. By (3) and $b\ll q$,
$$
     R^{44}q^{39}K_0^{39\gamma}\lessapprox q^{256},\qquad
     R^{44+39\gamma/2}\lessapprox q^{217+78\gamma},
$$
contradicting (2)'s premise.

**Proof of Theorem 2.** In [1462, Section 2](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) add the following event to the sampling with replacement. Denote the rationalized probability by $\nu$, with total variation error below $1/(4R)$, retaining the original $R$ for asymptotics. Sample size is $n_0\le R^{3/2+o(1)}$. Simultaneously for all intersections $U$ of a group and a half-open parallelogram require sample counts
$$
                N(U)\le 4 n_0\nu(U)+C\log^2(2R).                  \tag{5}
$$

If the first sample violates (5) fix a witness $U$. By Markov with probability at least one half an independent second sample has at most half the first count on $U$. Conversely condition on the combined $2n_0$ positions and split them uniformly in halves. There are only $R^{O(1)}$ traces, since half-plane traces are controlled by the arrangement of $2n_0$ planes in the space of three coefficients after slight boundary shifts, and we take four half-planes and one of $O(q)$ groups. For a trace of size $r>C\log^2(2R)$ the probability that the first sample gets at least $2r/3$ is $\exp(-\Omega(r))$, by independent fair assignment followed by conditioning on equal sizes at cost $O(\sqrt{n_0})$. A union bound proves (5) with probability tending to one, regardless of original support size.

Hence (5) holds simultaneously with the [sampling of 370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#english) and the events in 1462. All representations, groups and the coordinate are fixed before sampling. The latter extraction gives a table on distinct available original sites with $m=R^{1/2+o(1)}$. Only positive affine changes are made to the common abscissa. Apply [1729](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#english) with our original $V$, obtaining (3).

In 1729 take $D=K_0 L$ with $L=R^{o(1)}$ sufficiently large. The preimages of cells are half-open parallelograms. There are at most $K_0^2$ cells of mass above $K_0^{-2}$ and at most $K_0$ columns of mass above $K_0^{-1}$. By the ball and strip counts of 1726 these cells and columns together contain at most $m^{3+o(1)}(L^{-2}+L^{-1})$ later points. Delete them after the rank pruning of 1729 and before its final cell incidence count. All prior losses are independent of $L$, and point degrees are at most $m^{1+o(1)}$. Thus $L$ can be chosen in advance to make this loss negligible. The cell count gives all its conclusions with the two upper mass conditions.

Each retained occupied intersection $U$ contains at least $m^{3-o(1)}/t^2$ distinct sampled sites. Since $t\lessapprox q\le R^{1/4-\eta}$, this dominates $\log^2(2R)$ and $1/t^2$ dominates the rationalization error by a power. Apply (5) and the upper bound on $n_0$ to obtain $\mu(U)\gtrapprox 1/t^2$. Choosing one cell per group proves (4). $\square$
