# 1996　曲率乘积在同一线性空间中的维数限制

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两批变化方向](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) · [相邻缺口](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) · [选锚点](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) · [有限核验](../experiments/handbook_20261223/curvature_products_and_anchor_budgets.py) · [English proof](#english)

<a id="main"></a>

## 1　两个计数

沿用 [1995](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 的假设和结论。取
$$
              J=\sqrt{|\kappa|/h},\qquad \gamma=\delta^{1/4}.
$$
逐标号记录集合 $S=\{i:J|P_i|\ge\gamma\}$。每组取最多的一类，再取长的同类组序列，令 $s=|S|$。如有必要同样区分 $J=0$ 和 $J>0$。下列结论只需 $\delta$ 充分小，组数和分离倍率充分大，全部取固定常数。特别地，允许每个标号来自不同方程。

**定理。** 有
$$
                              3s\le 2m+1 .                          \tag{1}
$$
还设可见坐标分为连续两段，左段 $L_0$ 个，右段 $R_0=m-L_0$ 个，$U_i/h$ 在左段随组强递减，在右段强递增。例如 $g,h$ 相邻时可以这样分。这里的强递增指先后组间任意两项都相隔足够大倍数，递减同理。若一组下标 $I\subseteq S$ 中每个 $J U_i$ 都递增或落在各自一份固定倍数区间内，则
$$
                      L_0+2|I|-1\le 2m-s .                         \tag{2}
$$
也有交换左右和增减的版本。此处 (2) 只要求 $JU_i$ 在从早到晚的任意比较中至多下降固定倍数。常数可依赖此倍数。假设 $I$ 非空时自然有 $J>0$。

<a id="product"></a>

## 2　把一个线性空间的维数从两倍降下来

当 $S$ 非空时，对 $i,j\in S$ 有
$$
           J|A_i|\gtrsim\gamma,\qquad J|P_j|\ge\gamma ,
$$
第一式由 1995 的 $|P_i|\lesssim |A_i|$。考虑保留标号上的同一个函数空间
$$
     \mathcal V=\operatorname{span}\{U_l/h:1\le l\le m\}
                  +\operatorname{span}\{\rho U_l/h:l\notin S\}.
$$
其维数至多 $2m-s$。下证对于每一对 $i,j\in S$，有 $T_{ij}\in\mathcal V$ 满足
$$
          \left|T_{ij}-\kappa A_i P_j/h\right|
                          \le \tfrac12 J^2|A_i P_j| .               \tag{3}
$$

用 $A_p$（$p\in S$）及 $U_l$（$l\notin S$）作线性形式的基。这是基，因为在任一保留标号按 $U_l(a)$ 缩放各列后，各行由 [1995 式 (4)](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 严格对角占优。展开
$$
                  C_{ij}=\sum_{p\in S} c_p A_p+\sum_{l\notin S} d_l U_l .
$$
固定系数以后，各非零项的模在固定倍数内是各自常数乘不同的 $U_l$。舍去有界个组，可让最大项至少是其余每项的 $2m$ 倍。确实每对主项的比值落在 $[1/(4m),4m]$ 内至多碰到一组。对全部 $i,j$ 同时办理。于是
$$
                         |c_p A_p|\lesssim |C_{ij}|\lesssim|A_i|.
$$
全零展开无需删组。令
$$
          T_{ij}=\frac{-D_{ij}+\sum_{p\in S}c_p B_p
                                    +\rho\sum_{l\notin S} d_l U_l}{h}.
$$
由 1995 式 (3)、(5)，左侧 (3) 的误差至多为
$$
     C\delta\left(1+\sum_{p\in S}|A_i|/|A_p|\right).
$$
除以 $J^2|A_i P_j|$，得到 $O(\delta/\gamma^2)=O(\sqrt\delta)$。这证明了 (3)。特别地，删掉 $s$ 列时允许系数 $c_p$ 任意大，只须比较它乘本列之后的值。

<a id="rank"></a>

## 3　只用单调路径上的乘积

若若干函数的模为正，依次相邻的模比有充分大组间增长，则这些函数线性无关，只要组数不小于函数数。每组取一标号，按函数次序作列。非恒等排列可通过逐一消去相邻逆序严格增大乘积的模，每次至少增大分离倍率。故对角项模大于其余项模之和，函数自身变号也无妨。

按下标写 $S=\{i_1,\ldots,i_s\}$。在 $S\times S$ 先固定第二个下标为 $i_1$，从 $i_1$ 开始增加第一个到 $i_s$，再固定第一个为 $i_s$，增加第二个到 $i_s$。所得 $2s-1$ 项 (3) 的模在固定倍数内等于 $J^2 U_i U_j$ 乘各自固定正数，因此每一步模比都按 $U$ 的次序强增长。它们都在 $\mathcal V$ 内，故 $2s-1\le2m-s$，得到 (1)。

对 $I\times I$ 作同样选择。第一项的模从早到晚至多降低固定倍数，故在这些项以前还可列入全部 $L_0$ 个左段 $U_l/h$。相邻比依旧强增长，故得 (2)。反序排列各组及各坐标即给另一版本。空集时相应不等式直接成立。$\square$

---

<a id="english"></a>

## A dimension bound for products from the curvature

In Note 1995 put $J=\sqrt{|\kappa|/h}$ and $\gamma=\delta^{1/4}$. Color each label by $S=\{i:J|P_i|\ge\gamma\}$. Use a majority color per group and a long common subsequence, with $s=|S|$. Separate $J=0$ from $J>0$ in the same way. Assume sufficiently small fixed $\delta$ and sufficiently many, sufficiently separated groups.

**Theorem.** We have $3s\le2m+1$. Suppose $U_l/h$ decreases strongly on a left segment of $L_0$ indices and increases strongly on the remaining $R_0$ indices. For any $I\subseteq S$ on which each $JU_i$ drops by at most a fixed factor in all comparisons of an earlier to a later group, $L_0+2|I|-1\le2m-s$. The reverse version holds as well.

**Proof.** For $i,j\in S$, $J|A_i|\gtrsim\gamma$ by $|P_i|\lesssim |A_i|$, and $J|P_j|\ge\gamma$. Work in the common space
$$
     \mathcal V=\operatorname{span}\{U_l/h:1\le l\le m\}
                  +\operatorname{span}\{\rho U_l/h:l\notin S\}
$$
of dimension at most $2m-s$. Expand $C_{ij}=\sum_{p\in S}c_p A_p+\sum_{l\notin S}d_l U_l$. This is a basis by strict diagonal dominance after scaling the columns by their values $U_l(a)$ at any retained label. The absolute values of nonzero summands are within fixed factors of separate constant multiples of distinct $U_l$. Each pair of leading terms has absolute ratio in $[1/(4m),4m]$ in at most one group. Discarding boundedly many groups makes the largest summand dominate every other by at least $2m$, simultaneously for all $i,j$. Thus $|c_p A_p|\lesssim |C_{ij}|\lesssim|A_i|$. A zero expansion causes no problem.

Set $T_{ij}=(-D_{ij}+\sum_{p\in S}c_p B_p+\rho\sum_{l\notin S}d_l U_l)/h$. This belongs to $\mathcal V$. Equations (3) and (5) of Note 1995 give
$$
     |T_{ij}-\kappa A_iP_j/h|
             \lesssim \delta\left(1+\sum_{p\in S}|A_i|/|A_p|\right).
$$
The relative error is $O(\delta/\gamma^2)=O(\sqrt\delta)$, proving (3) above.

Functions with positive absolute values and strongly increasing successive absolute ratios are independent given at least as many groups. Evaluate at one label per group. Removing inversions increases the modulus of a determinant term by at least the separation factor at each step. Thus the diagonal dominates the sum of the absolute values of all other terms, regardless of signs.

For $S\ne\varnothing$ traverse $S\times S$ from its least pair to its greatest, first increasing just the first index and then just the second. The $2s-1$ corresponding $|T_{ij}|$ are comparable to individual constant multiples of $J^2 U_i U_j$. Each successive ratio grows strongly. Hence $2s-1\le2m-s$. Repeat for $I\times I$. The first term drops by at most a fixed factor so the $L_0$ left functions $U_l/h$ may all precede it. This gives the second bound. Reverse the two orders for the other version. The empty cases are immediate. $\square$
