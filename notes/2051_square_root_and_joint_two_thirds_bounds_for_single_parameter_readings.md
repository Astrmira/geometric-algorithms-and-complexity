# 2051　临界早段逐行需要平方根个单参数组，两边同时读取的门槛升至三分之二

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [固定早段](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) · [森林](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) · [原分组界](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) · [单向](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) · [双向](2050_a_joint_threshold_for_local_recovery_at_points_and_lines.md#overlap) · [有限核验](../experiments/handbook_20261223/local_groups_transversals_and_two_sided_growth.py) · [English proof](#english)

<a id="main"></a>

## 1　允许知道中心的真实坐标

假设一般平面弱网的上极限主幂为 $3/2$。固定 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的早段图。两侧各有 $m^{3+o(1)}$ 个标号，各度 $m^{1+o(1)}$，边称为旗。坐标有固定界，旗误差 $|y-sx-b_0|\le\tau$，同行横距及同点斜率差至少为 $1/m$。用 $b_0$ 表示截距。置
$$
             L=\log(1/\tau),\qquad D\ge2,\qquad H\ge1,\qquad
             B=D^C(H+\log(2m))\le L .
$$

将一端当中心，记其两个坐标为 $U$。在行内读邻点横坐标，在点上读邻行斜率，均记为 $t$。每个中心给一张私表，每个地址放**一个**任意实数。每次读 $t$ 可以使用 $U$、一个地址的内容，以及从长度至多 $m^\sigma$ 的全图公共实数表中任取的至多 $p$ 项。用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) 的单值实公式，至多 $d$ 个局部量词，整式次数至多 $D$，系数绝对值和至多 $e^H$。$p,d$ 固定。允许每次重选公式和地址。误差不超过 $e^{-B}$ 即算成功。

**定理 1。** 取固定 $0\le a,b\le1$，满足
$$
                         \max(2a+b,\,2b+a)>1.                      \tag{1}
$$
存在 $C,\sigma>0$ 使下列结论一致成立。点上私表的总地址数至多 $m^{4-a}$，行内私表的总地址数至多 $m^{4-b}$。指数为零的一侧（即 $a=0$ 或 $b=0$）完全不作要求，也不要求读数。在所有要求读取的方向都成功的旗数至多
$$
                              m^{4-\sigma}.                         \tag{2}
$$

取 $a=0,\ b=1/2+\delta$，每行 $m^{1/2-\delta}$ 个地址已不能覆盖 $m^{4-o(1)}$ 面旗。取 $a=b=1/3+\delta$，每点每行各 $m^{2/3-\delta}$ 个地址也不能在 $m^{4-o(1)}$ 面旗上同时成功。对逐中心上界，因中心数为 $m^{3+o(1)}$，套用时将 $\delta$ 略减。此前 [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) 的逐中心指数为 $1/3$，允许每组有任意固定个实数。本篇的加强针对每组一个未知实数。只要额外参数能由中心坐标和所选公共数以有界次短公式给出，也可作固定次复合使用。

<a id="relation"></a>

## 2　不经私表的二元关系

