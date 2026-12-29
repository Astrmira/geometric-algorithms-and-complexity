# 2068　同一短段内沿关系图走对数步，单向和双向仍有幂次门槛

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [二元结式](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#stars) · [分组增长](2050_a_joint_threshold_for_local_recovery_at_points_and_lines.md#main) · [局部定标](2062_locally_rescaled_stars_and_short_ordered_readings.md#cut) · [有限核验](../experiments/handbook_20261223/symbolic_chains_and_dyadic_ranks.py) · [English proof](#english)

<a id="main"></a>

## 1　按所有路径的端点数检验

用 [2067 第 3 节](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#stars) 的平面早图、$U,x,N,J,m,\rho,\theta$。在同一中心给两面不同旗连一条无向边，若存在非零整式使
$$
     |P(U,x,x')|\le e^{-m^\theta}\|P\|_\infty,\quad
              \log\|P\|_1\le m^\rho,\quad \deg P\le d .            \tag{1}
$$
$P$ 为整数系数，两个范数都在代入中心前取。赋予边长度 $\log(2d)$，可用任何合格的 $d\ge2$。反向走时交换变量。沿路径将长度相加。每条边可独立换式。若只想检验部分边，可直接略去其余边。

取 $2\le w\le m$，固定 $C_0>0$ 和 $0\le a,b\le1$ 满足
$$
                        \max(2a+b,2b+a)>1 .                        \tag{2}
$$
当 $a>0$ 时，各点把邻行按斜率分成连续段。当 $b>0$ 时，各行把邻点按横坐标分成连续段。可以先略去任意旗。每段至多 $C_0w$ 项，每个要求方向的总段数至多 $m^4 w^{-1+\sigma}$。只在一段内走。球含起点。

**定理。** 存在 $\nu,\sigma,\sigma_0>0$，可预先从早图删去至多 $m^{4-\sigma_0}$ 面旗，与段和 $w$ 无关。当 $m,w$ 充分大且 $N+J\le m^3 w^\sigma$ 时，在余图中满足下列全部适用条件的旗数至多
$$
                              m^4 w^{-\sigma}.                     \tag{3}
$$

* 若 $a>0$，以它为起点在点上半径 $\nu\log m$ 的球有至少 $w^a$ 面旗。
* 若 $b>0$，同样半径在行内有至少 $w^b$ 面旗。

例如只看行，任意固定 $\delta>0$ 下，除幂次小比例的例外，半径内不能有 $w^{1/2+\delta}$ 项。这里的比例说法使用总旗数 $m^4 w^{-o(1)}$。两侧同时要求时，门槛为 $w^{1/3+\delta}$。固定次数的边能走固定常数乘 $\log m$ 步。路径可经过未达到球大小要求的余旗。

<a id="group"></a>

## 2　用相交的球给旗分组

在 [2067](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#stars) 固定 $\rho<\gamma<\theta$，按该篇取一次预删集，两个方向取并。以下用反例序列 $\nu,\sigma\downarrow0$。设合格旗组成 $F$，$|F|\ge m^4 w^{-o(1)}$。

逐段在合格起点中极大选取互不交的球。点上每段所取数至多 $C_0 w^{1-a}$，行内至多 $C_0 w^{1-b}$。将每个合格起点分给一个与其球相交的已选球。于是同组两项之间有一条长度至多 $4\nu\log m$ 的路径，全部中间项已通过预删。在原图中对它直接用 [2067](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#stars)，所得关系 $Q$ 满足
$$
 \deg Q\le m^{o(1)},\qquad \log\|Q\|_1\le m^{\rho+o(1)},\qquad
 |Q(U,x,x')|\le e^{-m^{\theta-o(1)}},\quad
               \|Q(U,x,\cdot)\|_\infty\ge e^{-m^\gamma}.           \tag{4}
$$
次数及高度界来自 $\prod(2d_i)\le m^{4\nu}$，与相交方式无关。以后可以删掉路径的全部中间项，只保留两端的式 (4)。

选 $\alpha<1$ 充分接近一，令 $t=w^\alpha$。对每个正的 $c=a,b$，可取略小于 $1-(1-c)/\alpha$ 的正数 $c'$，使 $a',b'$ 连同未要求方向的零仍满足 (2)。有 $C_0 w^{1-c}\le t^{1-c'}$。对 $F$ 用 [2062 第 2、3 节](2062_locally_rescaled_stars_and_short_ordered_readings.md#cut) 的共同切分与定标，两个方向都检验时按两边的分界删旗。费用至多
$$
                  2(1+t)m^4 w^{-1+o(1)}=o(|F|).
$$
这给出该篇的底块及局部精确画法障碍。每个中心副本只见原来一段，因此分组数有上述界。再按 [2062 第 4 节](2062_locally_rescaled_stars_and_short_ordered_readings.md#read) 保留四轮生成的诱导子图。

<a id="read"></a>

## 3　按原坐标读根，在局部坐标中生成

在这张局部图上，点、行度均为 $t^{1+o(1)}$。给定一行和一个已知邻点，允许读出所在的整组邻点，点上的操作对偶。按 [2050](2050_a_joint_threshold_for_local_recovery_at_points_and_lines.md#main) 或单向的 [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main)，用固定个真实起点和固定轮数即可得到一侧至少 $t^{2.7}$ 个标号。只将原图到本底块的仿射变换及其逆作为额外的公共实数。它们的条目为 $m^{O(1)}$，由 [2062 的定标式](2062_locally_rescaled_stars_and_short_ordered_readings.md#cut) 及 $t/m\ge1/m$ 即得。

把当前已知的归一坐标换回原坐标。若误差至多 $e^{-m^\xi}$，$\gamma<\xi<\theta$ 固定，(4) 的系数和值的扰动至多 $e^{-m^\xi+m^{\rho+o(1)}+m^{o(1)}}$ 乘 $m^{O(1)}$。故关于末变量仍有一元式的最大系数模至少 $e^{-m^\gamma}/2$，归一化残差至多 $e^{-m^\xi/2}$。按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) 可单值读出复根实部，新误差不超过 $e^{-m^{\xi'}}$，其中 $\gamma<\xi'<\xi$ 任意固定。用中心的实际仿射关系的近似输入还原另一坐标，再换回局部坐标，至多另付 $m^{O(1)}$ 倍和原旗误差的同阶倍数。两邻居连线求交则直接使用局部间距。因总轮数固定，在 $\gamma,\theta$ 间预留足够多个不同指数即可。

现在用四轮扩张得到 $t^{4-o(1)}$ 面两端都已读出的旗。每个标号只需固定大小的公式树和固定个共同实数。次数至多 $m^{o(1)}$，对数预算至多 $m^{\rho+o(1)}$。按 [2062 第 4 节](2062_locally_rescaled_stars_and_short_ordered_readings.md#read) 送入宽度 $t^{-3}$ 的二进盒并消去局部量词，共同残差可趋于零，因为 $\rho<\gamma$。输出极限与该块的次序障碍矛盾。由子列反证得到固定常数。$\square$

---

<a id="english"></a>

# Logarithmic paths in local relation graphs with one-sided and joint thresholds

## 1　Counting endpoints of all paths

Use the early planar graph, $U,x,N,J,m,\rho,\theta$ of Section 3 of [2067](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#english). Join two different flags at a common center by an undirected edge when a nonzero integer polynomial satisfies
$$
     |P(U,x,x')|\le e^{-m^\theta}\|P\|_\infty,\quad
              \log\|P\|_1\le m^\rho,\quad \deg P\le d .             \tag{1}
$$
Both norms precede substitution of the center. Give the edge length $\log(2d)$ using any admissible $d\ge2$. Reverse orientation by exchanging variables. Lengths add on paths. Each edge may use its own polynomial. Any subset of edges may be tested.

Take $2\le w\le m$, fixed $C_0>0$ and $0\le a,b\le1$ satisfying
$$
                        \max(2a+b,2b+a)>1.                         \tag{2}
$$
If $a>0$, at each point use consecutive pieces of its slope order. If $b>0$, on each line use consecutive pieces of its abscissa order. Arbitrary flags may be skipped first. Each piece has at most $C_0 w$ entries and each tested direction has at most $m^4 w^{-1+\sigma}$ pieces in total. Stay in a single piece on a path. Balls include their centers.

**Theorem.** There exist $\nu,\sigma,\sigma_0>0$ such that one can first remove at most $m^{4-\sigma_0}$ flags independently of $w$ and the pieces. For sufficiently large $m,w$ with $N+J\le m^3 w^\sigma$, the number of remaining flags satisfying all applicable conditions below is at most
$$
                                m^4 w^{-\sigma}.                   \tag{3}
$$

* If $a>0$, the ball of radius $\nu\log m$ starting there at its point has at least $w^a$ flags.
* If $b>0$, the ball of the same radius on its line has at least $w^b$ flags.

Thus when testing only on lines the ball size is below $w^{1/2+\delta}$ outside a power-small fraction for fixed $\delta>0$, provided the graph has $m^4 w^{-o(1)}$ flags. When requiring both directions the threshold is $w^{1/3+\delta}$. With fixed degrees a positive constant times $\log m$ steps is allowed. Intermediate flags need only survive the preliminary deletion.

## 2　Groups from intersecting balls

Fix $\rho<\gamma<\theta$ in [2067](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#english), and take its preliminary deletion in both directions. Suppose there are counterexamples with $\nu,\sigma\downarrow0$. Write $F$ for the qualifying flags, so $|F|\ge m^4 w^{-o(1)}$.

In each piece choose a maximal family of disjoint balls centered at qualifying entries. Their number is at most $C_0w^{1-a}$ at a point or $C_0w^{1-b}$ on a line. Assign each qualifying entry to a chosen ball meeting its own. Two entries of one group have a path of length at most $4\nu\log m$ through flags surviving the preliminary deletion. Apply [2067](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#english) in the original graph to obtain a relation $Q$ with
$$
 \deg Q\le m^{o(1)},\qquad \log\|Q\|_1\le m^{\rho+o(1)},\qquad
 |Q(U,x,x')|\le e^{-m^{\theta-o(1)}},\quad
               \|Q(U,x,\cdot)\|_\infty\ge e^{-m^\gamma}.           \tag{4}
$$
The degree and height follow from $\prod(2d_i)\le m^{4\nu}$ regardless of the intersections. We can now discard all intermediate flags, keeping (4) at the endpoints.

Take $\alpha<1$ close enough to one and $t=w^\alpha$. For each positive $c=a,b$ choose positive $c'$ just below $1-(1-c)/\alpha$ so that $a',b'$ together with any untested zero still satisfy (2). We have $C_0 w^{1-c}\le t^{1-c'}$. Use the common cut and rescaling of Sections 2 and 3 of [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english) on $F$, removing flags across boundaries in both directions if both are tested. The cost is at most
$$
                2(1+t)m^4 w^{-1+o(1)}=o(|F|).
$$
This gives the bottom block and its obstruction to exact drawings. Each center copy sees only one original piece, so the group bounds hold. Retain the induced subgraph with four-round generation from Section 4 of 2062.

## 3　Reading roots in the original chart and generating in the local chart

Degrees on both sides of the local graph are $t^{1+o(1)}$. Given a line and one known neighbor, allow the entire group of this neighbor to be read. Use the dual operation at points. By [2050](2050_a_joint_threshold_for_local_recovery_at_points_and_lines.md#english), or [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#english) in one direction, boundedly many true seeds and rounds give at least $t^{2.7}$ labels on one side. Adjoin only the chart change to this bottom block and its inverse as common reals. Their entries are $m^{O(1)}$ by the scaling formulas of [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english) and $t/m\ge1/m$.

Convert the current normalized inputs back to the original chart. For errors at most $e^{-m^\xi}$ with fixed $\gamma<\xi<\theta$, the coefficients and values in (4) change by at most $e^{-m^\xi+m^{\rho+o(1)}+m^{o(1)}}$ times $m^{O(1)}$. The maximum coefficient modulus in the final variable is still at least $e^{-m^\gamma}/2$, with normalized residual at most $e^{-m^\xi/2}$. By [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) read a real part of a complex root with a single-valued formula to error at most $e^{-m^{\xi'}}$ for any fixed $\gamma<\xi'<\xi$. Recover the other coordinate by the center's affine relation on the approximate inputs and convert back to local coordinates. This costs at most a factor $m^{O(1)}$ and a similar multiple of the original flag error. Two-neighbor joins and intersections use the local gaps directly. The total number of rounds is bounded, so reserve sufficiently many exponents between $\gamma$ and $\theta$.

Use four more rounds to obtain $t^{4-o(1)}$ flags with both ends read. Each label needs a bounded formula tree and boundedly many shared real numbers. The degree is at most $m^{o(1)}$ and the log budget at most $m^{\rho+o(1)}$. Use dyadic boxes of width $t^{-3}$ and eliminate local variables as in Section 4 of [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english). The common error can tend to zero since $\rho<\gamma$. The limiting outputs violate the order obstruction on this block. This proves the existence of fixed constants. $\square$
