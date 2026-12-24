# 1463　逐点、逐行独立换参数后，稠密关联仍含导数几乎不变的整段

2026-12-24 UTC · 手册第 2 问 · [实点线临界分布](1419_real_incidence_laws_and_polynomial_tests_on_near_extremal_tables.md#main) · [逐行方向分布](1415_on_most_rows_the_directions_in_distinct_realizations_are_jointly_uniform.md#main) · [原规模提取](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) · [English proof](#english)

<a id="main"></a>

## 1　每个中心可以选自己的函数

在[实点线近似关联表](1419_real_incidence_laws_and_polynomial_tests_on_near_extremal_tables.md#english)上，给每个点任意选一个函数来改写经过它的行的斜率。给每行也任意选一个函数来改写同行各点的横坐标。允许分式线性函数、任意实系数有理函数、方向角及下文定义的更一般函数，允许次数和分段数为 $m^{o(1)}$。还可在每个中心同时列 $m^{o(1)}$ 个这样的函数。不要求它们来自同一个平面变换，也不对系数和非零导数的大小作限制。

任取 $m^{4-o(1)}$ 次关联，仍可保留 $m^{4-o(1)}$ 次，使每个用到的中心有一个闭区间，包含其所有保留参数及各自半径 $B^{-300}$ 的邻域。在这一整段上，导数不变号，绝对值的最大最小比至多 $1+1/\log(2m)$。各中心的导数大小可以完全不同。

## 2　可以只漏掉幂次小比例的关联

对任意固定 $\delta>0$，存在 $\sigma>0$。函数复杂度即使放宽至 $m^\sigma$，每中心用至多 $m^\delta$ 段即可让全图至多 $m^{4-\sigma}$ 次关联未被两端同时覆盖。区间仍需容纳相应的邻域。这个结论来自在剩余关联上重新做平衡，不能把弱收敛直接用于质量随 $m$ 下降的区间。

<a id="english"></a>

# Almost constant derivatives on dense subgraphs of real incidence tables

**Abstract.** At each point change the parameter of its incident lines by an independently chosen function. Independently do the same for the abscissae on each line. On any subgraph of nearly full incidence exponent, a further subgraph of the same exponent has one interval per vertex on which the corresponding derivative varies by a factor tending to one. The intervals include small neighborhoods of the selected parameters. The result permits algebraic derivatives of subpower description size, with arbitrary coefficients and unrestricted condition numbers.

## 1. Definitions and statements

Use the finite graph hypotheses of [the incidence law theorem, Section 1](1419_real_incidence_laws_and_polynomial_tests_on_near_extremal_tables.md#english), without imposing the critical rectangle condition there. For precision, the two vertex counts $N,J$ are $m^{3+o(1)}$, the maximum degree is $m^{1+o(1)}$ or less, and every rectangle of respective sizes $u,v$ has at most
$$
                      m^{o(1)}\big((uv)^{2/3}+u+v\big)               \tag{1}
$$
edges. We call edges flags. The point coordinates $(x_p,z_p)$ and line parameters $(s_i,q_i)$ have magnitudes at most $B$. On flags, $|z_p-s_i x_p-q_i|\le\tau$. At a point take the parameters $s_i$ of its neighbors. At a line take the $x_p$ of its neighbors. At either kind of vertex any interval of length $\omega$ contains at most $m^{o(1)}$ such parameters, counting repetitions. Assume
$$
        0<\omega\le1,\qquad B\ge2(N+J)/\omega,\qquad
        0\le\tau\le B^{-(1+\log\log(4m))h_m},\quad h_m\to\infty .
$$

At each vertex choose a function $F$ of its parameter. We say it has complexity at most $d$ if after removing at most $d$ real numbers it is defined and continuously differentiable on every remaining interval, and there its derivative is nonzero, monotone in either weak direction, and satisfies
$$
                \sum_{j=0}^d A_j(t)F'(t)^j=0,\qquad \deg A_j\le d,    \tag{2}
$$
with real polynomials not all zero. These data can change between intervals. Values at removed parameters are immaterial. A nonconstant rational function of degree $D$ has complexity $O(D+1)$ by cutting at its poles, critical points and the zeros of its second derivative when that derivative is not identically zero. Angle in a slope chart has derivative $1/(1+t^2)$. Affine changes of the input parameter preserve the complexity bound.

Call a closed interval good at its vertex if it lies in one differentiability interval above and
$$
                  \frac{\max |F'|}{\min |F'|}\le1+1/\log(2m) .       \tag{3}
$$
It covers a flag at that vertex if it contains the closed radius $B^{-300}$ neighborhood of the parameter.

**Theorem 1.** For complexity $d=m^{o(1)}$, from any $m^{4-o(1)}$ flags one can keep $m^{4-o(1)}$ flags and choose one good interval at each used vertex covering all its retained flags, at both ends simultaneously.

One may prescribe a list of at most $d$ such functions at each vertex. In that case a good interval must work for all of them at once. This extension applies also to the next corollary.

**Corollary 2.** For each fixed $\delta>0$ there is $\sigma>0$ such that for complexity and list length at most $m^\sigma$, at most $m^\delta$ good intervals per vertex cover all but at most $m^{4-\sigma}$ flags at both ends. The assertion is eventual along the given sequence of graphs.

*Proof of the corollary.* At one side greedily choose intervals covering at least $m^{1-\delta/2}$ still uncovered flags at their vertex until impossible. The maximum degree permits at most $m^{\delta}$ choices per vertex eventually. For subpower complexity the remainder cannot have size $m^{4-o(1)}$ on a subsequence. Indeed Theorem 1 would then give one interval per vertex covering this many flags in aggregate, whereas the stopping rule gives at most $m^{4-\delta/2+o(1)}$. Run on both sides and take the union of the exceptions. If the claimed simultaneous exponents failed, choose a counterexample sequence with $\sigma\downarrow0$, giving subpower complexity and a remainder of size $m^{4-o(1)}$ on at least one side. $\square$

## 2. Two boundary values at each vertex

We first prove a statement about arbitrary cuts on either side of any $m^{4-o(1)}$-flag graph as above. At each used vertex suppose all its parameters are in an open interval with two prescribed finite endpoints $\alpha,\beta$. The endpoints may be chosen separately at every vertex and have no magnitude bound. There is a subgraph with $m^{4-o(1)}$ flags such that at each used vertex all remaining parameters have distance at least $B^{-130}$ from both endpoints. Moreover the distances to each fixed endpoint are pairwise comparable by an absolute factor at that vertex.

Use [Sections 6 to 8 and Theorem A of the incidence law theorem](1419_real_incidence_laws_and_polynomial_tests_on_near_extremal_tables.md#english) on this graph. We recall exactly what is used. One can assign probabilities of at most $m^{-4+o(1)}$ per flag and balance the point coordinates by a determinant-one matrix $A$ with $\|A\|\le B^{40}$ and $\|A^{-1}\|\le B^{80}$. Line normals are transformed by $A^{-\top}$. After normalization the limiting flag distribution is uniform. In any joint weak limit with additional compact data attached separately at the vertices, conditional on the whole record on one side the opposite direction is uniform on its incident projective line. The probabilities and balance can be chosen again after any restriction to $m^{4-o(1)}$ flags, since (1), the two maximum degree bounds and the window bounds are inherited, and the two used vertex counts are still $m^{3+o(1)}$.

At a point $p$ the exact normal through it of slope $t$ is mapped before normalization to
$$
               J_p(t,1)=A^{-\top}(-t,1,x_p t-z_p)^\top .
$$
At a line $i$ the exact point on it of abscissa $t$ maps to
$$
               J_i(t,1)=A(t,s_i t+q_i,1)^\top .
$$
These are linear maps on the homogeneous parameter pair. In either case the range is the two-dimensional perpendicular space to the balanced vertex. The singular values belong to $[B^{-80},B^{82}]$, and more precisely the condition number is at most $B^{122}$. Indeed before balancing the least singular value is at least one by the two unchanged coordinates, and the norm is at most $3B$. The condition number of either balancing map is at most $B^{120}$. For an actual flag, replacing the balanced neighbor by the normalization of the corresponding exact vector changes its direction by $O(B^{120}\tau)=o(1)$.

For a fixed vertex omit the subscript on $J$. Transfer the three forms $(u,v)\mapsto u-\alpha v,u-\beta v,v$ to the range of $J$ by composing with its inverse there. Let the resulting covectors be $w_\alpha,w_\beta,w_\infty$ and store their unit directions as vertex data. For a unit vector $Y$ in the direction $J(t,1)$,
$$
                |t-\alpha|=
       \frac{\|w_\alpha\|}{\|w_\infty\|}
       \frac{|\langle \widehat w_\alpha,Y\rangle|}
            {|\langle \widehat w_\infty,Y\rangle|},                 \tag{4}
$$
and likewise for $\beta$, where hats denote unit representatives. The first quotient is at least $B^{-122}$ since the original numerator form has norm at least one.

In each joint limit the unit covectors still lie in the perpendicular space of their vertex. Conditional uniformity bounds the mass where any one absolute pairing is at most $\kappa$ by $2\arcsin(\kappa)/\pi$. For $\kappa=1/100$ a union bound over both sides and all three tests leaves more than half the mass. The same conclusion with threshold $\kappa/2$ holds eventually on actual flags using the exact directions, by compactness and the $o(1)$ replacement error. Thus $m^{4-o(1)}$ flags survive. Formula (4) proves both claims at once, with a fixed comparison factor, for instance $4/\kappa^2$.

## 3. From two boundaries to all the coefficients

At each vertex first cut $(-B-1,B+1)$ at the removed points for $F$. On each remaining piece also cut at the real parts of all complex zeros of every nonzero $A_j$ of that piece in (2), keeping only cuts in the piece. For lists, take the union of the cuts of all functions. There are $O((d+1)^4)$ cuts in all. Discard exact hits on cuts. By the window bound at most $m^{3+o(1)}$ flags are discarded per side. At each vertex keep a most populated interval of this subdivision among the flags remaining there, first doing so on the point side and then on the line side. Both losses are at most subpower factors.

Apply Section 2 to this graph with these open intervals. At each used vertex take the span of its remaining parameters, enlarged by $B^{-200}$ in both directions. This interval stays in the same piece. Throughout it distances to either endpoint are comparable by an absolute factor $C$. By adding the distance to the nearer endpoint this holds for distances to every real number outside the piece of the subdivision. In particular it holds for distances to every complex root of the nonzero coefficient polynomials, by adding the squared imaginary part to the squared real distance. Thus for each nonzero $A_j$ the maximum and minimum magnitudes on the enlarged interval differ by a factor at most $C^d$.

At any parameter there, one of the other terms in (2) has magnitude at least $1/d$ times a largest term. The nonzero derivative and the nonvanishing coefficients in use ensure that at least two terms are present. Hence for some distinct indices $j,k$,
$$
    \left|(j-k)\log |F'(t)|-\log |A_k(t)/A_j(t)|\right|\le \log d.
$$
As $t$ varies, $\log |F'|$ is confined to a union of $O((d+1)^2)$ intervals each of length $O(d+1)$. Its image is connected by continuity. Its oscillation is therefore $O((d+1)^3)$ regardless of the sizes of the coefficients or the minimum derivative.

## 4. Thickening the final intervals

At each used vertex subdivide the enlarged interval from Section 3 into $O((d+1)^3\log(2m))$ intervals on which (3) holds, using monotonicity and equally spaced levels of $\log |F'|$ of step $\log(1+1/\log(2m))$. Constant parts can be assigned to either neighboring closed interval, with no zero-length piece needed. For lists take the common refinement. It has $O((d+1)^4\log(2m))$ pieces since the cuts are on a line. Discard the flags on the boundaries, again at a cost of $m^{3+o(1)}$ per side. Keep one most populated open piece per vertex successively on both sides, leaving $m^{4-o(1)}$ flags.

Apply Section 2 a second time, now to the boundaries of these final pieces. This ensures the neighborhoods in the definition of coverage fit, without any bound on the derivative of $\log |F'|$. The closed pieces or the spans of the covered neighborhoods give the required good intervals. $\square$

The estimate concerns changes of a single parameter at a vertex. The theorem permits different changes at different vertices. No estimate for a general change depending jointly on the two endpoints of a flag is asserted.
