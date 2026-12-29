# 2081　用大球和小球的人数给乘积弦高列清单，不需要两行共用方向

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [速度的乘积和商](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#main) · [等差列的装填界](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#main) · [深度](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) · [有限核验](../experiments/handbook_20261223/local_counts_and_four_projection_chords.py) · [English proof](#english)

<a id="main"></a>

## 1　假设

全表有 $N$ 个标号，平面像为 $z_p$。给定固定的 $b\ge1$ 个实坐标 $Z_j(p)$、实数 $\nu_j$ 满足 $\sum_j\nu_j=2$，以及每点一个数 $B_p>0$ 和非零平面向量 $e_p$。允许有限个固定选择，以下只写一份。$C\ge1$ 固定。每行有 $q\ge4$ 个标号，$R=2N/q$。允许每行单独选互异实参数 $t_p$、跨度 $D$ 和 $b$ 个速度 $\lambda_j>0$，满足下列要求。

* 坐标满足 [2079 式 (1)](2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#main) 的上下界。只用差的绝对值。
* 对每个行内标号 $p$ 和 $t_i<t_p<t_l$，线段 $[z_i,z_l]$ 含 $z_p+E_{ipl}e_p$，在本行同一 $p$ 所取的 $E_{ipl}$ 同号，且
$$
     |E_{ipl}|\ \asymp_C\
       B_p\,\prod_j\lambda_j^{\nu_j}\,(t_p-t_i)(t_l-t_p).             \tag{1}
$$
这里 $\asymp_C$ 表示上下因子为 $C,C^{-1}$。负指数允许任意大小。
* 给 $M\ge2$ 和 $T_0\le T\le q$，任一长度 $D/M$ 的闭区间内至多 $q/T$ 项。$T_0$ 是依赖 $C,b$ 的充分大常数。

令 $d_S(z)$ 为闭半平面深度，$S$ 为一行的平面像，保留重数。记
$$
          s=1+\frac{\log R}{\log T},\qquad W=s^b\log(2M).
$$

**定理。** 在所有行给出以前可取一份 $O(N W)$ 项的平面点表。每行 $S$ 都有至少 $c q$ 条记录在该行的深度至少 $cq$，常数 $c>0$。所以任给非负行权，总权 $J>0$，令 $B=\sup_z\sum_S\omega_S d_S(z)$，有
$$
               \boxed{\quad \frac{Jq}{2B}
                           \ll R\min(q,W).\quad}                   \tag{2}
$$
命中全部行凸包的实际横截数至多 $O(R\min(q,W\log(2RW)))$。门槛改为每行任意至少一半大小的子表也有这一实际横截数上界。常数只依赖固定资料的数目、$C,b,\nu_j$。

## 2　一个标号旁每份坐标只需 $O(s)$ 个宽区间

在坐标 $j$ 用 $n_p(r)$ 记距 $Z_j(p)$ 至多 $r$ 的全表项数。对任一行，写 $u=\lambda_jD$。对行内各 $p$ 的小区间，半径取 $u/(4M)$。每处被覆盖至多 $q/T$ 次，因为覆盖一处的中心两两参数差至多 $D/(2M)$。以 $U$ 记小区间的并，其中全表项数为 $m_U\ge q$。每个 $p$ 的半径 $2Cu$ 大区间含 $U$，且小区间人数和至多 $m_U q/T$。除去至多 $q/\sqrt T$ 项，每个余项满足
$$
              n_p(2Cu)\ge\sqrt T
                     \max\{q/T,n_p(u/(4M))\}.                       \tag{3}
$$

令 $K=16CM$，在每个标号的每份坐标处，预列满足下式的所有整数 $i$。
$$
       n_p(K^{i+2})\ge\sqrt T\,\max\{q/T,n_p(K^{i-1})\}.             \tag{4}
$$
若 $K^i\le u<K^{i+1}$，则 (3) 保证 (4)。按 $i$ 模三分组，相继大区间套入下一个小区间，人数下限为 $q/T$，上限为 $N$，故每表至多 $O(1+\log R/\log T)$ 项。每份坐标略去自己的坏项，合计至多 $bq/\sqrt T$。

<a id="depth"></a>

## 3　把读数变成深度

固定
$$
        K_0=\lceil128 C^2\rceil,\qquad
        a=t_{\lceil q/4\rceil},\quad d=t_{\lfloor3q/4\rfloor}
$$
其中参数已按升序编号。把 $[a,d]$ 等分成 $K_0$ 段，取项数最多的一段 $G$，至少有 $q/(3K_0)$ 项。取 $G$ 中间的一半，允许取整，保证左右各有至少 $q/(16K_0)$ 项。再略去第 2 节的坏项，以及与 $a$ 或 $d$ 相距至多 $D/M$ 的项。后者至多 $2q/T$。取 $T_0$ 足够大后余下 $\gg q$ 项。

对任一余项，记 $F_p=B_p\prod_j\lambda_j^{\nu_j}$，$h_p=F_p(t_p-a)(d-t_p)$。用 $G$ 内两项跨过 $p$ 时，(1) 给出的距离参数至多 $2C h_p/K_0$。因为较大的外因子至少为 $(d-a)/2$，对应内因子至多 $(d-a)/K_0$，另一个内因子至多为外因子。用 $a$ 及其左侧和 $d$ 及其右侧的两项时，该距离参数至少为 $h_p/C$。因此选对符号后，
$$
                z_p\pm 2^l e_p,\qquad
                2^l\in[h_p/(8C),h_p/(4C)]                         \tag{5}
$$
具有 $\gg q$ 的行内深度。删掉少于足够小的固定比例的项后，内外两条弦都还能选择。两个弦点连成的线段总含所取点。

由 $\sum_j\nu_j=2$，
$$
             B_p M^{-2}\prod_j(\lambda_jD)^{\nu_j}
              \le h_p\le B_p\prod_j(\lambda_jD)^{\nu_j}.
$$
给定第 2 节的 $b$ 个正确编号，上式允许的 $\log_2 h_p$ 在一个已知的长度至多 $2\log_2 M+\sum_j|\nu_j|\log_2 K$ 的区间内。为每组编号预列 (5) 所有可能的整数 $l$ 和两种符号，只须 $O(\log(2M))$ 条记录。因而总表长为 $O(NW)$。

## 4　两种费用分别计算

将深度按记录及行权求和得 $Jq^2\ll NW B$。只在原标号上求和也有 $Jq\le NB$，得 (2)。

要刺中凸包，每行在表中有 $\gg q$ 条记录的深度至少 $cq$。在该行上取闭半平面强 $c$ 网，大小有固定上界。这些网点的凸包含全部上述深点，否则严格分离给出一个未中的重半平面。剖分该凸包，得到行凸包内一个含 $\gg q$ 条记录的闭三角形，允许退化。用记录的三角形强网，费用 $O(RW\log(2RW))$。也可取全部标号。对任意半数子表，只取 $\lceil q/2\rceil$ 项，跨度变小，$M$ 不变，$T$ 可换成 $T/2$。在原条件中把 $T_0$ 取得两倍大即可用同一结论。$\square$

两次强网使用的是固定 VC 维的标准估计，和 [1816](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 相同。此处不含行长或时刻表上的整数假设，也不要求任何方向出现两次。代价是弦高需要 (1) 的共同坐标描述。

---

<a id="english"></a>

# Listing product chord heights by two local counts without shared directions

## 1　Assumptions

There are $N$ labels with planar images $z_p$. Fix $b\ge1$ real coordinates $Z_j(p)$, real exponents $\nu_j$ with $\sum_j\nu_j=2$, and at each label a number $B_p>0$ and a nonzero planar vector $e_p$. A fixed finite number of such choices is harmless. Fix $C\ge1$. Each row has $q\ge4$ labels, with $R=2N/q$. Independently for each row allow distinct real parameters $t_p$ of span $D$ and speeds $\lambda_j>0$ subject to the following conditions.

* The coordinates satisfy the two inequalities of [2079, (1)](2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#english). Only absolute differences are used.
* For every label $p$ of the row and $t_i<t_p<t_l$, the segment $[z_i,z_l]$ contains $z_p+E_{ipl}e_p$, with the chosen $E_{ipl}$ of one sign at each $p$ in the row, and
$$
    |E_{ipl}|\ \asymp_C\
       B_p\,\prod_j\lambda_j^{\nu_j}\,(t_p-t_i)(t_l-t_p).              \tag{1}
$$
The comparison factors are $C,C^{-1}$. Negative exponents of arbitrary fixed magnitude are allowed.
* For $M\ge2$ and $T_0\le T\le q$, every closed interval of length $D/M$ contains at most $q/T$ entries. Here $T_0$ is a sufficiently large constant depending on $C,b$.

Let $d_S(z)$ be closed halfplane depth in the planar row $S$, keeping multiplicities. Put
$$
              s=1+\frac{\log R}{\log T},\qquad W=s^b\log(2M).
$$

**Theorem.** Before the rows are given one can list $O(NW)$ planar point records. Every row $S$ has at least $cq$ records of depth at least $cq$ in $S$, with constant $c>0$. For any nonnegative row weights of total $J>0$, put $B=\sup_z\sum_S\omega_S d_S(z)$. Then
$$
               \boxed{\quad \frac{Jq}{2B}
                           \ll R\min(q,W).\quad}                   \tag{2}
$$
An actual transversal for the row hulls costs $O(R\min(q,W\log(2RW)))$. This actual transversal bound also holds for the hulls of all subsets of at least half of each row. Constants depend only on the fixed number of choices and on $C,b,\nu_j$.

## 2　Only $O(s)$ wide intervals per label and coordinate

For coordinate $j$, write $n_p(r)$ for the full count within distance $r$ of $Z_j(p)$. On a row set $u=\lambda_jD$. Use the intervals of radius $u/(4M)$ at the row labels. The multiplicity is at most $q/T$, since centers covering one position have pairwise parameter differences at most $D/(2M)$. Let $U$ be their union, containing $m_U\ge q$ labels of the full table. Every large interval of radius $2Cu$ at a row label contains $U$. The sum of the small counts is at most $m_U q/T$. Thus except for at most $q/\sqrt T$ entries,
$$
              n_p(2Cu)\ge\sqrt T
                     \max\{q/T,n_p(u/(4M))\}.                       \tag{3}
$$

Set $K=16CM$. At every label for every coordinate preselect the integers $i$ with
$$
       n_p(K^{i+2})\ge\sqrt T\,\max\{q/T,n_p(K^{i-1})\}.              \tag{4}
$$
When $K^i\le u<K^{i+1}$, (3) guarantees (4). Group $i$ modulo three. Successive large intervals fit in the next small ones and counts run from the floor $q/T$ up to $N$. Hence each list has size $O(1+\log R/\log T)$. At most $bq/\sqrt T$ labels are excluded by the coordinate tests.

## 3　Turning the readings into depth

Fix
$$
        K_0=\lceil128 C^2\rceil,\qquad
        a=t_{\lceil q/4\rceil},\quad d=t_{\lfloor3q/4\rfloor}
$$
in increasing parameter order. Split $[a,d]$ into $K_0$ equal parts and use the most populated part $G$, with at least $q/(3K_0)$ entries. Take its middle half with rounding, leaving at least $q/(16K_0)$ entries on either side. Exclude the bad labels of Section 2 and those at distance at most $D/M$ from $a$ or $d$, the latter at most $2q/T$. For sufficiently large $T_0$ this leaves $\gg q$ labels.

For each such label set $F_p=B_p\prod_j\lambda_j^{\nu_j}$ and $h_p=F_p(t_p-a)(d-t_p)$. A chord in $G$ across $p$ has displacement parameter at most $2C h_p/K_0$ by (1). Indeed one outer factor is at least $(d-a)/2$ and the corresponding inner one is at most $(d-a)/K_0$, while the other inner one is at most its outer counterpart. A chord from at or left of $a$ to at or right of $d$ gives parameter of magnitude at least $h_p/C$. Choosing the correct sign,
$$
                 z_p\pm 2^l e_p,\qquad
                 2^l\in[h_p/(8C),h_p/(4C)]                        \tag{5}
$$
has depth $\gg q$. After deletion of fewer than a small fixed fraction of the entries, both inner and outer chords still exist. The segment joining their two indicated points contains the chosen point.

Since $\sum_j\nu_j=2$,
$$
              B_p M^{-2}\prod_j(\lambda_jD)^{\nu_j}
                   \le h_p\le B_p\prod_j(\lambda_jD)^{\nu_j}.
$$
Given the $b$ correct indices of Section 2, the possible values of $\log_2 h_p$ lie in a known interval of length at most $2\log_2 M+\sum_j|\nu_j|\log_2 K$. List both signs and all possible integers $l$ in (5) for every tuple of indices. This uses only $O(\log(2M))$ records per tuple, so the total is $O(NW)$.

## 4　The two costs

Sum the depths over the records with row weights to obtain $Jq^2\ll NW B$. Summing only at the original labels gives $Jq\le NB$, proving (2).

For actual piercing, each row has $\gg q$ records of depth at least $cq$. Take a constant size strong $c$-net for closed halfplanes on that row. Its hull contains all these deep points, since otherwise strict separation gives a missed heavy halfplane. Triangulate this hull to obtain a closed triangle inside the row hull containing $\gg q$ records, allowing degeneracies. A strong triangle net on the records costs $O(RW\log(2RW))$. One may also take all original labels. For the half-row assertion keep $\lceil q/2\rceil$ entries. The span only decreases, $M$ is unchanged, and one may replace $T$ by $T/2$. Double the required constant $T_0$ in the original assumption. $\square$

Both strong nets use the standard fixed VC dimension estimate as in [1816](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#english). No integrality condition on the times or common direction between any two rows is required. The chord heights must have the shared coordinate description (1).
