# 1530　长曲线变形的横向阶数，四次方上界和达到同阶的例子

2026-12-25 UTC · 手册第 2 问 · [同时展开](1529_one_local_algebra_for_all_derivatives_on_rich_rational_curves.md#main) · [平面下界](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) · [固定横轴的有序仿射提升](1513_the_order_of_average_multiplicity_for_rows_longer_than_a_cubed_logarithm.md#main) · [English proof](#english)

<a id="main"></a>
## 1　每个点能经历多少种弯曲次序

对 $N$ 个标号给出平面坐标 $X,Y$，各自是共同小参数 $\eta$ 的形式 Laurent 级数。若来自有理变形，可直接在零处展开。每行至少 $q$ 项，行内的实参数 $t$ 互异。假定在每行上，$X,Y$ 的全部系数分别是 $t$ 的次数至多 $D$ 的有理函数，共用该行同一个次数至多 $D$ 的实分母。行之间不共用参数。也允许共同实源空间中任意维的直线经一族有界次多项式映到平面。

用 $\operatorname{ord}$ 表示首个非零幂的指数，撇号表示对 $t$ 求导。定义行的横向阶数
$$
               b_e=\operatorname{ord}(X'Y''-Y'X'')
                              -\operatorname{ord}X'.
$$
两处阶数都按一般参数求，略去恒直或竖直的行。一个行的绝大多数三元组中，用两点的弦在第三点横坐标处插值，其纵向误差恰是 $b_e$ 阶。

**定理。** 写 $I$ 为总关联数，$D_*=\sum_u\max_b\#\{e\ni u:b_e=b\}$。若 $\binom{T+r}{r}>N$，$s=r-1$，则
$$
 \left(1-\frac{D(T+7)}q\right)I
            \ \le\ s\left(\binom s2+\binom{s+2}3\right)D_* .        \tag{1}
$$
若 $D$ 固定，$q=(\log N)^{\alpha+o(1)}$，$\alpha>1$ 固定，则当 $D\ge2$ 时最坏的 $I/D_*$ 为
$$
               \Theta_{\alpha}\!\left(\left(
                       \frac{\log N}{\log\log N}\right)^4\right)
$$
的量级，达到下界的例子只用二次曲线。这里的紧阶允许沿一列规模取下界，具体常数见正文。若 $q\ge N^\delta$，$\delta>0$ 固定，则 $I=O_{D,\delta}(D_*)$。

从几何看，分子测量弯曲，其首项可有三次方量级的选择。分母来自横向速度，还能贡献一次方。每个点需要的独立坐标由长曲线的阶数和样本量控制，允许空间维数随输入增长。

**边界。** 这里区分同一个变形参数的不同首幂。相同首幂的系数可以相差任意倍。有限实点表中很多个相隔极远的弦高，不能直接记成同样多个首幂。式 (1) 也没有对一般凸集弱网断言四次对数上界。

<a id="english"></a>
# A fourth power law for transverse orders on rich curves

**Abstract.** Let planar positions depend on a common formal parameter. On each of a family of long rows suppose that all coefficients of both coordinates have rational parametrizations of bounded degree with a common real denominator. At a typical label the number of distinct leading orders of transverse displacement is bounded by a fourth power of an intrinsic dimension. We give matching examples with quadratic curves. These results concern leading orders. They allow arbitrarily large ratios inside a single order.

## 1. A transverse order measured by chords

Work over $\mathbb R((\eta))$ with $\operatorname{ord}$ the least exponent of a nonzero Laurent series. Let $X,Y$ on $N$ labels take values in this field. A row $e$ has at least $q$ labels with distinct real parameters. Suppose that its coordinates come from
$$
                  X_e(t)=A_e(t)/g_e(t),\qquad Y_e(t)=B_e(t)/g_e(t),
$$
where $A_e,B_e$ have degree at most $D$ in $t$ with Laurent series coefficients. The polynomial $g_e$ is real of degree at most $D$ and nonzero at the specified parameters. Here $D\ge1$ is an integer. A fixed-dimensional or growing source space is allowed. In particular one can start with lines in any dimension and apply any common polynomial map of degree at most $D$ with Laurent series coefficients.

Write primes for derivatives in $t$. We count only rows on which $X'_e$ and $\Delta_e=X'_eY''_e-Y'_eX''_e$ are not identically zero. Use the order over $\mathbb R(t)$, or equivalently at a generic real $t$, and put
$$
                        b_e=\operatorname{ord}\Delta_e
                                      -\operatorname{ord}X'_e .
$$

**Lemma 1.** On a row of length $l$, for all but $O(Dl^2)$ ordered triples of distinct labels, the first two have different horizontal coordinates and the vertical difference of the third from their joining line has order $b_e$.

*Proof.* Omit the subscript $e$. Choose a real parameter $t_0$ away from poles and from zeros of the leading coefficient of $X'$. Subtract constants and a shear, writing
$$
  U=X-X(t_0),\qquad V=Y-Y(t_0)-\frac{Y'(t_0)}{X'(t_0)}\,U .
$$
These functions are nonzero since $\Delta\ne0$. Let $a,b$ be their orders and $U_0,V_0$ their leading coefficients as functions of $t$. The common real denominator ensures that evaluation at $t_0$ and differentiation of individual coefficients are valid. Both leading coefficients vanish at $t_0$. Thus $a=\operatorname{ord}X'$, $U'_0(t_0)\ne0$ and $V'_0(t_0)=0$. In particular $1,U_0,V_0$ are independent. Their Wronskian $U'_0 V''_0-V'_0 U''_0$ is nonzero, since otherwise $V'_0/U'_0$ would be constant. Hence $\operatorname{ord}\Delta=a+b$, so $b=b_e$.

For each first label at most $D$ parameter values have the same $U_0$ value. For a pair with distinct $U_0$ values at most $D$ parameters map to the joining line under $(U_0,V_0)$, by independence and the common denominator. For all other triples the area determinant has order $a+b$ and the horizontal difference has order $a$. Taking their ratio proves the lemma. $\square$

## 2. The upper bound

Write $I=\sum_e |e|$ and put
$$
                   D_*=\sum_u\max_b \#\{e\ni u:b_e=b\}.
$$
An empty maximum is zero. This definition permits overlapping rows in the same order.

**Theorem 2.** For positive integers $T,r$ with $\binom{T+r}{r}>N$, writing $s=r-1$, we have
$$
       \left(1-\frac{D(T+7)}q\right)I
                  \le s\left(\binom s2+\binom{s+2}3\right)D_* .      \tag{1}
$$

*Proof.* On the $N$ labels take a basis of the real span of all the coefficient functions of $X,Y$, chosen from those functions. There are at most $N$ basis elements even for infinite series. Each has the assumed row parametrizations. When $q>D$, every linear identity among the coefficient functions holds identically on every parametrized row, by the degree bound. The case $q\le D$ is immediate.

Apply the simultaneous expansion theorem of [Note 1529](1529_one_local_algebra_for_all_derivatives_on_rich_rational_curves.md#english) to the vector of these basis functions. Delete at most $DT$ incidences per row. Delete at most $7D$ more per row so that the orders of $X'$ and $\Delta$ at the remaining labels equal their generic orders. Indeed their denominators can be taken to be $g^2$ and $g^5$, with numerator degrees at most $2D$ and $5D$.

Fix a label. Pad the local coordinate list to $s$ terms with zeros. Write $v,a\in\mathbb R^s$ for the vectors of first and second derivatives there on any one retained row. By the expansion theorem there are linear forms $L,M$ and quadratic forms $Q,P$ with Laurent series coefficients, the same for all these rows, such that
$$
       X'=L(v),\quad Y'=M(v),\qquad
       X''=L(a)+Q(v),\quad Y''=M(a)+P(v).
$$
This follows coefficient by coefficient, with no infinite sum in any fixed coefficient of a product. In particular
$$
          \Delta=L(v)M(a)-M(v)L(a)+L(v)P(v)-M(v)Q(v).
$$
The first two terms involve only the $\binom s2$ expressions $v_i a_j-v_j a_i$ with $i<j$. The other two involve at most $\binom{s+2}3$ cubic monomials in $v$.

A real vector space of series of dimension $d$ has at most $d$ distinct orders, since series of different orders are linearly independent over $\mathbb R$. At this label the possible speeds $X'$ lie in such a space of dimension at most $s$, and the possible determinants in one of dimension at most $\binom s2+\binom{s+2}3$. Taking differences of the orders gives at most the product in (1). Summing the retained counts and using the deletion bound gives the theorem. $\square$

**Corollary 3.** For fixed $D$ and $q\ge N^\delta$ with fixed $\delta>0$, $I=O_{D,\delta}(D_*)$. If instead $Z=\log_2 N$ and $q=Z^{\alpha+o(1)}$ for fixed $\alpha>1$, then
$$
         \frac I{D_*}\le
         \left(\frac1{6(\alpha-1)^4}+o(1)\right)
                             \left(\frac Z{\log_2 Z}\right)^4 .
$$
For the second assertion take $T=\lfloor q/(D\log_2 Z)\rfloor$. For any $c>1/(\alpha-1)$, $r=\lceil cZ/\log_2 Z\rceil$ gives $\log_2\binom{T+r}r\ge r\log_2(T/r)>Z$ eventually. Let $c$ decrease to the threshold. For the first assertion use a fixed $r>1/\delta$ and $T=\lfloor q/(D\log_2 N)\rfloor$.

## 3. Quadratic curves attain the fourth power

Let $h\ge2$ and use $4h$ source coordinates in four blocks $A,B,C,L$ indexed by $0,\ldots,h-1$. The labels are the $N=(16q)^{4h}$ integral points in $[0,16q-1]^{4h}$. For each $i,j,k,l$ take the direction adding one to the indicated coordinate in each block and leaving the others fixed. Split each maximal lattice string in this direction into consecutive rows of length $q$, discarding a last incomplete row. Each direction covers at least $3N/4$ labels, since every string starts at a zero of one of the four coordinates and there are at most $4N/(16q)$ starts.

With $M=2h$, use the common map
$$
 \begin{aligned}
 X&=\sum_l\eta^l L_l+
       \eta^M\left(\sum_j\eta^{h^2j} B_j\right)
             \left(\sum_k\eta^{h^3k} C_k\right),\\
 Y&=\sum_i\eta^{hi} A_i .
 \end{aligned}
$$
Along a row in direction $(i,j,k,l)$ the speed $X'$ has order $l$ and
$$
                 \Delta=-2\eta^{M+hi+h^2j+h^3k}.
$$
The $h^4$ orders $M+hi+h^2j+h^3k-l$ are distinct by reduction modulo $h$ followed by base-$h$ expansion. At any one order the rows are disjoint. Thus $I/D_*\ge 3h^4/4$. If desired add a generic linear form to $X$ multiplied by $\eta^{10h^4}$ to separate all labels without changing any order. The same computations apply to real polynomials as $\eta$ decreases to zero.

Taking $q=\lceil(h\log_2(2h))^\alpha\rceil$ gives $q=Z^{\alpha+o(1)}$ and $h\sim Z/(4\alpha\log_2 Z)$. This proves sharpness in order for each fixed $\alpha>1$. We assert sharpness only for this incidence statistic. Equal leading powers can have very different real coefficients, and the example need not force any matching weak-net size.
