# 395　局部都可实现的分层匹配，全局至多同时实现近线性条边

2026-12-17 · [English proof](#english) · [小表实现](394_small_subtables_with_arbitrary_layers_and_slope_separation.md#main) · [原极值问题](379_reduction_to_linear_matchings_and_separated_directions.md#main) · [长行的全局分区](380_crossings_and_partitions_for_separated_affine_rows.md#cells)

<a id="main"></a>

## 1　量词相反的两个结论

沿用 [394](394_small_subtables_with_arbitrary_layers_and_slope_separation.md#main) 的 $n,\ell,k,\gamma$。

**定理 1。** 存在线性分层匹配表，有 $\Theta(n^{3/2+\gamma})$ 条边，且

* 每个非空层有 $\Omega(n/\ell^2)$ 条边。每份至多 $k$ 条边的小表，都能以共同的预定横坐标和区间满足 379 的全部条件，纵坐标允许随小表重选。区间间隔和共点斜率分离倍数都可任意加大。
* 给每个标号一对任意实坐标，每层任选一个正闭区间，各层区间两两不交。只要要求一条边中**前三个指定标号**的横坐标互异，按实际横序取竖直内插误差，且误差属于该边的层区间，满足要求的边就至多
$$
                     O\left(\frac{n\log n}{\log\log n}\right).     \tag{1}
$$
这里不要求给出窗口，不要求保持层的顺序或间隔，也不检验其余三点组和方向条件。

尤其当 $\ell$ 固定时，每个使用的层都有线性多条边。这个表本身**没有**给出 [379](379_reduction_to_linear_matchings_and_separated_directions.md#main) 所要求的共同平面实现，不能作其极值量的大下界。它说明只禁止固定大小的不可实现分层子表，连 $O(n^{3/2})$ 的组合界都得不到。若先用更大的共同几何结构作筛选，这里没有排除再用小构型的可能。

<a id="colors"></a>

## 2　在一个固定的线性表上随机分层

取 394 的表，记 $M=\lceil n^{3/2+\gamma}\rceil$，保留的边数 $M/2\le m\le M$。置
$$
                  K=\lceil32\ell^2 n^{1/2+\gamma}\rceil=o(n).
$$
固定任意边序，依次在前面邻边没有用过的颜色中均匀选一个，颜色范围为 $1,\ldots,K$。每条边与至多 $4\ell^2 n^{1/2+\gamma}$ 条边共用标号，每次至少有 $K/2$ 种选择。每色是一个匹配。

给每条边一项预言，指定一种颜色或空项。对任何预先固定的 $t$ 条边，全都命中其所指定颜色的概率至多 $(2/K)^t$，只需沿顺序条件化，不用假设独立。因此一份固定预言命中至少 $t$ 次的概率至多
$$
                  \binom mt(2/K)^t\le (C n/t)^t.                 \tag{2}
$$
最后一步用 $m/K=O(n)$。

<a id="signs"></a>

## 3　全部坐标与层区间能给出多少种预言

用 $2n+2K$ 个实变量给全表指定坐标和每种颜色的区间 $[A_b,B_b]$。只考虑区间为正、两两不交的选择，空颜色可任意补足。对每条边的前三个标号求
$$
       T=\det\begin{pmatrix}
       1&x_1&y_1\\ 1&x_2&y_2\\ 1&x_3&y_3
       \end{pmatrix},
                 \qquad d=\max_{i<j}|x_i-x_j|.
$$
横坐标互异时，实际横序的竖直内插误差是 $|T|/d$。它属于至多一个区间，以该颜色为预言，无匹配或有重横坐标时留空。因此一份同时实现所命中的边数不超过对应预言的命中数。

预言由 $O(mK)$ 个次数至多四的多项式的正、负、零三值符号决定。用横坐标差和其平方的两两比较找出跨度，再对各 $i<j$ 比较
$$
              T^2-A_b^2(x_i-x_j)^2,\qquad
              T^2-B_b^2(x_i-x_j)^2 .
$$
由 [Warren 符号型界的含零版本，定理 3](https://eccc.weizmann.ac.il/report/2018/051/revision/1/download/#page=8)，$v$ 个实变量上 $s\ge v$ 个至多四次的多项式只有 $(C s/v)^v$ 种符号型。也可对每个多项式同时加减同一充分小正数，在每个可实现符号型各取的一个代表上编码三值，然后用严格符号界。这里 $v=O(n)$，$s=n^{O(1)}$，故预言总数至多
$$
                           \exp(C_0 n\log n).                     \tag{3}
$$

取 $t=\lceil C_1 n\log n/\log\log n\rceil$，则 $\log(t/(Cn))\ge\tfrac12\log\log n$ 对充分大 $n$ 成立。取 $C_1>2C_0+2$，由 (2)–(3) 取并可选到一份对所有预言同时满足 (1) 的分层。去掉边数小于 $M/(4K)$ 的颜色，至多损失 $M/4$ 条边。余表保留结论。给余下颜色任意次序，用 394 定理 1 即得局部性质。$\square$

**与小网格消元的区别。** [393](393_local_projective_rigidity_for_five_slopes_on_four_columns.md#rank) 在特定参考位置附近给出了定量相容条件。本定理允许每次检验独立选择高度。若要把前者用于一般平面弱网，需利用比局部子表可实现性更强的条件。例如 380 中未抽短前的长行共享同一组实际点，分区还把大部分关联留在局部稠密的块内。

<a id="english"></a>

## English proof

Use $n,\ell,k,\gamma$ from [394](394_small_subtables_with_arbitrary_layers_and_slope_separation.md#main).

**Theorem 1.** There is a linear layered matching table with $\Theta(n^{3/2+\gamma})$ edges satisfying both statements below.

* Every nonempty layer contains $\Omega(n/\ell^2)$ edges. Every subtable of at most $k$ edges admits a realization as in [379](379_reduction_to_linear_matchings_and_separated_directions.md#main), with common predetermined abscissae and intervals and with heights chosen separately per subtable. Both separation factors may be arbitrarily large.
* Give all labels any common planar coordinates and each layer a positive closed interval, requiring only that intervals be pairwise disjoint. Count an edge if **its first three specified labels** have distinct abscissae and the vertical interpolation error in their actual horizontal order belongs to its layer interval. At most $O(n\log n/\log\log n)$ edges count. No windows, interval order, separation, other triples or slope tests are required here.

For fixed $\ell$ every nonempty layer has linear size. The table does not give a large lower bound for 379, since the entire table lacks a common realization. It shows that excluding unrealizable constant-size layered subtables alone cannot yield even an $O(n^{3/2})$ combinatorial bound.

**Proof.** Use the table in 394, writing $M=\lceil n^{3/2+\gamma}\rceil$ and $M/2\le m\le M$ for its edge count. Fix any edge order. With $K=\lceil32\ell^2n^{1/2+\gamma}\rceil=o(n)$ colours, assign each edge a colour uniformly among those unused by earlier intersecting edges. There are at most $4\ell^2n^{1/2+\gamma}$ neighbours per edge. At least $K/2$ choices remain at each step, and each colour is a matching.

Fix a prediction assigning each edge a colour or a blank. The probability of success on any prescribed $t$ edges is at most $(2/K)^t$ by sequential conditioning. Thus the probability of at least $t$ successes is at most
$$
                        \binom mt(2/K)^t\le(Cn/t)^t
$$
since $m/K=O(n)$.

Use $2n+2K$ real variables for all point coordinates and interval endpoints $A_b,B_b$. Consider pairwise disjoint positive intervals. For the first three labels of each edge let $T$ be the determinant with rows $(1,x_i,y_i)$ and let $d$ be the greatest horizontal distance. With distinct abscissae the error is $|T|/d$ in their actual horizontal order. Predict the unique interval containing it, or a blank if none exists or abscissae repeat.

All predictions are determined by the signs, including zero, of $O(mK)$ polynomials of degree at most four. Use abscissa differences and comparisons of their squares for the span, then test
$$
              T^2-A_b^2(x_i-x_j)^2,\qquad
              T^2-B_b^2(x_i-x_j)^2
$$
for each pair and colour. The [sign-pattern bound including zeros, Theorem 3](https://eccc.weizmann.ac.il/report/2018/051/revision/1/download/#page=8) gives at most $(Cs/v)^v$ patterns for $s\ge v$ polynomials of degree at most four in $v$ variables. Equivalently, choose one representative of each pattern and shift every polynomial by the same sufficiently small positive amount in both directions, then apply the strict Warren bound. Here $v=O(n)$ and $s=n^{O(1)}$. Thus there are at most $\exp(C_0 n\log n)$ predictions.

Set $t=\lceil C_1 n\log n/\log\log n\rceil$. For large $n$, $\log(t/(Cn))\ge(\log\log n)/2$. Taking $C_1>2C_0+2$ and using the union bound gives a colouring satisfying the global estimate simultaneously for every prediction. Delete colours of size below $M/(4K)$, losing at most $M/4$ edges. The bound persists. Order the remaining colours arbitrarily and apply 394 for the local realizations. $\square$

[393](393_local_projective_rigidity_for_five_slopes_on_four_columns.md#rank) gives a quantitative constraint near a specified reference grid. Here each local test may choose its own heights. Applying such rigidity to general weak nets needs additional structure. For instance, before extracting short tuples the long rows share actual positions and [380](380_crossings_and_partitions_for_separated_affine_rows.md#cells) keeps most incidences in locally dense blocks.
