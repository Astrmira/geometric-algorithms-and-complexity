# 600　逆范数有常数界的关联方程组也能有平方多份三点匹配

2026-12-18 · [English proof](#english) · [正则方程组的必要条件](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#main) · [原来的三点例](376_a_quadratic_example_for_matchings_of_affine_errors.md#main) · [不重对与共点方向分离](379_reduction_to_linear_matchings_and_separated_directions.md#main)

<a id="main"></a>

## 1　两个投影合成一次收缩

**定理 1。** 对任意整数 $k\ge2$，存在 $O(k)$ 个变量的方子系统，方程全为 $y_u-s_ix_u-b_i=0$ 或对固定数目个标号的坐标赋值。固定值来自与 $k$ 无关的有理数集。它有一个精确解，解和雅可比逆的无穷范数都有绝对常数界。同时在 $\Theta(k)$ 个标号上，有 $k^2$ 个三元组分配到至少隔两倍的区间，每个区间单独是匹配。相邻横距至少 $1/4$，相邻割线斜率绝对值小于一，绝对内插误差落在所属区间。这些匹配在整个解的 $c_0 8^{-2k}$ 邻域内仍然有效，其中 $c_0>0$ 为绝对常数。

先在辅助坐标 $(X,Y)$ 内取 $a_i=8^{-i}$，$1\le i\le k$，
$$
  u_i=(0,a_i),\quad z_i=(1/2,a_i/2),\qquad
  v_i=(1+a_i,0),\quad w_i=(1+a_i/2,1/2).
$$
最终坐标用固定变换
$$
                       x=X+Y/4,\qquad y=Y/8.                      \tag{1}
$$
只为避免竖线才作此变换。

固定四个中心 $(1,0),(-1/6,0),(1,1),(1,-1/6)$。固定 $u_1,v_1$。在四条载线 $X=0,X=1/2,Y=0,Y=1/2$ 上各固定两个相异的基准点，另一坐标可用 $2,3$。固定点的两个最终坐标各有一个方程。每条载线由相应的两个基准点作两次关联确定。

* 从 $u_i$ 通过中心 $(1,0)$ 投到 $X=1/2$，得到 $z_i$。再通过中心 $(-1/6,0)$ 投回 $X=0$，得到 $u_{i+1}$。
* 从 $v_i$ 通过中心 $(1,1)$ 投到 $Y=1/2$，得到 $w_i$。再通过中心 $(1,-1/6)$ 投回 $Y=0$，得到 $v_{i+1}$。

每链最后一次投回省去。每次先加一条新直线，用当前点及中心确定，再加一个新点，用新直线与目标载线确定。每个对象各添两个未知量和两个关联等式。第一次投影沿载线的自由坐标乘 $1/2$，第二次再乘 $1/4$，水平链的自由坐标以 $X-1$ 计。

<a id="inverse"></a>

## 2　全部右端可以同时扰动

在 (1) 后，定线两点的横距都有绝对正下界。对于水平链的第一次投影，横距为 $1/4-a_i\ge1/8$，第二次为 $1/6+a_i/2$。竖链中为 $1-a_i/4$ 和 $2/3+a_i/8$。载线与投影线的交角有正下界，这也可在 $0\le a_i\le1/8$ 上用连续性及中心不在目标载线上看出。因此按构造顺序，雅可比为分块下三角，所有对角块均可逆且逆有常数界。

还须控制全逆。给**所有方程**同时加绝对值至多一的一阶右端，求雅可比线性方程的解。固定点和载线的一阶变化为 $O(1)$。换回辅助坐标表示点的变化。每个新点的载线关联保证法向分量为 $O(1)$，因为该行只用原点位置、载线变化和该点的法向分量。沿载线的自由分量则满足
$$
                    \dot t_{\rm new}=\lambda\dot t_{\rm old}+O(1),
                    \qquad \lambda\in\{1/2,1/4\}.
$$
这是每次求线和求交的微分。固定中心、载线且旧点只作切向移动时，系数就是第 1 节的投影倍率。其他影响均由两个局部逆块的常数界控制。递推得全部点坐标变化为 $O(1)$，再由每个定线块得到全部直线变化也为 $O(1)$，这才给出全逆的统一界。

<a id="match"></a>

## 3　匹配及限制

对所有 $i,j$ 取 $u_i,z_i,v_j$。由面积行列式在 (1) 下乘 $1/8$，
$$
         e_{ij}=\frac{a_i a_j}{16(1+a_j-a_i/4)} .
$$
实际相邻横距分别为 $1/2-a_i/8$ 和 $1/2+a_j-a_i/8$，均大于 $1/4$，割线斜率的绝对值远小于一。令 $l=i+j$，用区间
$$
                 [\,8^{-l}/24,\ 8^{-l}/12\,] .
$$
同一 $l$ 的 $i$ 各异且 $j$ 各异。按 $l$ 递减，下一下端是上一上端的四倍。实际误差与两端均相距至少 $8^{-l}/100$。由 [599 §4](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#triples) 的弦估计，$c_0=1/1000$ 足够。$\square$

因此 [599 定理 1](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#main) 所列的方程组与三点匹配性质本身允许大例子。要利用该归约，须保留更多信息。本例在所有第三点之间复用了同一对 $u_i,z_i$，且没有给出 [597](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#main) 所需的稠密早期行表。不能从中推出弱网下界。

<a id="english"></a>

## English proof

**Theorem.** For each $k\ge2$ there is a square system of $O(k)$ variables using only point-line incidence equations and a constant number of rational point pins drawn from a fixed list. It has an exact solution with both sup norm and inverse Jacobian norm bounded by absolute constants. Its $\Theta(k)$ labels admit $k^2$ triples in factor-separated error intervals, disjoint within each interval, with horizontal gaps above $1/4$ and absolute consecutive secant slopes below one. The triples remain valid throughout the sup norm ball of radius $8^{-2k}/1000$.

In auxiliary coordinates use the four point lists of §1, with $a_i=8^{-i}$. Apply (1) throughout to avoid vertical lines. Pin the four centres in §1, the two initial points $u_1,v_1$, and two reference points on each of the carriers $X=0,X=1/2,Y=0,Y=1/2$ using $2,3$ as the other coordinate. Each carrier is determined by two incidences. Project $u_i$ from $(1,0)$ onto $X=1/2$ to get $z_i$, then project from $(-1/6,0)$ back to $X=0$ to get $u_{i+1}$. Project $v_i$ from $(1,1)$ onto $Y=1/2$ to get $w_i$, then from $(1,-1/6)$ back to $Y=0$ to get $v_{i+1}$. Omit each last return. These steps scale the free coordinate $Y$ or $X-1$ first by $1/2$, then by $1/4$. Each step adds two equations for the new line through the source and centre, then two for its intersection with the target carrier.

All line-defining abscissa gaps are bounded below, including $1/4-a_i\ge1/8$ for the first horizontal projection. The target intersections are uniformly transverse by compactness for $0\le a_i\le1/8$. Thus the Jacobian is block lower triangular with uniformly bounded local inverses. For the full inverse, take arbitrary simultaneous linearized right-hand sides of sup norm at most one. The pins and carriers vary by $O(1)$. In auxiliary coordinates each new point has normal displacement $O(1)$ from its carrier equation. Its tangential displacement equals the previous tangential displacement times $1/2$ or $1/4$, plus $O(1)$ from the bounded local inverses, old normal displacement, centres and carriers. This contraction bounds every point displacement, and solving for each line bounds every line displacement.

For the triples $u_i,z_i,v_j$ the absolute interpolation error is $a_i a_j/(16(1+a_j-a_i/4))$ by (1). For $l=i+j$ use the interval $[8^{-l}/24,8^{-l}/12]$. Within a fixed sum both indices are distinct across triples. The interval gaps have factor four, and actual errors have margin at least $8^{-l}/100$ from either endpoint. The abscissa gaps exceed $1/4$ with slack and the slopes have magnitude below one with slack. The chord estimate of [599 §4](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#triples) gives the stated common neighbourhood. $\square$

This realizes the bare square-system and matching properties of 599. The pair $u_i,z_i$ is reused for all $j$, and the construction supplies no dense early row table of the kind used in 597. It gives no weak-net lower bound.
