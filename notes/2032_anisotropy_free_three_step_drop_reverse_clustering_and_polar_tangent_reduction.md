# 2032　两种枢轴统一的 Cramer 收缩与切向深度上界

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [四因子比较](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#main) · [跳步](2031_segre_quadric_doubling_cantor_gap_collapse_and_erdos_szekeres_norm_monotonization.md#main) · [有限核验](../experiments/handbook_20261223/five_dimensional_rapid_chains_and_polar_reduction.py) · [English proof](#english)

<a id="main"></a>

## 1　一次证明两种方向

在 [2029 式 (1)](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#main) 中取单位列。先去掉原行首尾各三项。可以保持组序，也可以将余下的行及四个因子的编号同时反序，式 (1)、(2) 在新记号下仍成立。记枢轴在当前次序中的位置为 $j\in\{2,3\}$。用 $n=g/\|g\|_2,\ \Delta_x=-\log_2 n(u_x)$。对任何两项
$$
              f_j(y)/f_j(x)=2^{\Delta_x-\Delta_y\pm E/50}.         \tag{1}
$$
不要求原始模长单调。反序仅用于接下来的代数估计，未声称反序后的步长仍满足原定义。

取任意 $4-j$ 个末端标号组成 $Z$，记 $L=\operatorname{span}\{u_z:z\in Z\}$。对位于它们之前的 $x_1<\cdots<x_j<y$，按列基 $(u_{x_1},\ldots,u_{x_j},u_Z)$ 展开 $u_y$。则前 $j$ 个系数分别满足
$$
                  |c_a|\le 2^{E/4+4}\,2^{\Delta_{x_a}-\Delta_y}.
                                                                    \tag{2}
$$
**证明。** 在 Cramer 分子中将替换列 $y$ 排回第 $j$ 位，设 $x_{j+1}=y$。取模后
$$
    |c_a|\le 2^{E/50}\prod_{i=a}^j f_i(x_{i+1})/f_i(x_i)
       \le 2^{E/50}\Gamma^{\sum_{i=a}^j(j-i)}
                    f_j(y)/f_j(x_a).
$$
第二步逐个应用 [2029 式 (2)](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#main)。因指数之和至多三，代入 (1) 即得。$\square$

<a id="radial"></a>

## 2　任意较早的 $j$ 项均可控制下一项

记 $R_x=\|\pi_{L^\perp}u_x\|_2$，这是到线性空间的正交距离。$R_x>0$ 由四列独立保证。置 $D_x=-\log_2 R_x,\ w_x=\Delta_x-D_x$。把 (2) 投影再取模，得
$$
     2^{w_y}\le 2^{E/4+4}\sum_{a=1}^j2^{w_{x_a}},\qquad
     w_y\le\max_a w_{x_a}+E/4+6.                                 \tag{3}
$$
所以在 $y$ 以前满足 $w_x<w_y-E/4-6$ 的标号至多有 $j-1$ 个。若 $\Delta$ 沿行每步增加至少 $100E$，则
$$
        R_y\le 2^{-98E}\max_{a\le j}R_{x_a}\qquad(E\ge 8).
$$
在 $Z$ 之前的序列中依次取长度 $j$ 的整块，各选距离最大的一项，所得距离逐项按上述因子下降。$j=3$ 时 $L$ 是末列张成的直线，$j=2$ 时 $L$ 是末两列张成的二维空间。

最后写 $\eta_x=\pi_{L^\perp}u_x/R_x$，取正交基先列 $L^\perp$，有精确分解
$$
 |\det(u_{x_1},\ldots,u_{x_j},u_Z)|
    =\operatorname{vol}_{4-j}(u_Z)
       \left(\prod_{a=1}^j R_{x_a}\right)
       |\det_{L^\perp}(\eta_{x_1},\ldots,\eta_{x_j})|.
$$
(3) 本身不需要用 $n(\eta_x)$ 代替完整读数。若 $L$ 中列很接近平行，这个替代要另控制 $n$ 在 $L$ 上的范数。

---

<a id="english"></a>

# Cramer contraction for either pivot and a bound for tangential depth

Normalize the columns and discard the first and last three entries so that every adjacent factor comparison of [2029](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#main) is available. Reversing the retained order and reversing the four factor indices together preserves both the determinant model and the comparisons. This use of reversal does not assert the original step condition in reverse. Write $j=2$ or $3$ for the pivot in the chosen order, $n=g/\|g\|_2$ and $\Delta_x=-\log_2 n(u_x)$. The normalized pivot ratios satisfy (1) by the original level errors.

Choose $4-j$ final labels $Z$, with span $L$, and $x_1<\cdots<x_j<y$ preceding them. Expand $u_y$ in the ordered basis from $x_1,\ldots,x_j,Z$. In Cramer's numerator for $c_a$, reorder $y$ to slot $j$. The factors change only at slots $a,\ldots,j$, giving the displayed product with $x_{j+1}=y$. At slot $i$ compare its growth ratio with that of $f_j$ at cost $\Gamma^{j-i}$. The resulting ratios telescope. The combined exponent of $\Gamma$ is at most three, proving (2) using (1).

Let $R_x$ be the norm of the projection to $L^\perp$, positive by independence. Put $D_x=-\log_2 R_x$ and $w_x=\Delta_x-D_x$. Project (2) and multiply by $2^{\Delta_y}$ to obtain (3) for every choice of the earlier $j$ entries. Thus at most $j-1$ earlier entries can have $w_x<w_y-E/4-6$. If successive $\Delta$ increase by at least $100E$, the distances contract by at least $2^{98E}$ from the maximum of any earlier $j$ entries for $E\ge8$. Taking maxima in successive disjoint blocks of size $j$ gives a contracting subsequence. The span is a line for $j=3$ and a two-dimensional space for $j=2$.

Finally the determinant factorization follows by using an orthonormal basis adapted to $L^\perp,L$ and normalizing each projected vector to $\eta_x$. Replacing the full normal reading by its projected part would require separate control of the restriction of $n$ to $L$, particularly when the final columns are nearly parallel.
