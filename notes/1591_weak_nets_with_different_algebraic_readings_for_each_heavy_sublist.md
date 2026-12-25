# 1591　每份重子表可独立指定代数读数的凸集弱网

2026-12-25 UTC · 手册第 2 问 · [全表共用的半代数编码](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#main) · [每次更换仿射空间](1393_one_net_for_queries_supported_on_different_flats_in_an_arbitrary_real_vector_space.md#main) · [相邻分块](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#english) · [English proof](#english)

<a id="main"></a>
## 1　新的局部条件

标号 $x$ 带物理点 $p_x\in\mathbb R^d$ 和编码 $u_x\in\mathbb R^e$。编码固定。只对希望刺中的每一份重子表 $S$ 作如下要求。

给定任意仿射函数 $F$，在 $S$ 上 $F(p_x)$ 的非零绝对值可由关于 $u_x$ 的有界次实代数读数在固定倍数内给出。具体说，存在有界次非零实多项式 $P_{S,F}(u,Y)$，在上述标号的编码处专门化后不能是关于 $Y$ 的零多项式，并有一个非零实根的绝对值与 $|F(p_x)|$ 相差至多固定倍。系数可随整份子表和 $F$ 任意变动，同一子表上也允许逐点选择不同实根。不要求这个多项式在子表外给出任何信息。

写 $b=\lceil(d+1)/2\rceil$，$d\ge2$。能用一张网刺中全部至少 $n/R$ 项的合格子表的物理凸包，数目至多
$$
 \begin{cases}
 O(R^b\log(2R)), &e<b,\\
 R^b\exp(O(\sqrt{\log(2R)})), &e=b,\\
 O(R^e\log^{O(1)}(2R)), &e>b .
 \end{cases}
$$

## 2　与先前定理的区别

第 1523 篇的分割可以在编码空间完成，但取一个代表后，它的物理位置未必能代表同一格中的其他标号，因为本篇允许不同子表使用不同映射。本篇只用这些代表为系数多项式选取同号分解。正组合始终在原物理点上计算。计数因而同时出现编码维数 $e$ 和所需的物理标记数 $b$。

<a id="english"></a>
# Weak nets with different algebraic readings for each heavy sublist

**Abstract.** Each label has a fixed physical point and a fixed code. On a given heavy sublist each affine reading of the physical points may have its own bounded-degree polynomial equation over the codes. Its coefficients may depend on the entire sublist, and different labels may use different roots. Even a bounded multiplicative error suffices. We obtain a weak-net exponent at most the larger of the code dimension and half the homogeneous physical dimension rounded up.

## 1. The local hypothesis

Let $d\ge2$, $e\ge1$ and $h\ge1$ be fixed integers, and let $C\ge1$ be fixed. Each of $n$ labels $x$ has a physical point $p_x\in\mathbb R^d$ and a code $u_x\in\mathbb R^e$. Repetitions are allowed. A sublist $S$ qualifies if for each affine function $F$ on physical space there is a real polynomial
$$
                P(u,Y)=\sum_{j=0}^h P_j(u)Y^j
$$
of total degree at most $h$ with the following property on $S$. At each $x$ with $F(p_x)\ne0$ the univariate polynomial $P(u_x,Y)$ is not identically zero and has a real root $y$ satisfying
$$
                      C^{-1}|F(p_x)|\le |y|\le C|F(p_x)|.           \tag{1}
$$
The coefficients can depend on $F$ and on $S$ without any bound on their sizes. This condition passes to sublists.

**Theorem 1.** Let $R\ge2$, $b=\lceil(d+1)/2\rceil$. One set of physical points meets the hull of every qualifying sublist of size at least $n/R$. Its size is at most
$$
 \begin{cases}
 O(R^b\log(2R)), &e<b,\\
 R^b\exp(O(\sqrt{\log(2R)})), &e=b,\\
 O(R^e\log^{O(1)}(2R)), &e>b.
 \end{cases}                                                       \tag{2}
$$
Constants depend only on $d,e,h,C$. The same conclusion holds for finitely supported probability measures, with qualification required on the selected support. For a fixed fraction $\eta>0$ of each desired sublist it suffices to use parameter $R/\eta$.

The hypothesis includes local rational graphs of bounded degree over common codes. The physical points can have no common formula of that degree. The global halfspace encoding theorem of [Note 1523](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#english) has a different hypothesis and can be stronger if a common map is available.

## 2. Preselection in code space

At a node with $N$ labels and threshold $K$, put $r=N/K$. Let $v\ge2$ be an integer with $v^e\le N$. Partition the codes into $O(v^e)$ parts of size at most $2N/v^e$ so that any polynomial of degree at most $h$ has nonconstant three-way sign on at most $C_1 v^{e-1}$ parts. This is the partition lemma of Note 1523, Section 1, applied to polynomial signs themselves. More explicitly, there are only finitely many realized three-way sign patterns on the list. Choose a representative polynomial for each and two small opposite constant shifts determining its sign pattern by strict tests. A perturbation of codes for partitioning preserves those strict tests. The connected cells of the polynomial partition give the stated bound by the crossing estimate there. Physical points and all evaluations below stay on the unperturbed data.

Take one representative label of each part. Put $D=\binom{e+h}e$. Regard the coefficient vector of any test polynomial of degree at most $h$ in the code variables as a point of $\mathbb R^D$. Use its evaluations on the representatives as linear forms, together with the $D$ coordinate forms. These forms give a menu of $v^{O(1)}$ rays with the following property. Any test polynomial $Q$ is a nonnegative combination of at most $D$ polynomials from the menu,
$$
                         Q=\sum_a \alpha_a Q_a ,
$$
whose evaluations do not have opposite strict signs on any representative. Indeed take the cone prescribing all signs weakly, with equality at zeros. It is pointed by the coordinate forms. Its extreme rays each have $D-1$ independent tight constraints, so all can be enumerated with polynomial cost in $v$. Apply conic Carathéodory. The zero polynomial needs no rays.

Outside $O(v^{e-1})$ parts all the terms have compatible signs on every label, by applying the partition property to the at most $D$ chosen rays. Thus at every such label
$$
             |Q(u_x)|=\sum_a\alpha_a |Q_a(u_x)| .                 \tag{3}
$$
In particular some summand is between $|Q(u_x)|/D$ and $|Q(u_x)|$ if the latter is positive. The exceptional parts may depend on $Q$.

## 3. Recovering readings up to units

Fix a qualifying $S$ and a bounded number of affine functions $F$. Apply (3) to the coefficients of their polynomials in (1). The union of exceptional parts still has size $O(v^{e-1})$ in number of parts. For one of the functions and a label where (1) applies, take a largest term of $P(u_x,y)$ in absolute value. Some other term is within factor $h$ of it, since the sum vanishes and the largest term is nonzero. Thus for some $j<l$,
$$
                     |y|\asymp_h
                   \left|\frac{P_j(u_x)}{P_l(u_x)}\right|^{1/(l-j)} .
$$
Choose a largest summand of (3) for each coefficient. Then
$$
       |F(p_x)|\asymp_{h,D,C} c_*
               \left|\frac{Q_a(u_x)}{Q_{a'}(u_x)}\right|^{1/(l-j)} . \tag{4}
$$
Here $c_*$ is the corresponding positive ratio of ray coefficients raised to the same power. For a fixed polynomial $P$, the number of possible choices in (4), including the units $c_*$, is bounded in terms of $h,D$ alone. Across all targets the functions on the right without their units come from a common $v^{O(1)}$ menu. They can be set to zero where undefined. In particular the number of groups needed to select a common unit does not depend on $v$.

## 4. Using the original points

We supply the details of the recursion to distinguish the role of local formulas from the role of physical positions. Assume $N>r^b$, with bounded $r$ handled by the classical weak-net bound in fixed dimension. Choose arbitrarily one qualifying $K$-sublist as the target.

Use the single-system extraction in [Note 1379, Lemma 4](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) on the original homogeneous columns $(1,p_x)$. As in [Note 1395, Section 2](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english), first restrict to a fixed fraction on a proper linear hyperplane whenever possible in the current span. The fraction is chosen small after fixing the constant sample sizes. The rank decreases at each such restriction. A single physical point repeated on a fixed fraction of $K$ labels is handled by listing all points of that multiplicity or more, at cost $O(r)$. Otherwise we get as many fixed groups of size at least $c_0K$ as needed with all $m\le d+1$ ordered linear coordinates positive and each adjacent ratio increasing between groups by a factor greater than a prescribed $H$. Extend these linear forms on the span to homogeneous linear forms in the original coordinates, hence to affine functions on the physical space.

For every code part use a recursive call at threshold $\lceil c_1 K/v^{e-1}\rceil$, skipping parts too small. If no such threshold is reached on the target, the exceptional parts for (4) remove at most $c_0K/2$ labels altogether, by taking $c_1$ sufficiently small. Select in each group a largest class agreeing on the choices of (4) for all $m$ coordinates. Retain enough groups agreeing on the same choices and units. All losses are by fixed factors. We now have readings $W_j$ from the common menu within fixed factors of a common positive multiple of the true $j$-th coordinate $F_j$ on each remaining label. Choose $H$ large relative to those factors and $d$. This order of choices is valid since the comparison factor in (4) is independent of the group count.

Pair consecutive rows, leaving a singleton at the end if necessary. For each pair of menu functions sort all labels where the two are positive by their ratio. Split into $w$ equal parts up to rounding, using singletons if necessary. Preselect the extreme ratios of all parts. Recurse on each such part at threshold $\lceil c_2 K\rceil$, taking $c_2$ smaller than the retained group fraction. If no part reaches its threshold, each reserved intermediate group has a recorded ratio between its extreme readings. Use spare groups on either side. On a cut between two blocks with boundary rows $L,U$, for successive marks $X,Y$ take the coefficient ratio
$$
                         \frac{W_L(X)}{W_U(Y)}\,s ,
$$
where $s$ is a recorded value between the group extremes of $W_U/W_L$. The two units cancel. The effective true threshold is strictly between the neighboring block references with arbitrarily large margins by separation.

By [Note 1387](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#english), all the resulting positive sums of one homogeneous mark per block project into a single reference simplex on the target. In each pair place its mark between the two row references. For a final singleton use the mark before its sole reference, with the preceding cut before both. Indeed every normalized mark peaks on its assigned rows and each normalized reference on its own row. The argument only uses the true linear coordinates on the target and evaluates the menu on individual labels.

There are $b'=\lceil m/2\rceil\le b$ marks. Enumerating all formulas, thresholds and tuples costs $v^{O(1)}w^{O(1)}N^{b'}$ records. At least $(c_3K)^{b'}$ records work in that one simplex. Taking a strong net on the records for simplices in fixed dimension therefore costs
$$
                       O(v^{B_1}w^{B_2}r^b\log(2rvw))             \tag{5}
$$
points, including all ranks. Degenerate simplices are allowed. Membership in the reference simplex implies membership in the target hull. The physical output of every formula uses the original input points.

## 5. Costs

Take $w=\lceil v^B\rceil$ for a large fixed $B$. For $w>N$ the sorted parts are singletons and no call is needed, since $K>N^{1-1/b}$ is sufficiently large. Otherwise the two families have counts and ratios bounded by
$$
\begin{array}{c|cc}
 &\text{count}&\text{ratio}\\ \hline
 \text{code parts}&O(v^e)&C_4 r/v\\
 \text{sorted parts}&O(v^{B_3}w)&C_5r/w .
\end{array}
$$
The constant $B_3$ counts pairs of readings and is independent of $B$. With $p=\max(e,b)$ choose $B$ such that $v^{B_3}w^{1-p}\le v^{-1}$. The local cost is at most $C_6 v^{B_4} r^b\log(2rv)$ with fixed $B_4$.

* If $e<b$, take $v$ a sufficiently large constant so the total child share at power $b$ is at most $1/2$. Summing (5) gives the first bound.
* If $e=b$, put $v=\lceil\exp(\sqrt{\log(2r)})\rceil$. For large $r$ this satisfies $v^e\le N$. The total share at power $b$ is bounded by a fixed constant. In the induction bound $r^b\exp(K_0\sqrt{\log(2r)})$ the exponential factor decreases by at least a factor $\exp(K_0/4)$ at every child for large $r$. A sufficiently large $K_0$ absorbs the child share and the local cost.
* If $e>b$, take $v=\lceil r^\gamma\rceil$ for small fixed $\gamma>0$ with $e\gamma<b$ and $b+B_4\gamma<e$. Then $v^e\le N$ for large $r$, and the local cost is $O(r^e)$. The total share at power $e$ is bounded and all child ratios are at most $r^{1-\gamma/2}$ for large $r$. Summing over $O(1+\log\log(3r))$ levels yields the last bound of (2).

A recursive upper ratio can be used in place of the actual one, or one can induct with the actual integer thresholds. If $N\le r^b$ take all input labels. All properties required of the target pass to a sublist when descending, and the order of all fixed constants is independent of $r$. For probability weights, approximate by rational weights so all eligible subsets retain mass at least $1/(2R)$, and repeat labels. Only finitely many subsets need to be preserved. This proves the theorem. $\square$
