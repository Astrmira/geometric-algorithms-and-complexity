# 1328　从同行交比的平均高度推出整张表的共同低高度标架

2026-12-24 UTC · 手册第 2 问 · [比例差](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#factors) · [缩放与修剪](1325_stable_critical_subgraphs_expansion_and_arithmetic_edge_rescaling.md#apply) · [抽整行](1326_sublinear_many_anchor_rows_generate_almost_all_points_by_linear_interpolation.md#main) · [核的共同分母](1327_linear_interpolation_with_a_single_denominator_for_the_whole_kernel.md#apply) · [English proof](#english)

<a id="main"></a>

## 1　高宽比可随规模增长

用 1325 第 1 节的临界表条件，另要求任意子表有绝对常数的点线关联上界，两行至多共一点。设 $\log(2m)\le a^{1/1000}$，点侧为较小侧。给一份两侧单射的复射影实现，所有行内的有序交比均属于同一数域 $K$。记
$$
     Z=\frac1{|E|}\sum_i d_i\,\mathbb E_i h_0([v_1,v_2;v_3,v_4]).
$$
按指定点四元组在行内有序不重复均匀抽取。高度采用 1324 绝对对数高度的规范，$h$ 在无穷处用欧氏范数。

**定理。** 充分大时可在同一标架下以 $K$ 坐标表示所有给定点和线，并且
$$
        \mathcal H=\frac1{|E|}\left(\sum_v d_v h(P_v)
                            +\sum_i d_i h(L_i)\right)
                     \le a^{3/2}(1+Z).                            \tag{1}
$$
若 $\log(2m)=a^{o(1)}$，右边可改为 $a^{1+o(1)}(1+Z)$。两个断言都与 $[K:\mathbb Q]$ 无关。低高度标架允许在域内调节，并非指定四个点必须作标架。

由 (1)，删去至多 $\epsilon |E|$ 次关联可使每个在用点、线的高度至多 $a^{3/2}(1+Z)/\epsilon$。固定比例时，所余表中的任意四点标架也可用，所有归一坐标高度至多为该预算的绝对常数倍。后一项用三阶子式定标架、叉积定线、除非零齐次分量，用到的有理式复杂度均有绝对界。

<a id="tail"></a>

## 2　从正比例以上的低高度点传到加权平均

先说明一份标架中若除 $o(1)$ 比例以外的点都有高度至多 $W\ge1$，则同一标架的 $\mathcal H=O(W)$。这是一个尾部估计，不用控制所有剩余顶点的图距离。

两点的连线高度至多为两点高度之和，交点同理，由各处楔积的范数界即得。设点、线中高度大于 $t$ 的顶点占比分别为 $u(t),v(t)$。两侧的这些顶点的度数和除以总边数记为 $S(t)$。由 1325 式 (1)，$u(W)=o(1)$ 给高点的度数和占比 $o(1)$。高于 $2W$ 的每条线至多有一个高度不超过 $W$ 的邻点，故 $S(2W)=o(1)$。

对 $t\ge2W$，任何高度大于 $2t$ 的顶点，除至多一个邻居外，其余邻居高度都大于 $t$。写 $f_t$ 为两侧高于 $t$ 的子表的边占比，最小度趋于无穷给
$$
           S(2t)\le 4 f_t=o(u(t)+v(t))=o(S(t)) .                   \tag{2}
$$
最后一步用最小度相对平均度的固定下界。小量对整个尾部一致，若 $S(t)=0$ 则以后也无非零项。充分大时可将 (2) 写为 $S(2t)\le S(t)/4$。对二进层求和或对 $S$ 积分即得结果。

<a id="proof"></a>

## 3　产生高度更低的标架

先用 1315 的交比域结论。该篇的匹配传播只用 1325 式 (1)、最小度及秩估计，与 1327 第 3 节同理。故固定四点后坐标都在 $K$。取所有 $K$ 内共同射影换图中 $\mathcal H$ 的下确界 $H_*$，从一份 $\mathcal H\le H_*+1$ 的标架开始。

令 $q=a^{3/4}$，小于最短行长。用 1325 式 (4)，取
$$
                    w_{iv}=\mu_{iv} t_{iv}.
$$
它们均在 $K^2$，在每条行上由同一列秩二矩阵给出共同缩放后的真实点向量。其共同仿射高度的**逐关联平均**至多
$$
          V=C\log(2m)\big((H_*+1)/q+q(1+Z)\big),                   \tag{3}
$$
因为 $|E|\le (2m)^6$，且 $h_{\rm aff}(w_{iv})$ 至多为标量高度及两个参数分量高度之和。

去掉高度超过 $U=a^{1/32}V$ 的关联，损失至多 $a^{-1/32}|E|$。按 1325 引理 1 修剪，仍满足相同类型的条件。对余表用 1327 式 (3)，得到新的共同标架，除 $o(1)$ 比例外点高度至多
$$
     W=a^{19/32+o(1)}\log(2m)\,U
        \le a^{5/8+2/1000+o(1)}
                      \big((H_*+1)/q+q(1+Z)\big).
$$
换图对原表全部顶点有定义，且删去的点只占 $o(1)$，故第 2 节适用于完整原表。于是
$$
             H_*\le a^{-3/25+o(1)}(H_*+1)
                              +a^{7/5+o(1)}(1+Z) .                \tag{4}
$$
这里两项均已向上放松，$5/8+2/1000<3/4-3/25$ 且 $5/8+2/1000+3/4<7/5$。吸收第一项并取下确界加一以内的标架即得 (1)。

若 $\log(2m)=a^{o(1)}$，固定任意充分小的 $\delta>0$，在 1326、1327 取抽样指数 $1/2+\delta$，去掉关联时取 $U=a^\delta V$，令 $q=a^{1/2+3\delta}$。则 $H_*+1$ 的系数至多 $a^{-\delta+o(1)}$，$1+Z$ 的系数至多 $a^{1+5\delta+o(1)}$。令 $\delta$ 任意小即得其余结论。$\square$

这里的实几何只负责给出满足计数条件的图。若抽象图已满足这些条件，复实现和任意数域的证明相同。还没有把非零关联残差当成数域内各处都小的量。

<a id="english"></a>

## English proof

Under the two conditions of Section 1 in 1325, the point-line count on every subtable and pair uniqueness, let $\log(2m)\le a^{1/1000}$ and put the smaller class in the role of points. In a sidewise injective complex realization suppose all ordered row cross-ratios lie in one number field $K$. With $Z$ their average logarithmic height, sampling a row proportionally to degree and a uniform ordered quadruple inside it, a common frame over $K$ gives the degree-weighted height bound (1). The estimate is independent of the field degree. When $\log(2m)=a^{o(1)}$ the factor can be reduced to $a^{1+o(1)}$.

First suppose all but a vanishing fraction of points have height at most $W\ge1$. By the rectangle estimate the exceptional points have a vanishing fraction of the degrees. A join or meet has height at most the sum of the input heights, so each line of height above $2W$ has at most one neighbor of height at most $W$. Thus the combined degree mass $S(2W)$ of higher vertices divided by the edge count tends to zero. For $t\ge2W$ every vertex of height above $2t$ has at most one neighbor of height at most $t$. The degree mass above $2t$ is at most four times the edge fraction of the internal rectangle above $t$. The latter is $o(S(t))$ uniformly by (1) of 1325 and the minimum degrees. Hence $S(2t)\le S(t)/4$ on the tail for all sufficiently large instances. Summing over dyadic intervals gives $\mathcal H=O(W)$ in the same frame.

By 1315 the realization first normalizes over $K$. Its propagation proof uses only the rectangle conditions and degree bounds here. Let $H_*$ be the infimum of $\mathcal H$ over $K$-projectivities, and start within one of it. With $q=a^{3/4}$, (4) of 1325 gives row vectors $w_{iv}=\mu_{iv}t_{iv}$ whose individual joint affine heights have average at most $V$ in (3). Delete edges above $U=a^{1/32}V$, a vanishing fraction, and prune by Lemma 1 of 1325. Now (3) of 1327 gives one frame in which almost all points have height at most $a^{19/32+o(1)}\log(2m)\,U$. The frame applies to the entire graph. Returning to the full graph and using the tail estimate gives (4), since $19/32+1/32=5/8$ and the two logarithms cost at most $a^{2/1000}$. Absorb the term with $H_*$ and take a frame within one of the infimum to obtain (1).

For $\log(2m)=a^{o(1)}$, use sampling exponent $1/2+\delta$, deletion threshold $a^\delta V$ and $q=a^{1/2+3\delta}$. The coefficient of $H_*+1$ is at most $a^{-\delta+o(1)}$, and that of $1+Z$ is at most $a^{1+5\delta+o(1)}$. This works for every sufficiently small fixed $\delta>0$. Finally removing vertices over a height cutoff costs at most their total height mass divided by the cutoff. Changing to any frame among remaining points uses only a bounded number of rational operations. $\square$
