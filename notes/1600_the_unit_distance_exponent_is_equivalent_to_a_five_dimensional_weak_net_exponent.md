# 1600　Erdős 平面单位距离的指数与一个五维凸包弱网指数等价

2026-12-25 UTC · 手册第 2 问 · [曲线族的固定映射](1597_one_fixed_polynomial_map_realizes_the_balanced_incidence_exponent_of_a_plane_curve_family.md#main) · [等量关联与重行代价](1595_balanced_incidences_and_weighted_row_cost_determine_each_others_power_bounds.md#main) · [English proof](#english)

<a id="main"></a>
## 1　一个固定的五维问题

写 $s=x^2+y^2$。取九维向量
$$
                     (1,x,y,x^2,xy,y^2,xs,ys,s^2).
$$
左乘固定的 $5\times9$ 矩阵 $P$ 得到 $\Phi(x,y)$。可用第 1593 篇的显式矩阵，按行排列的第 $j$ 项从 $j=0$ 起取 $e^{26^j}$。

平面任意有限点集上给概率权。任选一个圆心，只取到它距离恰好为一的输入点；再任选其中原质量至少 $1/R$ 的子集。取这些点的五维像的凸包。用同一批五维点刺中所有这样得到的凸包。记最小点数的最坏值为 $F_1(R)$。

写 $U(N)$ 为平面 $N$ 个点最多有多少对单位距离。固定 $1<\alpha<2$，有
$$
                  U(N)=O(N^\alpha)
       \quad\Longleftrightarrow\quad
                  F_1(R)=O\big(R^{1/(2-\alpha)}\big).
$$
可以同时保留对数修正，紧阶和小 $o$ 也可互推。映射不随 $\alpha$ 或输入而变。若 $u,f$ 分别是这两个函数的上极限指数，就有 $f=1/(2-u)$。

## 2　只改半径限制就出现幂次分离

[Sawin 定理 1](https://arxiv.org/pdf/2605.20579#page=1) 给出 $f\ge1/(2-1.014114)$。这里是上极限的下界。采用 [OpenAI 预印本定理 1.1](https://github.com/openai/math/blob/main/preprints/A-power-saving-for-planar-unit-distances-September-23-2026/paper.pdf) 的单位距离幂次节省，得到 $f<3/2$。同一映射一旦允许任意半径，最坏规模至少为 $\Omega(R^{3/2})$，由 [Chan–Zheng 第 6 节](https://arxiv.org/pdf/2612.08300#page=13) 又至多为 $O_\xi(R^{45/29+\xi})$。任意固定种半径仍在小于 $3/2$ 的一侧。

这里得到单位距离极值增长率和一种凸包弱网的双向转换。没有改进单位距离本身的界，也没有给任意五维凸集相同的上界。

<a id="english"></a>
# Unit distances and a five-dimensional weak-net exponent

**Abstract.** One fixed quartic map of the plane into five dimensions converts the exponent problem for planar unit distances into an exponent problem for weak nets. Tests are convex hulls of images of heavy subsets of individual unit circles. The same map works for arbitrary circles, where inversion gives a larger lower bound. We distinguish the unconditional transfer theorem from the bounds obtained by inserting published or preprint estimates for incidences.

## 1. A fixed weak-net problem

For $s=x^2+y^2$ put
$$
            h(x,y)=(1,x,y,x^2,xy,y^2,xs,ys,s^2)^\top,\qquad
            \Phi(x,y)=P h(x,y),
$$
where $P$ is a $5$ by $9$ matrix. For definiteness use entries $\exp(26^j)$ for $j=0,\ldots,44$ in row-major order. Here $\exp(26^j)=e^{26^j}$. This explicit choice is for existence, with no numerical conditioning claim. Almost every real $5$ by $9$ matrix works as well.

For each finitely supported probability measure on the real plane take the following tests. Choose a unit circle with arbitrary center and a subset of the support on that circle of mass at least $1/R$. Form the convex hull of the images of the subset under $\Phi$. Write $F_1(R)$ for the worst minimum number of points of $\mathbb R^5$ piercing all the tests. The centers need not belong to the input. Let $F_{\rm all}$ use all positive radii.

Let $U(N)$ be the largest number of unordered pairs at distance one in a planar $N$-point set.

**Theorem 1.** For $1<\alpha<2$, $\beta\in\mathbb R$, put $p=1/(2-\alpha)$. Then
$$
     U(N)=O\big(N^\alpha\log^\beta(2N)\big)
      \quad\Longleftrightarrow\quad
     F_1(R)=O\big(R^p\log^{p\beta}(2R)\big).                       \tag{1}
$$
One may replace both symbols by $\Theta$, or both by $o$. In particular, with
$$
       u=\limsup_{N\to\infty}\frac{\log U(N)}{\log N},\qquad
       f=\limsup_{R\to\infty}\frac{\log F_1(R)}{\log R},
$$
one has
$$
                              f=\frac{1}{2-u}.                     \tag{2}
$$

**Proof.** If $I_1(N)$ is the maximum incidence count for at most $N$ points and at most $N$ distinct unit circles, then
$$
                           2U(N)\le I_1(N)\le2U(2N).               \tag{3}
$$
For the first inequality use the same set as points and as centers. For the second take their union, counting either orientation at most once. Thus the three types of estimates on the left of (1) are equivalent to those for $I_1$.

For completeness, the square of each circle equation $s+a x+b y+c$ is a linear functional on $h$. Its zeros give the points of that circle. The four multiples of the equation by $1,x,y,s$ are independent polynomials in the same space of dimension nine. Their vanishing on the circle bounds the evaluation rank there by five. Hence the row images under $h$ have affine dimension at most four. The projection of [Note 1593, Proposition 3](1593_generic_projection_preserves_transversal_numbers_of_sets_in_flats_up_to_a_sharp_factor.md#english) has $k=4$, $d=5$, $L=4(5+1)+1=25$ and thus base $26$ in the exponents. All finite incidence tables with unit circles admit real algebraic representatives by transfer for real closed fields. The same is true for arbitrary circles: include positive radius variables and impose distinctness of the circles.

The comparison of [Note 1597, Theorem 1 and Section 4](1597_one_fixed_polynomial_map_realizes_the_balanced_incidence_exponent_of_a_plane_curve_family.md#english) now applies with this same $P$ to both families. In conjunction with (3) it proves (1). Taking the infima of the upper exponents gives (2), since $1\le u<2$. For example $u\le3/2$ already follows by counting common neighbors of pairs of circles. Also $F_1(R)\gg R$ by singleton tests on a generic input of $\lfloor R\rfloor$ points with distinct images. $\square$

## 2. Consequences for the two types of radius

[Sawin, Theorem 1](https://arxiv.org/pdf/2605.20579#page=1) constructs arbitrarily large inputs with $\Omega(N^{1.014114})$ unit distances. Counting ordered or unordered pairs makes only a factor of two difference. Thus
$$
                   f\ge \frac1{2-1.014114}>1.014316 .
$$
In fact (1) for little $o$ gives a lower bound by a positive constant times $R^{1/(2-1.014114)}$ along an unbounded sequence. The statement about this sequence alone does not yield that bound at all large $R$.

Using the fixed power saving stated in [OpenAI, A power saving for planar unit distances, Theorem 1.1](https://github.com/openai/math/blob/main/preprints/A-power-saving-for-planar-unit-distances-September-23-2026/paper.pdf), choose $\delta>0$ with $1<4/3-\delta<4/3$ and $U(N)=O(N^{4/3-\delta})$. Equation (1) gives
$$
                  F_1(R)=O(R^{1/(2/3+\delta)}) .
$$
For any one prescribed positive radius the corresponding incidence function is identical by scaling. For this same matrix $P$ the cost bound holds uniformly in the radius: the upper proof uses only the incidence estimate and the one-row cost, which are uniform. Thus even $k$ prescribed radii, allowed to depend on the input, cost at most $O(kR^{1/(2/3+\delta)})$ by a union of piercing sets. This application uses the stated preprint theorem. The equivalence itself does not require that estimate.

For arbitrary circles one has, for every fixed $\xi>0$,
$$
                   \Omega(R^{3/2})\ \le F_{\rm all}(R)
                              \le O_\xi(R^{45/29+\xi}).             \tag{4}
$$
To see the lower bound, start with any tight point-line example and invert about a point outside all its points and lines. Distinct lines become distinct circles, preserving incidences. The balanced circle incidence number is therefore $\Omega(N^{4/3})$ at all large $N$. To infer the lower bound in (4) without a matching circle upper bound, restrict to circles through one fixed inversion center and points other than that center. Their balanced incidence number is exactly that of lines avoiding the center, of order $N^{4/3}$ by [Szemerédi–Trotter](https://arxiv.org/pdf/2612.39750#page=1). This subclass has real algebraic representatives when the center is the origin. Apply Note 1597 to that subclass, using the same $P$.

For the upper bound, [Chan and Zheng, Section 6](https://arxiv.org/pdf/2612.08300#page=13) give a balanced incidence bound $O_\eta(N^{61/45+\eta})$ for all circles for every $\eta>0$. Since $(2-61/45)^{-1}=45/29$, Note 1597 with a sufficiently small $\eta$ yields the second inequality in (4).

In particular the cited unit-distance power saving separates a bounded number of radii from arbitrary radii by a fixed power for this single polynomial map. To have cost $\Omega(R^{3/2})$ using only $k$ radii one needs $k=\Omega(R^{3/2-1/(2/3+\delta)})$. These comparisons concern the family of hulls on individual circles. They give no improvement of the unit-distance estimates used as inputs, and no upper bound of order (4) for unrestricted five-dimensional convex sets.
