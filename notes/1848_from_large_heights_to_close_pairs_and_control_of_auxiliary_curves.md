# 1848　把大高度转成同线点对的接近总量，兼控辅助曲线的系数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [高度规范](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places) · [权重](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) · [各处坐标](1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md#main) · [有限核验](../experiments/handbook_20261223/local_incidence_and_frame_lifts.py) · [English proof](#english)

<a id="main"></a>

## 1　同一数域上的各处标架

取 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的图和概率。假定全部指定旗在某个数域 $K$ 上精确关联，每侧标号互异。数域可以随输入更换。按 [1324 第 3 节](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places) 取绝对值、范数和局部权
$w_v=[K_v:\mathbb Q_{v_0}]/[K:\mathbb Q]$，$v_0$ 为下方的有理位。每个有理位上方的权和为一。以 $h_0$ 记通常的绝对对数射影高度，向量在无穷处用欧氏范数。按 [1847](1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md#main) 取各处标架 $M_v$。几乎所有处可取恒等，因为各侧所有非零子式在有限多处之外均为单位，约化不改变精确线上的标号集。

定义
$$
 h(P)=\sum_v w_v\left(\log\|M_vP\|_v-\tfrac13\log|\det M_v|_v\right)
$$
及其对偶 $h(l)$，后者用逆转置。允许这些值为负。距离 $d_v$ 一律在各处变换后计算。对不同的 $P,Q$，若连线为 $l$，则
$$
      \sum_v w_v\int_0^\infty {\bf1}_{d_v(P,Q)\le e^{-t}}\,dt
                    =h(P)+h(Q)-h(l).                              \tag{1}
$$
这由 $(MP)\times(MQ)=(\det M)M^{-\top}(P\times Q)$ 和乘积公式即得。交点有对偶式。

取充分小的固定 $\zeta>0$。各侧取高度从大到小累计边缘质量首次达到 $\zeta$ 的高度值，令 $H$ 为这两数与一的最大值。以下固定这样的截断。由两侧各至多 $\zeta$ 的质量超过 $H$，有至少 $1-2\zeta$ 旗质量的两端高度均至多 $H$。

## 2　回到共同标架

可选高度不超过 $H$ 的四个点，无三点共线。事实上任一精确线上只有 $o(1)$ 点质量，逐个避开已选点的连线即可。以它们作共同射影标架，令四点为 $e_1,e_2,e_3,e_1+e_2+e_3$，把坐标变化吸收到 $M_v$ 中。由乘积公式，$h$ 不变。记 $M_v$ 的算子范数与 $|\det M_v|_v^{1/3}$ 之比为 $B_v$，逆矩阵的相应比为 $B'_v$。有
$$
       B_v,B'_v\ge1,\qquad
          \sum_v w_v\log (B_v B'_v)\le C H,\qquad
                     |h-h_0|\le C H .                             \tag{2}
$$
最后一式对所有点和线成立。确实令 $a_i$ 为各列范数的对数减去行列式模对数的三分之一，$a_4$ 对列和同样定义。令 $D=a_1+a_2+a_3\ge0$。以列和替任一列不改行列式，故 $a_i\le D+a_4$。从而 $\log B_v\le D+a_4+O({\bf1}_{v\mid\infty})$。又 $B'_v\le B_v^2$，用奇异值或初等因子即可。求和得 (2)。亦可把点线对调后用四条线定标架。

特别，对高度至多 $2H$ 的任意不同两点，(1) 左端均为 $O(H)$，这里连线可不在图中。对偶亦然。

## 3　有正质量的同线点对

若 $H>1$，必要时对偶，设 $\mu\{h(P)\ge H\}\ge\zeta$。有
$$
            \mu\{h(P)>2H\}\le\zeta^2+o(1).
$$
确实每个这样的点至多有一条高度至多 $H$ 的邻线，由 (1) 的对偶式即知。单条邻旗的条件概率为 $m^{-1+o(1)}$。对高点与高线用 [1846 式 (2)](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 即得。再用同一矩形估计，点集 $P_0=\{H\le h(P)\le 2H\}$ 与线集 $L_0=\{h(l)\le H\}$ 间至少有 $\zeta/2$ 的旗质量。因而
$$
 \sum_{l\in L_0}\ \sum_{\substack{P,Q\in P_0\\P\ne Q}}
                \frac{\lambda(P,l)\lambda(Q,l)}{\nu_l}
                             \ \ge\ \zeta^2/5 .                     \tag{3}
$$
这里用 Cauchy，减掉对角项只费 $m^{-1+o(1)}$。每个有贡献的有序对在 (1) 中的接近总量至少为 $H$，所以按 (3) 加权，接近总量至少为 $\zeta^2 H/5$。此步取意于 [Tidor 网站所载结构稿，第 10、12 节](https://hexagonmath.org/2612.06239v1) 的同线点对。这里保留全部赋值及全部同线对，权由原图给出。以后丢掉边缘质量 $o(1)$ 的顶点或总质量 $o(1)$ 的旗，由 (2) 只损失 $o(H)$。

<a id="curve"></a>

## 4　不可约曲线的系数

在 (2) 的共同标架中，若几何不可约的 $d$ 次曲线含有超过 $2d^2$ 个不同的 $K$ 点，每个 $h\le2H$，则其定义式 $F$ 可用 $K$ 系数并满足
$$
                            h_0(F)\le C d H .                       \tag{4}
$$
这里指系数向量的高度。线侧同样适用。证明的要点是用全部 $d$ 次倍式求平均。

记 $V_k$ 为三元 $k$ 次齐次式空间，$b_k=\binom{k+2}2$。由 Bézout，$d$ 次消失空间是一维，故在 $K$ 上有生成元。$2d$ 次消失空间恰为 $F V_d$。用标准单项式基。在所给点的 $2d$ 次求值行中取 $b_{2d}-b_d$ 个独立行。它们外积的射影高度为 $O(d^3H)$，由 (2) 和每行的 $O(dH)$ 高度界得到。核的 Plücker 向量由互补子式给出，故有相同高度。

核也可用 $F$ 乘每个 $d$ 次单项式作列基。有限处将 $F$ 归一后，约化乘法单射，故该外积范数恰为 $\|F\|_v^{b_d}$。无穷处每个奇异值都至少 $e^{-Cd}\|F\|_v$。这里给出初等验证。令 $J(G)$ 为多项式模的对数在单位环面上的平均。一元因子给出
$\int \log |e^{it}-a|\,dt/(2\pi)=\log\max(1,|a|)$，可在单位圆内外展开对数再取边界极限。按根展开系数，再逐变量应用，有
$$
               |J(G)-\log\|G\|_2|\le C k
$$
对三元 $k$ 次式成立。上界用系数和，下界逐次固定目标单项式的一维系数，每次至多损失 $k\log 2$。对数可积也从该一维公式和逐层的非零系数下界得出。因 $J(FG)=J(F)+J(G)$，故 $\|FG\|_2\ge e^{-Cd}\|F\|_2\|G\|_2$。于是核的高度至少为 $b_d(h_0(F)-Cd)$。比较两个界得 (4)。$\square$

在当地标架写点曲线为 $F_v=F\circ M_v^{-1}$，对偶曲线相应换图。对任一 $h(Q)\le2H$ 且 $F(Q)\ne0$ 的点，
$$
    \sum_v w_v\log^+
      \frac{\|F_v\|_v\,\|M_vQ\|_v^d}{|F_v(M_vQ)|_v}
                             \le C dH.                             \tag{5}
$$
变换用 (2)，有限处的系数模至多乘矩阵范数的 $d$ 次幂，无穷处再乘 $e^{Cd}$。分母用乘积公式，取正部在无穷处至多另费 $O(d)$。因此 (5) 不随数域次数变动。

---

<a id="english"></a>

# From large heights to close pairs on a line and a height bound for auxiliary curves

## 1. One field and local frames

Take the graph and law of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english). Assume an injective realization of each side over a number field $K$ with all specified flags exact. The field may vary. Use the absolute values, norms and local weights $w_v=[K_v:\mathbb Q_{v_0}]/[K:\mathbb Q]$ of [Note 1324, Section 3](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places), where $v_0$ denotes the rational place below $v$. The weights over each rational place sum to one. Write $h_0$ for the ordinary absolute logarithmic projective height with Euclidean norms at infinity. Choose $M_v$ as in [Note 1847](1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md#english), using the identity almost everywhere. Indeed the nonzero minors are units outside finitely many places, so reduction there preserves the collinear sets.

Put
$$
 h(P)=\sum_v w_v\left(\log\|M_vP\|_v-\tfrac13\log|\det M_v|_v\right)
$$
and define $h(l)$ dually by inverse transposes. These heights may be negative. Compute distances $d_v$ after the local changes. For distinct points $P,Q$ with join $l$,
$$
      \sum_v w_v\int_0^\infty {\bf1}_{d_v(P,Q)\le e^{-t}}\,dt
                    =h(P)+h(Q)-h(l).                              \tag{1}
$$
This follows from $(MP)\times(MQ)=(\det M)M^{-\top}(P\times Q)$ and the product formula. There is a dual identity for intersections.

Choose a sufficiently small fixed $\zeta>0$. On each side sort by decreasing height and take the value where cumulative marginal mass first reaches $\zeta$. Let $H$ be the maximum of these two values and one. At least $1-2\zeta$ of the flag mass has both heights at most $H$.

## 2. A common global frame

Pick four points of height at most $H$ with no three collinear. Every exact line has point mass $o(1)$, so one can avoid the joins of the previously chosen points. Take them to $e_1,e_2,e_3,e_1+e_2+e_3$ in a common projective frame, absorbing the change in $M_v$. The product formula leaves $h$ unchanged. Write $B_v$ for the operator norm of $M_v$ divided by $|\det M_v|_v^{1/3}$ and $B'_v$ for the corresponding ratio for the inverse. Then
$$
       B_v,B'_v\ge1,\qquad
          \sum_v w_v\log (B_v B'_v)\le C H,\qquad
                    |h-h_0|\le C H .                              \tag{2}
$$
The last bound holds for all points and lines. Indeed let $a_i$ be the logarithms of the column norms less a third of the log absolute determinant, with $a_4$ defined in the same way for their sum. Set $D=a_1+a_2+a_3\ge0$. Replacing any column by the sum preserves the determinant, so $a_i\le D+a_4$. Thus $\log B_v\le D+a_4+O({\bf1}_{v\mid\infty})$. Also $B'_v\le B_v^2$ by singular values or elementary divisors. Summing gives (2). One can interchange the two sides and use a frame of four lines.

In particular the left side of (1) is $O(H)$ for any two different points of height at most $2H$, even when their join is absent from the graph. The same holds dually.

## 3. Positive mass of pairs

For $H>1$ use duality if necessary to have $\mu\{h(P)\ge H\}\ge\zeta$. Then
$$
                     \mu\{h(P)>2H\}\le\zeta^2+o(1).
$$
Each such point has at most one neighboring line of height at most $H$ by the dual of (1). Each individual conditional flag mass is $m^{-1+o(1)}$. Now use [Note 1846, (2)](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english) on the high points and lines. Another application shows that $P_0=\{H\le h(P)\le 2H\}$ and $L_0=\{h(l)\le H\}$ have at least $\zeta/2$ flag mass between them. Thus
$$
 \sum_{l\in L_0}\ \sum_{\substack{P,Q\in P_0\\P\ne Q}}
                \frac{\lambda(P,l)\lambda(Q,l)}{\nu_l}
                             \ \ge\ \zeta^2/5 .                     \tag{3}
$$
Use Cauchy and discard diagonal mass at most $m^{-1+o(1)}$. Each contributing ordered pair has left side of (1) at least $H$, giving a weighted sum at least $\zeta^2H/5$. This uses the shared-line idea of [the structural manuscript hosted by Tidor, Sections 10 and 12](https://hexagonmath.org/2612.06239v1). Here we keep all places and all such pairs, with the original flag weights. Subsequent omissions of vertices of marginal mass $o(1)$ or flags of mass $o(1)$ cost only $o(H)$ by (2).

## 4. Coefficients of irreducible curves

In the frame of (2), suppose a geometrically irreducible curve of degree $d$ contains more than $2d^2$ distinct $K$-points of height $h\le2H$. Its equation $F$ can be taken over $K$ with coefficient height
$$
                            h_0(F)\le C d H .                       \tag{4}
$$
The same holds for dual curves. The point is to average over all its multiples by forms of degree $d$.

Write $V_k$ for the space of ternary forms of degree $k$ and $b_k=\binom{k+2}2$. By Bézout the degree $d$ vanishing space is one dimensional, hence has a generator over $K$. In degree $2d$ the kernel is exactly $F V_d$. In the monomial basis take $b_{2d}-b_d$ independent evaluation rows at the given points. The projective height of their exterior product is $O(d^3H)$ since each row has height $O(dH)$ by (2). The Plücker coordinates of the kernel are complementary minors, giving the same height.

The kernel has another basis consisting of $F$ times the degree $d$ monomials. At finite places multiplication by normalized $F$ is injective after reduction, so the exterior norm is exactly $\|F\|_v^{b_d}$. At infinity every singular value is at least $e^{-Cd}\|F\|_v$. To see this write $J(G)$ for the average of the log absolute value on the unit torus. The one-variable identity
$\int\log|e^{it}-a|\,dt/(2\pi)=\log\max(1,|a|)$ follows by expanding the logarithm inside and outside the circle and taking boundary limits. Expanding coefficients by roots and applying the estimate one variable at a time gives
$$
                      |J(G)-\log\|G\|_2|\le C k
$$
for ternary forms of degree $k\ge1$. The upper bound uses the sum of the absolute coefficients. For the lower bound fix the successive exponents of a largest monomial, losing at most $k\log2$ each time. Log integrability follows likewise from the one-variable formula and the successive nonzero coefficient bounds. Since $J(FG)=J(F)+J(G)$ this gives $\|FG\|_2\ge e^{-Cd}\|F\|_2\|G\|_2$ for $G$ of degree $d$. Thus the kernel has height at least $b_d(h_0(F)-Cd)$. Comparing proves (4). $\square$

Write $F_v=F\circ M_v^{-1}$ in the local frame and change dual curves accordingly. For any $Q$ with $h(Q)\le2H$ and $F(Q)\ne0$,
$$
    \sum_v w_v\log^+
      \frac{\|F_v\|_v\,\|M_vQ\|_v^d}{|F_v(M_vQ)|_v}
                             \le C dH.                             \tag{5}
$$
Use (2) for the changes. Coefficient norms at finite places grow by at most the $d$-th power of the matrix norm, with an extra $e^{Cd}$ at infinity. Use the product formula for the denominator. Taking the positive part costs at most an additional $O(d)$ at infinity. All bounds are independent of the field degree.
