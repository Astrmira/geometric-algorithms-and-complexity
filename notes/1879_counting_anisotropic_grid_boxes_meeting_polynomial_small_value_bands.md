# 1879　各轴用不同次数和不同网格，计入多项式小值带

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [逐行名单](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#main) · [多份画法](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) · [小值检验](1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md#main) · [有限核验](../experiments/handbook_20261223/grid_products_orders_and_local_generation.py) · [English proof](#english)

<a id="main"></a>

## 1　不把各变量的次数取成同一个最大值

固定实维数 $b$。在有界盒中沿第 $j$ 轴分成至多 $C R_j$ 段，$R_j\ge1$，网格用闭盒计。实非零多项式 $P$ 对各变量的次数分别至多 $d_j\ge1$。每轴可对网格作任意小的一般平移，边界也可稍放宽。则与 $Z(P)$ 相交的盒数至多
$$
            C_{b,C}\sum_{\emptyset\ne S\subseteq[ b ]}
                   \prod_{j\in S}d_j\prod_{j\notin S} R_j .          \tag{1}
$$
可以预先给定有限多个多项式，同时选取平移。特别地，若 $d_j/R_j\le\theta\le1$，此界为 $O_{b,C}(\theta\prod R_j)$。

**证明。** 可使每个面上的限制不恒为零。对任意一个待固定的面，这只要求避开平移参数的真代数子集。维数一由根数得证。若 $b\ge2$，与零集在边界上相交的盒，用各坐标方向的网格超平面归纳，再乘二。得到 (1) 中相应的项。

若盒内有零点但边界没有，连通边界上 $P$ 同号且与零有正距离。对所有这类盒同时取充分小的非零 $\delta$，则
$$
                      Q(x)=P(x)+\delta\sum_j x_j^{(b+2)d_j}
$$
在每个此类盒的内部都有一个临界点，按边界符号取极小或极大即可。

这些临界点数至多 $C_b\prod d_j$。取 $K$ 为各 $d_j$ 的公倍数，$l_j=K/d_j$，作代换 $x_j=c_j+t_j^{l_j}$。先对 $x_j$ 求偏导再代入，所得 $\partial_j Q$ 最高齐次项为 $t_j^{l_j((b+2)d_j-1)}$ 的非零常数倍，原来的 $\partial_jP$ 部分次数至多 $bK$。这 $b$ 个最高次项在射影无穷远处没有公共零点。故公共复零点有限，计重数至多 $\prod_j l_j((b+2)d_j-1)$。也可直接按各最高次纯幂作多项式约化，商空间由各指数都低于对应纯幂的单项式张成。原临界点集因此有限。再选 $c_j$ 避开所有临界点相应坐标，每个临界点有 $\prod_j l_j$ 个互异原像，得到所述数目界。这是 (1) 的最后一项。$\square$

<a id="slice"></a>

## 2　只在一个变量上归一

在盒内的实坐标记为 $t,u_1,\ldots,u_{b-1}$。$x=\phi(t)$ 是实分式线性变换，允许有极点。其余坐标给出参数 $v=\psi(u)$，每个参数为对应一维实坐标或二维实坐标的有理函数，次数至多固定常数。允许用实、虚部表示复分式线性变换，分别在实射影直线、复射影直线上取有界坐标片。各分母在所用位置非零。

令 $F(X,v)=\sum_{h=0}^d a_h(v)X^h$，$d\ge1$。设 $B\ge2,\ B^{-1}\le\omega\le1$。只计
$$
 \begin{gathered}
    |x|\le B,\qquad \|a(v)\|_2>0,\\
       |F(x,v)|\le B^{-10d}\|a(v)\|_2 .                             \tag{2}
 \end{gathered}
$$
允许复系数。其余各参数组的实总次数分别至多 $d_j\ge1$。将 (2) 的末行平方、代入有理式后清分母，取等号得到一个实多项式 $P$。它对第一轴次数至多 $2d$，对每个其他参数组的每轴次数至多 $C_b d_j$，假定有理式次数至多二，较高的固定次数只改变常数。这里统一用分母的偶次幂，比较号保持。若有被计点，则 $P$ 不恒为零。

事实上，对任意固定的参数和任意长度 $\omega$ 的区间 $U\subset[-B,B]$，若 $a\ne0$ 则
$$
                     \sup_{x\in U}|F(x,v)|>B^{-10d}\|a(v)\|_2 .     \tag{3}
$$
在 $d+1$ 个等距节点作 Lagrange 插值，所有基多项式的系数绝对值之和至多
$$
    (1+B)^d(d/\omega)^d\,2^d/d!\ \le\
                             (2e(1+B)/\omega)^d < B^{10d}.
$$
这也排除等式在固定参数的整条轴恒成立。将 $\phi$ 的极点或 $x=\pm B$ 的原像加入第一轴分点，代价为固定倍。于是对其 $x$ 像区间长度至少为 $\omega$ 的每个第一轴段，凡有 (2) 的盒均与 $Z(P)$ 相交。沿第一轴保持 $u$ 不变，用 (3) 和连续性即可。其余 $x$ 像区间长度小于 $\omega$ 的段可以直接用原始横坐标的局部重数计算，无需估计 $\phi$ 或 $\psi$ 的条件数。若添加的分点不在一般位置，先在原网格上用 (1)，再把有零点的原盒各拆成有界份即可。

---

<a id="english"></a>

# Counting anisotropic grid boxes for polynomial zero sets and small-value bands

## 1. Keeping the individual degrees

Fix the real dimension $b$. In a bounded box cut axis $j$ into at most $C R_j$ intervals, where $R_j\ge1$, and count closed boxes. Let $P$ be a nonzero real polynomial of individual degrees at most $d_j\ge1$. With arbitrarily small generic shifts of the grids, enlarging the outer boundary slightly if necessary, the number of boxes meeting $Z(P)$ is at most
$$
           C_{b,C}\sum_{\emptyset\ne S\subseteq[ b ]}
                  \prod_{j\in S}d_j\prod_{j\notin S} R_j .           \tag{1}
$$
One may choose the shifts for finitely many polynomials at once. In particular $d_j/R_j\le\theta\le1$ gives $O_{b,C}(\theta\prod R_j)$.

**Proof.** Choose the shifts so that no restriction to a grid face vanishes identically. Each face requires avoiding a proper algebraic subset of the shift parameters. In dimension one use the root count. For $b\ge2$, count boxes meeting the zero set on their boundary by induction in the grid hyperplanes in each coordinate direction, with a factor of two. This gives the corresponding terms of (1).

If a box contains a zero but none on its boundary, $P$ has constant sign on its connected boundary and is bounded away from zero there. For all such boxes at once take $\delta$ sufficiently small and nonzero. Then
$$
                    Q(x)=P(x)+\delta\sum_j x_j^{(b+2)d_j}
$$
has a critical point in each interior, by a minimum or maximum according to the boundary sign.

There are at most $C_b\prod d_j$ such critical points. Let $K$ be a common multiple of the $d_j$, put $l_j=K/d_j$ and substitute $x_j=c_j+t_j^{l_j}$. Differentiate first in $x_j$ and then substitute. The leading form of $\partial_j Q$ becomes a nonzero multiple of $t_j^{l_j((b+2)d_j-1)}$, since the part from $\partial_j P$ has degree at most $bK$. The $b$ leading forms have no common zero at projective infinity. The number of complex common zeros is finite and at most $\prod_j l_j((b+2)d_j-1)$ with multiplicity. Equivalently, reduce by these leading pure powers to span the quotient by monomials whose individual exponents are below the corresponding powers. The original critical set is therefore finite. Choose the $c_j$ again to avoid all the corresponding critical coordinates. Every critical point then has $\prod_j l_j$ distinct lifts. Dividing proves the claimed bound, the last term of (1). $\square$

## 2. Normalization in just one variable

Write the real coordinates as $t,u_1,\ldots,u_{b-1}$. Let $x=\phi(t)$ be a real fractional linear transformation, possibly with a pole. Let the remaining coordinates give parameters $v=\psi(u)$, each a rational function of the corresponding one or two real coordinates of bounded degree. In particular use real and imaginary parts of complex fractional linear transformations in bounded charts of real or complex projective lines. Denominators at the positions used must be nonzero.

Let $F(X,v)=\sum_{h=0}^d a_h(v)X^h$, $d\ge1$. Suppose $B\ge2,\ B^{-1}\le\omega\le1$. Count only
$$
 \begin{gathered}
      |x|\le B,\qquad\|a(v)\|_2>0,\\
      |F(x,v)|\le B^{-10d}\|a(v)\|_2.                               \tag{2}
 \end{gathered}
$$
Complex coefficients are allowed. The total degrees in each of the other real parameter groups are at most $d_j\ge1$. Square the last inequality, substitute the rational expressions and clear denominators. Equality gives a real polynomial $P$ of degree at most $2d$ in the first axis and $C_b d_j$ in each axis of every other group, for rational functions of degree at most two. Other fixed degrees only change the constant. Use even powers of denominators to preserve the comparison. If any point counts, $P$ is nonzero.

Indeed, for fixed parameters with $a\ne0$, on any interval $U\subset[-B,B]$ of length $\omega$,
$$
                    \sup_{x\in U}|F(x,v)|>B^{-10d}\|a(v)\|_2 .      \tag{3}
$$
Interpolate at $d+1$ equally spaced nodes. The sum of absolute coefficients of all Lagrange basis polynomials is at most
$$
             (1+B)^d(d/\omega)^d\,2^d/d!\le
                            (2e(1+B)/\omega)^d<B^{10d}.
$$
This precludes equality along the whole axis at these parameters. Include the pole of $\phi$ and preimages of $x=\pm B$ as additional cuts in the first axis at constant cost. For a first-axis interval whose image in $[-B,B]$ has length at least $\omega$, any box containing a hit in (2) meets $Z(P)$. Hold $u$ fixed and use (3) and continuity. Shorter image intervals can be counted by local multiplicity of original abscissas. No condition number bound on $\phi$ or $\psi$ is needed. If the extra cuts are nongeneric apply (1) on the original grid and split each original box meeting the zero set into boundedly many boxes.
