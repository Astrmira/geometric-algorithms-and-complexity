# 284　平面弱网下界需要多少坐标位

2026-12-17 · [English proof](#english) · [构造](272_two_quadratic_coordinates_for_planar_weak_nets.md) · [体积比上界](283_volume_ratios_and_weak_nets_in_fixed_dimension.md) · [长短弦](273_rational_grid_curves_and_cubic_direction_counts.md#blocks)

后续[四指标构造与位数](294_optimal_grid_growth_and_bits_for_four_indices.md#precision)把定理 1 的下界及定理 2 的匹配区间从 $G(R)$ 扩展到 $G_4(R)=(\log R)^4/(\log\log R)^3$。

<a id="main"></a>

## 1　两参数界

设
$$
      G(R)=\frac{(\log R)^3}{(\log\log R)^2},\qquad
      F(R,b)=\max_{P\subseteq[-2^b,2^b]^2\cap\mathbb Z^2} f(P,R).
$$
这里取非空有限集和均匀权重。$f(P,R)$ 为全部凸集的最小弱 $1/R$ 网大小。

**定理 1。** 有绝对常数 $C$，对充分大的 $R$ 及整数 $b\ge C\log R$，
$$
             \boxed{\ \Omega\big(R\min(b,G(R))\big)
                       \le F(R,b)\le O(Rb^2).\ }                     \tag{1}
$$
下界可取一般位置整点。上界见[第 283 篇](283_volume_ratios_and_weak_nets_in_fixed_dimension.md#main)，也可用[无精度限制的上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)与它取小。特别地，达到第 272 篇下界，位数 $O(G(R))$ 足够，而一般必须有 $\Omega(\sqrt{G(R)})$ 位。

再考虑一个受限模型。给每个样本固定一个整数层号。取任意多条长度同为偶数 $q$ 的标号列，沿每列层号逐步加一，列上两坐标分别是参数 $0,\ldots,q-1$ 的次数至多 $d$ 的有理函数，分子分母各自受此限制，在整个实参数区间无极点。不同列可用完全不同的函数。取每列每个半数子集的像凸包作查询，要求 $2|P|/q\le R$。

**定理 2。** 该模型有大小 $O(d R b)$ 的横截集。故对每个固定 $d\ge2$，在
$$
                   C\log R\le b\le G(R)
$$
内，这个模型的最坏横截数为 $\Theta_d(R b)$。下界仅需二次多项式，采用第 272 篇的整数缩放像，不对像样本另作一般位置扰动。这里的位数线性上界还适用于每个坐标的分子绝对值、正分母都不超过 $2^b$ 的有理样本。

<a id="separation"></a>

## 2　有限精度下保留所有空交

**引理 3。** 固定维数 $m$。若一批输入点的每个有理坐标分子绝对值和正分母均不超过 $2^B$，则将每点移动至多 $2^{-C_m(B+1)}$ 后，任意一批原来没有公共点的标号子集凸包仍然没有公共点。

**证明。** 若有空集则直接成立。由 Helly 定理只需看至多 $m+1$ 个非空凸包。若它们扰动后相交，对交点在每个扰动凸包中各取至多 $m+1$ 个标号作表示。回到原坐标，这些小凸包分别有点到同一个点的无穷范数距离不超过移动量。

对固定的这些小凸包，以公共近似点、各组非负且和为一的系数及最大误差为变量，求最小最大误差。这是规模仅依赖 $m$ 的线性规划。可把误差限制为 $[0,2^{B+1}]$ 并把公共近似点限制在原坐标盒内，后者由逐坐标截断即可。因原交为空，最优顶点的误差严格为正。由清分母及 Cramer 公式，它至少为 $2^{-O_m(B+1)}$。令 $C_m$ 充分大即矛盾。此界对每次选择统一，无须计入凸包数目。$\square$

在这样的扰动下，原来针对指定凸包族的横截下界保持。把扰动后每个刺点命中的这些凸包同时换回一个原公共点即可。

<a id="bits"></a>

## 3　第 272 篇构造的各次选择

沿用该篇的参数
$$
 L=1+\lfloor\log_2 h\rfloor,\quad q_h=2h^3L,\quad M=4h q_h,\quad
 N=q_h M^{4h},\quad R_h=2M^{4h},\quad J=h+5 .
$$
以下写 $q=q_h$，$B_1=h^2\log_2(2h)$，$B_2=h B_1=\Theta(q)$。证明同一个盒子的坐标经统一缩放后用 $O(B_2)$ 位即可。参数均可取成二进有理数。常数按下列顺序选择。

**第一步，控制 $i,j$ 两轮。** 取
$$
      \eta=2^{-\lceil C_1\log_2 h\rceil},\quad
      a_j=\eta^{-Jj},\qquad A_i=\eta^{Jh+5+i}.
$$
这些数和倒数的对数绝对值均为 $O(B_1)$。在[第 272 篇式 (4)](272_two_quadratic_coordinates_for_planar_weak_nets.md)下，固定 $k,j$ 后，以最大的两个 $i$ 插值，其余 $T_u$ 至多 $O(q^2h^2\eta)$。其中斜率插值系数至多 $O(h)$，步长比至多 $h$。固定 $k$ 后用最小的两个 $j$ 插值，其余 $T_u$ 至多
$$
          O(q^2h)\,\frac{A_1}{A_h}\,\frac{a_{j_2}}{a_j}
                 \le O(q^2h)\eta^{J-h+1}.
$$
两者在 $C_1$ 充分大时均小于 $1/4$。

**第二步，一般线性投影。** 在线性阶段，$S_0,W_0$ 给出的速度、斜率及 $\Delta_u/\gamma_k$ 在目标区间内部留有至少 $2^{-O(B_1)}$ 的余量。确实，速度为 $t+A_i$，斜率与 $a_j+i$ 的差至多 $(a_j+i)A_i$，归一化行列式为 $1-i^2/a_j^2$。所需线性不等式在清去正分母并除去 $\gamma_k$ 后，系数至多 $2^{O(B_1)}$。因此在系数半径 $2^{-C_2 B_1}$ 的盒中仍有余量，$C_2$ 足够大。

在盒中选 $S,W$，要求样本第一坐标互异、不同方向的斜率互异、同向不同原线的像不重合，以及任何三条方向互异而原来不共点的线投影后不共点。这些要求只排除 $2^{O(h\log h)}$ 个非零的常数次多项式的零集。前三项直接用行列式，最后一项取三条像直线的齐次系数行列式。它不恒为零由[第 265 篇的投影引理](265_projecting_flat_queries_and_quadratic_moments.md#transfer)及第 272 篇的三线论证给出。线数至多 $h^3 L N$。

每个系数独立取同样多个二进网格值，数目多于这些多项式次数之和。由一元根数界逐变量归纳，乘积不可能在整个网格上消失。因此可用共同分母 $2^{O(B_1)}$，所得线性像坐标的位数为 $O(B_1)$。不同方向的最小斜率差至少为 $2^{-O(B_1)}$。

**第三步，控制 $k$ 轮。** 取 $\theta=2^{-\lceil C_3 B_1\rceil}$、$\gamma_k=\theta^k$。保留上步斜率差的一半即可使插值系数至多 $2^{O(B_1)}$。除去 $\gamma_k$ 后，所有正量 $E_u=\Delta_u/s_u$ 的比至多 $2^{O(B_1)}$。故被舍去的 $k$ 的 $T_u$ 至多 $2^{O(B_1)}\theta$，取足够大 $C_3$ 即小于 $1/4$。所有 $\gamma_k$ 用 $O(B_2)$ 位。

**第四步，弯曲和缩放。** 取 $\rho=2^{-\lceil C_4 B_2\rceil}$。盒内 $Q_1,Q_2$ 及各方向导数绝对值均至多 $2^{O(B_1)}$，估计时只用 $\gamma_k\le1$。行列式在各方向上除去 $\gamma_k$ 后，同样仅需 $2^{O(B_1)}$ 的变化系数。这保证速度、斜率、行列式条件和最小斜率差的一半在整个盒中保持。又由引理 3，线性像中所有空的凸包交仍为空，特别是同方向二重交与所需的三重交。因此[第 272 篇的标记和计数](272_two_quadratic_coordinates_for_planar_weak_nets.md)全部适用。

最后，所有系数、样本及其和积都是二进有理数。乘积深度有界，求和时只需最大的二次幂分母。统一缩放后坐标是 $O(B_2)$ 位整数，单盒横截数至少为 $N/4096$。这些点的层号就是第零坐标的原标号。

<a id="range"></a>

## 4　两个参数同时取值

给定 $R,b$，取满足 $R_h\le R$ 且 $q_h\le c b$ 的最大 $h$，$c>0$ 足够小。由 $\log R_h\asymp h\log h$、$q_h\asymp h^3\log h$ 以及相邻 $q_h$ 比有界，
$$
                        q_h=\Theta\big(\min(b,G(R))\big).
$$
取 $\lfloor R/R_h\rfloor$ 份相互分离的平移拷贝。每个查询仍重，点数 $\Theta(R q_h)$，横截数 $\Omega(R q_h)$，坐标用 $O(q_h+\log R)$ 位。层号可在每份中原样沿用。

若要一般位置，用引理 3 在每个坐标的一个足够小区间内选二进有理数。排除三点共线与两点重合只需避开多项式个常数次非零多项式的零集，这里“多项式个”按总点数计。和第二步一样，仍只需 $O(q_h+\log R)$ 位，再统一缩放成整点。先选小 $c$，再取大 $C$ 保证 $b\ge C\log R$，总位数就符合 (1)。这证明定理 1，也给出定理 2 所需的未扰动下界。

<a id="curves"></a>

## 5　从实际弦高直接限制平移尺度

**定理 2 的上界证明。** 写 $n=|P|$，$K=2^{16}d$，$\ell=q/K$。若 $\ell<2^{42}$，取全部输入即可。否则令 $m=\lfloor\ell/2^{40}\rfloor$。在层号模 $m$ 的剩余类中，取标号数最少的一类作锚点表。它有至多 $n/m=O(Rd)$ 个标号。每列任意连续 $m$ 项必含一个锚点。

对每个锚点取其本身和向上、向下的全部二进位移，绝对值从 $2^{-C'b}$ 到 $2^{C'b}$，$C'$ 为绝对常数。验证不需要任何函数系数的位数界。

任取一列中的半数子集。按[第 273 篇引理 3 和第 4 节](273_rational_grid_curves_and_cubic_direction_counts.md#blocks)的等长分块，在一段中有三个依次所选的标号，两段参数差都至少 $\ell/10$。在中间标号之后不超过 $m$ 步取锚点。常横坐标或直线情形，锚点在两端所选点的连线上。其余情形用两端所选点的长弦、中间和右端所选点的短弦。长短弦在锚点横坐标上的两截点都属于所选子集的凸包。由该篇式 (5)，相对锚点的有向纵距同号，长弦的绝对纵距至少为短弦的 $2^8$ 倍。短弦为零时可直接取锚点。

长弦的非零纵距由三个样本点的有理坐标通过固定次数四则运算得到。例如取长弦端点 $A,C$、锚点 $P_0$，其值为
$$
             \frac{\det(C-A,P_0-A)}{x_C-x_A}
$$
或相反数，因此绝对值在 $[2^{-O(b)},2^{O(b)}]$ 内。两条弦之间必有一次预定的带符号二进位移。每个锚点只需 $O(b)$ 个点，定理 2 得证。$\square$

**界限的区别。** 这里省下一因子 $b$ 用到了预先给定的层号和每列的有界次数参数化。一般凸集没有这些附加条件，(1) 在位数上仍有间隙。
<a id="english"></a>

## Coordinate cost of the planar lower bound

Put $G(R)=(\log R)^3/(\log\log R)^2$ and let $F(R,b)$ be the largest minimum weak $1/R$-net size for all convex sets on a nonempty subset of the integer square $[-2^b,2^b]^2$ with uniform weights.

**Theorem 1.** For sufficiently large $R$ and integers $b\ge C\log R$ with an absolute $C$,
$$
                \Omega(R\min(b,G(R)))\le F(R,b)\le O(R b^2).
$$
The lower bound allows general position. The upper bound is [Note 283](283_volume_ratios_and_weak_nets_in_fixed_dimension.md#english), also subject to the [unrestricted bound](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#english). The scale of [Note 272](272_two_quadratic_coordinates_for_planar_weak_nets.md#english) is thus attainable with $O(G(R))$ bits and requires at least $\Omega(\sqrt{G(R)})$ bits in general.

Consider also a model in which each label has an integer layer. Take any collection of lists of a common even length $q$ along which layers increase by one. Both coordinates along each list are rational functions of $0,\ldots,q-1$ of numerator and denominator degrees at most $d\ge1$, without poles on the real parameter interval. Lists may use different functions. Use the hulls of all half-sublists as queries and require $2|P|/q\le R$.

**Theorem 2.** These queries have a transversal of size $O(d R b)$, also for rational coordinates with absolute numerator and positive denominator at most $2^b$. For each fixed $d\ge2$ the worst-case order is $\Theta_d(R b)$ throughout $C\log R\le b\le G(R)$. The lower bound uses only quadratic polynomials and the integer-scaled image before general-position perturbation.

### Preserving all empty intersections

**Lemma 3.** In fixed dimension $m$, given rational input coordinates with absolute numerator and positive denominator at most $2^B$, moving every point by at most $2^{-C_m(B+1)}$ preserves every empty intersection among hulls of labeled subsets.

Ignore the immediate case of empty sets. By Helly it suffices to consider at most $m+1$ nonempty hulls. If they intersect after perturbation, choose a common point and for each perturbed hull at most $m+1$ labels representing it. In the original configuration the hulls of the chosen lists come within the movement bound of this common point in maximum norm.

Minimize the maximum error using the approximate common point, the nonnegative coefficients of sum one in each group and the error as variables. This is a linear program of size depending only on $m$. Restrict the point to the original coordinate box by clipping, and the error to $[0,2^{B+1}]$. The optimum at a vertex is positive since the original intersection is empty. Clearing denominators and using Cramer's rule bounds it below by $2^{-O_m(B+1)}$. Taking $C_m$ large gives a contradiction, uniformly over all choices. $\square$

The piercing lower bound on any prescribed family of these hulls persists, by replacing each new piercing point with an original common point of the hulls it hits.

### Choosing the parameters of Note 272

We retain the notation and construction of [Note 272](272_two_quadratic_coordinates_for_planar_weak_nets.md#english), with
$$
 L=1+\lfloor\log_2 h\rfloor,\quad q=q_h=2h^3L,\quad M=4hq,\quad
 N=qM^{4h},\quad R_h=2M^{4h},\quad J=h+5.
$$
Write $B_1=h^2\log_2(2h)$ and $B_2=hB_1=\Theta(q)$. We show that $O(B_2)$ bits suffice after a common scaling. Choose all parameters dyadic, with the constants fixed in the following order.

**The $i,j$ rounds.** Take
$$
     \eta=2^{-\lceil C_1\log_2 h\rceil},\qquad
                 a_j=\eta^{-Jj},\quad A_i=\eta^{Jh+5+i}.
$$
The absolute logarithms are $O(B_1)$. Under the derivative bounds of Note 272, for fixed $k,j$ interpolation at the two largest $i$ values gives $T_u=O(q^2h^2\eta)$ on the discarded directions, since interpolation coefficients are $O(h)$ and the step ratio is at most $h$. For fixed $k$ interpolation at the smallest two $j$ values gives on the discarded directions
$$
            T_u\le O(q^2h)\frac{A_1}{A_h}\frac{a_{j_2}}{a_j}
                       \le O(q^2h)\eta^{J-h+1}.
$$
Both are below $1/4$ for large enough $C_1$.

**Generic linear projection.** At $S_0,W_0$ and zero bending the speed, slope and determinant divided by $\gamma_k$ satisfy the required inequalities with slack at least $2^{-O(B_1)}$. Indeed the speed is $t+A_i$, the slope error is at most $(a_j+i)A_i$ and the normalized determinant is $1-i^2/a_j^2$. After clearing the positive denominator and removing $\gamma_k$, the relevant linear inequalities have coefficients bounded by $2^{O(B_1)}$. Thus a coefficient box of radius $2^{-C_2 B_1}$ retains slack for large enough $C_2$.

Inside this box choose $S,W$ making first coordinates distinct on the grid, making slopes distinct for distinct directions, keeping different parallel source lines separate and preventing any nonconcurrent triple of lines of distinct directions from becoming concurrent. These conditions avoid the zeros of at most $2^{O(h\log h)}$ nonzero polynomials of constant degree. Use determinants for the first three and the determinant of homogeneous image line coefficients for the last. Nonvanishing as a polynomial follows from the [projection lemma of Note 265](265_projecting_flat_queries_and_quadratic_moments.md#transfer) and the three-line argument of Note 272. There are at most $h^3 L N$ lines.

For each coefficient choose a dyadic grid with more values than the sum of these degrees. By the univariate root bound successively in each variable their product cannot vanish throughout the grid. A common denominator $2^{O(B_1)}$ suffices. The linear images have $O(B_1)$ bits and distinct slopes differ by at least $2^{-O(B_1)}$.

**The $k$ round.** Take $\theta=2^{-\lceil C_3 B_1\rceil}$ and $\gamma_k=\theta^k$. Retaining half the slope separation bounds interpolation coefficients by $2^{O(B_1)}$. Ratios of the positive quantities $E_u/\gamma_k$ are bounded by $2^{O(B_1)}$, where $E_u=\Delta_u/s_u$. Thus discarded directions in this round have $T_u\le 2^{O(B_1)}\theta<1/4$ for sufficiently large $C_3$. All $\gamma_k$ use $O(B_2)$ bits.

**Bending and scaling.** Use $\rho=2^{-\lceil C_4 B_2\rceil}$. On the entire box the quadratics and their directional derivatives have size at most $2^{O(B_1)}$, using only $\gamma_k\le1$. After dividing the directional determinant by $\gamma_k$ its variation coefficient has the same bound. This preserves the derivative conditions and half the slope separation uniformly. Lemma 3 preserves all required empty intersections of the linear-image hulls, including disjoint parallel pairs and empty triple intersections. Hence the marking and counting proof of Note 272 applies.

All coefficients and coordinates are dyadic. Products have bounded depth and addition requires only the largest power-of-two denominator. Scaling to integers uses $O(B_2)$ bits and the one-box piercing number is at least $N/4096$. The original zeroth coordinate gives the layer assignment.

### Interpolating both parameters

Choose the largest $h$ with $R_h\le R$ and $q_h\le c b$, with $c>0$ small. Since $\log R_h\asymp h\log h$, $q_h\asymp h^3\log h$ and consecutive $q_h$ have bounded ratio, $q_h=\Theta(\min(b,G(R)))$. Use $\lfloor R/R_h\rfloor$ separated translated copies. The queries remain heavy, the input size is $\Theta(Rq_h)$ and the piercing number is $\Omega(Rq_h)$. Coordinates use $O(q_h+\log R)$ bits. Keep the same layer labels in each copy.

For general position choose dyadic perturbations in the range of Lemma 3 avoiding coincident pairs and collinear triples. There are polynomially many constant-degree conditions in the total number of points. As in the linear stage the cost remains $O(q_h+\log R)$ bits after rescaling. First choose $c$ small, then $C$ large in $b\ge C\log R$. This proves Theorem 1 and the unperturbed lower bound for Theorem 2.

### Bounding shifts by actual chord heights

For the upper bound of Theorem 2 put $n=|P|$, $K=2^{16}d$ and $\ell=q/K$. If $\ell<2^{42}$ take all input points. Otherwise set $m=\lfloor\ell/2^{40}\rfloor$. Use the least populated layer residue modulo $m$ as anchors. There are at most $n/m=O(Rd)$ of them and every $m$ consecutive positions in each list contain an anchor.

For each anchor take the point itself and both signs of all vertical power-of-two shifts of magnitude between $2^{-C'b}$ and $2^{C'b}$ for an absolute $C'$. No bound on the function coefficients is needed.

For any selected half-list, the equal-block argument of [Note 273, Lemma 3 and Section 4](273_rational_grid_curves_and_cubic_direction_counts.md#blocks) gives three ordered selected labels in a good block with consecutive parameter gaps at least $\ell/10$. Take an anchor within $m$ steps after the middle one. For constant horizontal coordinate or a straight image on the block the anchor lies on the segment of the outer two labels. Otherwise use the long chord of the outer two and the short chord of the middle and right labels. Both intercepts at the anchor abscissa are in the selected hull. By the chord estimate (5) there, the two signed displacements from the anchor have the same sign and the longer chord's absolute displacement is at least $2^8$ times the shorter one's. Zero displacement is covered by the anchor itself.

For endpoints $A,C$ of the long chord and anchor $P_0$, the nonzero long displacement equals, up to sign,
$$
                   \frac{\det(C-A,P_0-A)}{x_C-x_A}.
$$
This uses a fixed number of rational operations on input coordinates, so its magnitude lies in $[2^{-O(b)},2^{O(b)}]$. A prescribed signed dyadic shift lies between the two intercepts. Each anchor costs only $O(b)$ points, proving Theorem 2. $\square$

The linear dependence on $b$ here uses the layer assignment and bounded-degree parametrizations. The general estimate in Theorem 1 still has a gap in its dependence on precision.
