# 1519　把带的符号证书放到任意维取整超平面上

2026-12-25 UTC · 手册第 2 问 · [八点证书](1518_a_sign_rank_six_witness_for_rounded_lines_and_positive_error_density.md#main) · [关联投影](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#main) · [误差大小的秩](1279_finite_rank_witnesses_and_the_minimum_dimension_even_for_approximate_grid_losses.md) · [English proof](#english)

<a id="main"></a>
## 1　增添独立方向的代价

给定 $s\ge1$，取 [取整超平面](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid)的整张表。行由 $a\in[0,M)^s$ 和 $b\in[0,M)$ 标记，列由 $x\in[0,M)^s$ 和 $y\in[0,(s+1)M)$ 标记。所有标号均为整数。规定
$$
                    y=b+\lfloor a\cdot x/M\rfloor
$$
为正，其余为负。

**定理 1。** 充分大的 $M$ 上，符号秩在
$$
                    2s+4\ \le\ r\ \le\ \binom{s+3}2                 \tag{1}
$$
之间。任何秩至多 $2s+3$ 的矩阵，在 $|y-b-a\cdot x/M|\le20$ 内至少有 $c_s M^{2s+1}$ 个位置没有给出要求的严格符号。这个近线区域内的位置数为 $\Theta_s(M^{2s+1})$。

每增添一个横坐标，可以加两列，使带在这两列上实现全部四种符号。固定旧表的任一行，在新增各列上允许所有符号组合。由凸分离，新列必须线性独立，而且把它们一并商掉后，旧表仍然要完整实现。离散化用第一个坐标来调节公共截距。其他坐标只需逐项取近似整数，不会因参数个数而失去一整个幂次的副本。

## 2　结论适用的位置

仅用这张图作精确符号表示，再接 [降维投影](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#main)，目标维数不得低于 $2s+2$。例如 $s=2$ 时至少要六维，二次公式给八维。这里没有解决六维或七维能否实现。若允许在近线带里改动正比例的符号，还需要其他限制。这些秩界没有排除别的几何实现。

<a id="english"></a>
# Independent strip coordinates and errors on rounded hyperplanes

**Abstract.** Each extra slope coordinate allows two extra columns whose signs can be assigned independently over every original row. We use convex separation to remove all these columns from a proposed sign representation, losing one dimension per column. A simultaneous rounding argument places the resulting obstruction at positive density among the entries at bounded vertical distance from a hyperplane.

## 1. A general lemma

Let $S$ be a finite sign matrix of sign rank at least $q$. Extend its columns by $p$ more columns. For each row of $S$ use all $2^p$ extensions of that row. Then the extended matrix has sign rank at least $q+p$.

Indeed suppose column vectors in $\mathbb R^r$ and row functionals give the required strict signs. The $p$ new vectors are independent, as a nonzero linear dependence would forbid an assignment matching the signs of its nonzero coefficients. Fix one old row and take the $2^p$ functionals for it. Their evaluations on the new vectors give points in every open orthant of $\mathbb R^p$. Their convex hull contains zero, since any nonzero linear functional on $\mathbb R^p$ is strictly negative somewhere on these points. Take a convex combination giving zero. On all old columns it retains the prescribed strict signs, and it annihilates the span of the new columns. Doing this for every row gives a representation of $S$ on the quotient of dimension $r-p$. This proves the lemma.

## 2. The real configuration

In dimension $s\ge1$ write a strip evaluation as
$$
                          h=Y-\alpha\cdot X-\beta .
$$
Require a positive sign for $0<h<1$, negative otherwise. Use the eight points and 34 rows of Note 1518, Section 2. For the old columns put $X=X_j e_1$ and $Y=Y_j/22$. For the old part of a row put $\alpha_1=A/132$ and initially $\beta=B/132$. To add two columns for each $i=2,\ldots,s$, use $X=e_i$ and heights $0,1/2$. Their signs depend on $t_i=\alpha_i+\beta$. The values
$$
                t_i=-2,\ -3/4,\ -1/4,\ 1/4
$$
give respectively $--,+-,++,-+$. All choices are independent with $\alpha_i=t_i-\beta$. The lemma gives sign rank at least $6+2(s-1)=2s+4$. Every evaluation has distance at least $1/132$ from both $0$ and $1$, and $|h-1|<19$.

## 3. A rounding lemma with multiplicity

Consider any fixed finite real list of columns $(X,Y)$ and rows $(\alpha,\beta)$ in this notation, with positive minimum distance $\eta$ of all evaluations from the endpoints $0,1$. For every sufficiently large integer $M$ use the integer table with
$$
 \begin{split}
 a,x&\in [0,M)^s,\quad b\in[0,M),\quad y\in[0,(s+1)M),\\
                u&=y-b-a\cdot x/M+1.
 \end{split}
$$
The desired positive entries have $0<u\le1$. There are $\Omega(M^{2s+1})$ indexed placements in this table preserving every prescribed sign with $|u-h|<\min(\eta,1)$. Each entry occurs in at most a constant number of placements, with all constants permitted to depend on the finite configuration. Repeated indices within a placement are harmless, since repeating rows or columns does not increase rank.

To see this, fix a bound $H\ge1$ on the absolute values of all the real coordinates and parameters. Choose a large integer $Q$ depending on $H,s,\eta$, and $L=Q^2$. Independently choose integer anchors $w,a^0\in[0,M)^s$ and $b^0$ with
$$
 \begin{aligned}
 w_1/M,\ a^0_1/M&\in[1/Q,1/Q+1/Q^2],\\
 w_i/M,\ a^0_i/M&\in[1/4,1/2]\quad(2\le i\le s),\\
 b^0/M&\in[1/4,1/2].
 \end{aligned}
$$
There are $\Omega(M^{2s+1})$ choices. In the first interval, multiples numbered $0$ to $Q-1$ of either ratio come within $2/Q$ modulo one of any target, by comparison with multiples of $1/Q$.

Take
$$
 x=w+\lfloor L X\rfloor+v e_1,\qquad
 a=a^0+\lfloor M\alpha/L\rfloor+v' e_1,
$$
with coordinatewise floors. Choose $v$ for each column and $v'$ for each row in $\{0,\ldots,Q-1\}$ so that integers $y,b$ satisfy
$$
 \begin{split}
         |y-b^0-a^0\cdot x/M-Y|&\le 2/Q,\\
         |b-1+(a-a^0)\cdot w/M-b^0-\beta|&\le 2/Q .
 \end{split}
$$
The phase observation gives both choices independently. All indices are legal for large fixed $Q$ followed by sufficiently large $M$. In fact $x/M$ differs from $w/M$ by $o(1)$, $a/M$ differs from $a^0/M$ by at most $H/L+o(1)$ per coordinate, and $b/M$ differs from $b^0/M$ by at most $sH/L+o(1)$. The formula for $y$ places it strictly inside the allowed height interval.

Subtracting these inequalities and using $\|x-w-LX\|_\infty\le Q$ gives
$$
        |u-h|\le 4/Q+s H Q/L+s Q(LH+Q)/M .
$$
Increase $Q$ and then $M$ to make this smaller than $\min(\eta,1)$. Finally, given one entry and its prescribed real row and column, the integer vectors $w,a^0$ have at most $Q$ choices each, and $b^0$ is unique if it exists. This bounds multiplicity.

## 4. Consequences

Apply Section 3 to Section 2. Every real matrix of rank at most $2s+3$ must fail on at least one entry per placement. Thus at least $c_s M^{2s+1}$ failures occur within $|y-b-a\cdot x/M|\le20$. The upper bound on sign rank is $\binom{s+3}2$, since $u(1+1/(2M)-u)$ has the required signs and uses polynomials of degree at most two in the $s+1$ column coordinates. $\square$

The two bounds coincide for $s=1$. For $s=2$ the sign rank lies between eight and ten. These conclusions concern exact sign representations and their error tolerance. They do not bound the cost of arbitrary maps of the labels for weak nets.
