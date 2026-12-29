# 2073　保留成对的旗切小块，只有斜率可读时也能把限制传回后段

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [定标](2062_locally_rescaled_stars_and_short_ordered_readings.md#cut) · [双输入插值](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) · [三轮生成](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) · [后段倍增](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) · [有限核验](../experiments/handbook_20261223/paired_cuts_slope_only_and_real_units.py) · [English proof](#english)

<a id="main"></a>

## 1　任意配对，不固定其间的其它旗

假设平面弱网的上极限主幂为 $3/2$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图，即已经取过 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 的通用子图。原始坐标和后段记号同 [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#main)，有
$$
           \tau/h,\ H_*\le e^{-m^{1-o(1)}} .
$$
下面可交换两侧，将 $(s,b)$ 看作点，将 $(x,y)$ 看作对偶行 $b=-xs+y$，母图向上生成后仍取原点侧的后段。

在每行的横序中取任意个互不交的点对。不同对可交错，只要求端点不重复。每对的排名差至多 $m^{o(1)}$，总共有 $m^{4+o(1)}$ 对。也可只在选过的子序列上计算排名。固定 $0<\lambda<1$，置 $T=m^\lambda$。

**引理 1。** 有一个底块，其中保留 $T^{4+o(1)}$ 个完整配对，每侧 $T^{3+o(1)}$ 个标号，各度 $T^{1+o(1)}$。在底块的一个仿射图中坐标有常数界，同行横距和同点斜率差至少 $1/T$，旗误差至多 $m^2\tau$，故六步闭游走至多 $T^{6+o(1)}$。从其中同侧的任意 $T^{2.7}$ 个已知标号出发，按两邻居规则在原图内经固定轮数可知 $m^{3+o(1)}$ 个原点。轮数可依赖 $\lambda$。

**证明。** 初始旗只用指定的配对端点，集合记为 $F$。这次直接在 $F$ 上切分，省去可能拆散配对的矩形极大化。以 $M=m^{1+o(1)}$ 补齐两侧，每侧至多 $M^3$，在 $T,T^{5/4},\ldots,M$ 用 [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 作共同细分。最后附加原图作根。层数有固定界，截尾取 $10\log(2m)$，故切分损失 $o(|F|)$，任一丢旗连同其伴旗一起丢弃。在尺度 $u$ 每块每侧至多 $u^{3+o(1)}$ 个标号，顶点副本总数至多 $m^{4+o(1)}/u$。

如 [2062 第 2 节](2062_locally_rescaled_stars_and_short_ordered_readings.md#cut)，底块再按格长 $T/m$ 的横坐标、斜率格分开。底层副本总数仍至多 $m^{4+o(1)}/T$。每一行各个底层副本的邻点在保留次序中分别连续。一处分界至多拆开 $m^{o(1)}$ 个配对，因为跨界对的左端点都在界左侧最后 $m^{o(1)}$ 个保留位置内。所有拆开的对合计 $o(|F|)$，两端均弃。

最后在同一格对上按 2062 的公式取 $X,S,Y_0,B_0$，**只按** $\lfloor B_0\rfloor$ 分开，各项的纵坐标、截距都减这个整数。同行的两个端点自动在一起。每点至多分五份，因 $|Y_0-B_0|\le2$。仍有该篇式 (4) 的界。共度至多一，故 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) 的六步界可用。

在所有层反复去掉低度副本，凡删一面旗总连同其伴旗一起删掉。用阈值 $u^{1-\epsilon_m}$，其中 $\epsilon_m\downarrow0$ 足够缓慢。每份副本至多付两倍阈值，总损失 $o(|F|)$。根可保留原图。任取余旗所在块链，最小度和割线界给出两侧 $u^{3+o(1)}$ 个标号和 $u^{4+o(1)}$ 面旗。向上时每级两轮由 [1653 第 3 节](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 从一侧 $u^{2.7}$ 个标号开始即可。到达根后用 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 再作至多四轮即得原点侧 $m^{3+o(1)}$ 个标号。$\square$

<a id="slope"></a>

## 2　只给每行一个读数

在引理 1 的底块内，令 $G$ 为含 $T^{4-o(1)}$ 面旗的任意子图。以下读的是**原图坐标**，对偶时用对偶坐标。固定 $0\le\rho<\theta<1$。给 $m^{o(1)}$ 个公共实数。允许任意整系数有理式，次数有固定上界，对数系数和至多 $m^{\rho+o(1)}$，分母在所给输入上非零。每次可用到所有公共实数。

**引理 2。** 不可能在 $G$ 的每一行将斜率都读至误差 $h\exp(-m^\theta)$。不需要预先读取任何截距。

**证明。** 在 $G$ 中剥去低度顶点，仍有两侧各 $T^{3+o(1)}$ 个标号及逐顶点度 $T^{1+o(1)}$。将行看作 [1893](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) 中的点，用 $\beta=1,k=2$。已知过同一点的两条行便知其交点。由于该点处每条行的斜率都能读出，用点与斜率即可读出各截距，故该处全部邻行都可知。另一方向照旧连线。因此所有双输入元组都可用。该篇给出固定条初始行，以固定轮数可知 $T^{2.7}$ 条行。初始行的真实坐标附入公共表中。

继续按引理 1 向上生成。在原始图内所有输入横距与斜率差至少 $1/m$，坐标有界，故连线、求交、用点与斜率求截距的误差每轮至多为前误差加 $O(\tau)$ 后乘 $m^{O(1)}$。原始斜率公式仅在给定真实参数上使用。所有后来的分母都因间距而非零。总轮数固定，故 $m^{3+o(1)}$ 个原点的两个坐标均已读至误差
$$
                   m^{O(1)}\big(\tau+h e^{-m^\theta}\big)=o(h/m^3).
$$
所得有理式仍有固定次数及 $m^{\rho+o(1)}$ 的对数预算，四则运算每次至多把次数和预算各增大常数倍并加常数。

在这些原点中按 [1884 第 3 节](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) 的分块选出 $m^{1-o(1)}$ 个读数点的弓高，绝对值均非零且逐个至少翻倍。具体地，每个所选原点在后段有 $m^{1+o(1)}$ 次出现。对充分小的固定 $\eta>0$，去掉少于 $m^{1-\eta/2}$ 个所选点的后行。每累计至少两倍所选点数乘 $\lceil m^\eta\rceil$ 次出现即结束一块。在块内跳过每点最初 $\lceil m^\eta\rceil$ 次，取剩余至少一半项的行，用[历史带界](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 和两端弦取得原弓高位于 $(h_0/16,h_1/50]$ 的三点，$h_0,h_1$ 为本块首尾高度。相邻块间倍率超过三。横距下界和上式误差保证弓高改变量 $o(h)$。令 $\eta$ 充分慢地趋零即可。

每个弓高均是同一份公共实数上的有理式。将固定次数内的所有单项式排成一列，长度 $q=m^{o(1)}$。分子分母均为这列的整数线性形式，系数模至多 $\exp(m^{\rho+o(1)})$。按 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) 的商值倍增长度上界，至多有 $m^{\rho+o(1)}$ 项可如此翻倍。因 $\rho<1$ 矛盾。$\square$

此处用的是实际误差相对于 $h$ 的界。若只知道一个比 $h$ 大的误差上界，最后的弓高可能在读数中消失。

---

<a id="english"></a>

# Cutting while preserving matched flags and transmitting a slope-only obstruction

## 1　Retaining the two endpoints without fixing intermediate flags

Assume the upper limiting planar exponent is $3/2$. Use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english), already restricted to the universal subgraph of [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english). Use the original coordinates and late-stage notation of [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english), so
$$
                    \tau/h,\ H_*\le e^{-m^{1-o(1)}} .
$$
We can exchange sides, viewing $(s,b)$ as points and $(x,y)$ as dual lines $b=-xs+y$. After propagating to the parent graph always take the late stage on the original point side.

In each line's abscissa order take disjoint pairs of points. The pairs may interleave, with no endpoint repeated. Their rank differences are at most $m^{o(1)}$, and there are $m^{4+o(1)}$ pairs in total. Ranks may be computed on a selected subsequence. Fix $0<\lambda<1$ and put $T=m^\lambda$.

**Lemma 1.** There is a bottom block with $T^{4+o(1)}$ complete pairs, $T^{3+o(1)}$ labels on each side and degrees $T^{1+o(1)}$. In an affine chart its coordinates are bounded, the two star gaps are at least $1/T$, and flag errors are at most $m^2\tau$. There are at most $T^{6+o(1)}$ six-step closed walks. From any $T^{2.7}$ known labels on one side, two-neighbor updates in the original graph reach $m^{3+o(1)}$ original points in boundedly many rounds depending on $\lambda$.

**Proof.** Start with just the flags at the matched endpoints, denoted by $F$. Cut directly on $F$, omitting rectangle maximization which could split the pairs. Pad each side to at most $M^3$ for $M=m^{1+o(1)}$. Use the common refinement of [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english) at $T,T^{5/4},\ldots,M$, adjoining the original graph at the root. There are boundedly many levels. With truncation $10\log(2m)$ the loss is $o(|F|)$. Discard the mate of every discarded flag. At scale $u$ each block has at most $u^{3+o(1)}$ labels per side and the total number of vertex copies is at most $m^{4+o(1)}/u$.

As in Section 2 of [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english), refine the bottom by abscissa and slope intervals of length $T/m$. There are still at most $m^{4+o(1)}/T$ copies. On each line the neighbors in each bottom copy are consecutive in the retained order. A boundary splits at most $m^{o(1)}$ pairs, as their left endpoints lie among the last $m^{o(1)}$ retained entries before the boundary. Thus only $o(|F|)$ pairs split. Discard both endpoints of each such pair.

Finally take $X,S,Y_0,B_0$ from the formulas of 2062 on a grid pair. Refine **only** by $\lfloor B_0\rfloor$, subtracting this integer from ordinate and intercept. Both endpoints on a line stay together. Each point splits at most five ways since $|Y_0-B_0|\le2$. Equation (4) there still holds. Codegrees are at most one so [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#english) gives the six-step bound.

Peel low-degree copies at all levels, always discarding the mate of each lost flag. Use thresholds $u^{1-\epsilon_m}$ with $\epsilon_m\downarrow0$ sufficiently slowly. Each copy costs at most twice its threshold, hence total loss $o(|F|)$. Keep the original graph at the root. Choose the chain containing a surviving flag. Minimum degree and the secant bound give $u^{3+o(1)}$ labels per side and $u^{4+o(1)}$ flags. Propagate in two rounds per transition from $u^{2.7}$ labels on one side as in Section 3 of [1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english). At the root at most four further rounds from [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) give $m^{3+o(1)}$ original points. $\square$

## 2　A single reading on each line

In the bottom block from Lemma 1 let $G$ be any subgraph with $T^{4-o(1)}$ flags. Read **original chart coordinates**, using the dual chart if sides were exchanged. Fix $0\le\rho<\theta<1$. Give $m^{o(1)}$ shared real numbers. Allow arbitrary integer rational expressions of bounded degree with log coefficient one-norm at most $m^{\rho+o(1)}$ and denominator nonzero at the given inputs. Each reading may use all shared reals.

**Lemma 2.** It is impossible to read the slope of every line of $G$ to error $h\exp(-m^\theta)$. No intercept readings need be given.

**Proof.** Peel low degrees in $G$ to retain $T^{3+o(1)}$ labels per side with all degrees $T^{1+o(1)}$. Regard lines as the points in [1893](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#english) and take $\beta=1,k=2$. Two lines at the same point give its intersection. Every slope at that point is readable, so the point and the slopes give all intercepts and hence all adjacent lines. In the other direction use ordinary joins. All distinct input pairs are usable. The cited result gives boundedly many starting lines that generate $T^{2.7}$ lines in boundedly many rounds. Adjoin their real coordinates to the common list.

Continue upward by Lemma 1. In the original chart input gaps are at least $1/m$ and coordinates are bounded. In each round the errors in joins, intersections and obtaining intercepts from points and slopes are at most the previous error plus $O(\tau)$, multiplied by $m^{O(1)}$. The original slope formulas are used only at the actual shared parameters. Subsequent denominators remain nonzero by the gaps. The total number of rounds is bounded. Thus both coordinates of $m^{3+o(1)}$ original points are read to error
$$
                   m^{O(1)}\big(\tau+h e^{-m^\theta}\big)=o(h/m^3).
$$
The resulting rational expressions still have bounded degree and log budget $m^{\rho+o(1)}$ since arithmetic operations increase degree and budget by at most constant factors plus a constant.

Among these original points use the blocks of Section 3 of [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#english) to get $m^{1-o(1)}$ nonzero chord errors of the read positions with successively doubled moduli. Indeed each selected original point occurs $m^{1+o(1)}$ times in the late stage. For small fixed $\eta>0$, discard late rows with fewer than $m^{1-\eta/2}$ selected points. End a block at the first accumulation of at least twice the selected point count times $\lceil m^\eta\rceil$ appearances. In each block skip the first $\lceil m^\eta\rceil$ occurrences of each point and take a row retaining at least half its entries. The [strip history bound](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english) with the chord through the outer two remaining points gives an original chord error in $(h_0/16,h_1/50]$, where $h_0,h_1$ are the first and last widths of the block. Consecutive blocks have ratio over three. The gaps and error bound above keep chord changes $o(h)$. Let $\eta$ tend to zero sufficiently slowly.

Each chord error is a rational expression in the same common reals. List the monomials up to its fixed degree in a column of length $q=m^{o(1)}$. Numerators and denominators are integer linear forms on that column with coefficients bounded by $\exp(m^{\rho+o(1)})$. The ratio bound of [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) allows only $m^{\rho+o(1)}$ successive doublings, a contradiction since $\rho<1$. $\square$

The relevant error is relative to $h$. With an error bound larger than $h$, the final chord measurements could disappear.
