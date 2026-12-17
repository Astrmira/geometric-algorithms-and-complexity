# 500　在秩节点的端点读取斜率差，或直接读取二阶导数

2026-12-18 · [English proof](#english) · [因子公式](499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#factor) · [速度的积与商](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#main)

<a id="main"></a>

## 1　用同一个横坐标区间给所有曲线选参考位置

在 [499 §4](499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#smooth) 的一条开子弧上，取非退化闭区间 $I=[a,b]$。写 $p=(x,f(x)),\ s=f'(x),\ h=f''(x)$。假定在 $I$ 上，$|h|$ 与式 (1) 中的每个 $|\delta_j|$ 各自的最大最小值之比都至多 $1+1/8$。记各自的最小值为 $H,\alpha_j>0$。

**引理 1。** 只用 $a,b$ 和 499 中预先给定的函数，能在全平面列出有界份标量坐标，使以下两条至少一条成立。这里的速度指沿曲线对 $x$ 的导数的绝对值。

1. 其中一个坐标沿整个 $I$ 严格单调，速度在 $[H/2,3H]$ 中。
2. 每个因子都有一个坐标沿整个 $I$ 严格单调，速度在 $[\alpha_j/2,2\alpha_j]$ 中。

坐标列表不需要知道 $f,s,h,H,\alpha_j$。只须在同一节点为所有标号同时制作一次，区间的两端无需来自指定行。

<a id="correction"></a>

## 2　校正项只用一个端点

对 $\delta_j=s-g(x)$，其中 $g(x)=u_j(x,f(x))$。若有一项满足 $|h|/2\le|g'|\le2|h|$，则 $u_j$ 就给出第一条。

否则对每个这类因子，整个 $I$ 上要么 $|g'|<|h|/2$，要么 $|g'|>2|h|$。两种情形均有
$$
                         |g'|\le2|h-g'|=2|\delta_j'|.              \tag{1}
$$
对每个端点 $c\in\{a,b\}$ 列出
$$
                   A_{j,c}(x,y)=y-(x-c)u_j(x,y).
$$
若 $|\delta_j'|$ 非增，选 $c=a$，若非减，选 $c=b$。因 $\delta_j$ 同号且单调，
$$
        |x-c|\,|\delta_j'(x)|\le
        \left|\int_c^x|\delta_j'(t)|\,dt\right|
          =|\delta_j(x)-\delta_j(c)|\le \alpha_j/8 .               \tag{2}
$$
由 (1) 与 (2)，
$$
           \frac{d}{dx} A_{j,c}(x,f(x))=\delta_j(x)-(x-c)g'(x)
$$
与 $\delta_j$ 同号，绝对值处在所需区间内。

若 $\delta_j=v_j(x,f(x))$，则列出 $A_{j,c}=(x-c)v_j(x,y)$。同样选择端点，导数为 $\delta_j+(x-c)\delta_j'$，由 (2) 足够。各因子可独立选端点，所有备选数均有固定上限。$\square$

<a id="chord"></a>

## 3　怎样用于弦的估计

若 $x_i<x_u<x_l$ 在 $I$ 内，令 $E_{iul}$ 是通过两端图像点的弦在 $x_u$ 处高出图像的有符号位移。它与 $h$ 同号，且
$$
             \frac{H}{2}(x_u-x_i)(x_l-x_u)
          \ \le\ |E_{iul}|\ \le\
             \frac{9H}{16}(x_u-x_i)(x_l-x_u).                     \tag{3}
$$
用二次函数夹逼，或用线性内插余项即可。

在引理第一条中，用 $x$ 和速度可比于 $H$ 的坐标，直接满足 [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main) 的假设。在第二条中，各坐标速度与 $\alpha_j$ 可比，因而两点间的坐标差也与 $\alpha_j|\Delta x|$ 可比。由 499 式 (1) 和当前各量的变化范围，任意 $u$ 均有
$$
                       H\asymp_D B(p_u)\prod_j\alpha_j^{\nu_j}.
$$
把 $x$ 作为速度一的额外坐标，增加指数 $2-\sum_j\nu_j$。总次数成为二且值不变。按 [495 末段](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#same)，将各非零指数拆成绝对值至多一的同号份，当前部分和至多一时优先选正份，超过一时优先选负份。所有部分和均在 $[0,2]$ 内。需要的份数 $r$ 有仅依赖描述复杂度的上界。故 (3) 满足 495 的带商弦高条件，空积情形也包括在内。

<a id="english"></a>

## English proof

On an open arc as in [499](499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#english) take a nondegenerate closed interval $I=[a,b]$ where $|h|$ and every $|\delta_j|$ each vary by a factor at most $1+1/8$. Here $p=(x,f(x))$, $s=f'(x)$ and $h=f''(x)$. Write $H,\alpha_j$ for their positive minima. Using only $a,b$ and the predetermined functions from 499, form a bounded list of scalar coordinates on the whole plane. Either one is strictly monotone on the graph with absolute derivative in $[H/2,3H]$, or each factor has such a coordinate with absolute derivative in $[\alpha_j/2,2\alpha_j]$. The list does not use the row or any of its unknown slopes or scales.

For $\delta_j=s-g(x)$, $g(x)=u_j(x,f(x))$, if $|h|/2\le |g'|\le 2|h|$ throughout, use $u_j$ for the first alternative. Otherwise the subdivision in 499 gives $|g'|<|h|/2$ throughout or $|g'|>2|h|$ throughout. In both cases $|g'|\le2|h-g'|=2|\delta_j'|$. List
$$
                   A_{j,c}(x,y)=y-(x-c)u_j(x,y),\quad c=a,b .
$$
Use $c=a$ if $|\delta_j'|$ is nonincreasing and $c=b$ if nondecreasing. Monotonicity and the fixed sign of $\delta_j$ give
$$
        |x-c||\delta_j'(x)|\le
             \left|\int_c^x|\delta_j'(t)|\,dt\right|
              =|\delta_j(x)-\delta_j(c)|\le\alpha_j/8 .
$$
Hence the derivative $\delta_j-(x-c)g'$ has the required sign and size. For $\delta_j=v_j(x,f(x))$ list $(x-c)v_j(x,y)$ at both endpoints instead. Its derivative is $\delta_j+(x-c)\delta_j'$ and the same argument works. Endpoints can be chosen separately per factor and need not be labels of the row. $\square$

For $x_i<x_u<x_l$ the signed vertical chord displacement has the sign of $h$. By the linear interpolation remainder its magnitude lies between $H/2$ and $9H/16$ times $(x_u-x_i)(x_l-x_u)$. In the first alternative use $x$ and the coordinate of speed comparable with $H$ in [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#english). In the second, coordinate gaps are comparable with $\alpha_j|\Delta x|$ and $H\asymp_D B(p_u)\prod_j\alpha_j^{\nu_j}$ at each label by 499. Include the unit-speed coordinate $x$ with exponent $2-\sum_j\nu_j$. Split nonzero exponents into same-sign pieces of magnitude at most one. At partial sum at most one take a positive piece, and above one take a negative one when available. The total is two, so the partial sums stay in $[0,2]$. The bounded number of pieces and the chord estimate give the hypotheses of [495](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#english), also for an empty initial product.
