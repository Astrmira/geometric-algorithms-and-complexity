# 443　平面弱网的大反例要求同一批稀疏矩阵同时指数放大

2026-12-18 · [English proof](#english) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [原来的逐个推导](435_exponential_amplification_in_planar_weak_net_obstructions.md#main) · [共同稀疏表](442_common_disjoint_tables_for_whole_target_groups.md#main)

<a id="main"></a>

## 1　目标标号也不必添到方程组中

记 $f_2(R)$ 为一般平面点集关于全部凸集的最坏最小弱 $1/R$ 网大小。沿用 [434](434_affine_dependencies_on_sparse_earlier_layers.md#main) 中 $L_P$ 的符号，三个标号按横坐标递增排列，中间高度减去两端的线性内插值。$Y$ 为实际高度表。

**定理 1。** 固定 $0<a<1/2$。若有 $\beta>0$ 使沿一列 $R\to\infty$ 有 $f_2(R)>R^{1+a+\beta}$，则存在 [435](435_exponential_amplification_in_planar_weak_net_obstructions.md#main) 中方向分离的分层表，参数为
$$
     N=rm,\quad J=rD,\quad R^c\le r\le R^{1+o(1)},\quad
                   m,D\ge r^{a+c},\qquad L=\log_2(2r)
$$
其中 $c>0$ 固定，表的规模至多为 $r$ 的固定次幂。每条行保留 $m$ 个中间项，另有左右各 $m$ 项供插值。至少有 $r^a$ 份共同的稀疏表，行集两两不交，内部标号集 $A_j$ 也两两不交。

对每份表 $j$ 和每个层号 $i$，取一个固定矩阵 $M_{j,i}$，列为 $A_j$，行为本表严格早于 $i$ 的行在 $A_j$ 上的全部三点泛函。每表内部标号和原行数各为 $rL^{O(1)}$ 以内，每条原行用至多 $L^{O(1)}$ 项。因此矩阵有至多 $rL^{O(1)}$ 行和列。固定 $j$ 时，随 $i$ 只添方程。

除 $O(J/L^6)$ 条目标行外，每条第 $i$ 层的目标行 $T$ 有如下性质。

* 在其中间项中取至少 $(1-4/L^2)m$ 个标号，分为每组至少 $m/(2L^{14})$ 项的组，全部表共用分组。
* 对每份表 $j$ 有一个固定的线性映射 $B_{j,T}$，把 $A_j$ 上的高度送到上述保留项。每项都是两个内部高度的凸组合，插值系数由横坐标给出。对**所有**组内三元组 $P$，
  $$
              w_{j,T,P}=L_P B_{j,T}\ \in\ \operatorname{rowspan} M_{j,i}.
                                                                    \tag{1}
  $$
* 每组除了占比 $o(1)$ 的三元组外，对同一个 $P$ 在所有表中均有
  $$
       \boxed{\quad \inf_{v^\top M_{j,i}=w_{j,T,P}}\|v\|_1
                            \ \ge\ 2^{r^a} .\quad}                  \tag{2}
  $$
  每个 $w_{j,T,P}$ 至多有六个非零分量，一范数至多二。固定一张表和一个组 $G$ 时，还能选 $|G|/L^{O(1)}$ 个满足 (2) 的测试向量，使支撑两两不交且各自一范数为二。

[435](435_exponential_amplification_in_planar_weak_net_obstructions.md#condition) 给每个三元组提供各自的推导。这里连矩阵的列都在知道具体目标前固定。组和插值系数只涉及输出，矩阵不随同层目标变动。没有由此推出一般平面弱网的新上界。

<a id="selection"></a>

## 2　整理度数并留出内插余量

取 $a<a'<\min(a+\beta,1/2)$。从 [435 第 2、3 节](435_exponential_amplification_in_planar_weak_net_obstructions.md#table) 用 $a'$ 得到的分层表出发，参数暂记 $N_0=r_0m_0$，$J_0=r_0D_0$。对某个固定 $\xi>0$，有 $m_0,D_0\ge r_0^{a'+\xi}$，层内度数至多 $D_0r_0^{-\xi}$。每个目标行 $T$ 有一个数 $\tau_T>0$，使得

* 对每对端点，绝对值不超过 $\tau_T$ 的行内三点泛函值至多涉及 $m_0r_0^{-\xi}$ 个中间点；
* 所有严格早期行的三点泛函值绝对值至多 $\tau_T 2^{-r_0^{a'}}$。

这里 $\tau_T$ 就是 435 的 $h_b/16$。第二条直接用该篇留出的整块数，第一条用其式 (3)，必要时减小 $\xi$。

将出现过的标号按总度数分成 $K=O(\log r_0)$ 个二进档。取关联数至少 $J_0m_0/K$ 的一档 $[d,2d)$，用全档标号作新的标号集，大小 $N$。保留至少有 $m_0/(2K)$ 项在这一档的行，行数 $J\ge J_0/(2K)$。在每条保留行内取 $3m$ 个档内标号，$m=\lfloor m_0/(6K)\rfloor$，按横序分为等大的左、中、右三段。用中段定义 $r=N/m$ 和 $D=J/r$。

有 $r=O(r_0 K)$，$D=\Omega(D_0/K^2)$，$dN\le J_0m_0$ 给出最大度数至多 $2d=O(DK^2)$。两行至多交于一点，故 $J\binom m2\le\binom N2$，从而 $r\ge D(1-1/m)$。于是 $\log r$ 与 $\log r_0$ 同阶，定理的规模条件和 [441 式 (1)](441_sparse_tables_that_preserve_earlier_affine_constraints.md#main) 都成立，且 $r_0^{a'}/r^a\to\infty$。

<a id="interpolation"></a>

## 3　同一矩阵上的内插

对中段应用 [442 定理 1](442_common_disjoint_tables_for_whole_target_groups.md#main)。可同时要求每份表在每行的左段和右段各保留至少一项且至多 $L^{94}$ 项，每个标号在每份表的整条 $3m$ 行中的度数至多 $L^{80}$。确实，在 [442 最后的染色](442_common_disjoint_tables_for_whole_target_groups.md#colours) 中，每种颜色对这两个固定标号集的期望样本数各在 $[L^{30},2L^{93}]$ 内，由整行的最大度数 $2d\le DL^3$，标号的行度数期望至多 $2L^{78}$。二项尾界及并界允许加上这些要求。颜色数至少 $r^a$。

在每条入样行上用左右各一个入样标号作固定端点。对 $T$ 的保留项 $u$，用 442 给定的早期行 $S_j(u)$ 的两个端点在 $x_u$ 处内插，得到 $B_{j,T}$。若内部高度在 $M_{j,i}$ 的核中，每条入样早期行在内部标号上仿射。这些行函数满足 442 在中段上要求的全部约束，故 (1) 由核与行空间的正交关系得到。

令 $\eta_T=\tau_T2^{-r_0^{a'}}$。在实际高度上，
$$
 \|M_{j,i}(Y|_{A_j})\|_\infty\le\eta_T,\qquad
      |(B_{j,T}(Y|_{A_j}))_u-Y_u|\le\eta_T .
$$
第二式正是一个早期行上的三点误差。故当 $|L_P(Y)|>\tau_T$ 时，
$$
       |w_{j,T,P}(Y|_{A_j})|>\tau_T-2\eta_T ,
$$
推出 $\|v\|_1>2^{r_0^{a'}}-2\ge2^{r^a}$。组 $G$ 内不满足该严格门槛的三元组至多有 $|G|^2 m_0r_0^{-\xi}=o(|G|^3)$ 个。

固定 $j,T,G$。不同 $u$ 对应不同的 $S_j(u)$，因为两行不能共享两个标号。每个内插点对最多与 $2L^{80}$ 个其他点对相交。先贪心选出至少 $|G|/(1+2L^{80})$ 个内插点对不交的标号。在这个子集内，固定两端的坏中间点仍只有 $m_0r_0^{-\xi}$ 个，故可贪心取到该子集大小常数倍的互不相交好三元组。各测试向量内部无抵消，支撑彼此不交。$\square$

许多不交测试向量都要求大系数，并不自动给出同样多的小奇异值。它们可能在同一个很小的奇异方向上都有非零分量。

<a id="english"></a>

## English proof

### 1. Fixed matrices without extra terminal columns

Let $f_2(R)$ be the worst minimum size of a weak $1/R$-net for planar convex sets. Write $Y$ for the true heights and $L_P$ for the middle height minus the linear interpolation of the two extreme heights of a triple in abscissa order.

**Theorem 1.** Fix $0<a<1/2$. If $f_2(R)>R^{1+a+\beta}$ along a sequence for some $\beta>0$, there are layered tables with separated slopes as in [435](435_exponential_amplification_in_planar_weak_net_obstructions.md#english) with
$$
     N=rm,\quad J=rD,\quad R^c\le r\le R^{1+o(1)},\quad
                  m,D\ge r^{a+c},\qquad L=\log_2(2r).
$$
Here $c>0$ is fixed and all sizes are polynomial in $r$. Each row has $m$ central entries and left and right margins of $m$ entries each. There are at least $r^a$ common sparse tables with pairwise disjoint row sets and pairwise disjoint internal label sets $A_j$.

For table $j$ and layer $i$ let $M_{j,i}$ have columns $A_j$ and as rows all triple functionals on the internal entries of rows of this table strictly before $i$. Each table has at most $rL^{O(1)}$ internal labels and underlying rows, with at most $L^{O(1)}$ internal entries per underlying row. Thus both matrix dimensions are at most $rL^{O(1)}$. As $i$ increases only equations are added.

Except for $O(J/L^6)$ targets, each target $T$ at layer $i$ satisfies the following.

* At least $(1-4/L^2)m$ central entries are partitioned into groups of size at least $m/(2L^{14})$, common to all tables.
* For each $j$ there is a fixed linear map $B_{j,T}$ from internal heights to the retained entries, with each output interpolated as a convex combination of two internal heights. For every within-group triple $P$,
  $$
               w_{j,T,P}=L_P B_{j,T}\in\operatorname{rowspan}M_{j,i}.
                                                                    \tag{1}
  $$
* All but an $o(1)$ fraction of the triples in each group satisfy, simultaneously for all $j$,
  $$
              \inf_{v^\top M_{j,i}=w_{j,T,P}}\|v\|_1\ge 2^{r^a}.     \tag{2}
  $$
  Each test has support at most six and norm at most two in $\ell_1$. For fixed table and group $G$, at least $|G|/L^{O(1)}$ tests satisfying (2) can be chosen with pairwise disjoint supports and norm two.

Both the columns and the equations are fixed before specifying a target of a given layer. This necessary condition leaves the general upper bound open.

### 2. Balancing the degrees

Take $a<a'<\min(a+\beta,1/2)$. Use Sections 2 and 3 of [435](435_exponential_amplification_in_planar_weak_net_obstructions.md#english) with $a'$. Write the initial parameters as $N_0=r_0m_0$, $J_0=r_0D_0$. For some fixed $\xi>0$, $m_0,D_0\ge r_0^{a'+\xi}$ and degrees within layers are at most $D_0r_0^{-\xi}$. Each target $T$ has a threshold $\tau_T=h_b/16$ from that proof. For fixed extreme entries, at most $m_0r_0^{-\xi}$ middle entries give absolute residual at most $\tau_T$. All strictly earlier triples have absolute residual at most $\tau_T 2^{-r_0^{a'}}$. These follow from the strip bound and the intervening blocks, reducing $\xi$ if necessary.

Divide positive label degrees into $K=O(\log r_0)$ dyadic classes. Take one class $[d,2d)$ with at least $J_0m_0/K$ incidences, using all its $N$ labels. Keep rows having at least $m_0/(2K)$ entries there, so $J\ge J_0/(2K)$. Choose $3m$ of those entries with $m=\lfloor m_0/(6K)\rfloor$ and split into equal left, central and right parts in abscissa order. Set $r=N/m$, $D=J/r$.

Then $r=O(r_0K)$, $D=\Omega(D_0/K^2)$ and $dN\le J_0m_0$ gives maximum degree at most $2d=O(DK^2)$. Two rows share at most one entry, so $J\binom m2\le\binom N2$, giving $r\ge D(1-1/m)$. Thus $\log r$ and $\log r_0$ are comparable. The size conditions and the hypotheses of [441](441_sparse_tables_that_preserve_earlier_affine_constraints.md#english) hold, and $r_0^{a'}/r^a\to\infty$.

### 3. Interpolation

Apply [442](442_common_disjoint_tables_for_whole_target_groups.md#english) to the central parts. In its last coloring step we can require each color to contain between one and $L^{94}$ labels of each margin of every row, and at most $L^{80}$ sampled rows through each label counting all three parts. For each color the expected sample per margin is between $L^{30}$ and $2L^{93}$. Since $2d\le DL^3$, expected total sampled degree is at most $2L^{78}$. Binomial tails and a union bound suffice. There are at least $r^a$ colors.

On every sampled row fix one sampled endpoint in each margin. For each retained target label interpolate on the representative row from 442 at this label's abscissa. This gives $B_{j,T}$. Internal heights in the kernel of $M_{j,i}$ are affine on the internal entries of each sampled earlier row. These affine functions satisfy all the agreements required in 442, proving (1) by orthogonality.

Write $\eta_T=\tau_T2^{-r_0^{a'}}$. On the true heights,
$$
 \|M_{j,i}(Y|_{A_j})\|_\infty\le\eta_T,\qquad
       |(B_{j,T}(Y|_{A_j}))_u-Y_u|\le\eta_T .
$$
The second estimate is an earlier triple residual. If $|L_P(Y)|>\tau_T$ then $|w_{j,T,P}(Y|_{A_j})|>\tau_T-2\eta_T$, so $\|v\|_1>2^{r_0^{a'}}-2\ge2^{r^a}$. At most $|G|^2m_0r_0^{-\xi}=o(|G|^3)$ triples of $G$ miss this threshold.

Fix $j,T,G$. Distinct labels have distinct representative rows since two rows share at most one label. Each interpolation pair intersects at most $2L^{80}$ other pairs. Greedily retain at least $|G|/(1+2L^{80})$ labels with disjoint pairs. Even in this subset each pair of extremes has at most $m_0r_0^{-\xi}$ bad middle entries, so one can greedily choose disjoint good triples numbering a constant fraction of the subset size. Their tests have disjoint supports and no internal cancellation. $\square$

Many such tests can have a nonzero component in the same small singular direction. Their count alone does not imply a comparable count of small singular values.
