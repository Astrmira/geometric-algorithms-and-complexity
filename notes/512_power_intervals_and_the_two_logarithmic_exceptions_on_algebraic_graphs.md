# 512　代数弧上的幂区间和两个对数例外

2026-12-18 · [English proof](#english) · [从系数的复根选中心](497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#polynomial) · [幂函数下的弦比较](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#main)

<a id="main"></a>

## 1　统一于所有实系数

下文用 $D_*=\max(2,D)$。次数指总次数。设连续严格凸函数 $f$ 的图在某个非零实多项式 $P(x,y)$ 的零集上，次数至多 $D$。区间可不紧。

**定理 1。** 去掉至多 $D_*^{O(1)}$ 个横坐标后，各开区间内 $f$ 解析，$f''>0$。区间可再细分，总数仍为 $D_*^{O(1)}$。在每段上用 $t=\pm(x-c)>0$，有以下之一。

1. 某个 $\lambda>0$ 和有理数 $p\notin\{-1,-2\}$ 使得
   $$
                 \lambda t^p\le f''(x)\le 2\lambda t^p .
   $$
   $p$ 的分子绝对值和正分母均不超过 $D_*^{O(1)}$。
2. $f''$ 的上确界与下确界之比至多八。

所有指数绝对，不用任何系数位数假设。平移和反射不改变二阶导数的值。

<a id="branch"></a>

## 2　只要控制一元系数

剔除 $P$ 的竖直因子对应的实横坐标，在其余因子中去重。用关于 $y$ 的首项系数、各不可约因子与自身 $y$ 偏导的结式以及两两结式的全部实根位置分段。所用的是非零多项式，行列式大小和各项次数都是 $D_*^{O(1)}$。在留下的开区间上，连续图只能沿单一不可约因子 $U$ 的简单实根走，故为解析图。由
$$
        f'=-U_x/U_y,\qquad
        f''=-\frac{U_{xx}U_y^2-2U_{xy}U_x U_y+U_{yy}U_x^2}{U_y^3}
$$
可见二阶导分子与 $U$ 互素，否则该图在一段上仿射。用结式再去掉其零点后，凸性给出 $f''>0$。

$g=f''$ 满足某个次数 $d=D_*^{O(1)}$ 的非零方程
$$
                       Q(x,g)=\sum_j q_j(x) g^j=0.               \tag{1}
$$
消去 $y$ 时，把 $g$ 当自由变量，将 $U$ 与 $gU_y^3$ 加上上式分子括号取结式。它不会恒零，因为 $U$ 不整除 $U_y$。同样在任意平移、反射后，令 $F(t)=f(c\pm t)$，则 $F'$ 和 $tF'-F$ 各有次数 $D_*^{O(1)}$ 的非零方程。这里仅用一次关于图高度的消元。

<a id="piece"></a>

## 3　从正根得到固定指数

把所有非零 $q_j$ 的复根实部和 $0$ 作为中心，按相邻中心的中点及中心本身分段。用最近中心 $c$ 和距离 $t$，记相应的 $x=c\pm t$。对于任意上述复根 $z$，
$$
        \tfrac12\max(t,|z-c|)\le |x-z|\le 2\max(t,|z-c|).
$$
下界由 $|x-z|\ge |x-\Re z|\ge t$ 和三角不等式。再按所有 $|z-c|$ 分段。每份 $|q_j(x)|$ 在其上都夹在某个 $A_j t^{m_j}$ 的 $2^{-d}$ 至 $2^d$ 倍之间，其中 $A_j>0,\ 0\le m_j\le d$。

在 (1) 中最大绝对值项必有另一项在它的 $1/d$ 倍以上。因此每一点的 $g$ 都在某个
$$
              (A_i/A_j)^{1/(j-i)} t^{(m_i-m_j)/(j-i)},\quad i<j,
$$
的 $2^{\pm 4d}$ 倍范围内。对每个候选 $B t^p$，用一串门槛 $\rho 2^h B t^p$，其中 $1<\rho<2$，整数 $-4d-2\le h\le4d+2$。可选 $\rho$ 使任一门槛代入 (1) 后均非恒零。固定一个各系数不同时为零的横坐标，禁用值只有有限个。

若 $p=u/v$，令 $t=w^v$ 后清除负幂，方程次数为 $O(d^2)$。所以门槛与实际正根图相等的点只有多项式个。全部断开后，在一个开分段上取一个点，选出夹住它的一对连续门槛。连续性使全段都夹在同一对门槛间。这就给出二倍界及有理指数的大小。

<a id="log"></a>

## 4　代数函数不能在太长的区间上模拟对数

**引理 2。** 若 $H$ 满足次数至多 $d\ge2$ 的非零二元多项式方程，在 $[A,B]\subset(0,\infty)$ 上 $1/t\le H'(t)\le 2/t$，则
$$
                       \log(B/A)=O(d^3\log(2d)).                  \tag{2}
$$

**证明。** 取自然对数。记 $L=\log(B/A)>0$，在 $L/2\le v\le L$ 上放 $z(v)=(H(Ae^v)-H(A))/L$。则 $1/2\le z\le2$，且 $1/L\le z'\le 2/L$。方程写为
$$
                          \sum_{i=0}^d \exp(iv) Q_i(z(v))=0 ,
$$
其中下标 $i$ 取非负整数。零系数略去。取 $\eta=1/(16(d+1)^2)$，去掉 $z(v)$ 到任一非零 $Q_i$ 的任一复根实部距离小于 $\eta$ 的部分。全程至多 $d(d+1)$ 个根，每个禁带在 $v$ 轴上长至多 $2\eta L$。保留长度至少 $L/4$。

设 $M_i$ 是 $Q_i$ 的首项系数绝对值乘各复根的 $\max(1,|z_0|)$ 的积。在保留部分，
$$
             M_i(\eta/4)^d\le |Q_i(z(v))|\le M_i 3^d .
$$
模超过四的根用三角不等式，其余用实部距离。再次用最大项必须有相近项，某两个不同下标满足
$$
               |(i-j)v+\log(M_i/M_j)|=O(d\log(2d)).
$$
每一对给出一个长 $O(d\log(2d))$ 的区间，所有对须盖住长度至少 $L/4$，证明 (2)。$\square$

在 §3 的 $p=-1$ 分段中用 $H=F'/\lambda$，在 $p=-2$ 时用 $H=(tF'-F)/\lambda$，后者的导数为 $t F''/\lambda$。它们均有 §2 的代数次数界。对任意紧子区间应用 (2)，整段至多跨越多项式个二进档。按这些档再切开，二阶导数比至多 $2\cdot 2^2=8$。定理得证。

