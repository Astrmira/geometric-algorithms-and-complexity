# 435　一般平面弱网的大反例强制许多不交的指数放大

2026-12-18 · [English proof](#english) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [方向分离](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) · [有序提升](433_long_rows_in_ordered_affine_lifts.md#main) · [独立抽样](434_affine_dependencies_on_sparse_earlier_layers.md#mainthm)

<a id="main"></a>

## 1　精确的代数关系与带误差的数值代价

记 $f_2(R)$ 为任意有限平面点集对所有凸集的最坏最小弱 $1/R$ 网大小。沿用 434 的带符号三点泛函 $L_P$。对行族 $\mathcal F$，定义
$$
 \Lambda(P;\mathcal F)=
 \inf\left\{\sum_Q |c_Q|:
       L_P=\sum_Q c_Q L_Q,\ Q\text{ 在 }\mathcal F\text{ 的某行中}\right\}.
$$
等号要求在全部高度向量上成立。不能表示时为 $+\infty$。同一行只有三个标号也允许。行和标号均指抽样后的身份。

**定理 1。** 固定 $0<a<1/2$。若某个固定 $\beta>0$ 使沿一列 $R\to\infty$ 有
$$
                             f_2(R)>R^{1+a+\beta},                    \tag{1}
$$
则对任意固定 $\epsilon>0$，有下述表。横坐标**不需短表示**。

* $R^c\le r\le R^{1+o(1)}$，$c>0$ 固定。标号数 $N=rm$，行数 $J=rD$，每行 $m$ 项，$m,D\ge r^{a+c}$，规模至多是 $r$ 的固定次幂。标号来自原输入，可共用横向正仿射变换和纵向反射。保有 378 的方向分离，不同行至多共用一个标号。行按层排列。
* 除 $o(J)$ 行外，每行至少有 $m^3 r^{-\epsilon}$ 个三元组 $P$ 满足
  $$
               \boxed{\quad 2^{r^a}\le
                       \Lambda(P;\mathcal E)<\infty .\quad}         \tag{2}
  $$
  $\mathcal E$ 为严格早于本层的**全部**行。每行还可取 $\Omega(mr^{-\epsilon})$ 个标号不交的这样的三元组。
* 对每个这样的目标 $P$，还能取至少 $r^a$ 份早期子表 $\mathcal F$，每份都满足 (2) 中把 $\mathcal E$ 换成 $\mathcal F$ 后的结论。各份行不交，标号在 $P$ 外不交。每份至多有 $r^{1+\epsilon}$ 个标号、$r^{1+\epsilon}$ 条行，每条行只用其中至多 $r^\epsilon$ 项。

这既排除了把精确仿射方程始终视为独立限制的情形，也要求把全部早期行同时用于推导仍然代价很大。对某一份表找到一个很差的基不能证明 (2)。本篇没有证明 (2) 不可能，故未由此改进任意实点集的 $3/2$ 指数。

<a id="table"></a>

## 2　把重复次数保留到分层之后

取固定 $0<\zeta<\min(1/100,\beta/100,(1/2-a)/100)$。在 [378 定理 1](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) 中取参数 $a+20\zeta,4\zeta,A=1$ 并指定全部行和项。条件 (1) 足够。记其输出为 $N=r_0m_0$ 个标号，$J_0=r_0 D_0$ 行。于是 $R^{c_0}\le r_0\le R^{1+o(1)}$，$m_0,D_0\ge r_0^{a+18\zeta}$。这里两次换行长的对数因子及 $\exp(O(\sqrt{\log R}))$ 均为 $r_0^{o(1)}$。写 $L=\log(2R)$。各行按非递减的 $H_i$ 排序，竖直仿射半宽至多 $H_i/100$，从而每个行内三点泛函在真实高度 $Y$ 上的绝对值至多 $H_i/50$。又有 [373 式 (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)，参数 $T=L^{O(1)}$。

置 $t=\lceil r_0^{4\zeta}\rceil$。按 373 第 2 节，丢掉每标号最早 $t$ 次出现，合计 $N t=o(J_0m_0)$。对其余出现 $(i,u)$，记在 $u$ 处倒数第 $t$ 次先前出现的行号为 $j$。按 $w\le i-j<2w$ 取二进档。每行每档少于 $m_0/L^2$ 项的部分合计 $O(J_0m_0/L)$。故可固定一档，至少保留 $\Omega(J_0/L)$ 行，每行选
$$
                             m=\lfloor m_0/L^2\rfloor
$$
项。将原行号分成块 $bw+1,\ldots,(b+1)w$，末块可短。每块内每标号至多用 $t$ 次。按 $b$ 模三取行数最多的一类。对剩下的非空块置
$$
         h_b=H_{\max(1,(b-2)w+1)},\qquad U_b=H_{\min(J_0,(b+1)w)} .
$$
每个保留项已有至少 $t$ 次原行出现的高度不小于 $h_b$。因而由 373 式 (1)，任何竖直半宽 $h_b/16$ 的仿射带，在本块每条保留行内最多有
$$
                    O(Tm_0L^2/t+L)\le m r_0^{-3\zeta}              \tag{3}
$$
项。计数使用删项前的历史。

对本块每条行禁止 $|L_P(Y)|\le h_b/16$ 的三元组。固定左右端点，所有被禁中间点都在过两端点的同一个带里。故每行至多禁止 $m^3 r_0^{-3\zeta}$ 个。这也说明每个剩余块都有 $U_b>(50/16)h_b$，因为行内三点总数为 $\binom m3$。相邻剩余块的下一 $h$ 至少为上一 $U$。

<a id="gap"></a>

## 3　按块数留出大间隔

按剩余非空块次序，每
$$
                          G=\lceil100r_0^{a+\zeta}\rceil
$$
块合为一层，末层可短。保留奇数层与偶数层中总行数较多的一类。现在 $J=\Omega(J_0/L)$，$r=N/m=r_0 L^{2+o(1)}$，$D=J/r$，故 $m,D\ge r^{a+16\zeta}$。每层每标号至多使用 $tG\le D r^{-\zeta}$ 次。被禁三元组数也满足 [434 定理 2](434_affine_dependencies_on_sparse_earlier_layers.md#mainthm) 的限制，可用 $s=\zeta$。

对目标层内任何未禁止三元组 $P$，在它与严格较早的保留层之间至少隔开了 $G$ 个完整的非空块。因而对任何早期行内三元组 $Q$，
$$
                |L_P(Y)|> 2^{r^a} |L_Q(Y)|.                      \tag{4}
$$
确实，从早期块的 $U$ 到目标块的 $h$ 至少增长 $(50/16)^G$ 倍，且 $r^a=o(G)$。这里没有要求同一层内两个块的高度可比。

在 434 取小于 $\min(\epsilon,\zeta)$ 的正参数。该定理保证所需的未禁止目标和各份推导，尤其 $\Lambda(P;\mathcal E)$ 有限。把任一恒等式作用到真实高度 $Y$，由 (4) 和三角不等式，系数绝对值之和至少为 $2^{r^a}$。允许一份推导使用全部早期行时这个证明仍成立。行内取不交目标由 434 末段给出。减小固定 $c$ 即得定理。$\square$

<a id="condition"></a>

## 4　对每份稀疏子表的直接检验

把一份 $\mathcal F$ 内全部三点泛函排成实矩阵 $A$ 的行。每行中间项的系数为一，两端系数在 $[-1,0]$ 内。$A$ 的行数 $b$ 至多为 $r^{1+4\epsilon}$。记最小的正奇异值为 $\sigma_+(A)$。由 (2)
$$
                    \sigma_+(A)\le\sqrt{2b}\,2^{-r^a}.
$$
因为 $A^\top c=L_P^\top$ 有解，其最小二范数解的长度不超过 $\sqrt2/\sigma_+(A)$，一范数至多再乘 $\sqrt b$。如果只看某个选出的方阵而没有确认 $L_P$ 在行空间中，不能这样推理。

因此，若能在第 2、3 节的几何表上排除上述**同一三元组、许多内部不交的推导、全体早期行仍指数放大**同时发生，就能排除 (1)。只证明有一个精确的线性关系已经不够。

<a id="english"></a>

## English proof

### 1. Exact membership and cost

Let $f_2(R)$ denote worst-case planar weak $1/R$-net size for convex sets. For the signed three-point forms of [434](434_affine_dependencies_on_sparse_earlier_layers.md#main), put
$$
 \Lambda(P;\mathcal F)=\inf\left\{\sum_Q |c_Q|:
           L_P=\sum_Q c_Q L_Q,\ Q\text{ contained in a row of }\mathcal F\right\}.
$$
Equality is as linear forms on all height vectors. An empty set of representations gives infinity.

**Theorem 1.** Fix $0<a<1/2$. Suppose for a fixed $\beta>0$ along a sequence $R\to\infty$,
$$
                         f_2(R)>R^{1+a+\beta}.                    \tag{1}
$$
Then for every fixed $\epsilon>0$ there are tables as follows, with no arithmetic condition on the abscissae.

* For some fixed $c>0$, $R^c\le r\le R^{1+o(1)}$, with $N=rm$ labels, $J=rD$ rows of length $m$, and $m,D\ge r^{a+c}$. Sizes are polynomial in $r$. Labels come from the inputs up to positive affine horizontal normalization and a common vertical reflection if necessary. Rows are ordered by levels and have the separation in 378, in particular pairwise intersections of size at most one.
* In all but $o(J)$ rows, at least $m^3 r^{-\epsilon}$ triples $P$ satisfy
  $$
                         2^{r^a}\le\Lambda(P;\mathcal E)<\infty,   \tag{2}
  $$
  where $\mathcal E$ consists of all rows at strictly earlier levels. One can select $\Omega(m r^{-\epsilon})$ disjoint such triples per good row.
* For each of these targets there are at least $r^a$ earlier subtables $\mathcal F$ each satisfying (2) in place of $\mathcal E$. They have disjoint row sets and share no labels outside $P$. Each uses at most $r^{1+\epsilon}$ rows, at most $r^{1+\epsilon}$ labels and at most $r^\epsilon$ labels per row.

The lower bound must hold even with unrestricted use of all earlier rows. The theorem gives a necessary condition. The general exponent remains open.

### 2. Keeping multiplicities during the selection

Take $0<\zeta<\min(1/100,\beta/100,(1/2-a)/100)$. Apply [378](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) with parameters $a+20\zeta,4\zeta,A=1$, designating all entries. Write the output as $N=r_0m_0$ labels and $J_0=r_0D_0$ rows. Then $R^{c_0}\le r_0\le R^{1+o(1)}$ and $m_0,D_0\ge r_0^{a+18\zeta}$, absorbing logarithmic factors and $\exp(O(\sqrt{\log R}))$. Write $L=\log(2R)$. Row heights $H_i$ are nondecreasing, each row lies within vertical distance $H_i/100$ of an affine function, and [373 (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) holds with $T=L^{O(1)}$. Within a row $|L_P(Y)|\le H_i/50$ on the actual heights.

Put $t=\lceil r_0^{4\zeta}\rceil$. Drop the first $t$ occurrences of each label, losing $Nt=o(J_0m_0)$. For each remaining occurrence in row $i$, with $j$ its $t$-th previous row, group by dyadic $w\le i-j<2w$. Groups of less than $m_0/L^2$ entries in their row cost $O(J_0m_0/L)$ in total. Fix one $w$ retaining $\Omega(J_0/L)$ rows and take $m=\lfloor m_0/L^2\rfloor$ entries in each. Use blocks of original indices $bw+1,\ldots,(b+1)w$, truncating the last. Each label occurs at most $t$ times per block. Keep the largest residue class of blocks modulo three by row count. For each remaining nonempty block put
$$
        h_b=H_{\max(1,(b-2)w+1)},\qquad U_b=H_{\min(J_0,(b+1)w)}.
$$
Every retained entry has at least $t$ previous original occurrences with height at least $h_b$. Thus any affine strip of vertical half-width $h_b/16$ contains at most
$$
                      O(Tm_0 L^2/t+L)\le m r_0^{-3\zeta}
$$
entries in each retained row of this block. We count history before deletions.

Forbid triples with $|L_P(Y)|\le h_b/16$. For fixed extreme labels all forbidden middle labels lie in one such strip. This costs at most $m^3 r_0^{-3\zeta}$ triples in the row. In particular every retained block has $U_b>(50/16)h_b$ and the next lower endpoint is at least the previous upper endpoint.

### 3. Large gaps between levels

Group consecutive retained nonempty blocks in batches of $G=\lceil100 r_0^{a+\zeta}\rceil$, allowing a short last batch. Keep the heavier parity of batches by row count and use each remaining batch as one level. Then $J=\Omega(J_0/L)$, $r=N/m=r_0L^{2+o(1)}$, $D=J/r$ and $m,D\ge r^{a+16\zeta}$. The maximum degree in one level is at most $tG\le D r^{-\zeta}$. These bounds and the forbidden counts permit [434, Theorem 2](434_affine_dependencies_on_sparse_earlier_layers.md#mainthm) with $s=\zeta$.

For every allowed target $P$ and every triple $Q$ from a strictly earlier retained level,
$$
                          |L_P(Y)|>2^{r^a}|L_Q(Y)|.
$$
Indeed there is a full intervening batch so the ratio of the target lower endpoint to the previous upper endpoint is at least $(50/16)^G$, and $r^a=o(G)$. Apply 434 with a positive parameter smaller than $\min(\epsilon,\zeta)$. This gives the targets and disjoint implications, in particular finiteness in (2). Apply each identity to the actual $Y$ and use the triangle inequality to obtain the lower bound even for all earlier rows together. Disjoint targets follow by the final greedy selection in 434.

### 4. Positive singular values

For a given $\mathcal F$ form the matrix $A$ with all its within-row functionals as rows. Its row count $b$ is at most $r^{1+4\epsilon}$. Every functional has norm at most $\sqrt2$. Its smallest positive singular value satisfies
$$
                     \sigma_+(A)\le \sqrt{2b}\,2^{-r^a}.
$$
Indeed $A^\top c=L_P^\top$ is consistent and its least Euclidean norm solution has norm at most $\sqrt2/\sigma_+(A)$ and one-norm at most $\sqrt b$ times that value. Excluding simultaneous disjoint implications and exponential amplification on the whole earlier family in these geometric tables would exclude (1).
