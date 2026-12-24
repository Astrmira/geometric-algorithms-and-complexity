# 1305　给定两个局部度数的双向分块

2026-12-24 UTC · 手册第 2 问 · [整行切分](1302_a_weighted_local_cut_for_rows_and_their_duals.md#dual) · [形状无关的关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) · [近似表](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两侧独立调节

有 $N$ 个点标号，$J$ 个行标号，$A$ 个指定关联。假定这张表和转置表**各自**满足 1303 定理 1 的割线区间条件，两份平面坐标无需互为对偶。记
$$
    I=(NJ)^{2/3},\qquad a=I/J,\quad m=I/N,\qquad
    N=a^2m,\quad J=am^2 .
$$

**定理 1。** 任取 $1\le t\le a,\ 1\le u\le m$，$K\ge1$。可以删去
$$
               O\left(K I/t+ I/u + e^{-K/2}A\right)                \tag{1}
$$
条关联，将其余关联分给
$$
       O\left(\frac I{t^2u^2}\right)\quad\text{个局部表},\qquad
       N_{\rm loc}\le 2Kt^2u,\qquad J_{\rm loc}\le 2Ktu^2 .          \tag{2}
$$
每个关联只用一次。不同表可以共享顶点。常数均绝对，不依赖 $a/m$。局部大小是上界，没有断言所有小表都稠密。

**证明。** 先在转置表取 1302 推论 3，参数 $r=a/t$，再在原表的每个所得块内用同一推论，参数 $s=m/u$。这里取样规模可为实数，原证明用独立取样。具体核对两个线性损失如下。

第一次略去原度小于二的点，损失至多 $N$。余下的关联数至多 $J(J-1)$，因为每对行共享至多一个点。若 $r>J$ 则可全删，费用至多 $rJ=I/t$ 加 $N$。否则第一次损失为
$$
                        O(N+rJ+e^{-K/2}A).
$$
得到 $O(r^2)$ 块，每个点只在一块内。记第 $h$ 块使用 $n_h$ 个点和 $j_h$ 条行，则
$$
 n_h\le\lceil N/r^2\rceil\le2t^2m,\qquad j_h\le KJ/r=Ktm^2,
 \qquad \sum n_h\le N,\quad \sum j_h=O(KJr).
$$
第二次在每块略去长度不足二的行，合计损失至多 $\sum j_h$。块内余关联数至多 $n_h(n_h-1)$。若 $n_h<s$，全部删去，费用至多 $sn_h$。否则 (3) 的两项抽样损失之和也是 $O(sn_h)$，高冲突损失按原关联总数乘 $O(e^{-K/2})$ 求和。因 $sN=I/u,\ rJ=I/t$，得 (1)。最后每小表点数至多 $K n_h/s$，行数至多 $\lceil j_h/s^2\rceil$，总表数 $O(r^2s^2)$，即 (2)。$\square$

<a id="apply"></a>

## 2　适用范围

真实点线表在一般坐标下满足两向条件。对近似表也有以下直接判据。设每个关联满足
$$
                    |y_v-s_i x_v-b_i|\le\tau .
$$
若同一行的两点横距、同一点的两行斜率差均至少为 $w>0$，且 $4\tau<w^2$，则原表用中心 $s_i$、半径 $2\tau/w$ 的区间。转置表点坐标取 $(s_i,b_i)$，行区间以 $-x_v$ 为中心，半径相同。两份区间均满足条件，来自同一关联的两个误差相减给出所需割线控制。

若只知每行中长 $w$ 的闭横区间、每束中长 $w$ 的闭斜率区间至多含 $g$ 项，可把关联分成至多 $4g+1$ 色，使每色满足上述要求。以关联为顶点，连接共行而横距小于 $w$ 的对和共点而斜率差小于 $w$ 的对。向每一侧看，各冲突数至多 $g$，贪心着色即可。颜色只分关联，不改变实际坐标。

<a id="density"></a>

## 3　寻找一张稠密小表

固定 $K$ 足够大，使 (1) 的最后一项至多 $A/4$。当 $A\ge\Delta I$ 时，若 $t,u\ge C/\Delta$，第一、二项之和至多 $A/4$，其中 $C$ 绝对。必有一张小表含至少
$$
                          c\Delta t^2u^2                           \tag{3}
$$
条关联。特别地，$t=u=T$ 时两侧至多 $O(T^3)$，保留至少 $c\Delta T^4$ 项。该结论对原表任何仍有 $\Delta I$ 条关联的子表均适用，允许逐条删除关联并保留原母数 $N,J$。

<a id="english"></a>

## English proof

Suppose a bipartite table and its transpose each satisfy the disjoint secant interval condition of 1303. They may use unrelated planar representations. With $N=a^2m$ labels, $J=am^2$ rows, $A$ incidences and $I=(am)^2$, choose $1\le t\le a,\ 1\le u\le m,\ K\ge1$. We obtain (1) and (2), with disjoint incidence sets but possible vertex overlap.

Apply the dual cut of 1302 to the transpose with $r=a/t$, then to each resulting block in the original orientation with $s=m/u$. The sampling parameters may be real. First delete labels of degree less than two, at cost at most $N$. The remaining count is at most $J(J-1)$ by pair uniqueness, so the first loss is $O(N+rJ+e^{-K/2}A)$, including the case $r>J$ in which we discard the remainder. The $O(r^2)$ blocks use $n_h\le2t^2m$ labels and $j_h\le Ktm^2$ rows each. Their label sets are disjoint and $\sum j_h=O(KJr)$.

Within each block discard rows of size less than two at cost at most $j_h$. The remaining count is at most $n_h(n_h-1)$. For $n_h<s$ discard all at cost at most $sn_h$. Otherwise the two linear sampling terms of 1302 are $O(sn_h)$, and the high-conflict costs sum to $O(e^{-K/2}A)$. Now $sN=I/u,\ rJ=I/t$. Each final table uses at most $Kn_h/s$ labels and $\lceil j_h/s^2\rceil$ rows, giving (2).

For exact incidences use generic coordinates. For residuals $|y_v-s_i x_v-b_i|\le\tau$ and gaps at least $w$ in row abscissae and pencil slopes, take intervals of radius $2\tau/w$ centered at $s_i$ and at $-x_v$ in the transposed representation $(s_i,b_i)$. They work if $4\tau<w^2$. If intervals of length $w$ in the respective lists contain at most $g$ entries, color the conflict graph on incidences with at most $4g+1$ colors. The four one-sided conflict counts are at most $g$ each. Every color separately meets the gap condition.

For $A\ge\Delta I$ take $K$ an absolute constant large enough to bound the last term of (1) by $A/4$. If $t,u\ge C/\Delta$ for a sufficiently large absolute $C$, the other terms cost at most $A/4$. Averaging gives a local table with (3). This applies anew to any subset of at least $\Delta I$ incidences, retaining the original ambient vertex counts. $\square$