<a id="english"></a>

## English proof

### Power intervals and the two exceptional exponents

**Theorem.** A continuous strictly convex graph contained in the zero set of a nonzero polynomial of degree $D$ splits at $D_*^{O(1)}$ points, where $D_*=\max(2,D)$. On each open piece the function is analytic with positive second derivative. Either the second derivative ratio is at most eight or for a translated, possibly reflected variable $t>0$ one has $\lambda t^p\le f''\le2\lambda t^p$. Here $\lambda>0$, and $p$ is rational, different from $-1,-2$, with numerator and denominator bounded in magnitude by $D_*^{O(1)}$. All bounds are uniform in the coefficients.

**Reduction to one variable.** Remove vertical factors at their roots and take the remaining factors without multiplicity. Split at zeros of leading coefficients in the height variable, discriminants and pairwise resultants. On a remaining interval continuity selects a simple root of one irreducible factor $U$. The identities
$$
 f'=-U_x/U_y,\qquad
 f''=-(U_{xx}U_y^2-2U_{xy}U_x U_y+U_{yy}U_x^2)/U_y^3
$$
give polynomial bounds on the number of zeros of $f''$ by one more resultant. Divisibility of the numerator by $U$ would give an affine interval. Excluding the zeros, strict convexity gives positivity. Eliminating the height in the second identity gives a nonzero polynomial $Q(x,g)=\sum q_j(x)g^j$ for $g=f''$ of degree $d=D_*^{O(1)}$. Indeed $U$ cannot divide the coefficient $U_y^3$ of the free variable $g$. For $F(t)=f(c\pm t)$ the same argument gives polynomial degree bounds for $F'$ and $tF'-F$. All resultant bounds follow directly from determinant sizes and entry degrees.

**Monomials.** Use as centers the real parts of all complex roots of the nonzero $q_j$, plus zero. Split at centers and midpoints between neighbors and take $t=|x-c|$ for the nearest center. For every such root $z$, the distance $|x-z|$ lies between half and twice $\max(t,|z-c|)$ by nearestness and the triangle inequality. Split again at each $t=|z-c|$. Each $|q_j|$ lies within a factor $2^d$ of a monomial $A_jt^{m_j}$ with $0\le m_j\le d$. Balancing a largest term of $Q$ against another within a factor $d$ places $g$ within a factor $2^{4d}$ of one of
$$
             (A_i/A_j)^{1/(j-i)}t^{(m_i-m_j)/(j-i)},\qquad i<j .
$$
For each candidate $B t^p$ use thresholds $\rho 2^h B t^p$ for integers $|h|\le4d+2$. Choose $1<\rho<2$ so none satisfies the equation identically, excluding finitely many values by evaluation at an ordinary point. For $p=u/v$ substitute $t=w^v$ and clear negative powers. Each threshold hits the graph at most $O(d^2)$ times. On each resulting open interval a consecutive pair bracketing the graph at one point brackets it everywhere by continuity.

**Logarithmic exceptions.** If $1/t\le H'(t)\le2/t$ on $[A,B]$ and $H$ satisfies a nonzero polynomial equation of degree $d\ge2$, then $L=\log(B/A)=O(d^3\log(2d))$. For $L>0$ let $z(v)=(H(A\exp v)-H(A))/L$ on $[L/2,L]$. Then $1/2\le z\le2$, $1/L\le z'\le 2/L$. Write the equation as $\sum_{k=0}^d \exp(kv)Q_k(z(v))=0$. Discard zero coefficients. Exclude $v$ with $z(v)$ within $\eta=1/(16(d+1)^2)$ of the real part of any root of any $Q_k$. At most $d(d+1)$ roots each exclude length at most $2\eta L$. At least $L/4$ remains. There
$$
 M_k(\eta/4)^d\le |Q_k(z(v))|\le 3^dM_k,
$$
where $M_k$ is the absolute leading coefficient times the product of $\max(1,|z_0|)$ over the roots. For roots of modulus above four use the triangle inequality and otherwise use the exclusion. Two distinct terms must then satisfy $|(k-j)v+\log(M_k/M_j)|=O(d\log(2d))$. Each pair covers an interval of that length. Summation proves the bound on $L$.

For $p=-1$ take $H=F'/\lambda$. For $p=-2$ take $H=(tF'-F)/\lambda$, whose derivative is $tF''/\lambda$. Apply the bound on every compact subinterval. Dividing into the resulting polynomial number of dyadic bins gives derivative ratio at most eight. $\square$
