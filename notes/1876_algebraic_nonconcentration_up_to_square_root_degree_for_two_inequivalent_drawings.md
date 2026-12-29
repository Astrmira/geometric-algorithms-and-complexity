# 1876　两份不同复画法在平方根次数以下的代数不集中性，及同阶的格点例子

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [逐行关系](1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#main) · [高度与传播](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) · [复图](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) · [有限核验](../experiments/handbook_20261223/complex_curves_jets_and_nested_cuts.py) · [English proof](#english)

<a id="main"></a>

## 1　一个整体方程只需每行一次限制

沿用 [1875](1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#main) 的两份画法与 $N=aM^2,\ J=a^2M,\ I=a^2M^2$。在一般仿射图中，若一个非零四元多项式 $F$ 的零点集含有至少 $\Delta I$ 面指定旗的点对 $z_p=(p,p')$，且
$$
              2a^{-1/10000}\le\Delta\le1,\qquad
                     \deg F\le c\Delta^2\sqrt M,                    \tag{1}
$$
则有一个平面射影变换同时匹配至少 $(\Delta/C)^C$ 倍 $N,J,I$ 的两侧标号和旗。这里 $c$ 充分小，$C$ 绝对。具体可保留至少 $c_0\Delta^{15}$ 倍的两侧标号和 $c_0\Delta^{10}$ 倍的旗。

**证明。** 取使 $F$ 的最高次齐次部分非零的方向 $w$，令 $F^{[j]}=\partial_w^jF$。在每个所计点令 $k_p\ge1$ 为 $F^{[k_p]}(z_p)\ne0$ 的最小阶数。$F^{[k_p-1]}$ 在那里为零且梯度非零。因此过该点至多有一个指定乘积平面 $\Pi_i=\ell_i\times\ell'_i$ 使该导数在其上恒为零，否则梯度同时消去张成四维的两个方向空间。

丢去这一例外，至多损失 $N=I/a$ 面旗。**逐行**令 $j_i$ 为 $F^{[j]}$ 在 $\Pi_i$ 上首次不恒为零的阶数。每面余旗满足 $j_i\le k_p-1$，所以 $F^{[j_i]}(z_p)=0$。只用这一个导数在 $\Pi_i$ 上的限制，次数至多 $\deg F$。用 1875 及其第 4 节的保留量，密度取 $\Delta/2$ 即得。$\square$

若第二份为第一份的复共轭，$\mathbb C^2$ 视作 $\mathbb R^4$ 后的任意非零实多项式都可作此检验，因为实部、虚部和原坐标、共轭坐标间的复线性换元可逆。所得子图有一份实画法。事实上保留图的最小度趋于无穷，可取两条线各两个异于交点的邻点作标架。把两图送到同一标准实标架，变换固定四点故为恒等，而两图仍为共轭，归一后即为实。所有保留线由实点对确定。

<a id="power"></a>

## 2　临界图上对全部方程同时成立的幂次节省

设图满足 [1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) 的规模条件及式 (2)。对任意两份不射影等价的精确单射复画法，固定 $0<\epsilon<1/2$，令
$$
                        \eta=\min(10^{-5},\epsilon/4) .
$$
任取非零四元多项式，次数至多 $m^{1/2-\epsilon}$。则
$$
  \boxed{\quad
       \#\{p:F(p,p')=0\}<m^{3-\eta},\qquad
       \#\{(p,i)\in E:F(p,p')=0\}<m^{4-\eta}.
          \quad}                                                     \tag{2}
$$
同一结论对偶也成立。后一界还可把条件换成逐行任意非零的 $F_i(t,t')=0$，各自次数至多 $m^{1/2-\epsilon}$，只计满足条件的旗。

**证明。** 若违反任一项，利用最小度 $m^{1-o(1)}$，至少有 $m^{4-\eta-o(1)}$ 面相应的旗。取 $M=a=m^{1+o(1)}$ 容纳两侧，$\Delta=m^{-\eta-o(1)}$。式 (1) 或 1875 的次数界成立。因此同一个变换至少匹配 $m^{3-15\eta-o(1)}$ 个点。由 [1853 第 2 节](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) 从 $m^{2.7}$ 个点开始的两邻居传播，该变换匹配全图，矛盾。$\square$

特别地，一份不能经复射影变换变成实画法的临界图画法，在任意仿射图中对全部上述次数的实四元多项式都满足 (2)。这个结论是代数零点计数，没有给出近似零点的距离阈值。

<a id="example"></a>

## 3　高斯整数方格达到同一次数

令 $a=u^2,\ M=v^2$，整数 $u\le v,\ u\to\infty$。写
$$
              B_h=\{j+\mathrm i k:0\le j,k<h,\ j,k\in\mathbb Z\}.
$$
取 $x\in B_v,\ s\in B_u,\ b\in B_{uv}$，每组给一面旗
$$
                     (x,sx+b)\ \in\ \{y=sX+b\}.
$$
点数在 $aM^2$ 与 $16aM^2$ 之间，线数 $a^2M$，旗数 $a^2M^2$。前一估计用 $s=0$ 和 $sx+b$ 两个实坐标分别在长度不超过 $4uv$ 的整数区间中。第二份画法取共轭。全部点对都满足
$$
                 \prod_{j=0}^{v-1}(x+x'-2j)=0 ,
$$
次数恰为 $\sqrt M$，且在每个乘积平面上限制非零，取 $x,x'$ 作参数即可。

任何同一平面射影变换至多匹配 $O(Muv)$ 个点，为点数的 $o(1)$。固定 $x$，若两点匹配，竖直线必映往共轭竖直线。在其上若至少有三个匹配点，则其余匹配点与它们的交比等于自身共轭，因而全在一条广义圆上。也可将前三点用分式线性变换送到 $0,1,\infty$，其余点就都在实轴上。直线或圆在上述整数方格中至多含 $O(uv)$ 个点，逐个实部计数，竖线单计即可。对 $M$ 个 $x$ 求和得证。故固定密度下，整体方程和逐行方程两种结论中的次数指数均不能提高。

---

<a id="english"></a>

# Algebraic nonconcentration below the square-root degree for two inequivalent complex drawings, with matching grids

## 1. One restriction per line for a global equation

Use the drawings and $N=aM^2,\ J=a^2M,\ I=a^2 M^2$ of [Note 1875](1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#english). Suppose at least $\Delta I$ prescribed flags have their paired point $z_p=(p,p')$ on the zero set of a nonzero polynomial $F$ in four affine variables, where
$$
            2a^{-1/10000}\le\Delta\le1,\qquad
                      \deg F\le c\Delta^2\sqrt M.                    \tag{1}
$$
Then one plane projectivity matches at least $(\Delta/C)^C$ times $N,J,I$ labels on the two sides and flags between them respectively, for $c$ sufficiently small and $C$ absolute. The retained fractions can be taken to be $c_0\Delta^{15}$ for the sides and $c_0\Delta^{10}$ for flags.

**Proof.** Take a direction $w$ where the top homogeneous part of $F$ is nonzero and write $F^{[j]}=\partial_w^jF$. At each counted point take the least $k_p\ge1$ with $F^{[k_p]}(z_p)\ne0$. Then $F^{[k_p-1]}$ vanishes there with nonzero gradient. At most one prescribed product plane $\Pi_i=\ell_i\times\ell'_i$ through it can have identically zero restriction of this derivative. Otherwise the gradient would annihilate two direction spaces spanning four dimensions.

Discard this exception at a cost of at most $N=I/a$ flags. **For each line** let $j_i$ be the first order with $F^{[j_i]}$ nonzero on $\Pi_i$ as a polynomial. For every remaining flag $j_i\le k_p-1$, hence $F^{[j_i]}(z_p)=0$. This single restriction has degree at most $\deg F$. Apply Note 1875 with density $\Delta/2$ and its retention estimates in Section 4. $\square$

When the second drawing is the complex conjugate of the first, any nonzero real polynomial on $\mathbb C^2$ viewed as $\mathbb R^4$ can be used, since switching between real and imaginary parts and the original and conjugate coordinates is an invertible complex linear change. The matched subgraph admits a real drawing. Indeed its minimum degrees tend to infinity. On two lines take two neighbors each away from their intersection as a frame. Normalize both drawings to the standard real frame. The matching transformation now fixes the frame, hence is the identity, while the drawings are still conjugates. The normalized points are real and pairs determine the retained lines.

## 2. A power saving uniform over equations on a critical graph

Suppose the graph satisfies the size conditions and (2) of [Note 1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#english). Take two projectively inequivalent exact injective complex drawings. Fix $0<\epsilon<1/2$ and put $\eta=\min(10^{-5},\epsilon/4)$. For every nonzero four-variable polynomial of degree at most $m^{1/2-\epsilon}$ we have
$$
 \boxed{\quad
       \#\{p:F(p,p')=0\}<m^{3-\eta},\qquad
       \#\{(p,i)\in E:F(p,p')=0\}<m^{4-\eta}.
       \quad}                                                       \tag{2}
$$
The same holds dually. The second estimate also holds for arbitrary nonzero line-specific $F_i(t,t')$ of degree at most $m^{1/2-\epsilon}$, counting just the flags satisfying their respective equations.

**Proof.** A violation gives at least $m^{4-\eta-o(1)}$ corresponding flags by minimum degree $m^{1-o(1)}$. Take $M=a=m^{1+o(1)}$ to accommodate both sides, with $\Delta=m^{-\eta-o(1)}$. Condition (1) or the degree bound in Note 1875 applies. Thus the same transformation matches at least $m^{3-15\eta-o(1)}$ points. The two-neighbor propagation of [Note 1853, Section 2](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#english) starting from $m^{2.7}$ points extends this to the entire graph, a contradiction. $\square$

In particular a critical drawing with no projective real form obeys (2) for all real polynomials of the specified degrees in the four real coordinates in any affine chart. This counts algebraic zeros. No distance threshold for approximate zeros follows here.

## 3. Gaussian integer grids attain the degree scale

Write $a=u^2,\ M=v^2$ for integers $u\le v,\ u\to\infty$. Set
$$
              B_h=\{j+\mathrm i k:0\le j,k<h,\ j,k\in\mathbb Z\}.
$$
For $x\in B_v,\ s\in B_u,\ b\in B_{uv}$ prescribe
$$
                       (x,sx+b)\ \in\ \{y=sX+b\}.
$$
There are between $aM^2$ and $16aM^2$ points, $a^2 M$ lines and $a^2 M^2$ flags. Use $s=0$ for the lower estimate and integer intervals of length at most $4uv$ for both real coordinates of $sx+b$. Take the conjugate drawing as the second drawing. All paired points satisfy
$$
                         \prod_{j=0}^{v-1}(x+x'-2j)=0
$$
of degree exactly $\sqrt M$. Its restriction to every product plane is nonzero, using $x,x'$ as parameters.

A single plane projectivity can match only $O(Muv)$ points, a vanishing fraction. Fix $x$. Two matches force the vertical line onto its conjugate. With at least three matches the cross-ratio of each further match with the first three equals its own conjugate. Thus they all lie on a generalized circle. Equivalently, send the first three to $0,1,\infty$ by a fractional linear transformation and the others must then be real. A circle or line contains only $O(uv)$ points of the indicated integer grid, by counting at each real part and treating a vertical line separately. Sum over the $M$ choices of $x$. Thus at fixed density the degree exponent is optimal for both global and line-specific equations.
