# 574　晚期多层误差必须同时落在常数维的极小正奇异空间上

2026-12-18 · [English proof](#english) · [密度与谱](573_only_constantly_many_small_singular_directions_under_row_spread.md#main) · [短横坐标](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#main) · [共同放大](443_simultaneous_amplification_in_planar_weak_net_obstructions.md#main)

<a id="main"></a>

## 1　一个固定的早期矩阵

固定 $0<a<1/2$ 和 $\beta>0$。假设沿一列 $R\to\infty$ 有平面等权表需要超过 $R^{1+a+\beta}$ 个点才能击中所有至少含 $1/R$ 比例标号的凸集。另设原表所有非零横距的最大最小比为 $R^{O(1)}$。例如可取 $O(\log R)$ 位有理横坐标，纵坐标任意。这里不把 431 的所有短表示都当作有多项式横距比。

**定理 1。** 有固定 $c>0,K<\infty$，可取 $R^c\le r\le R^{1+o(1)}$、$N=rm$、$m\ge r^a$，及 $N$ 个标号中的 $U$，$|U|=\Theta(N)$。可以在 $U$ 上取一个三点内插矩阵 $M$，由一张满足 [573 式 (1)](573_only_constantly_many_small_singular_directions_under_row_spread.md#main) 的早期表和至多 $K$ 条额外三点方程组成。早期表行长至少 $m/2$。全部方程都来自所用目标之前的原行。$M$ 的规模至多是 $r$ 的固定次幂。置
$$
                      B=r^{a+c}.
$$
对真实高度 $Y=Y|_U$ 和 $M$ 对应于 $(0,2^{-B}]$ 的右奇异子空间 $V$，有

1. $1\le\dim V\le K$，并且 $V$ 的每个非零向量在除 $O(N/m)$ 个标号外的绝对值都大于其无穷范数乘 $2^{-O(\log r\log\log r)}$。
2. 有一列两两相继分离至少两倍的正误差区间，各有同区间标号互不相交的三元匹配。匹配大小之和至少 $NB$，因而区间至少有 $B$ 个。每个所用的三点泛函 $L_P$ 都在 $M$ 的行空间内。令 $v=\Pi_V Y$，则对**同一个向量** $v$，
$$
          \left|\frac{L_P(v)}{L_P(Y)}-1\right|\le 2^{-B},
     \qquad
          \min_{w^\top M=L_P}\|w\|_1\ge 2^B.                    \tag{1}
$$
区间可对真实和投影后的绝对误差共用。

这里的 $M$ 是稠密行表上的一个矩阵。没有要求 443 各张稀疏表都满足扩张，也没有从独立支撑推出独立的小奇异方向。

<a id="prefix"></a>

## 2　给早期行重新找扩张子表

取充分小的 $\eta>0$ 使 $3\eta<\beta$ 且 $a+\eta<1/2$。沿用 [427 第 2 节](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#inverse) 和 [431 第 2 节](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#setup) 的**两次选表**。只需 378 和 354，故可对上述任一 $a$ 使用。得 $N=rm$、$J=rD$、$L=\log(2R)$，$r\ge R^{c_0}$，$m\ge L^{20}r^a$，表规模至多 $R^{O(1)}$，且
$$
                     D/T\ge r^a R^{\eta/4}.
$$
保持 [373 式 (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)、按 $H_i>0$ 非降的半宽 $H_i/100$ 带及 354 的密度界，即 573 式 (1) 取 $p=1+a,G=p^2/a$。横距比在选表时不增。

取充分小的常数 $\xi>0$，将最后 $\lceil\xi J\rceil$ 行暂时搁置。取 $1<p'<p$、$G'>G$ 固定。在前缀上，允许选标号子集 $U$，删行，且每条所选行在 $U$ 中任选同一正数目的项，行长记作 $d$。取使
$$
                   (J'/J)(|U|/N)^{-p'}(d/m)^{G'}
$$
最大的选择，$J'$ 是所留行数。原样保留前缀给出至少 $1-2\xi$。由全表密度界，目标至多
$$
                     (|U|/N)^{p-p'}(d/m)^{G'-G}.
$$
故 $|U|\ge(1-O(\xi))N$、$d\ge m/2$，$J'=\Omega(J)$。极大性给新表自身的 573 式 (1)，指数为 $p',G'$。确实再限制到 $W\subseteq U$，只取至少有 $\lambda d$ 项在其中的行，截到 $\lceil\lambda d\rceil$，直接比较目标即可。

后缀中只保留在 $U$ 中至少有 $m/2$ 项的行。所失至多 $J\,2^G O(\xi)^p$，因 $p>1$ 可使其小于 $\xi J/2$。这里没有假设任意前缀自动继承密度界。

<a id="rank"></a>

## 3　让精确核在一段正比例的行上不再变化

以早期扩张表的全部三点矩阵为起点。由 573，核维数至多固定 $K$。按先后次序考察后缀保留行在 $U$ 上的全部三点式。只在某式不在已有行空间中时加入它。总共至多加入 $K$ 式，故这些改变之间有一段至少 $\gamma J$ 条保留行的空档，$\gamma>0$ 固定。取空档之前的矩阵为 $M$，以原前缀末行及所有已加入式的来源行中的最大 $H_i$ 为 $\tau$。于是
$$
           \|MY\|_\infty\le\tau/50,\qquad
       L_P\in\operatorname{rowspan} M
$$
对空档内各行在 $U$ 上的全部三点都成立。加入的方程仍消去仿射高度。任何 $M$ 的小奇异子空间向量同样满足早期子矩阵的范数上界，故仍可用 573 的维数和分散结论。

<a id="heights"></a>

## 4　给谱投影留出指数余量

在任一 $[h,2h)$ 高度档中，原行总数为 $O(NTL^2/m)$。确实在 373 式 (1) 取各行自身带中心和 $w=H_i/100$，取 $t=\lceil C' T L^2\rceil$，$C'$ 足够大。每行至少半数项在本档此前出现不足 $t$ 次，因为本档高度都至少为 $16w$。按标号的前 $t$ 次计数即得。

在空档前半段因此已经经过 $\Omega(D/(TL^2))$ 个不同高度档。选 $c>0$ 充分小，$r\ge R^c$ 且 $D/(TL^7)\gg B$，这里比值趋于无穷。空档后半段所有行有
$$
                        H_i\ge\tau_*=2^{5B}\tau.
$$
对这些行和 $U$ 应用 [373 定理 1 及式 (4)](373_multiple_matchings_at_separated_scales_of_affine_error.md#triples)，估计误差预算取 $\tau_*$。得总匹配至少 $NB$，其中真实 $|L_P(Y)|>\tau_*/16$。

将 $Y$ 正交分解为核分量、$v=\Pi_VY$ 和其余分量 $z$。由奇异值分解，
$$
             \|z\|_\infty\le\|z\|_2\le 2^B\|MY\|_2
                       \le r^{O(1)}2^B\tau.
$$
所有目标都消去核分量。用 $Y-z$ 作 373 的共同估计，它与 $v$ 在全部目标上取值相同。由 $\|L_P\|_1=2$ 得相对误差至多 $2^{-B}$，特别 $v\ne0$。又任一 $w^\top M=L_P$ 均有 $|L_P(Y)|\le\|w\|_1\tau/50$，得到 (1)。因 $H\le R^{O(1)}$，$2^{-B}$ 小于 573 的奇异值门槛。由此得证。$\square$

下一步可集中于常数维、分散且与精确核正交的异常空间。只证明绝大多数奇异值不小，或只控制每个方向的支撑大小，都不足以排除定理中的现象。这里没有改动 431 的 $5/4$ 指数。

<a id="english"></a>

## English proof

Fix $0<a<1/2$ and $\beta>0$. Suppose equal-weight planar inputs along a sequence $R\to\infty$ require more than $R^{1+a+\beta}$ weak-net points. Assume that the ratio of the largest to smallest positive horizontal distance is $R^{O(1)}$. This includes logarithmic-bit rational abscissae with unrestricted heights. It need not include every short representation in Note 431.

**Theorem.** There are fixed $c>0,K<\infty$, parameters $R^c\le r\le R^{1+o(1)}$, $N=rm$ and $m\ge r^a$, and a subset $U$ of $\Theta(N)$ labels. On $U$ one early interpolation matrix $M$ consists of all triples in a row table satisfying Note 573 with row length at least $m/2$, together with at most $K$ extra triple equations. All equations precede the target rows. The matrix has size polynomial in $r$. Set $B=r^{a+c}$ and let $V$ be the right singular subspace for singular values in $(0,2^{-B}]$.

Then $1\le\dim V\le K$. Every nonzero vector in it exceeds $2^{-O(\log r\log\log r)}$ times its maximum norm in absolute value outside $O(N/m)$ labels. There are matchings of triples in successive error intervals separated by factors of at least two, of total size at least $NB$, disjoint within each interval. Every target $L_P$ is in the row space of $M$. For the true heights $Y$ on $U$ the **same** vector $v=\Pi_VY$ satisfies
$$
            |L_P(v)/L_P(Y)-1|\le2^{-B},\qquad
            \min_{w^\top M=L_P}\|w\|_1\ge2^B.
$$
The intervals hold for both absolute errors. The matrix is built from a dense table. The assertion does not require the sparse tables in Note 443 to inherit the spread property.

**Proof.** Choose sufficiently small $\eta>0$ with $3\eta<\beta$ and $a+\eta<1/2$. Use only the two table selections in Notes 427 and 431, which use Notes 378 and 354 for these exponents. They yield $N=rm$, $J=rD$, $L=\log(2R)$, $R^{c_0}\le r\le R^{1+o(1)}$, $m\ge L^{20}r^a$, $D/T\ge r^a R^{\eta/4}$ and polynomial size. The rows are ordered by nondecreasing $H_i>0$ with affine half-width $H_i/100$ and satisfy Note 373, equation (1). The spread bound of Note 573 holds with $p=1+a$ and $G=p^2/a$.

Reserve the last $\lceil\xi J\rceil$ rows for a small fixed $\xi>0$. Choose $1<p'<p$ and $G'>G$. In the prefix maximize
$$
                     (J'/J)(|U|/N)^{-p'}(d/m)^{G'}
$$
over a label subset $U$ and $J'$ rows trimmed to equal positive length $d$ in $U$. The intact prefix gives at least $1-2\xi$. Full-table spread bounds the objective by $(|U|/N)^{p-p'}(d/m)^{G'-G}$. Thus $|U|\ge(1-O(\xi))N$, $d\ge m/2$ and $J'=\Omega(J)$. Maximality gives spread with exponents $p',G'$ on this table by trimming once more to $\lceil\lambda d\rceil$ inside any tested subset. In the suffix at most $J2^G O(\xi)^p<\xi J/2$ rows fail to have $m/2$ entries in $U$.

The prefix submatrix has nullity at most $K$ by Note 573. Scan the retained suffix rows in order, adding an interpolation equation on $U$ only if independent of those already present. At most $K$ additions occur. There is a gap of at least $\gamma J$ retained rows without changes, for fixed $\gamma>0$. Freeze the matrix immediately before this gap. With $\tau$ the largest height parameter of the original prefix and the rows used for additions, $\|MY\|_\infty\le\tau/50$, and every triple on $U$ in the gap annihilates $\ker M$.

Every height bin $[h,2h)$ contains $O(NTL^2/m)$ original rows. Indeed, in Note 373, equation (1), take the row's own affine centre, $w=H_i/100$ and $t=\lceil C'TL^2\rceil$ for large $C'$. At least half the entries have fewer than $t$ earlier occurrences in the bin. Count the first $t$ occurrences per label. Thus the first half of the gap spans $\Omega(D/(TL^2))$ bins. Choose $c>0$ so small that $r\ge R^c$ and $D/(TL^7 B)\to\infty$. In the second half all $H_i\ge\tau_*=2^{5B}\tau$. Apply Note 373 and its equation (4) to these rows and $U$, with estimation budget $\tau_*$. This gives total matching size at least $NB$ and true errors greater than $\tau_*/16$.

Decompose $Y$ orthogonally into its kernel part, $v$, and the remaining part $z$. Then $\|z\|_\infty\le 2^B\|MY\|_2\le r^{O(1)}2^B\tau$. Use $Y-z$ as the common estimate. Its targets agree with those of $v$ by row space membership. Since $\|L_P\|_1=2$, the relative error is at most $2^{-B}$, in particular $v\ne0$. For any $w^\top M=L_P$ we have $|L_P(Y)|\le\|w\|_1\tau/50$. Finally $2^{-B}$ is smaller than the threshold in Note 573. The early submatrix has no larger residual norm than the augmented matrix, so both the dimension and the entry bounds apply. $\square$

The remaining possibility is a bounded number of very small positive singular directions with broadly distributed coordinates. Controlling the other singular values alone does not improve the exponent in Note 431.
