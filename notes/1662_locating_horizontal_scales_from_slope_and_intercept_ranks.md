# 1662　由斜率与截距的秩定位横坐标尺度

2026-12-26 UTC · 手册第 2 问 · [对偶切分](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english) · [不平衡关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english) · [English proof](#english)

<a id="main"></a>
## 1　每次出现各用一个割线区间

给定 $N$ 个平面点与 $J$ 行。每行是点集的一个子集，行内横坐标互异。一次出现 $(i,p)$ 称为旗，在该旗上给出有界闭区间 $C_{ip}$，包含本行过 $p$ 的所有割线斜率。在同一点上不同行的区间两两不交。

**引理 1。** 任取点与行的子集，分别有 $n,j$ 项，其间的旗数满足
$$
                    A\lesssim (nj)^{2/3}+n+j.                       \tag{1}
$$

**证明。** 每行的区间两两相交，故有公共参数。略增广区间，并在必要时微扰，只用来分组，仍保持所有严格分离。用点 $p$ 的对偶线 $\ell_p(t)=y_p-x_pt$。对同一行取公共内点 $t_i$，避开所有对偶交点的横坐标。各旗的线段 $\ell_p|_{C_{ip}}$ 两两相交，且都定义在 $t_i$。

照 [1302 对偶切分](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english)，在 $n$ 条线上独立按 $r/n$ 抽样，$1\le r\le n$。删掉自身入样或其线段被其他样本线穿过的旗。后一项每个有序点对至多付一次，期望总损失至多 $rA/n+rn$。每行余段在 $t_i$ 落入同一开间隙，因为沿线段到两两交点的途中不穿过样本线。故在同一个竖向分解单元内。对预定查询 $(t_i,\ell_p(t_i))$ 使用 1302 的固定查询估计，删去冲突数超过 $Kn/r$ 的单元，期望再损失至多 $16e^{-K/2}A$。单元数期望 $O(r^2)$。可同时取到损失和单元数各至多相应期望上界的三倍。

删单点行后，同一对点至多共行一次，两行也至多交于一点。故 $A\le n(n-1)$ 且 $A^2\le n(A+j^2)$，分别处理 $j\ge n^2$ 和 $j^2\le n$。否则取 $r=(j^2/n)^{1/3}$，取 $K$ 大常数吸收损失中的 $A$ 项。每个保留单元有 $n'\le Kn/r$ 个点、$j'$ 行，二阶矩给出 $O(n'+j'\sqrt{n'})$ 次关联。每行只入一个单元。合计 $O(nr+j\sqrt{n/r})$，补回单点行即得 (1)。$\square$

## 2　用同束中的三行找出一把尺度

假定 $x_p>0$，每行有参数 $s_i,b_i$。设在每个点 $p$ 的线束内，各行 $s_i$ 互异，且对两行 $i,j$ 有
$$
        \tfrac12 x_p\le {b_i-b_j\over s_j-s_i}\le 2x_p .           \tag{2}
$$
例如令 $h_i(p)=y_p-s_ix_p-b_i>0$。若同点上半径 $K h_i(p)/x_p$、中心 $s_i$ 的区间不交且 $K\ge2$，则
$|b_i-b_j+x_p(s_i-s_j)|=|h_j(p)-h_i(p)|\le x_p|s_i-s_j|/K$。

**定理 2。** 设有 (1)、(2)。对任意 $1\le r\le J$，每行可以只用其自身的两个参数和公共的两组各不足 $r$ 个数，列出 $O(r^2)$ 个二进横坐标档。所有行合计，横坐标不在本行所列档内的旗至多
$$
                      C((NJ)^{2/3}r^{-1/3}+N+J).                   \tag{3}
$$

**证明。** 对斜率和截距各自排序，平局固定，各切成 $r$ 个平衡秩块。每两个相邻块间各取一个分界值（平局允许相等）。第 $i$ 行对所有斜率分界 $s_*$ 与截距分界 $b_*$ 列出
$$
                z=|b_i-b_*|/|s_i-s_*|,
$$
略去零分母及零比值。列出与 $[z/4,4z]$ 相交的全部半开二进档 $[2^d,2^{d+1})$。

若同一束有三行分别落在三个不同的斜率块，也落在三个不同的截距块，按斜率排序。从两端选距中行斜率较远的一行 $i$，记它到中行的斜率差为 $D$。另两行间有斜率分界和截距分界，因 (2) 两个顺序相反，到这两个分界的差各在 $[D,2D]$ 及 $[x_p D/2,4x_p D]$。故 $i$ 的表命中。

在每点以遗漏旗的两个块号为一条二部图边，最大匹配大小至多二。一个极大匹配的端点至多四个，覆盖所有遗漏旗。把每旗指派给其中一个块。若有 $n_U$ 个点曾向块 $U$ 指派，则 $\sum_U n_U\le4N$。按 (1) 逐块计数，混合项至多
$$
       C(J/r)^{2/3}\sum_U n_U^{2/3}
                         \le C'(NJ)^{2/3}r^{-1/3}.
$$
两侧线性项合计 $O(N+J)$。$\square$

## 3　在一个公共档内保住密度

记 $L=\log(2m)$，$m\to\infty$。若 $N,J\le m^3 L^{o(1)}$ 且有至少 $m^4 L^{-o(1)}$ 旗，则有一个公共二进档 $[X,2X)$，只留该档的点后仍有至少 $m^4 L^{-o(1)}$ 旗。

事实上可用趋于无穷的 $r=L^{o(1)}$ 把 (3) 压到原总量的一半以下。每行只留所列档中出现最多的一档，再剩 $m^4L^{-o(1)}$ 旗。按档分组，两侧均互不重用。设各组的点数、行数之积为 $P_d$。由 (1) 及柯西不等式，
$$
      m^4 L^{-o(1)}\lesssim\sum_d P_d^{2/3}
      \le(\max P_d)^{1/6}\sqrt{NJ}.
$$
为了保证取到旗多的组，直接记各组旗数为 $A_d$，仅计 $A_d>2C(N_d+J_d)$ 的组。则
$\sum A_d\le(\max A_d)^{1/4}C'\sum P_d^{1/2}$，给出结论。整个论证不依赖坐标位数。

<a id="english"></a>
# Locating horizontal scales from slope and intercept ranks

**Flag intervals.** On $N$ planar points and $J$ rows of internally distinct abscissae, suppose each occurrence $(i,p)$ has its own bounded closed interval containing all secant slopes in row $i$ through $p$. Intervals at one point are disjoint across rows. Then on every restriction to $n$ points and $j$ rows,
$$
                          A=O((nj)^{2/3}+n+j)
$$
bounds the number of occurrences.

Indeed, the intervals within a row meet pairwise. Enlarge slightly and perturb for grouping only, preserving all strict separations. Choose a common interior $t_i$ away from intersections of the dual lines $\ell_p(t)=y_p-x_pt$. Apply the [dual cut](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english), sampling independently at rate $r/n$. Delete a flag if its own line is sampled or another sampled line crosses its segment. Each ordered pair is charged at most once by disjointness at a point, giving expected loss at most $rA/n+rn$. Remaining segments in a row meet pairwise without crossing any sampled line, so their values at $t_i$ are in a single open gap. The fixed queries $(t_i,\ell_p(t_i))$ charge at most $16e^{-K/2}A$ more in expectation on dropping cells meeting more than $Kn/r$ lines. The expected cell count is $O(r^2)$. Both bounds hold simultaneously up to a factor three.

Discard singletons. Any two points occur together at most once, and rows share at most one point. Thus $A\le n(n-1)$ and $A^2\le n(A+j^2)$, sufficient for $j\ge n^2$ and $j^2\le n$ respectively. Otherwise use $r=(j^2/n)^{1/3}$ and large constant $K$. Absorb the small multiple of $A$. A cell with $n'\le Kn/r$ points and $j'$ rows contributes $O(n'+j'\sqrt{n'})$ by the second moment. Each row contributes in only one cell. The sum is $O(nr+j\sqrt{n/r})$. Restore singletons.

**Rank partitions.** Assume this incidence bound, $x_p>0$ and pairwise distinct slopes within each pencil satisfying $x_p/2\le (b_i-b_j)/(s_j-s_i)\le 2x_p$ for every two rows there, as in (2). In particular (2) follows if $h_i(p)=y_p-s_ix_p-b_i>0$ and the intervals centered at $s_i$ of radii $K h_i(p)/x_p$ are disjoint at each point, $K\ge2$. For $1\le r\le J$ partition each of the two parameter orders on rows into $r$ balanced blocks, breaking ties arbitrarily. Take a boundary value between successive blocks. In row $i$ form all positive finite ratios $z=|b_i-b_*|/|s_i-s_*|$ over the two lists of boundaries. Include each dyadic bin meeting $[z/4,4z]$, for a total of $O(r^2)$ bins.

At a point, three rows in distinct blocks of both orders cannot all miss. Order them by slope. Take the end row $i$ with larger slope gap $D$ to the middle. Use boundaries between the other two rows in each order. Since the orders are opposite, the distances to the boundaries lie in $[D,2D]$ and $[x_pD/2,4x_pD]$, respectively. Thus row $i$ succeeds.

For every missed flag at a point draw an edge between its slope and intercept blocks. The endpoints of a maximal matching cover the edges with at most four blocks. Assign each miss to a covering block. The total of the assigned point counts $n_U$ over blocks is at most $4N$. Summing the incidence bound gives the upper bound $C((NJ)^{2/3}r^{-1/3}+N+J)$ for the number of misses in (3), since $(J/r)^{2/3}\sum_U n_U^{2/3}=O((NJ)^{2/3}r^{-1/3})$.

**A common dyadic bin.** For $L=\log(2m)$ suppose $N,J\le m^3 L^{o(1)}$ with at least $m^4 L^{-o(1)}$ flags. Take $r=L^{o(1)}$ large enough to lose at most half by (3). Keep a most frequent listed bin per row. There are still $m^4L^{-o(1)}$ flags, now split into bins with both point and row sets disjoint. For bins contributing more than twice the linear bound, $A_d^{3/4}\lesssim (N_dJ_d)^{1/2}$. Their total contribution is $O((\max A_d)^{1/4}\sqrt{NJ})$ by Cauchy–Schwarz. Thus one common bin retains at least $m^4L^{-o(1)}$ flags.
