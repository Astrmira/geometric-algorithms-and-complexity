# 1902　低次零集的邻域，切片后仍可用低次零集覆盖

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [柱状分解](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [三维分割](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md#main) · [两条路径](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main) · [有限核验](../experiments/handbook_20261223/paired_three_step_paths_and_algebraic_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　用距离度量退化

在任意固定维数用最大范数，记 $Z(F)$ 为实多项式的实零集，$N_\delta$ 为闭 $\delta$ 邻域。只考察固定大小盒中的点。$m\to\infty$，次数 $m^{o(1)}$，允许系数任意大或小。下文各多项式都非零，常数允许，对应空零集。

**切片引理。** 固定 $a,b\ge1$ 及 $\epsilon>0$。若 $F$ 是 $a+b$ 元式，令
$$
          E=\{(x,z)\in[-B,B]^{a+b}:(x,z)\in N_{m^{-\epsilon}}Z(F)\}.
$$
则有 $a$ 元式 $Q$ 及每个 $x$ 一份 $b$ 元式 $G_x$，次数仍至多 $m^{o(1)}$，使
$$
       (x,z)\in E\quad\Longrightarrow\quad
       x\in N_{m^{-\eta}}Z(Q)\ \ \text{或}\ \
       z\in N_{m^{-\eta}}Z(G_x),\qquad
             \eta=\epsilon/(4(a+b)).                                \tag{1}
$$
这里允许先在全部坐标中作误差为 $m^{-\epsilon}$ 的移动。直接取 $F(x,\cdot)$ 会遇到恒零切片，也可能在 $x$ 稍动时失去全部实根。

<a id="cad"></a>

## 2　所需的三个初等估计

下文把固定维实公式的复杂度记为多项式个数与次数上界的较大者，至少二。使用固定总变量数，允许实系数和量词。

1. 复杂度 $D$ 的公式所定集合至多有 $D^{O(1)}$ 个连通分支，边界被一个次数至多 $D^{O(1)}$ 的非零多项式零集覆盖。固定若干变量后同样成立，允许重新选择覆盖式。
2. 在固定盒中，$n$ 元 $D$ 次非零式的零集只触及边长 $w\le1$ 的规则网格中至多 $D^{O_n(1)}w^{1-n}$ 个格子。于是 $w$ 邻域体积至多 $D^{O_n(1)}w$，可把 $D$ 换成 $\max(2,D)$。
3. 若复杂度 $D$ 的有界集合体积小于 $(2w)^n$，它完全落在一个次数至多 $D^{O(1)}$ 的非零式零集的 $w$ 邻域中。

第一条用 [1894 第 2 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的投影。这里还须控制所列的式子数目。对每个实际要检验的 Sylvester 矩阵和每个阶数，用这一阶的全部子式的**平方和**代替逐个子式。实数上它是否为零就确定了所需的秩信息。一次投影只列出 $D^{O(1)}$ 个多项式，次数也至多 $D^{O(1)}$。每次提升按全部实根排好序，分格数至多再乘当前多项式个数与最高次数乘积的两倍加一。固定维下仍是多项式界。量词依靠子格投满母格逐层判定。自由变量的满维开格内真值恒定，低维格都在某层的非零投影式或原式的零集里。将这些式子相乘即得边界覆盖。需要再投影时，可直接保留原来的量词。

第二条对维数归纳。一维用实根数。触及网格面的交点由降维计数，每个方向至多 $D$ 个切片令多项式恒零，各按整个切片计。其余至多 $O_B(w^{-1})$ 个切片用归纳。若零集触及某格内部却不触及其边界，便有一个连通分支留在格内，第一条控制这种格。计算邻域只需多计相邻格。第三条因集合中没有一点能容纳半径 $w$ 的开盒，故每点到边界距离至多 $w$，再用第一条。

## 3　分出例外切片

第二条给出 $|E|\le m^{-\epsilon+o(1)}$。令 $A$ 是所有其 $E_x$ 包含半径 $m^{-\eta}$ 开盒的 $x$。定义 $E$ 和 $A$ 都只需固定个变量与 $m^{o(1)}$ 复杂度。由积分，
$$
               |A|\le m^{-\epsilon+b\eta+o(1)}<(2m^{-\eta})^a .
$$
用第三条得到 $Q$。在 $A$ 外每个 $E_x$ 的点都离其边界至多 $m^{-\eta}$。用第一条得到 $G_x$，在 $A$ 上任取一。证毕。$\square$

**网格推论。** 若 $n$ 个数依次选择，第 $h$ 个数在固定前缀后有至多 $m^{1+o(1)}$ 种选择，且每个长度 $1/m$ 的区间有至多 $m^{o(1)}$ 项，则在 $N_{m^{-\epsilon}}Z(F)$ 中的记录至多有 $m^{n-c}$ 个，$c>0$。前缀含各项身份，沿选择树计重。当 $0<\epsilon\le1$ 时，每个边长 $m^{-\epsilon}$ 的格内至多有 $m^{n(1-\epsilon)+o(1)}$ 条记录，乘以第二条的格数即可。更小的邻域取 $\epsilon=1$。

<a id="signs"></a>

## 4　一条平面曲线能经过多少个严格符号类

在二元 $D$ 次非零式的零集上，任给一组总次数至多 $R$ 的多项式，只计各式都不为零的符号组合。组合数至多
$$
                         \max(2,D)^{O(1)}(1+R).                    \tag{2}
$$
这里对 $R$ 的一次依赖很重要。对每个不可约实因子，若某测试式在该因子上恒为零，可跳过。竖直线只需数一元根。其余因子以竖坐标为主变量，列出首项系数、判别式以及与全部测试式的结式。若有共同因子，已可跳过。非零一元式根数总和为 $O(D^2+DR)$，由 Sylvester 行列式逐项的双次数即得，常数测试式可去掉。每个余区间内，至多 $D$ 支实根连续且测试不变号，切点处至多有 $D$ 个实根，因不可约非竖直因子不能含竖直线。求和即得 (2)。

---

<a id="english"></a>

# Slices of neighborhoods of low-degree zero sets

## 1. Distance as the measure of degeneracy

Use the maximum norm, write $Z(F)$ for the real zero set of a polynomial and $N_\delta$ for the closed $\delta$-neighborhood. Dimensions and boxes are fixed. Degrees are at most $m^{o(1)}$ as $m\to\infty$, with arbitrary real coefficients. A covering polynomial must be nonzero and may be constant, giving the empty zero set.

**Slicing lemma.** Fix $a,b\ge1$ and $\epsilon>0$. For a nonzero polynomial in $a+b$ variables let
$$
       E=[-B,B]^{a+b}\cap N_{m^{-\epsilon}}Z(F).
$$
There is a polynomial $Q$ in $a$ variables and, for each $x$, a polynomial $G_x$ in $b$ variables, still of degrees $m^{o(1)}$, such that
$$
       (x,z)\in E\quad\Longrightarrow\quad
       x\in N_{m^{-\eta}}Z(Q)\ \ \text{or}\ \
       z\in N_{m^{-\eta}}Z(G_x),\qquad
             \eta=\epsilon/(4(a+b)).                                \tag{1}
$$
The original error may move all the coordinates. Direct substitution in $F(x,\cdot)$ can give an identically zero polynomial or make all real roots disappear under a small change of $x$.

## 2. Three elementary estimates

For formulas over the reals with a bounded total number of variables, take complexity $D$ to bound both the degrees and the number of polynomials, with $D\ge2$. Allow quantifiers and arbitrary real coefficients.

1. A set defined by such a formula has at most $D^{O(1)}$ connected components and its boundary lies on the zero set of a nonzero polynomial of degree $D^{O(1)}$. The bounds hold after fixing variables, with a fresh covering polynomial.
2. In a fixed box an $n$-variable nonzero polynomial of degree at most $D$ has zeros in at most $D^{O_n(1)} w^{1-n}$ grid cubes of side $w\le1$. Its $w$-neighborhood in the box thus has volume at most $D^{O_n(1)}w$.
3. A bounded set of complexity $D$ and volume less than $(2w)^n$ lies within $w$ of the zero set of some nonzero polynomial of degree $D^{O(1)}$.

For the first assertion use the projection in [Note 1894, Section 2](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english). To keep the number of polynomials small, replace all minors of each order of each required Sylvester matrix by the **sum of their squares**. Over the reals the vanishing of these sums determines the rank. Each projection now gives $D^{O(1)}$ polynomials of degrees $D^{O(1)}$. Lifting by ordered real roots multiplies the cell count by at most one plus twice the product of the current polynomial count and degree bound. The dimension is fixed. Each child cell projects onto its whole parent, so truth under quantification can be decided one level at a time. In the free variables every open full-dimensional cell has constant truth value. Every lower-dimensional cell lies on a zero set of a nonzero polynomial from some level, so their product covers the boundary. In further projections one may keep the original quantifiers.

Prove the second assertion by induction from the univariate root bound. Count zeros on grid faces by slicing. In each direction at most $D$ slices make the polynomial identically zero and can be counted in full. Use induction on the remaining $O_B(w^{-1})$ slices. A cube with a zero inside and none on its boundary contains an entire connected component, handled by the first assertion. For neighborhoods include the adjacent cubes. The third assertion follows since no point of the set can contain an open box of radius $w$ about it in the set. Apply the boundary estimate.

## 3. Exceptional slices

By the second estimate, $|E|\le m^{-\epsilon+o(1)}$. Let $A$ consist of $x$ for which $E_x$ contains an open box of radius $m^{-\eta}$. Both $A$ and $E$ have formulas of complexity $m^{o(1)}$ using a fixed number of variables. Integration gives
$$
               |A|\le m^{-\epsilon+b\eta+o(1)}<(2m^{-\eta})^a .
$$
The third estimate yields $Q$. Outside $A$, every point of $E_x$ is within $m^{-\eta}$ of the boundary of $E_x$. The first estimate gives $G_x$. On $A$ take $G_x=1$. $\square$

**Grid consequence.** Suppose $n$ bounded numbers are chosen in order. Given any labeled prefix the next entry has at most $m^{1+o(1)}$ choices with at most $m^{o(1)}$ in any interval of length $1/m$. At most $m^{n-c}$ records lie in $N_{m^{-\epsilon}}Z(F)$ for some $c>0$, counting branches with multiplicity. Indeed for $0<\epsilon\le1$ each grid cube of side $m^{-\epsilon}$ holds at most $m^{n(1-\epsilon)+o(1)}$ records. Multiply by the cube count in the second estimate. For thinner neighborhoods use $\epsilon=1$.

## 4. Strict sign patterns along a plane curve

On a plane zero set of degree at most $D$ the number of sign patterns of polynomials of total degree sum at most $R$, counting only points where every test is nonzero, is at most
$$
                         \max(2,D)^{O(1)}(1+R).                    \tag{2}
$$
The linear dependence on $R$ matters. Work on each real irreducible factor, skipping factors on which some test vanishes identically. For vertical lines use univariate root counts. For the other factors take the vertical coordinate as the main variable. Form the leading coefficient, the discriminant and the resultants against all tests, omitting constant tests. Common factors have already been disposed of. By the bidegrees in the Sylvester determinant these nonzero univariate polynomials have at most $O(D^2+DR)$ roots in total. On each remaining interval at most $D$ continuous real branches occur and no test changes sign on a branch. At a cut there are at most $D$ real roots since a nonvertical irreducible factor cannot contain a vertical line. Summation proves (2).