在同一中心取两个不同邻居的参数 $t,t'$。选公共表中至多 $2p$ 个实数代入整式，得到 $P(U,T,T')$。要求代入后非零，并且
$$
              |P(U,t,t')|\le e^{-B}\|P\|_\infty ,                  \tag{3}
$$
其中最大系数模对**包括 $U$ 在内的四个变量**取。整式预算同上。可将两种次序的成功都计为邻接，逐对换式。下述近邻数均按不同标号计。

**定理 2。** 在 (1) 下，可先删去至多 $m^{4-\sigma}$ 面旗，使余旗中没有一面在每个要求方向都有下述数目的邻居。在点上要求 $m^a$ 个，在行内要求 $m^b$ 个。只计与该旗同中心、满足 (3) 的余旗，零指数方向免检。

**证明。** 若不存在一致常数，可取 $C\to\infty,\ \sigma\downarrow0$ 的反例。令 $M=H+\log(2m)$。与 [1901 第 2 节](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) 一样，预算可放宽为次数 $D^{O(1)}$、对数系数和 $MD^{O(1)}$。称 $R\le B$ 合格，若对每个固定 $k$ 都有 $R/(MD^k)\to\infty$。可在 $B,M$ 之间放任意固定多个合格门槛，每个较大者与下一个之比都超过 $D$ 的任意固定幂且趋于无穷。先留一个低门槛 $S$，例如 $\sqrt{BM}$。公共表长为 $m^{o(1)}$。

把一面旗在某端的 $U,t$ 作为单边森林的三个坐标。[1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) 的条件成立。由该篇在门槛 $S$ 的结论，可去掉至多 $m^{4-c}$ 面旗，$c>0$ 固定，使两端每个预算内代入公共数后非零的 $Q(U,T)$ 均满足
$$
                        |Q(U,t)|> e^{-S}\|Q\|_\infty.              \tag{4}
$$
这里只须覆盖 (3) 各系数的预算。公共数的有序选择是 $m^{o(1)}$ 个固定长度组。给定 (3)，按 $T'$ 展开，在含最大系数的一项用 (4)，就有
$$
             \|P(U,t,\cdot)\|_\infty\ge e^{-S}\|P\|_\infty.
$$
换向也成立。将 $U,t$ 改动至多 $e^{-R}$，其中 $R$ 比 $S$ 高出上述余量。在有界盒内，系数及函数值的改变量至多 $e^{O(D)-R}\|P\|_\infty$。于是新一元式在 $t'$ 的归一化残差至多 $e^{-R/2}$。由 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root)，从新输入和公共数可单值读出某个复根的实部，误差至多 $O(\exp(-R/(2D)))$。可取下一合格门槛，重根和降次均允许。整个过程中不用给公共实数的大小设界。

在这些余旗中，满足近邻要求的旗数也必须有固定幂损失。否则过子列达到 $m^{4+o(1)}$ 面，按 [2050 第 4 节](2050_a_joint_threshold_for_local_recovery_at_points_and_lines.md#overlap) 或单向的 [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) 从常数个标号和常数轮更新就可得到某一侧至少 $m^{5/2}$ 个标号。两邻居步骤只需仿射连线、求交，分母下界 $1/m$，误差至多变成 $m^{O(1)}(e^{-R}+\tau)$。邻接步骤用上段的单值读根，另一坐标由旗关系读出。在 $B$ 与 $S$ 间插入足够多的门槛，得到的每个标号两坐标都由初始坐标和公共表的固定个数值在合格精度下读出。每一棵计算树大小有固定界，公式预算放宽仍合格。这违反 [1901 第一项](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main)，可取 $\epsilon=1/4$。故可再删除满足近邻要求的旗。两次删除的总数仍有固定幂损失，删除只减邻居数，与反例中 $\sigma\downarrow0$ 矛盾。$\square$

<a id="private"></a>

## 3　消去同一地址内的一个未知数

现证定理 1。仍取 $C\to\infty,\ \sigma\downarrow0$ 的反例。每次成功固定一份读法。同中心同地址两次成功的实际输出记为 $u,u'$。固定两次所用的公共实数 $\xi$。四个数
$$
                              U_1,U_2,u,u'
$$
均由三个数 $U_1,U_2,\theta$ 和给定的 $\xi$ 单值读出，$\theta$ 为私有地址的内容。由 [1896 第 1 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#main) 的消元，有放宽预算的整式代入 $\xi$ 后，所得 $P$ 非零且 $P(U,u,u')=0$。

说明如何保留公共实数。先把 $\xi$ 当额外变量作 [1894 第 2 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的投影，取在实际输入处非零的输出根式。用实际次数和首系数清分母，按 1896 降幂后，矩阵各项是 $\xi$ 上的整式。**在实际 $\xi$ 处**选最大阶非零子式并添一列，取子式核向量。用同一位置的形式子式作系数，其一在实际 $\xi$ 非零。矩阵阶数、次数和对数系数预算仍在放宽范围内。此论证也允许两输出择不同公式，或公共数彼此代数相关。

实际 $t,t'$ 与输出各差至多 $e^{-B}$。在有界盒上按代入后的最大系数模归一化，(3) 在门槛 $B/2$ 成立。将所有正指数略减，保持 (1) 和正性，在此放宽预算及 $B/2$ 下用定理 2。其所需的固定精度常数和公共表限制均满足。删除例外后仍有 $m^{4+o(1)}$ 面成功旗。在点上，把成功余旗按点与所选地址分组。小于 $1+m^{a'}$ 的组合计至多 $m^{4-a}(1+m^{a'})$ 面，$0<a'<a$。行内同理。除去这些计数后，至少一面成功余旗在各要求方向都见到足够多的同地址余旗。这里算邻居时仍用全部成功余旗。与定理 2 矛盾。$\square$

**与主幂的距离。** 结论给出真实早段必须避开的近似代数关系和读取方式。尚未从一般凸集或深度条件推出这类关系在足够多的旗上出现，故没有把一般上界的主幂降到 $3/2$ 以下。

---

<a id="english"></a>

# Square-root and joint two-thirds bounds for one-parameter readings in the early table

## 1. The center coordinates are free

Suppose the upper limiting exponent for general planar weak nets is $3/2$. Fix the early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main). Each side has $m^{3+o(1)}$ labels and every degree is $m^{1+o(1)}$. Coordinates are bounded, flag errors satisfy $|y-sx-b_0|\le\tau$, and abscissas on a line and slopes at a point are separated by at least $1/m$. Put
$$
              L=\log(1/\tau),\qquad D\ge2,\quad H\ge1,\qquad
              B=D^C(H+\log(2m))\le L .
$$

For a center on either side let $U$ denote its two coordinates. The desired neighbor parameter $t$ is the abscissa on a line or the slope at a point. Each center has a private table with **one real per address**. Each reading can use $U$, the contents of one address, and up to $p$ entries from a common table of at most $m^\sigma$ reals. Use single-valued real formulas as in [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read), with at most $d$ local quantifiers, integer polynomial degree at most $D$ and coefficient sum norm at most $e^H$. Here $p,d$ are fixed. The formula and address may change each time. Success means error at most $e^{-B}$.

**Theorem 1.** Fix $0\le a,b\le1$ with
$$
                             \max(2a+b,\,2b+a)>1.                  \tag{1}
$$
There are $C,\sigma>0$ with the following property. Allow at most $m^{4-a}$ private addresses in total at points and $m^{4-b}$ in total on lines. A side with zero exponent ($a=0$ or $b=0$) is omitted entirely, with no reading required there. Then at most
$$
                               m^{4-\sigma}                        \tag{2}
$$
flags succeed in all required directions.

In particular $m^{1/2-\delta}$ addresses per line are insufficient even without readings at points. With both readings required, $m^{2/3-\delta}$ addresses per vertex are insufficient. Decrease $\delta$ slightly when passing from individual to total bounds. The previous exponent $1/3$ in [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) allows an arbitrary fixed number of reals per group. The present improvement uses a single unknown per group.

## 2. A pair relation without private data

For two distinct neighbors at the same center let $t,t'$ be their parameters. Substitute at most $2p$ common entries into an integer polynomial of the given budget, obtaining $P(U,T,T')$. Require it to be nonzero after substitution and
$$
                |P(U,t,t')|\le e^{-B}\|P\|_\infty .                \tag{3}
$$
The maximum coefficient norm uses **all four variables including $U$**. Success in either order gives adjacency. The test may vary by pair. Count distinct neighbors only.

**Theorem 2.** Under (1), at most $m^{4-\sigma}$ flags can be deleted so that no remaining flag has at least $m^a$ neighbors at its point and $m^b$ neighbors on its line in the required directions. Count only remaining neighbors satisfying (3) and omit zero-exponent directions.

**Proof.** If uniform constants fail, take counterexamples with $C\to\infty,\ \sigma\downarrow0$. Write $M=H+\log(2m)$. As in [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) allow degree $D^{O(1)}$ and log norm $MD^{O(1)}$. Call $R\le B$ admissible if $R/(MD^k)\to\infty$ for every fixed $k$. Between $B$ and $M$ insert any fixed number of admissible thresholds with each successive ratio tending to infinity faster than every fixed power of $D$. Reserve a low threshold $S=\sqrt{BM}$. The common table has size $m^{o(1)}$.

Use $U,t$ as three coordinates of a single-edge forest. By [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) at threshold $S$, deleting at most $m^{4-c}$ flags for some fixed $c>0$ ensures on either side
$$
                     |Q(U,t)|>e^{-S}\|Q\|_\infty                    \tag{4}
$$
for every allowed $Q$ nonzero after substituting the common entries. We need only the budget of the coefficients in (3). Ordered choices from the common table give $m^{o(1)}$ groups of bounded size. Expand (3) in $T'$ and apply (4) to the term containing a largest coefficient. Thus
$$
               \|P(U,t,\cdot)\|_\infty\ge e^{-S}\|P\|_\infty .
$$
The same applies in reverse. Perturb $U,t$ by at most $e^{-R}$ with $R$ sufficiently above $S$ as specified. Changes in coefficients and evaluations on a bounded box are at most $e^{O(D)-R}\|P\|_\infty$. The resulting univariate polynomial has normalized residual at most $e^{-R/2}$ at $t'$. By [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) a single-valued reading of the real part of a complex root has error $O(\exp(-R/(2D)))$. This suffices at the next threshold and allows multiple roots and degree drops. The common reals need no size bound.

Among the surviving flags, those meeting the neighbor requirements must also have a power loss. Otherwise on a subsequence there are $m^{4+o(1)}$ of them. By [2050](2050_a_joint_threshold_for_local_recovery_at_points_and_lines.md#overlap), or [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) in the one-sided case, boundedly many seeds and rounds reach at least $m^{5/2}$ labels on one side. Joining and intersecting use denominators of modulus at least $1/m$, changing errors to at most $m^{O(1)}(e^{-R}+\tau)$. For local adjacency use the root reading and then the flag relation for the second coordinate. Insert sufficiently many thresholds between $B$ and $S$. Both coordinates of each output are then readable at admissible precision from boundedly many seed coordinates and common entries. The computation trees have bounded size and the relaxed budgets suffice. This contradicts part 1 of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) with $\epsilon=1/4$. Delete the qualifying flags as well. Both deletions together have a fixed power loss and deletion only decreases degrees, contradicting $\sigma\downarrow0$. $\square$

## 3. Eliminating one private real

For Theorem 1 take counterexamples with $C\to\infty,\ \sigma\downarrow0$. Fix a reading for each success. Let $u,u'$ be the outputs for two successes at one address of a center. Fix the common entries $\xi$ used by both. All four numbers $U_1,U_2,u,u'$ are single-valued readings from three numbers $U_1,U_2,\theta$ with $\xi$ fixed, where $\theta$ is the private entry. Elimination as in [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#main) gives an integer polynomial of relaxed budget which, after substituting $\xi$, is nonzero and satisfies $P(U,u,u')=0$.

To retain the common entries, first keep $\xi$ as extra variables in the projection of [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main). Take defining polynomials nonzero at the actual inputs as polynomials in the output. Clear denominators using the actual degrees and leading coefficients. After the power reductions of 1896 the matrix entries are integer polynomials in $\xi$. Select a maximal nonzero minor **at the actual $\xi$**, adjoin a column and take the kernel vector of minors. Use the corresponding formal minors as coefficients. One is nonzero at the actual $\xi$. Matrix size, degrees and log norms are within the relaxed budgets. Different formulas and algebraically dependent common entries are allowed.

The actual parameters differ from the outputs by at most $e^{-B}$. Normalize on the bounded box by the maximum coefficient modulus after substitution. This gives (3) at threshold $B/2$. Slightly decrease each positive exponent, preserving (1) and positivity. Apply Theorem 2 at the relaxed budget and threshold $B/2$, which suffice for its fixed constants. After deletion $m^{4+o(1)}$ successful flags remain. At points group them by center and chosen address. Groups smaller than $1+m^{a'}$ contain at most $m^{4-a}(1+m^{a'})$ flags in total for $0<a'<a$. The same holds on lines. Thus at least one successful remaining flag has sufficiently many same-address neighbors in each required direction, counting all successful remaining flags as possible neighbors. This contradicts Theorem 2. $\square$

These are necessary restrictions on the early graph. Deriving enough such relations from arbitrary convex sets or the depth condition remains open here. The general upper exponent has not decreased.
