# 499　从共同的微分关系读出二阶导数的因子，包括整段退化

2026-12-18 · [English proof](#english) · [共同关系](498_a_polynomial_relation_for_position_slope_and_second_derivative.md#main) · [把因子变成排序坐标](500_reading_slope_differences_or_curvature_at_rank_endpoints.md#main)

<a id="main"></a>

## 1　因子的形式

给定一个非零实多项式 $P(x,y,s,h)$。考虑任意一条开区间上的 $C^2$ 半代数图像弧 $p=(x,f(x))$，记 $s=f'(x),\ h=f''(x)$，假设 $P(p,s,h)=0$ 恒成立。次数和弧的描述复杂度都以 $D$ 为上界。

**引理 1。** 可以仅凭 $P$ 预定 $O_D(1)$ 套半代数函数和有理指数。每条弧分成 $O_D(1)$ 个单点、仿射段及开子弧，在每条开子弧上 $h$ 处处非零，固定一套公式使
$$
                   |h|\asymp_D B(p)\prod_{j=1}^b
                                    |\delta_j|^{\nu_j}.            \tag{1}
$$
$B$ 是预定正函数，每个非零因子为
$$
                 \delta_j=s-u_j(p)
                  \quad\text{或}\quad
                 \delta_j=v_j(p).
$$
其中 $u_j,v_j$ 为预定函数。$b$ 及各指数分子分母的绝对值均有统一上界。允许空积。在所用区域外可将这些函数按默认值延拓至全平面。整份公式及沿弧的各种函数都有统一的半代数描述复杂度。

<a id="singular"></a>

## 2　先消除切线处的恒零多项式

写 $P=\sum_i A_i(p,s)h^i$，按 $h$ 及各 $A_i(p,s)$ 的零和非零分割。以下每一步只用固定复杂度的半代数条件，故可切成有界个点与开区间，单点另计。$h=0$ 的区间是仿射段。

若至少有一个 $A_i(p,s)$ 非零且 $h\ne0$，绝对值最大的项与另一项在固定倍数内可比。固定这两个下标 $i<j$ 后有
$$
                  |h|\asymp_D
                     |A_i(p,s)/A_j(p,s)|^{1/(j-i)} .             \tag{2}
$$
按最大项、次大项的下标切分，平局按下标决定。

若所有 $A_i(p,s)$ 都为零，但某个 $A_i(p,\cdot)$ 在当前点不是零多项式，选定该下标及根的重数 $m\ge1$。沿当前开弧令 $Q=\partial_s^{m-1}A_i$，于是 $Q(p,s)=0,\ Q_s(p,s)\ne0$。对恒等式求导得
$$
                h=-\frac{Q_x(p,s)+s Q_y(p,s)}{Q_s(p,s)} .         \tag{3}
$$

最后，若所有 $A_i(p,\cdot)$ 都是零多项式，从 $P$ 的 $s,h$ 展开式中固定一项非零系数多项式 $W(x,y)$，则 $W(x,f(x))=0$。$W(x,\cdot)$ 恒零只发生在有限个 $x$，因为其某个系数是非零的一元多项式。除去这些横坐标后按重数 $m$ 取 $V=\partial_y^{m-1}W$，有 $V(p)=0,\ V_y(p)\ne0$。求两次导数得
$$
                h=-\frac{V_{xx}(p)+2s V_{xy}(p)+s^2 V_{yy}(p)}
                            {V_y(p)} .                            \tag{4}
$$
由于 $h\ne0$，(3)、(4) 的分子也非零。这里每次都在开弧上对恒等式求导，未对孤立的零点求导。

<a id="factor"></a>

## 3　按斜率分解

(2)–(4) 都只需要处理固定多项式 $A(p,s)$ 在所用 $(p,s)$ 上的非零值。在每个位置 $p$，按实际次数取 $A(p,\cdot)$ 的首项系数 $c(p)$ 和包括重数的全部复根 $u_l(p)+\mathrm i v_l(p)$。根按实部、虚部的字典序排列。将因式分解的系数恒等式与排序条件写成实多项式条件，故这些函数由量词消去有统一复杂度，见 [498](498_a_polynomial_relation_for_position_slope_and_second_derivative.md#main)。零多项式处不用该次分解。

逐因子有
$$
     |A(p,s)|\asymp_D |c(p)|
                    \prod_l\max\{|s-u_l(p)|,|v_l(p)|\}.
$$
每一项的精确复模与所取较大者相差至多 $\sqrt2$。按实际次数及每个较大者的选择再作有限切分。各首项系数的相应绝对值幂并入 $B$，分母给出负指数。这样得到 (1)。所有分割的段数有统一上限，由半代数族的[一致有限性和胞腔分解](https://arxiv.org/pdf/2611.32426#page=20)即得。$\square$

<a id="smooth"></a>

## 4　供下篇使用的再分割

仍只需 $O_D(1)$ 个片段。可使每个 $\delta_j$ 沿弧为 $C^1$ 且同号，$|\delta_j|$、$|\delta_j'|$ 及 $|h|$ 分别单调。每个第一类因子的 $g_j(x)=u_j(x,f(x))$ 沿弧为 $C^1$，可令 $g_j'$ 同号或恒零，并固定以下三者之一：
$$
      |g_j'|<|h|/2,\qquad |h|/2\le |g_j'|\le 2|h|,
                       \qquad |g_j'|>2|h|.
$$
这些断言只沿弧使用，未要求 $u_j$ 在平面邻域光滑。由一元半代数函数的分段光滑性、单调性及对比较条件的胞腔分解可得。

<a id="english"></a>

## English proof

Fix a nonzero real polynomial $P(x,y,s,h)$. On a $C^2$ semialgebraic graph arc put $p=(x,f(x))$, $s=f'(x)$, $h=f''(x)$ and suppose $P(p,s,h)=0$ identically. Bound the degree and the graph format by $D$. Preselect from $P$ alone a bounded list of formulas
$$
          |h|\asymp_D B(p)\prod_{j=1}^b|\delta_j|^{\nu_j},
             \qquad\delta_j=s-u_j(p)\ \text{or}\ v_j(p).
$$
Here $B>0$, the factors used are nonzero, the exponents are rational of bounded numerator and denominator, and the list, its functions and $b$ have bounded complexity. Empty products are allowed. Assign default values outside the relevant domains. Each arc partitions into $O_D(1)$ points, affine pieces and open arcs of nonzero second derivative on each of which a single formula works.

Write $P=\sum_i A_i(p,s)h^i$. Split according to vanishing of $h$ and the coefficients. Where $h=0$ identically the graph is affine. If $h\ne0$ and a coefficient survives, two terms of largest magnitudes are comparable up to a bounded factor. Fix their indices $i<j$ by subdividing, breaking ties by index. Then $|h|\asymp_D |A_i/A_j|^{1/(j-i)}$.

If all $A_i(p,s)$ vanish but some $A_i(p,\cdot)$ is a nonzero polynomial, fix this index and the root multiplicity $m$. With $Q=\partial_s^{m-1}A_i$ one has $Q(p,s)=0$ and $Q_s(p,s)\ne0$ on the open arc. Differentiation gives
$$
                           h=-(Q_x+sQ_y)/Q_s .
$$
If all $A_i(p,\cdot)$ vanish identically choose a nonzero coefficient $W(x,y)$ of $P$ in $s,h$. Then $W(x,f(x))=0$. Only boundedly many $x$ have $W(x,\cdot)\equiv0$. Outside them fix the multiplicity $m$ and put $V=\partial_y^{m-1}W$. We have $V(p)=0$, $V_y(p)\ne0$ and
$$
                 h=-(V_{xx}+2sV_{xy}+s^2V_{yy})/V_y .
$$
These differentiations use identities on open arcs. Isolated zeros have been separated. The numerators are nonzero where the formulas are used.

For each required nonzero value of a polynomial $A(p,s)$ factor in $s$ at $p$, using the actual degree, leading coefficient $c(p)$ and all roots $u_l(p)+\mathrm i v_l(p)$ ordered lexicographically with multiplicity. Coefficient comparison and the real ordering conditions give uniformly semialgebraic functions by [quantifier elimination](498_a_polynomial_relation_for_position_slope_and_second_derivative.md#english). Thus
$$
                  |A(p,s)|\asymp_D |c(p)|\prod_l
                                \max(|s-u_l(p)|,|v_l(p)|).
$$
Each factor loses at most $\sqrt2$. Split by actual degrees and maximizing choices, incorporate leading coefficients in $B$ and give denominator factors negative exponents. All tests have bounded format, hence yield boundedly many points and open intervals by [uniform finiteness and cell decomposition](https://arxiv.org/pdf/2611.32426#page=20). This proves the claim. $\square$

A further bounded subdivision makes each $\delta_j$ of class $C^1$ and constant sign along the arc, with $|\delta_j|,|\delta_j'|,|h|$ separately monotone. For each factor of the first kind, $g_j(x)=u_j(x,f(x))$ is $C^1$ there, $g_j'$ is of fixed sign or zero, and one of $|g_j'|<|h|/2$, $|h|/2\le|g_j'|\le2|h|$, $|g_j'|>2|h|$ holds throughout. This follows by piecewise smoothness and monotonicity in one variable and subdivision at the indicated comparisons. No smoothness of $u_j$ off the arc is needed.
