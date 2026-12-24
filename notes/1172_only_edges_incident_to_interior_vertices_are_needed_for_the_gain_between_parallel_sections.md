# 1172　插值时的新增部分只需开带顶点邻接的棱

2026-12-24 UTC · [三层与两层之差](1171_interpolation_of_parallel_sections_counts_only_the_original_vertices_on_each_test_flat.md#main) · [顶点连通性](1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md#delete) · [English proof](#english)

<a id="main"></a>

## 1　去掉穿过整条高度带的长棱

沿用 1171 的高度、区间 $I=[a,b]$ 和中间切面 $c$。令 $V$ 为开带 $a<z<b$ 中的原顶点，$m=|V|>0$。取下列三张表。

* $N_a,N_b$ 分别为截断体 $P_I$ 中与 $V$ 里某顶点通过一条棱相邻的下端、上端顶点。
* $N_c$ 取高度恰为 $c$ 的原顶点，以及高度 $c$ 在 $P_I$ 的一条棱内部截出的点，要求该棱至少有一端在 $V$。

设
$$
               B=\operatorname{conv}(N_a\cup N_b),\qquad
               A=\operatorname{conv}(N_a\cup N_c\cup N_b).
$$
每个开带顶点沿严格上升和严格下降的棱各走到端面，故 $N_a,N_b$ 均非空。各表中的点也都是相应平行截面的顶点。

**定理 1。** 有精确的集合恒等式
$$
               \boxed{C_I\setminus K_I=A\setminus B.}             \tag{1}
$$
若 $P$ 简单，则三张表合计不超过 $(2d+1)m$ 个点，与贯穿整个高度带的棱有多少无关。

<a id="support"></a>

## 2　支撑值何时变化

对非空紧凸体 $S$ 及仿射泛函 $f$，记 $h_S(f)=\max_S f$。暂写 $K=K_I,C=C_I$。有 $B\subseteq K$，$A\subseteq C$，$B\subseteq A$，$K\subseteq C$。

**引理 2。** 如果 $h_C(f)>h_K(f)$ 或 $h_A(f)>h_B(f)$，则同时有
$$
                h_C(f)=h_A(f),\qquad h_K(f)=h_B(f).             \tag{2}
$$

**证明。** 设 $\alpha=\max_{N_a} f$，$\beta=\max_{N_b} f$。从 $f$ 中减去高度 $z$ 的仿射函数，其在 $a,b$ 分别为 $\alpha,\beta$，记所得泛函为 $g$。这时 $\max_{N_a} g=\max_{N_b} g=0$。任一严格不等式都意味着有 $P_c$ 的一个点，其 $f$ 值大于 $\max(\alpha,\beta)$，所以 $g$ 在 $P_c$ 上取正值。

若有一个开带顶点的 $g$ 值为正，则两个端面上都不可能有正值顶点。确实，$P_I$ 的所有严格正值顶点在棱图中连通，而从开带顶点走到端面必须先用 $N_a\cup N_b$。连通性可将泛函稍作扰动使顶点值互异，保持严格正值点集不变，再走严格上升棱到唯一最高点。

先看 $h_C(f)>h_K(f)$。在 $P_c$ 上取使 $f$ 最大的一个顶点。若它落在从下端直贯上端的一条棱上，其值不可能超过 $h_K(f)$。因此它在 $N_c$ 中。此时它本身为开带顶点，或在一条带有开带端点的棱上。在后一情形，若另一端位于端面，则该端属于 $N_a\cup N_b$，其 $g$ 值不正。故必有一个开带顶点取正 $g$ 值。

若从 $h_A(f)>h_B(f)$ 出发，直接在 $N_c$ 上取使 $f$ 最大的点。同一理由也给出取正 $g$ 值的开带顶点。

由连通性，端面上的最大 $f$ 值分别恰为 $\alpha,\beta$，即 $h_K(f)=h_B(f)$。现在两种情形都有 $h_C(f)>h_K(f)$，所以 $P_c$ 上使 $f$ 最大的顶点可从 $N_c$ 中取。这就给出 $h_C(f)=h_A(f)$。$\square$

<a id="difference"></a>

## 3　从支撑值回到集合差

对 $x\in A\setminus B$，取严格分离 $x$ 与 $B$ 的 $f$。因 $h_A(f)\ge f(x)>h_B(f)$，由 (2) 有 $f(x)>h_K(f)$。故 $x\in C\setminus K$。

对 $x\in C\setminus K$，取 $f_0(x)>h_K(f_0)$。若 $x\notin A$，另取 $f_1(x)>h_A(f_1)$，并令 $f_t=(1-t)f_0+t f_1$。沿整条路径有
$$
                          f_t(x)>h_B(f_t).
$$
在起点有 $h_C>h_K$，而终点不能有这个严格差，否则 (2) 与 $x\in C$ 矛盾。取第一次 $h_C=h_K$ 的参数。由此前的 (2) 和连续性，该处必有 $h_C=h_K=h_B$，与 $x\in C$ 和路径的严格分离矛盾。故 $x\in A$，证得 (1)。

简单情形中每个开带顶点仍只有 $d$ 条棱。两端合计至多 $dm$ 个邻点，中间表至多再取 $dm$ 处棱内点及 $m$ 个顶点。$\square$

<a id="count"></a>

## 4　可以实际省下哪项费用

若只有一个开带顶点，中间切面就取在它所在的高度，整个新增部分只用至多 $d+1$ 个点的凸包减去它的底。一般地，(1) 将每次任务化成**两层上的点，再加中间一层上的点**。这些点的总数对同一树深度至多 $(2d+1)v(P)$。即使许多切面本身都有大量顶点，也无需逐层重算这些截面的全部复杂度。

这里限制的是参与新增部分的点数。将 $A,B$ 都换成全部支撑再作完整排列，规模仍可能过大。对第 7 问要另证填充规模和各维穿越界。

<a id="english"></a>

## English proof

Retain at either end only vertices adjacent to an interior vertex of the slab. In the middle retain original vertices and intersections on edges incident to an interior vertex. Write $B,A$ for the two- and three-level hulls of the retained points and $K,C$ for the corresponding full hulls.

If either pair has a strict support increase, tilt the functional by an affine function of height to make the retained maxima at both ends zero. A maximizing middle point witnessing a strict increase is either an interior vertex or lies on an edge incident to one. For the full pair this follows since an edge spanning the entire slab cannot give a strict increase. A positive interior vertex follows. The graph of positive vertices is connected. No positive vertex at an end is possible because every path from the interior to an end goes through a retained end vertex. Thus the original end maxima were attained on retained vertices. The middle maximum is also attained on a retained vertex, proving (2).

Separation gives $A\setminus B\subseteq C\setminus K$. If $x\in C\setminus K$ were outside $A$, interpolate a separator from $K$ to one from $A$. Both strictly separate from $B$. At the first zero of the full support gain, continuity of (2) forces the full maximum to equal that of $B$, impossible. This proves (1), with at most $(2d+1)m$ retained points for simple input.
