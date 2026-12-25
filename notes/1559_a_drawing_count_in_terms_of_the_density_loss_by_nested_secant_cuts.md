# 1559　只按密度损失计复画法数，跨越各层只需对数的对数轮传播

2026-12-25 UTC · 手册第 2 问 · [两次切分](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#main) · [相容传播](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) · [三次矩计数](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#main) · [English proof](#english)

<a id="main"></a>
## 1　子幂域次数的范围

两侧至多各 $m^3$ 个顶点，至少 $e^{-D}m^4$ 条关联，$0\le D=o(\log m)$。原表和转置表分别有 [1305](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#english) 所要求的割线区间表示，二者可以互不相关。实平面点线关联图自动满足。设
$$
                      S=1+D+\log\log(4m).
$$
可以只依赖图选出一张保留两侧规模及边数幂次的诱导子图，使其复射影画法数和每份归一画法的共同域次数都至多
$$
                            \exp(S^{1+o(1)}).
$$
特别地，如果 $D\le(\log m)^{1-\epsilon}$，其中 $\epsilon>0$ 固定，则两项都是 $m^{o(1)}$。这是对任意复画法的估计。带误差的版本用同一精度传播；若每行、每束半径为 $\omega$ 的盘内最多有 $g$ 项，就把 $\log g$ 计入 $S$。完整条件见下文。

## 2　避免两种反复损失

在度数尺度 $t$ 取下一层 $t^{4/5}$。两次割线切分只损失常数倍的**相对密度**。取临界子图时，分母用两侧规模乘积的 $2/3$ 次幂，所最大化的比值只取 $3/5$ 次幂。因而这一步不会降低密度。每层控制的是相对密度；小表规模的粗下界不再代入下一层的密度递推。

从下层回来时，在尺度 $t$ 只要知道一侧 $t^{2.7}$ 个顶点就能继续向上一层走。子层留下的数量为 $t^{2.16}$，超过传播起点。每层用固定轮数就足够，只有最外层需要覆盖每个顶点。总轮数为 $O(\log\log m)$。

该结果未控制数域中坐标的高度。近似画法的覆盖也没有给出精确代数中心。

<a id="english"></a>
# Counting complex drawings in terms of the density loss by nested secant cuts

**Abstract.** For balanced incidence tables admitting real secant representations in both orientations, we bound the logarithm of the number of complex drawings of a graph-selected induced subgraph by a nearly linear power of the logarithmic density loss plus a double logarithm of the degree scale. This also bounds the logarithm of each joint field degree. The approximation version needs only doubly logarithmically many propagation rounds in total.

## 1. Statements

Suppose the two vertex classes have sizes at most $m^3$ each and the graph has at least $e^{-D}m^4$ edges, with $m\to\infty$ and $0\le D=o(\log m)$. In both orientations suppose the graph has the real secant representation of [Note 1305](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#english). In each representation the labels are planar points and the opposite vertices prescribe rows. Each row has distinct abscissae, with all its secant slopes in a bounded closed interval. Rows sharing a label have disjoint intervals. The two representations may be unrelated. A simple graph of distinct real points and lines prescribing incidences has these representations by generic affine charts in the plane and its dual.

**Theorem 1.** Put $S=1+D+\log\log(4m)$. There is an induced subgraph chosen by the graph alone with side sizes $m^{3+o(1)}$ and edge count $m^{4+o(1)}$ on which both the number of labelled injective complex drawings up to projectivity and the degree of the joint field of any one normalized drawing are at most
$$
                              \exp(S^{1+o(1)}).                     \tag{1}
$$
Use the conventions of [Note 1558](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english), in particular allowing extra incidences. For $D\le(\log m)^{1-\epsilon}$ with any fixed $\epsilon>0$, the bound is $m^{o(1)}$.

**Theorem 2.** For approximate drawings in [Theorem 2 of Note 1558](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english), take the same parameters $B,\omega,\tau,g,L=1+\log\log(4m)$ at the original scale, with $B\ge2(N+J)/\omega$ for the original sizes and $g=m^{o(1)}$, $g\ge1$. Replace $S$ by $1+D+\log g+\log\log(4m)$. A subfamily of size at most (1) covers the family on the induced subgraph with accuracy $B^{C L}\tau$ at every label after one projectivity for each comparison. Its matrix and inverse have norm at most $B^C$. As before $\tau\le B^{-L h_m}$ with $h_m\to\infty$.

## 2. A choice preserving relative density

For sizes $N,J$ and edge count $E$ call $\Delta=E/(NJ)^{2/3}$ the relative density. The [secant bound](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english) gives $C((uv)^{2/3}+u+v)$ on every rectangle of sizes $u,v$. We record a uniform selection step at scale $t\to\infty$. Suppose
$$
              N,J\le C_1 t^3,\qquad E\ge t^{4-o(1)},                \tag{2}
$$
with $C_1$ fixed. Then $N,J=t^{3+o(1)}$ and $E=t^{4+o(1)}$. Delete vertices of degree above $t^{1+o(1)}$ on either side with a sufficiently slowly decreasing exponent loss so that at least half the edges remain. To verify this, if $E\ge t^{4-\rho}$ put $\rho'=\max(\rho,1/\sqrt{\log t})$ and use threshold $t^{1+6\rho'}$. There are $O(t^{3-6\rho'})$ vertices above threshold on each side. The rectangle bound charges at most $O(t^{4-4\rho'}+t^3)=o(E)$ edges to each such set. Relative density after trimming is at least $\Delta/2$.

For fractions $x,y$ of the trimmed sides, maximize edge fraction divided by $(xy)^{3/5}$ subject to $xy\ge t^{-1/8}$. As in [the critical selection](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main), the maximizing fractions and edge fraction are all $t^{-o(1)}$. Indeed the rectangle bound on this range gives an objective at most $t^{o(1)}(xy)^{1/15}$ and the whole graph gives one. In the selected induced subgraph every rectangle of relative sizes $a,b$ has edge fraction at most
$$
                              (ab)^p,\qquad p=11/20 .                \tag{3}
$$
Above the original cutoff use maximality. Below it, in the trimmed graph the degree and rectangle bounds give edge fraction at most $t^{o(1)}(xy)^{3/5}$ for all rectangles. For $x\le y$ the linear terms are handled by $\min(x,y/t)\le x^{2/5}(y/t)^{3/5}\le t^{o(1)}(xy)^{3/5}$ using $x\ge t^{-3-o(1)}$ when nonempty. Convert to the selected fractions and absorb the loss by $ab\le t^{-1/8+o(1)}$. This proves (3). Minimum degrees are at least $p$ times the respective averages by removing one vertex in (3).

Crucially, the maximization step changes the relative density by a factor at least
$$
                          (xy)^{3/5-2/3}\ge1.                       \tag{4}
$$
Thus the total relative density loss in this selection is at most a factor two. All estimates are uniform as the deficit in (2) tends to zero.

## 3. A nested chain

Start with the selection at scale $t_0=m$. From the selected graph at scale $t=t_i$ pass to scale $s=t_{i+1}=t^{4/5}$. Its actual two degree parameters $(NJ)^{2/3}/N,(NJ)^{2/3}/J$ are $t^{1+o(1)}$, so we can use $s$ for both local parameters in [Note 1305](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#main). Take the conflict constant $K$ large and fixed. Write $I=(NJ)^{2/3}$. The loss is at most
$$
                     C\big((K+1)I/s+e^{-K/2}E\big).
$$
For $\Delta=t^{-o(1)}$ or larger this is at most $E/2$ eventually. The remaining edges are partitioned into at most $C I/s^4$ tables, with each side bounded by $2Ks^3$. One table contains at least $c\Delta s^4$ edges. Take the graph induced by its vertices, which can only add edges. Its relative density is at least $c'\Delta$ for an absolute $c'>0$. Apply Section 2 at scale $s$. Thus $\Delta_{i+1}\ge c''\Delta_i$ for an absolute $c''>0$.

For Theorem 1 use $g=1$. In both statements let $S=1+D+\log g+\log\log(4m)$ and take
$$
        U=S\min\{\log(2+S),\sqrt{\log m/S}\}.
$$
Then $S=o(U)$, $U=o(\log m)$ and $U=S^{1+o(1)}$. Stop at the first scale $t_l$ with $\log t_l\le U$, so $\log t_l>4U/5$ and $l=O(\log\log m)$. At all transitions the accumulated logarithmic density loss is at most $D+O(1+l)=O(S)$. This justifies the uniform use of (2) and of the cut at every step. More explicitly, up to any first failure of the estimates the untrimmed child always has at least $s^4\exp(-O(S))$ edges. Its exponent deficit is $O(S/U)=o(1)$, so the estimates hold there as well. Throughout $g=t_i^{o(1)}$.

The initial selected graph will be the graph in the statements. At the bottom apply [Note 1558](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english) and use its further induced subgraph with both sizes $t_l^{3+o(1)}$. All graph choices can be fixed independently of the drawings. The cuts certify existence of vertex subsets with the stated sizes and edge counts, so even those choices can be made by a fixed order on the graph labels among qualifying subsets.

## 4. Returning from the bottom

On any selected graph at scale $t$ call a vertex known once its direction is determined, and add all vertices with more than $g$ known neighbors per round. Suppose one known side fraction is $x\ge t^{-0.86}$. By the minimum degree this fraction sends at least $px$ of all edges. Vertices with at most $g$ neighbors in this set account for at most $t^{-1+o(1)}$ of all edges. If the new opposite fraction is $y$, (3) gives
$$
                   (xy)^p\ge px/2,\qquad y\ge c x^{9/11}.           \tag{5}
$$
A bounded number of rounds therefore suffices to reach at least $t^{2.7}$ vertices on one side. Indeed take an integer $j$ with $0.86(9/11)^j<0.29$ and use the side sizes $t^{3+o(1)}$.

A child at scale $s=t^{4/5}$ returns at least $s^{2.7}=t^{2.16}$ known vertices on one side, enough to start (5) in the parent. The bottom subgraph supplies this many initially. Thus only a constant number of rounds per transition is needed. At the top continue (5) to a fixed positive fraction and then use the [propagation argument](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english) to cover the entire selected graph in $O(L)$ rounds. For clarity, away from the two ends the sum of the known-known and unknown-unknown edge fractions is bounded below one by (3) and the arithmetic-geometric mean inequality. The remaining crossing mass gives a fixed gain in vertex fraction by (3), after discarding vertices with at most $g$ known neighbors. Once the larger unknown fraction is small, it contracts to at most a constant times its power $p/(1-p)>1$ by the minimum degree and (3). This takes $O(L)$ more rounds. The total over the nested chain is $O(L)$.

In the exact case agreement on the bottom subgraph after a projectivity forces agreement everywhere. Hence (1) follows from $\log t_l\le U$ and the count at the bottom. The normalized field assertion follows either by joins and meets or by conjugating the entire normalized drawing as in [Note 1558](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english).

For Theorem 2 use the cover on the bottom restrictions with representatives lifted from the original family. Its parameter assumptions hold since $g=t_l^{o(1)}$ and the initial bounds on $B,\tau$ suffice there. For a comparison keep the same projectivity throughout. Two known neighbors can be chosen with coordinate gap at least $\omega$ in the reference chart. The sine of their angle is at least $\omega/(4B^2)$. Both compared directions at a new label have readings on these two directions bounded by the current error plus $B^{O(1)}\tau$, using the bounds on the projectivity and its inverse. The common orthogonal direction to the two neighbors is one-dimensional. Solving the two readings increases the error by at most a factor $B^{O(1)}$ per round, as in [Note 1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english). With $O(L)$ rounds this gives Theorem 2. $\square$

For $D=o(\log m)$ without a fixed power saving, (1) need not be subpolynomial in $m$. Also, the field degree does not bound the logarithmic heights, and approximate centers need not be exact drawings.
