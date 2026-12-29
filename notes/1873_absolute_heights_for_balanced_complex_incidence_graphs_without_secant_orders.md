# 1873　复点线图的绝对高度界不需要实割线顺序

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [实表的高度](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) · [条件概率取样](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) · [画法计数](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) · [有限核验](../experiments/handbook_20261223/complex_curves_jets_and_nested_cuts.py) · [English proof](#english)

<a id="main"></a>

## 1　同一个诱导子图

设 $m\to\infty$，两侧各至多 $m^{3+o(1)}$ 个顶点的简单二部图有至少 $m^{4-o(1)}$ 条边，且至少有一份单射复射影点线画法。两侧分别单射，保留标号，只要求指定边精确关联。

**定理。** 能在图中固定一张诱导子图 $G$，两侧各有 $m^{3+o(1)}$ 个顶点，有 $m^{4+o(1)}$ 条边。对 $G$ 自身的**全部**单射复画法，在任意四点标架归一后，坐标均为代数数，并且绝对对数射影高度满足
$$
                   \max_{z\in P(G)\cup Q(G)} h_0(z)\le m^{o(1)} .       \tag{1}
$$
若原图满足 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的规模条件和
$$
       \frac{|E\cap(A\times B)|}{|E|}
          \le \left(\frac{|A|}{|P|}\frac{|B|}{|Q|}\right)^{11/20}       \tag{2}
$$
则可取原图。

若两侧各至多 $C_0m^3$ 个顶点，边数至少 $\Delta m^4$，其中 $C_0$ 固定，$0<\Delta\le1$ 且 $\Delta=m^{-o(1)}$，则三项规模下界可取 $(\Delta/C)^C$ 倍的 $m^3,m^3,m^4$。此时还可在 [1870](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) 中用
$$
                F=C'(1+\log(1/\Delta)+\log(2+\log m))              \tag{3}
$$
同时控制 $G$ 的画法数和共同坐标域次数。常数只依赖 $C_0$。高度界 (1) 适用于整个次幂密度范围，未将域次数乘入高度。

<a id="zoom"></a>

## 2　缩小带有指定限制的复点线图

一般换仿射图后，由 [Tóth 定理 1](https://arxiv.org/pdf/math/0305283#page=1)，任意 $u,v$ 个两侧顶点之间至多有 $C((uv)^{2/3}+u+v)$ 条边。于是 [1853 第 2 节](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) 的截度与矩形极大化适用。若给定 $\Delta$，用 [1653 第 2 节](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 的同一计算，所需的只有上述遗传关联界。所得 $G$ 满足 (2)，可取 (3)，由 1870 得代数性与计数结论。一般情形同样可取某个 $F=o(\log m)$。

以下引理以取样代替 [1853 第 4 节](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#curve) 中的两次割线切分。称满足规模条件与 (2) 的图为临界图。

**引理。** 在尺度 $m$ 的一张有复画法的临界图内，指定一侧的任意 $m^{3+o(1)}$ 个顶点。任取固定 $0<\beta<1$，令 $T=m^\beta$。存在尺度 $T$ 的临界子图，该侧顶点全部在指定集内。

**证明。** 由 (2) 删一个顶点，得各侧最小度至少为本侧平均度的 $11/20$ 倍。限制到指定集及其邻居，边数仍为 $m^{4+o(1)}$，最高度与遗传界不增。保留一份原画法，换到一般位置使行非竖直。互异性使同行横坐标、同束斜率有正的最小间隔，故 [1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) 可用 $g=1$，误差为零，$B$ 允许任意大。

在该篇取 $\epsilon=\beta,\ w=\sqrt{\log m}$，走到最后一个已安排时刻。此时 $s=T\exp(o(1))$。固定一条成功记录。其后验中至少 $1-o(1)$ 的质量在单旗概率 $T^{-4+o(1)}$、两个端点概率均为 $T^{-3+o(1)}$ 的旗上。故这些旗有 $T^{4+o(1)}$ 面，端点每侧至多 $T^{3+o(1)}$ 个。用同一截度与矩形极大化即可。这里的取样只证明存在性，留下的是原标号及指定的真关联。$\square$

## 3　高度障碍的两次排除

若 (1) 失败，取反例序列和相应画法。由 [1853 第 2 节](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) 的两邻居传播，不可能在某一子列的共同标架中使任何一侧 $m^{3+o(1)}$ 个顶点高度均为 $m^{o(1)}$。称此为高度障碍。引理取 $\beta=9/10$ 后障碍保留，因为一旦新图中有 $T^{3+o(1)}=m^{2.7+o(1)}$ 个同侧低高度标号，同一传播可将低高度带回母图全部顶点。允许标架随输入而变。

[1853 第 3 节的曲线引理](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#curve) 对有高度障碍的数域画法只用规模条件，故过子列并在必要时对偶，可取一条次数 $m^{1+o(1)}$ 的几何不可约曲线 $C$，含 $m^{3+o(1)}$ 个点。指定这些点，按第 2 节缩到 $T=m^{9/10}$。曲线引理这次只能在线侧给出曲线 $C'$。否则两条不同次数的不可约曲线在点侧已有 $T^{3+o(1)}$ 个公共点，超过 Bézout 界 $m^{1+o(1)}T^{1+o(1)}$。

指定 $C'$ 上的线标号，再缩到 $U=m^{81/100}$。两侧各自仍在对应的旧曲线上。新曲线无论在哪一侧，次数均与旧者不同，且 $m^{1+o(1)}U^{1+o(1)}=o(U^{3+o(1)})$，再次矛盾。由此得 (1)。缩小时可用反例画法，结论中的 $G$ 早在这以前已由图固定。$\square$

---

<a id="english"></a>

# Absolute heights in complex incidence graphs without real secant orders

## 1. Fixing one induced subgraph

Let a simple bipartite graph have at most $m^{3+o(1)}$ vertices on either side and at least $m^{4-o(1)}$ edges as $m\to\infty$. Assume it admits an injective drawing by points and lines in the complex projective plane. Each side is injective, labels are retained, and only the prescribed incidences are required.

**Theorem.** There is an induced subgraph $G$ with $m^{3+o(1)}$ vertices on either side and $m^{4+o(1)}$ edges such that **every** injective complex drawing of $G$ itself, normalized in any four-point frame, is algebraic and satisfies
$$
                    \max_{z\in P(G)\cup Q(G)}h_0(z)\le m^{o(1)} .      \tag{1}
$$
Here $h_0$ denotes absolute logarithmic projective height. Take the whole graph if it meets the size hypotheses of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english) and
$$
    |E\cap(A\times B)|/|E|\le (|A||B|/(|P||Q|))^{11/20}.              \tag{2}
$$

For sides of size at most $C_0m^3$ and at least $\Delta m^4$ edges, with $C_0$ fixed and $0<\Delta\le1$, $\Delta=m^{-o(1)}$, the three sizes are at least $(\Delta/C)^C$ times $m^3,m^3,m^4$ respectively. For the number of drawings and the degree of the common coordinate field use [Note 1870](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#english) on this same $G$ with
$$
                F=C'(1+\log(1/\Delta)+\log(2+\log m)).             \tag{3}
$$
Constants depend only on $C_0$. The height estimate (1) is independent of the field degree throughout the subpower density range.

## 2. Shrinking a complex graph under a prescribed restriction

In a generic affine chart, [Tóth's Theorem 1](https://arxiv.org/pdf/math/0305283#page=1) bounds the number of edges on any $u,v$ vertices by $C((uv)^{2/3}+u+v)$. Apply the degree truncation and rectangle maximization of [Note 1853, Section 2](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#english). With $\Delta$ specified use the calculation of [Note 1653, Section 2](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english), which uses only this hereditary bound. We obtain $G$ satisfying (2) and may take (3). In general some $F=o(\log m)$ suffices. Note 1870 gives algebraicity and the counting assertions.

Call a graph satisfying the size hypotheses and (2) critical. The following sampling lemma replaces both secant cuts of Note 1853.

**Lemma.** Prescribe any $m^{3+o(1)}$ vertices on one side of a critical graph at scale $m$ admitting a complex drawing. For any fixed $0<\beta<1$, put $T=m^\beta$. There exists a critical subgraph at scale $T$ whose vertices on that side are all prescribed.

**Proof.** Deleting a vertex in (2) gives minimum degree at least $11/20$ times the average on its side. Restricting to the prescribed set and its neighbors leaves $m^{4+o(1)}$ edges. The maximum degree and hereditary bound persist. Retain one drawing in a generic chart with no vertical lines. Distinct abscissas within lines and distinct slopes within pencils have a positive minimum spacing. Thus [Note 1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#english) applies with $g=1$, zero error and arbitrarily large $B$.

Use $\epsilon=\beta,\ w=\sqrt{\log m}$ and run through the last scheduled step. Then $s=T\exp(o(1))$. Fix a successful transcript. Its posterior puts mass $1-o(1)$ on flags of individual probability $T^{-4+o(1)}$ whose endpoints both have marginal probability $T^{-3+o(1)}$. Thus $T^{4+o(1)}$ flags remain with at most $T^{3+o(1)}$ endpoints on either side. Repeat the truncation and maximization. Sampling proves existence and leaves original labels with genuine prescribed incidences. $\square$

## 3. Excluding the height obstruction twice

If (1) fails, take a counterexample sequence with its drawings. By the two-neighbor propagation of Note 1853, Section 2, on no subsequence can one put $m^{3+o(1)}$ labels on either side in a common frame at heights $m^{o(1)}$. This is the height obstruction. It survives the lemma with $\beta=9/10$, since $T^{3+o(1)}=m^{2.7+o(1)}$ labels of low height on one side would propagate to the entire parent graph. Frames may vary with the input.

The curve lemma of Note 1853, Section 3, uses only the size hypotheses for number-field drawings with this obstruction. Pass to a subsequence and dualize if necessary. A geometrically irreducible curve $C$ of degree $m^{1+o(1)}$ contains $m^{3+o(1)}$ points. Prescribe these points and shrink to $T=m^{9/10}$. The next curve $C'$ must occur on the line side. On the point side two irreducible curves of different degrees would have $T^{3+o(1)}$ common points, exceeding the Bézout bound $m^{1+o(1)}T^{1+o(1)}$.

Prescribe the line labels on $C'$ and shrink again to $U=m^{81/100}$. Each side still lies on its old curve. Either new curve has degree different from the corresponding old one and $m^{1+o(1)}U^{1+o(1)}=o(U^{3+o(1)})$, again impossible. This proves (1). The two restrictions may depend on the counterexample drawing, while $G$ was fixed by the graph before either restriction. $\square$
