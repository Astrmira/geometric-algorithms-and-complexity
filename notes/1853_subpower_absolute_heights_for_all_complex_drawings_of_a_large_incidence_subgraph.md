# 1853　近极值实点线图的全部复画法可在同一大子图上取次幂绝对对数高度

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [固定密度](1331_polylogarithmic_logarithmic_height_in_extremal_real_point_line_arrangements.md#main) · [割线切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [坐标域](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) · [高度论证](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) · [末步](1852_the_hessian_and_binary_factors_transfer_pencil_costs_to_balls.md#main) · [有限核验](../experiments/handbook_20261223/balanced_cuts_and_exact_fits.py) · [English proof](#english)

<a id="main"></a>

## 1　结论与限制

令 $m\to\infty$。简单二部图两侧各至多 $m^{3+o(1)}$ 个顶点，有至少 $m^{4-o(1)}$ 条边，并有 [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 的双向割线区间表示。实平面上的点线关联子图自动满足。以下画法均为带标号的单射复射影点线画法，要求指定边精确关联，允许额外关联。高度用 [1324 第 3 节](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places) 的绝对对数射影高度，在本篇记作 $h_0$。

**定理。** 可以只依赖图选一个诱导子图 $G$，两侧各 $m^{3+o(1)}$ 个顶点，$m^{4+o(1)}$ 条边。对 $G$ 自身的**每一份**画法，任取四个构成射影标架的点作标准化，全部点和线都有代数坐标，且一致地
$$
                  \boxed{\ \max_{z\in P(G)\cup L(G)} h_0(z)
                                      \le m^{o(1)} .\ }             \tag{1}
$$
若原图已满足 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的规模条件，且两侧任意比例 $x,y$ 的矩形所含边比例至多 $(xy)^{11/20}$，则直接取全图。

[1331](1331_polylogarithmic_logarithmic_height_in_extremal_real_point_line_arrangements.md#main) 在固定密度的实构型中给出多对数高度和固定数域。这里允许密度低至 $m^{-o(1)}$，高度估计不乘共同域的次数。证明用 [Tidor 网站所载结构稿](https://hexagonmath.org/2612.06239v1) 关于各处标架、同线点对和行列式的思路。所需的变动密度结论由 [1845](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#main) 至 [1852](1852_the_hessian_and_binary_factors_transfer_pencil_costs_to_balls.md#main) 及下面的两次切分给出，不假定该稿的主定理。

**对第二问的含义。** 若共同域次数为 $d_K$，任意固定复杂度的非零坐标小行列式在一个指定嵌入下只能小到 $\exp(-d_K m^{o(1)})$，这里按各列选非零坐标归一。以前高度与域次数都可能超过所需量级。现在对精确表只剩域次数的损失。实际早段允许关联误差，仍须处理这一步，详见第 5 节。

## 2　截取临界图与高度传播

由割线关联界，任意 $u,v$ 个两侧顶点至多有 $C((uv)^{2/3}+u+v)$ 条边。先截去度数大于 $m^{1+o(1)}$ 的顶点，损失可为总边数的 $o(1)$，把阈值的次幂余量取得充分大即可。事实上这些顶点数至多为边数除以阈值，代回关联界即可。剩余两侧各有 $m^{3+o(1)}$ 个顶点。

按 [1653 第 2 节](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 在余图上以 $p=11/20$ 最大化边比例除以 $(xy)^p$，得满足上述矩形条件的诱导子图，称为临界图。为核对规模，设 $x\le y$，原矩形边比例至多
$$
           m^{o(1)}\big((xy)^{2/3}+\min(x,y/m)\big)
                         \le m^{o(1)}(xy)^{3/5}.
$$
第二项用 $\min(x,y/m)\le x^{2/5}(y/m)^{3/5}$ 以及非空时 $x\ge m^{-3-o(1)}$。故最大化所得的 $x,y$ 及边比例都至少 $m^{-o(1)}$。最小度至少为本侧平均度的 $p$ 倍，删去单个顶点即可验证。每一步都可按图本身选取。下面只需考虑这样的 $G$。

由 [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main)，标架标准化后，$G$ 的任一画法都在某个数域上。标架总存在，取两条线，各在线上取异于交点的两个指定邻点。固定一份这样的数域画法。若在某个共同标架下已知一侧至少 $m^{3-\theta+o(1)}$ 个标号的高度至多 $m^{o(1)}$，其中 $0\le\theta\le1/2$，则该标架下全图有相同高度量级。以下给出这一传播的计数。

每轮加入有至少两个已知邻居的顶点。按原图比例，若本侧已知比例为 $x$，对侧下一轮为 $y'$，则
$$
                         px\le (xy')^p+m^{-1+o(1)} .
$$
因每个仍未知的对侧顶点至多丢下一条边。故两侧已知比例的较大值 $w$ 在下一轮至少为 $c w^{1/p-1}$。由 $\theta\le1/2$ 保证误差可吸收，$O(1+\log\log m)$ 轮即可达到固定正比例。随后按 [1416 第 2 节](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main)，若两侧已知比例均值 $z$ 处在 $(0,1)$ 的固定紧区间内，已知与未知之间至少有比例 $1-z^{2p}-(1-z)^{2p}$ 的边，故每轮有固定正增量。最后未知比例的较大值 $b$ 每轮降到至多 $(2/p)^{1/(1-p)}b^{p/(1-p)}$，因为仍未知顶点的度数除一外都由先前未知顶点贡献。再用 $O(1+\log\log m)$ 轮即可完全生成。

每次用两点连线或两线求交。由各处外积界，最大高度至多翻倍，合计因子为 $(\log(2m))^{O(1)}$。对任意新的四点标架，变换和逆矩阵的射影高度也至多 $O(1)$ 倍原最大高度加 $O(1)$。用前三点列成矩阵，按第四点在此基下的坐标缩放三列，再取伴随矩阵即可。全部只用固定次数的乘法、加法和非零除法，故 (1) 与所用标架无关。

<a id="curve"></a>

## 3　如果高度过大，必须有一条不可约曲线单独承载一侧的大部分幂次

若 (1) 失败，可取一列临界图及其画法，在选定四点标架后最大高度至少 $m^\alpha$，其中 $\alpha>0$ 固定。由第 2 节，这列图没有任何子列能在同一标架中把至少 $m^{3+o(1)}$ 个同侧标号的高度都降至 $m^{o(1)}$。这里标架可以逐个输入更换。把这个性质称为高度障碍。

**引理。** 对满足规模条件的任意一列数域画法，若有高度障碍，则可过子列，在某一侧有一条几何不可约曲线，次数 $m^{1+o(1)}$，含 $m^{3+o(1)}$ 个标号。

先剥去低度至两侧最小度 $m^{1-o(1)}$，保留 $m^{4+o(1)}$ 条边。若有某侧能在子列上找到总次数至多 $m^{1+o(1)}$ 的曲线覆盖 $m^{3+o(1)}$ 个标号，则限制到该批标号。仍有 $m^{4+o(1)}$ 条边，可以再剥低度。一旦选过一侧，以后的所有限制都保留它的覆盖。对尚未选过的侧重复，直到没有可能，至多两次。现在未选过的侧各有某个固定 $\eta>0$，使任意次数至多 $m^{1+\eta}$ 的曲线含至多 $m^{3-\eta}$ 个标号，否则沿 $\eta\downarrow0$ 作对角选取即可。

若引理结论不成立，也有某个固定 $0<\epsilon<1/10$，使两侧任一次数在 $[m^{1-\epsilon},m^{1+\epsilon}]$ 内的不可约曲线都至多有 $m^{3-\epsilon}$ 个标号。每个已选覆盖中次数大于 $m^{1-\epsilon/4}$ 的分量至多 $m^{\epsilon/4+o(1)}$ 个，合计只含 $m^{3-3\epsilon/4+o(1)}$ 个标号。在最后一张图上取 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的子图和权。由逐项权界，未选过的侧满足 1850 的 A，已选过的侧满足 B。由 [1852](1852_the_hessian_and_binary_factors_transfer_pencil_costs_to_balls.md#main) 得 $H=m^{o(1)}$。由 [1848 第 2 节](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#main)，可在共同标架中使正边缘质量的标号有 $h_0\le C H$，所以至少有 $m^{3+o(1)}$ 个这样的标号。这与高度障碍矛盾。引理得证。

## 4　两次平衡切分

先说明缩小一次仍保留高度障碍。在临界图的一侧取 $m^{3+o(1)}$ 个标号，限制到这一侧和其全部邻居，仍有 $m^{4+o(1)}$ 条边。取
$$
                              T=m^{9/10}.
$$
作 [1652 定理 1](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 的单层切分，两个参数都是 $T$，截尾常数充分大。两侧度数尺度均为 $m^{1+o(1)}$，故可取此参数。损失少于一半旗，分为至多 $m^{4+o(1)}/T^4$ 块，每块两侧各至多 $C T^3$ 个顶点。故可取一块有 $T^{4+o(1)}$ 条边，再按第 2 节取尺度为 $T$ 的临界图。若新图某一侧有 $T^{3+o(1)}$ 个标号在共同标架中高度至多 $T^{o(1)}$，它们在母图中已有 $m^{2.7+o(1)}$ 个，第 2 节即可传遍母图。故新图仍有高度障碍。这里一块内顶点是原图的标号，切分只需保留这一块的指定边。

现在对原图用第 3 节的引理。必要时对偶，点侧有次数 $m^{1+o(1)}$ 的不可约曲线 $C$，含 $m^{3+o(1)}$ 个点。按上一段限制到这些点并缩小，得到尺度 $T$ 的临界图。再用引理。点侧不可能出现次数 $T^{1+o(1)}$ 的不可约曲线含 $T^{3+o(1)}$ 个点，因它与 $C$ 次数不同，交点数至多 $m^{1+o(1)}T^{1+o(1)}=o(T^{3+o(1)})$。所以线侧必有一条次数 $T^{1+o(1)}$ 的不可约曲线 $C'$ 含 $T^{3+o(1)}$ 个线标号。

限制到这些线并再缩小到 $U=T^{9/10}$。此时点侧仍完全落在 $C$ 上，线侧完全落在 $C'$ 上。引理任一侧给出的曲线次数都是 $U^{1+o(1)}$，与对应的旧曲线次数不同。交点数至多
$$
                        m^{1+o(1)} U^{1+o(1)}=o(U^{3+o(1)}),
$$
因为 $U=m^{81/100}$。两侧同时矛盾，证明 (1)。整个证明中的临界图 $G$ 在取任何数域画法以前就可固定。后续辅助子图允许依赖画法。$\square$

<a id="q2"></a>

## 5　能在弱网的哪一步使用

对数域画法的非零定次读数，例如三个单位代表的行列式，在指定嵌入下有下界 $\exp(-d_K m^{o(1)})$。确实先逐列除以一个非零分量，在该嵌入下可取模最大的分量。固定复杂度的非零有理读数和倒数都有绝对对数高度 $m^{o(1)}$，单个嵌入的权至少 $1/d_K$。

[1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 将此用于 [1833](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#main) 的真实早段。即使只在 $m^{4-o(1)}$ 面旗上、允许不同标号合并，只要能以足够精度移到精确表，标架归一后的坐标域次数就必须至少是 $m^{1-o(1)}$。这是**必要条件**。[1762](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#main) 给出的代数模型在当前精度下可能只精确满足选中的方程。[1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) 的无条件域次数界也未排除 $m^{1-o(1)}$。本篇没有收窄平面弱网已知上下界的主幂。

---

<a id="english"></a>

# Subpower absolute logarithmic height for all complex drawings of one large subgraph of a near-extremal real incidence graph

## 1. Result and scope

Let $m\to\infty$. A simple bipartite graph has at most $m^{3+o(1)}$ vertices per side, at least $m^{4-o(1)}$ edges and the two secant interval representations of [Note 1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english). Any subgraph of real point-line incidence has these representations. A drawing here is a labeled injective complex projective point-line drawing with exact incidence on the specified edges. Extra incidences are allowed. Use the absolute logarithmic projective height of [Note 1324, Section 3](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places), denoted here by $h_0$.

**Theorem.** One can choose from the graph alone an induced subgraph $G$ with $m^{3+o(1)}$ vertices per side and $m^{4+o(1)}$ edges. For **every** drawing of $G$ itself, after normalization by any four points forming a projective frame, all points and lines have algebraic coordinates and uniformly
$$
                  \boxed{\ \max_{z\in P(G)\cup L(G)} h_0(z)
                                      \le m^{o(1)} .\ }             \tag{1}
$$
If the original graph satisfies the size assumptions of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english) and every rectangle of relative side sizes $x,y$ carries at most $(xy)^{11/20}$ of the edges, take the entire graph.

[Note 1331](1331_polylogarithmic_logarithmic_height_in_extremal_real_point_line_arrangements.md#english) gives polylogarithmic heights and a fixed number field for real configurations at fixed density. Here the density may be $m^{-o(1)}$ and the height bound has no factor of the common field degree. We use the ideas of local frames, pairs on a common line and determinants in [the structural manuscript hosted by Tidor](https://hexagonmath.org/2612.06239v1). The needed variable-density arguments are proved in [Notes 1845](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#english) through [1852](1852_the_hessian_and_binary_factors_transfer_pencil_costs_to_balls.md#english) and the two cuts below, independently of that manuscript's main theorem.

For Question 2 this leaves a field-degree factor $d_K$ in the lower bound $\exp(-d_K m^{o(1)})$ for a nonzero minor of fixed size at a specified embedding, with each column divided by a nonzero coordinate. The actual early flags may still have nonzero errors. See Section 5.

## 2. Selecting a critical graph and propagating heights

The secant incidence bound gives at most $C((uv)^{2/3}+u+v)$ edges in any rectangle on $u,v$ vertices. First remove vertices above a degree threshold $m^{1+o(1)}$, losing a vanishing fraction of the edges by taking sufficiently large subpower slack. Indeed bound their number by the edge count divided by the threshold and substitute in the incidence bound. Each remaining side has size $m^{3+o(1)}$.

As in [Note 1653, Section 2](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english), take $p=11/20$ and maximize the fraction of edges divided by $(xy)^p$. This gives an induced subgraph with the stated rectangle condition, called critical. To check sizes, suppose $x\le y$. The original fraction of edges in the rectangle is at most
$$
           m^{o(1)}\big((xy)^{2/3}+\min(x,y/m)\big)
                         \le m^{o(1)}(xy)^{3/5}.
$$
Use $\min(x,y/m)\le x^{2/5}(y/m)^{3/5}$ and $x\ge m^{-3-o(1)}$ for nonempty rectangles. Thus at the maximum both fractions and the edge fraction are at least $m^{-o(1)}$. Minimum degrees are at least $p$ times the respective averages, by deleting a single vertex. These choices use only the graph. It suffices to work on such a $G$.

By [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english), any drawing of $G$ after frame normalization is over a number field. A frame exists by taking two lines and two specified points on each away from their intersection. Fix such a number-field drawing. If in some common frame at least $m^{3-\theta+o(1)}$ labels on one side have height at most $m^{o(1)}$, where $0\le\theta\le1/2$, then all labels have that bound in this frame.

Indeed in each round add every vertex with at least two known neighbors. If the known fraction on one side is $x$ and that on the opposite side next round is $y'$, then
$$
                         px\le (xy')^p+m^{-1+o(1)}
$$
since each still unknown opposite vertex accounts for at most one omitted flag. Hence the larger known fraction $w$ grows to at least $c w^{1/p-1}$ in one round. The initial $\theta\le1/2$ lets us absorb the error. Within $O(1+\log\log m)$ rounds we reach a fixed positive fraction. Then use [Note 1416, Section 2](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english). While the mean known fraction $z$ lies in a fixed compact subinterval of $(0,1)$, at least $1-z^{2p}-(1-z)^{2p}$ of the edges cross from known to unknown, giving a fixed positive increment. Finally the larger unknown fraction $b$ drops each round to at most $(2/p)^{1/(1-p)} b^{p/(1-p)}$ since all but at most one neighbor per still unknown vertex were previously unknown. Another $O(1+\log\log m)$ rounds generate the entire graph.

Each join or meet at most doubles the maximum height by the local exterior norm bounds. The total factor is $(\log(2m))^{O(1)}$. A subsequent change to any frame of four points and its inverse have projective matrix heights bounded by a constant times the previous maximum height plus $O(1)$. Use the first three columns as a basis, rescale them by the coordinates of the fourth point in this basis and take the adjugate. Only a fixed number of arithmetic operations is required, so the height order in (1) holds for every such frame.

## 3. Forcing a large irreducible component

If (1) fails, take critical graphs and drawings with maximum height at least $m^\alpha$ in a chosen four-point frame, for some fixed $\alpha>0$. By Section 2 no subsequence admits common frames making $m^{3+o(1)}$ labels on one side all have height at most $m^{o(1)}$. The frames may vary with the inputs. Call this the height obstruction.

**Lemma.** For any sequence of number-field drawings under the size assumptions with the height obstruction, on some subsequence one side has a geometrically irreducible curve of degree $m^{1+o(1)}$ containing $m^{3+o(1)}$ labels.

First peel low degrees until both minima are at least $m^{1-o(1)}$, keeping $m^{4+o(1)}$ edges. If on some subsequence one side has $m^{3+o(1)}$ labels covered by curves of total degree at most $m^{1+o(1)}$, restrict that side to those labels. There are still $m^{4+o(1)}$ edges and one may peel again. Any chosen cover persists on further restrictions. Repeat on sides not yet chosen until impossible, making at most two restrictions. For every unchosen side there is now a fixed $\eta>0$ such that every curve of degree at most $m^{1+\eta}$ contains at most $m^{3-\eta}$ labels. Otherwise diagonalize as $\eta\downarrow0$.

If the lemma fails, for some fixed $0<\epsilon<1/10$ every irreducible curve on either side of degree in $[m^{1-\epsilon},m^{1+\epsilon}]$ contains at most $m^{3-\epsilon}$ labels. Each chosen cover has at most $m^{\epsilon/4+o(1)}$ components of degree above $m^{1-\epsilon/4}$, carrying together at most $m^{3-3\epsilon/4+o(1)}$ labels. On the last graph take the subgraph and law of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english). By the individual mass bounds the unchosen sides have type A in Note 1850 and the chosen sides have type B. By [Note 1852](1852_the_hessian_and_binary_factors_transfer_pencil_costs_to_balls.md#english), $H=m^{o(1)}$. Now [Note 1848, Section 2](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#english) gives a common frame in which positive marginal mass has $h_0\le CH$, hence at least $m^{3+o(1)}$ such labels. This contradicts the height obstruction, proving the lemma.

## 4. Two balanced cuts

First we show that the height obstruction persists after a reduction in size. Take $m^{3+o(1)}$ labels on one side of the critical graph and restrict to them and all their neighbors. There are still $m^{4+o(1)}$ edges. Put
$$
                              T=m^{9/10}.
$$
Use [Note 1652, Theorem 1](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english) at a single level with both parameters $T$ and a sufficiently large fixed truncation constant. The two degree scales are $m^{1+o(1)}$, so these parameters are allowed. We lose less than half the flags and have at most $m^{4+o(1)}/T^4$ blocks, each with at most $C T^3$ vertices on each side. Take a block with $T^{4+o(1)}$ edges and choose a critical graph of scale $T$ by Section 2. If $T^{3+o(1)}$ labels on one side had height $T^{o(1)}$ in a common frame, that would already give $m^{2.7+o(1)}$ labels in the parent, so Section 2 would propagate to the whole parent. Thus the new graph has the height obstruction. Within one block the vertices are original labels and we only need its specified edges.

Apply the lemma of Section 3 to the original graph. After duality some irreducible curve $C$ of degree $m^{1+o(1)}$ contains $m^{3+o(1)}$ points. Restrict to those points and reduce the scale to $T$ as above. Apply the lemma again. A point-side irreducible curve of degree $T^{1+o(1)}$ cannot contain $T^{3+o(1)}$ points, since its degree differs from that of $C$ and they have at most $m^{1+o(1)}T^{1+o(1)}=o(T^{3+o(1)})$ intersections. So there is a line-side irreducible curve $C'$ of degree $T^{1+o(1)}$ containing $T^{3+o(1)}$ line labels.

Restrict to these lines and reduce to $U=T^{9/10}$. All points still lie on $C$ and all lines on $C'$. The curve supplied by the lemma on either side has degree $U^{1+o(1)}$, different from the corresponding old degree. Their intersection has size at most
$$
                        m^{1+o(1)} U^{1+o(1)}=o(U^{3+o(1)}),
$$
since $U=m^{81/100}$. This contradiction on both sides proves (1). The critical graph $G$ was fixed before choosing any drawing. Later auxiliary subgraphs may depend on the drawing. $\square$

## 5. Use in weak nets

A nonzero fixed-degree reading in the number-field drawing, for example a determinant of three unit representatives, is bounded below by $\exp(-d_K m^{o(1)})$ at a specified embedding. First divide each column by a nonzero coordinate, choosing one of largest modulus at that embedding. Nonzero rational readings of fixed complexity and their inverses have absolute logarithmic height $m^{o(1)}$. The specified embedding has weight at least $1/d_K$.

[Note 1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english) applies this to the actual early stage of [Note 1833](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#english). Even on just $m^{4-o(1)}$ flags, allowing labels to merge, a move to an exact table with sufficient accuracy requires normalized coordinate field degree at least $m^{1-o(1)}$. This is a necessary condition. At present precision the algebraic model of [Note 1762](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#english) may solve only a selected subsystem exactly. The unconditional degree bound of [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) still allows $m^{1-o(1)}$. The main power gap for planar weak nets remains open.
