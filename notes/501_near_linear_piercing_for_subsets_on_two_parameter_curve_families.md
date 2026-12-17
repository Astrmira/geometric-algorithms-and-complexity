# 501　两参数半代数曲线族上任意重子集的凸包有近线性横截集

2026-12-18 · [English proof](#english) · [手册第 47 章第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [尺度稳定](497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#main) · [适用范围](502_semialgebraic_images_of_lines_and_a_necessary_jet_dimension.md#main)

<a id="main"></a>

## 1　主定理

给定平面上的 $n$ 个标号点，允许重合，$1\le k\le n$。写 $R=n/k,\ L=\log(2R)$。给定半代数族 $\mathcal C\subseteq T\times\mathbb R^2$，其中 $\dim T\le2$，每个纤维 $C_\lambda$ 维数至多一。描述复杂度以 $D$ 为上界，包括环境维数、测试多项式数和次数，实系数任意。选取任意 $k$ 个标号，只要求它们的位置都在**同一个** $C_\lambda$ 内，取其凸包为查询。

**定理 1。** 全部这样的凸包有一份共同横截集，大小至多
$$
             \boxed{\displaystyle
                 C_D R\,\exp\sqrt{(\log 2)\log(2R)}\,
                                    (\log(2R))^{C_D}} .             \tag{1}
$$
特别地，对固定描述复杂度是 $R^{1+o(1)}$。刺点可在平面任意位置。所选标号不必是曲线上连续的一段，也不必取遍曲线上的输入点。参数允许取遍不可数集合，不需要参数间的非退化性。

**更一般的充分条件。** 可以直接给任意多条曲线。只要求每条都能分成有界个点、竖直区间及有界复杂度的 $C^2$ 半代数图像弧，并有共同的有界次数非零多项式 $P$，使各弧恒满足
$$
                           P(x,f,f',f'')=0 .                       \tag{2}
$$
各复杂度和段数界均计入 $D$。不需要整个曲线清单为半代数。还可允许固定常数份不同的 $P$，各自作网再合并。

<a id="proof"></a>

## 2　先在连续曲线上切分

由 [498](498_a_polynomial_relation_for_position_slope_and_second_derivative.md#main)，只需证更一般的条件。按 [499](499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#main) 及其 [§4](499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#smooth) 将每条曲线切成至多 $M=M(D)$ 个片段，包括点、线段类及图像弧。在后一类上二阶导数同号非零，有固定的因子公式
$$
                    |h|\asymp_D B(p)\prod_j|\delta_j|^{\nu_j}.
$$
所用公式来自只依赖 $P$ 的有界清单。$|h|,|\delta_j|$ 是连续、单调、正的单变量半代数函数，复杂度有统一上界。对每个查询，至少 $k_0=\lceil k/M\rceil$ 个所选标号在同一片上。

用门槛 $k_0$ 的闭线段强网处理点与直线片，代价 $O_D(RL)$。对图像片，在全表上以 $k_0$ 为门槛取 [497](497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#main) 的网，取 $\eta=1/8$，用上面函数数目及复杂度的统一上限。此处 $n/k_0\le MR$，所以 $E=\exp\sqrt{(\log 2)L}$ 只受固定倍数影响。

若查询未命中，可从这 $k_0$ 项中找到至少
$$
                      m=\left\lceil\frac{c_D k}{E L^{15}}\right\rceil
$$
项，且在这些项的极端横坐标之间，全部有关函数的最大最小值之比各自至多 $9/8$。常数 $c_D>0$ 取充分小。此处在曲线上选区间，尚未按查询选择任何新网点。

<a id="nodes"></a>

## 3　固定端点，给每个秩节点独立取网

按全表的横坐标秩二分，单项即停，深度取 $d=\lceil\log_2(32n/m)\rceil=O_D(L)$。若 $m<64(d+1)$，直接取全表，满足 (1)。否则令 $q=\lfloor m/(8(d+1))\rfloor$。

在每个至少有 $q$ 项的节点，记节点项数为 $N$、横坐标的极端值为 $a,b$。先作门槛 $q$ 的闭线段强网。若 $a<b$，在该节点全表上根据 $a,b$ 预定 [500](500_reading_slope_differences_or_curvature_at_rank_endpoints.md#main) 所列全部坐标。对因子公式及端点选择的每种可能，用门槛 $q$ 分别作 [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main) 的双坐标网、[495](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#main) 的乘除网。两者都用竖直方向和参数 $x$，只需对满足各自假设的 $q$ 元集作网，取该篇的子表比例为一。节点工作不需要知道查询或曲线参数。每份公式中 $B$ 在节点内每个标号处是固定的，未定义处取一。每节点总费用至多
$$
                          O_D\big((N/q)\log^{C_D}(2N/q)\big).
$$

为验覆盖，按 §2 选出的区间在横坐标秩树上作[规范分解](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#rank)。两片边界余项共至多 $2\lceil m/32\rceil$ 项，完整节点至多 $2(d+1)$ 个。故有一个完整节点含至少 $q$ 个所选项，且节点的**整个** $[a,b]$ 包含在稳定区间内。横坐标全同的情形由线段网处理。否则对 $[a,b]$ 使用 500 的引理和[弦高估计](500_reading_slope_differences_or_curvature_at_rank_endpoints.md#chord)，上述至少一份网击中这 $q$ 项的凸包。这个凸包包含在原查询内。

<a id="cost"></a>

## 4　总费用

同层节点的 $N$ 之和至多 $n$，且
$$
                  n/q=O_D(R E L^{16}),\qquad
                  \log(2n/q)=O_D(L).
$$
把所有 $O_D(L)$ 层及 §2 的费用相加即得 (1)。$R$ 有界时也可直接用一般平面弱网。$\square$

这个定理控制曲线上**任意重子集的凸包**，因而也击中包含这样一份子集的任意凸集。它没有假设所取凸包本身有统一的半代数描述复杂度。一般平面凸集可能根本不含落在某个指定曲线族成员上的正比例标号。故 (1) 不替代手册第 2 问的一般上界。

<a id="english"></a>

## English proof

Let $n$ planar labelled points, with repetitions allowed, and $1\le k\le n$ be given. Write $R=n/k$, $L=\log(2R)$. Let $\mathcal C\subseteq T\times\mathbb R^2$ be semialgebraic, with $\dim T\le2$ and every fiber of dimension at most one. Its format bound $D$ includes ambient dimensions and the numbers and degrees of test polynomials. Real coefficients are arbitrary. Take the hull of any $k$ labels lying on a single fiber.

**Theorem.** One set of at most
$$
                  C_D R\exp\sqrt{(\log 2)\log(2R)}
                                 (\log(2R))^{C_D}
$$
points pierces all these hulls. In particular this is $R^{1+o(1)}$ for fixed format. Selected labels need not be consecutive or exhaust the labels on the curve. The parameter set can be uncountable. No genericity condition is imposed.

More generally one can give arbitrarily many curves, each partitioned into boundedly many points, vertical intervals and bounded-format $C^2$ semialgebraic graph arcs with a common nonzero polynomial $P$ of bounded degree satisfying $P(x,f,f',f'')=0$ on every arc. Include the fragment count and format bounds in $D$. No definability of the entire list is needed. A bounded list of polynomials works by taking a union of nets.

By [498](498_a_polynomial_relation_for_position_slope_and_second_derivative.md#english) it suffices to prove this more general assertion. Split each curve as in [499](499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#english) including its last subdivision. There are at most $M=M(D)$ pieces. Apart from points and straight pieces we have graph arcs with nonzero second derivative of fixed sign, and a formula $|h|\asymp_D B(p)\prod_j|\delta_j|^{\nu_j}$ from a fixed bounded list depending only on $P$. Each $|h|,|\delta_j|$ is continuous, monotone and positive as a function of the abscissa and has uniformly bounded semialgebraic format. At least $k_0=\lceil k/M\rceil$ selected labels lie on one piece.

Use a strong net for closed segments at threshold $k_0$, costing $O_D(RL)$. On the full table apply [497](497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#english) at threshold $k_0$ with $\eta=1/8$ and the uniform bounds on the number and formats of the functions. Since $n/k_0\le MR$, replacing $R$ in $E=\exp\sqrt{(\log 2)L}$ changes the estimate by a bounded factor. Any query missed so far has among the $k_0$ labels at least
$$
                         m=\left\lceil c_D k/(E L^{15})\right\rceil
$$
labels for which each of these functions varies by a factor at most $9/8$ on the entire interval between their extreme abscissae. Take $c_D>0$ sufficiently small.

Build a median rank tree on all abscissae to depth $d=\lceil\log_2(32n/m)\rceil=O_D(L)$, stopping at singletons. If $m<64(d+1)$ take the entire table within the stated budget. Otherwise put $q=\lfloor m/(8(d+1))\rfloor$. In every node of size $N\ge q$ take a segment net at threshold $q$. For distinct node extremes $a<b$, precompute on the node all coordinates of [500](500_reading_slope_differences_or_curvature_at_rank_endpoints.md#english) using $a,b$. For each possible formula and choice of endpoints use the two-coordinate net of [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#english) and the product and quotient net of [495](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#english), with vertical direction and parameter $x$, at threshold $q$. Each net only has to treat the qualifying $q$-sets with subrow fraction one. These choices are independent of the query and its curve parameter. In each formula $B$ is fixed on labels, with default value one. The node cost is $O_D((N/q)\log^{C_D}(2N/q))$.

The [canonical decomposition](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#english) of the stable interval leaves at most $2\lceil m/32\rceil$ labels in boundary fragments and uses at most $2(d+1)$ complete nodes. One complete node contains at least $q$ chosen labels and its entire $[a,b]$ is in that interval. Equal abscissae are handled by the segment net. Otherwise the lemma and chord bounds of 500 apply on $[a,b]$, so a node net hits the hull of those $q$ labels within the original query.

The sum of $N$ on any level is at most $n$. We have $n/q=O_D(RE L^{16})$ and $\log(2n/q)=O_D(L)$. Adding the $O_D(L)$ levels and the preliminary nets proves the theorem. Bounded $R$ also follows directly from a general weak net. $\square$

The result applies to arbitrary heavy subsets on a curve and therefore to any convex set containing such a subset. The hulls themselves need no bounded description complexity. A general heavy convex set need not have a fixed fraction of its labels on a member of any given such family, so this does not settle Handbook Problem 2.
