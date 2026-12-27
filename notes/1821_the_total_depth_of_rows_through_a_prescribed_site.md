# 1821　刺点附近共用的输入点只有一个，经过它的所有行可同时控制

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [深度装填](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [间距](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#main) · [三角形判据](1822_an_endpoint_test_by_disjoint_triangles_and_the_cost_of_an_upper_power_saving.md#main) · [有限核验](../experiments/handbook_20261223/pencil_depth_and_disjoint_rows.py) · [English proof](#english)

<a id="main"></a>

在平面上用最大范数。记 $d_T(z)$ 为包含 $z$ 的闭半平面所含 $T$ 中点数的最小值，空行取零。下文大参数为 $m$，取 $A=m^{o(1)}\ge1$。先用以下几何条件。

* 不同输入点的间距大于 $m^{-3}$，每点至多在 $Am$ 行内。点在 $[0,1]\times[-1,1]$ 中。
* 每行 $T_i$ 沿横坐标严格递增、严格凹，长度在 $[m/A,Am]$ 内，横距大于 $m^{-3}$。存在 $\ell_i(x)=s_ix+b_i$ 和 $0<H_i\le m^{-100}$ 使 $|s_i|\le2$，行内 $|y-\ell_i(x)|\le H_i/100$。共点两行斜率差至少 $m^{-3}$。

## 1　固定刺点后，至多删一个标号

**引理 1。** 固定任意 $z$。允许每行先任意取子集。所有子集凸包含 $z$ 的行中，若有两行共用一个原输入点 $p$，则 $\|z-p\|_\infty<m^{-6}$。故所有这样的共用点至多一个。仅在计算这个 $z$ 时，从子集再去掉这个点，就得到互不共用标号的子集，总深度至多损失 $Am$。

**证明。** 对每个相关行，
$$
              |z_y-p_y-s_i(z_x-p_x)|\le H_i/50 .
$$
两式相减先得 $|z_x-p_x|\le m^{-97}/25$，再代回。点间距保证唯一。删一个点对每行深度的影响至多一。$\square$

## 2　一次删项对所有刺点都有效

若想对 $z$ 完全略去经过 $p$ 的行，须控制这些行在 $p$ 附近的深度。另假定 $H_i$ 按行序非降，并有如下的历史条件。对仿射 $g$、$v\ge0$、整数 $b\ge1$，每行至多有
$$
                         A(m/b+1)                                    \tag{1}
$$
个点同时满足 $|y-g(x)|\le v$，且该点此前已在 $H_j\ge16v$ 的行中出现至少 $b$ 次。

**定理 2。** 可在每行删去一致的 $o(1)$ 比例，得到 $S_i$，使
$$
       \boxed{\quad
         \sup_{p,z}\sum_{i:p\in S_i} d_{S_i}(z)
                    \ \ll\ A^3m\log^4 m .
        \quad}                                                        \tag{2}
$$
$p$ 取输入点，$z$ 取全平面。在任意进一步的删项后仍成立。于是在任一 $z$，可将所有含 $z$ 的余行凸包分成两组。第一组总深度满足 (2)，第二组各行作为**完整的余行**两两没有公共标号。

**删项。** 置 $\Lambda=(\log m)^3$，$q_0$ 是不小于 $A^2\Lambda$ 的最小二幂。所有检验都在原表上做。

1. 去掉至少有 $\lceil A^2\Lambda\rceil$ 次前用满足 $H_j\ge H_i/2$ 的项。以本行中心和 $v=H_i/100$ 用 (1)，每行损失至多 $m/(A\Lambda)+A$。以后每点在任一 $[h,2h]$ 高度窗内至多出现 $\lceil A^2\Lambda\rceil$ 次，取窗内保留的末次即可。
2. 对 $q_0\le q\le |T_i|$ 的每个二幂，将本行按序每 $q$ 项分组，末组可短。对组 $B$ 记 $w_B$ 为包含该组的最小仿射带半宽。固定斜率时取截距极值中点，宽度对斜率连续，有两个不同横坐标时倾向无穷的斜率给出无穷宽度，故最小值取得。单点取零。去掉 $B$ 内至少有
$$
                         b_q=\lceil A\Lambda(m/q+1)\rceil
$$
次前用满足 $H_j\ge16w_B$ 的项。用 (1) 每组至多去掉 $q/\Lambda+A$ 项。每档共至多 $2|T_i|(1/\Lambda+A/q)$，故两步总损失为 $o(|T_i|)$。

**证明 (2)。** 令 $\rho=\|z-p\|_\infty$。当 $z=p$ 时，严格凹性使每个相关深度为一。以下只数正深度且保留 $p$ 的行，设 $\rho>0$。

* $H_i<\rho m^{-3}$ 至多有一行。否则由引理 1 证明中的残差式有 $|z_x-p_x|\ge\rho/3$，两式相减违反斜率间距。
* $\rho m^{-3}\le H_i\le200m^3\rho$ 只有 $O(\log m)$ 个二倍窗，共有 $O(A^2\Lambda\log m)$ 行。以上各行深度至多 $Am$。
* 若 $H_i>200m^3\rho$，就有 $\rho<m^{-3}$。固定 $q\ge q_0$ 的二幂，若 $d_{S_i}(z)\ge4q+1$，原行中 $p$ 左右都至少有 $q$ 项。这来自过 $z$ 的两个竖直半平面和横距。取原行在 $p$ 两边各隔 $q$ 位的项连成弦。弦线上方的闭半平面只含 $2q+1$ 项，故 $z$ 严格在弦下。本行所有割线斜率绝对值至多三，$p$ 比弦至多高 $4\rho$。整段折线比弦至多高 $4m^3\rho$。事实上若最高点在 $p$ 左边，用它到右端的线段在 $p$ 处插值，最高点系数至少是右端到 $p$ 的横距除以整段横长，至少 $m^{-3}$。另一边对称。

最后一类中，含 $p$ 的 $q$ 项组都在该弧内，故 $16w_B\le64m^3\rho$。取满足该深度条件的末行，其余所数各行全部进入第 2 步的前用计数，共至多 $b_q$ 行。这是对**固定** $p,z,q$ 的结论，组和弦可以逐行变化。小于等于 $4q_0$ 的深度用点度 $Am$，其余分为 $(4q,8q]$ 各档，总贡献至多
$$
        4q_0Am+\sum_{q_0\le q\le Am,\ q\ {\rm dyadic}}8qb_q
                          \ll A^3m\log^4 m .
$$
这证明 (2)。对固定 $z$，将所有余行中含有距 $z$ 小于 $m^{-6}$ 的输入点的行归入第一组。引理 1 给出其余行的结论。$\square$

引理 1 可逐次改变删除点，只需要几何条件。定理 2 同时处理全部 $z$，只对删项后仍含 $p$ 的行计数。用它比较整行时，共用点也必须按删项后的行计算。

---

<a id="english"></a>

# 1821　Depth contributed by rows through one site

Use the maximum norm. Let $d_T(z)$ be the least number of sites of $T$ in a closed halfplane containing $z$, with depth zero for an empty row. Take $A=m^{o(1)}\ge1$. Impose the following geometric hypotheses.

* The sites lie in $[0,1]\times[-1,1]$, with distances greater than $m^{-3}$ and degrees at most $Am$.
* Each $T_i$ is a strictly concave chain with increasing abscissas, length in $[m/A,Am]$ and horizontal gaps greater than $m^{-3}$. For $\ell_i(x)=s_ix+b_i$ and $0<H_i\le m^{-100}$, require $|s_i|\le2$ and $|y-\ell_i(x)|\le H_i/100$ throughout the row. Rows sharing a site have slopes at distance at least $m^{-3}$.

## 1　One site for a fixed query

**Lemma 1.** Fix $z$ and choose arbitrary subsets of the rows. Among the rows whose chosen hulls contain $z$, any site $p$ shared by two original rows lies at distance less than $m^{-6}$ from $z$. There is at most one such site. Deleting it from the chosen sets for this query makes them pairwise disjoint at total depth cost at most $Am$.

Indeed, each of the two strips gives
$$
                |z_y-p_y-s_i(z_x-p_x)|\le H_i/50 .
$$
Subtracting gives $|z_x-p_x|\le m^{-97}/25$, and substitution gives the distance bound. Site separation gives uniqueness. Deleting one site costs at most one per incident row. $\square$

## 2　One trimming for all queries

Suppose in addition that the $H_i$ are nondecreasing. For every affine $g$, $v\ge0$ and integer $b\ge1$, assume that each row has at most
$$
                       A(m/b+1)                                      \tag{1}
$$
sites with $|y-g(x)|\le v$ and at least $b$ earlier occurrences at heights $H_j\ge16v$.

**Theorem 2.** Delete a uniformly vanishing fraction of each row to obtain $S_i$ with
$$
                  \sup_{p,z}\sum_{i:p\in S_i}d_{S_i}(z)
                            \ll A^3m\log^4 m .                         \tag{2}
$$
Here $p$ ranges over sites and $z$ over the plane. Further deletions preserve (2). At each $z$ one can therefore discard whole surviving rows of total depth bounded by (2) so that the remaining active rows are pairwise disjoint as sets of sites.

Put $\Lambda=(\log m)^3$ and let $q_0$ be the first power of two at least $A^2\Lambda$. Make all tests on the original table.

1. Remove an occurrence with at least $\lceil A^2\Lambda\rceil$ earlier uses at $H_j\ge H_i/2$. By (1) with the center line and $v=H_i/100$ this costs at most $m/(A\Lambda)+A$ per row. At each site every window $[h,2h]$ now has at most $\lceil A^2\Lambda\rceil$ uses, by considering its last survivor.
2. For each dyadic $q_0\le q\le |T_i|$, partition the row into consecutive groups of $q$ with a possibly shorter last group. For each group $B$ take its minimum enclosing affine strip halfwidth $w_B$. For a fixed slope the optimal intercept is the midrange. The resulting width varies continuously and tends to infinity with absolute slope for two or more distinct abscissas. Singletons have width zero. In $B$ remove a site with at least $b_q=\lceil A\Lambda(m/q+1)\rceil$ earlier uses at $H_j\ge16w_B$. By (1) the group loses at most $q/\Lambda+A$ sites. At this scale the loss is at most $2|T_i|(1/\Lambda+A/q)$. Both steps together remove $o(|T_i|)$ sites.

Fix $p,z$ and set $\rho=\|z-p\|_\infty$. At $z=p$ all incident depths are one by strict concavity. Otherwise count rows of positive depth retaining $p$.

For $H_i<\rho m^{-3}$ the residual inequality of Lemma 1 forces $|z_x-p_x|\ge\rho/3$. Two such inequalities would violate slope separation. There is at most one such row. The range $\rho m^{-3}\le H_i\le200m^3\rho$ uses $O(\log m)$ doubling windows, hence has $O(A^2\Lambda\log m)$ rows. Depth per row is at most $Am$.

For $H_i>200m^3\rho$ we have $\rho<m^{-3}$. If $d_{S_i}(z)\ge4q+1$ for a dyadic $q\ge q_0$, the two vertical halfplanes at $z$ and the horizontal gaps imply that $p$ has at least $q$ original sites on each side. Take the chord between the sites $q$ positions to either side. The closed upper halfplane of the chord has only $2q+1$ original sites. Thus $z$ lies strictly below the chord. All secant slopes are bounded in absolute value by three, so the height of $p$ above the chord is at most $4\rho$. The whole intervening arc has height at most $4m^3\rho$. For a maximum left of $p$, interpolate from that maximum to the right endpoint at $p$. The coefficient of the maximum is at least $m^{-3}$ by the horizontal gaps and total span. The opposite case is symmetric.

The group containing $p$ lies on this arc, giving $16w_B\le64m^3\rho$. In the last qualifying row every other qualifying row counts as a previous use in step 2. This bounds the number by $b_q$ even though the groups and chords vary. Charge depths at most $4q_0$ by the degree bound and group the rest into $(4q,8q]$. The sum in the last height range is at most
$$
      4q_0Am+\sum_{q_0\le q\le Am,\ q\ {\rm dyadic}}8qb_q
                     \ll A^3m\log^4m .
$$
This proves (2). Discard rows retaining the site within $m^{-6}$ of $z$, if any, and apply Lemma 1 to the surviving rows. $\square$

In Lemma 1 the removed site can depend on the query. In Theorem 2 the sum concerns rows still containing $p$ after trimming. The disjointness of whole rows in its conclusion refers to these trimmed sets.
