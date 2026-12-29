# 2053　短段上的有理次数可以统一选择，初始状态允许逐段重置

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [按序切分](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#piece) · [读数的精度](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) · [整数高度的例子](2021_concave_steiner_squaring_chains_and_bounded_degree_menelaus_slope_locking.md#main) · [有限核验](../experiments/handbook_20261223/ordered_piece_cuts_and_rational_resets.py) · [English proof](#english)

<a id="main"></a>

## 1　次数的幂不依赖段长的幂

假设上极限主幂为 $3/2$，用 [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#main) 的早段及单向的排序。固定 $k$ 和 $0\le\rho<\theta<1$。一段可用至多 $k$ 个任意实数，称为本段参数。中心的两坐标另给。一个短有理式指这些输入上的两个整式之商，实际分母非零，两个整式总次数各至多 $m^\nu$、系数和范数的对数各至多 $m^\rho$。零式的对数预算自动合格。每次读取可单独选有理式。

**定理。** 存在仅依赖 $k,\rho,\theta$ 的 $\nu>0$。对每个固定 $0<\lambda<1$，存在 $\sigma>0$ 使下述结论成立。若全图合计至多 $m^{4-\lambda}$ 个按序的段，段内每个选定的邻居参数都可用本段短有理式读至误差 $\exp(-m^\theta)$，则成功旗数至多 $m^{4-\sigma}$。允许在排序前略去全部不检验的旗。

这里 $\lambda$ 可以在 $\nu$ 固定**以后**再取任意小常数。直接把随 $\lambda$ 增长的全部中间变量作为局部量词，没有给出这种次序。

**证明。** 假设有 $m^{4+o(1)}$ 面成功旗。按 [2052 第 2、3 节](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#piece)，底尺度用 $T=m^{\lambda/2}$，每个中心副本只用一个地址。该处的整行切分可统一取 $\beta=1/20$。选出的组数至多 $T^{1+2\beta+o(1)}\le(T^{2+\beta})^{2/3}T^{-1/5}$。故 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 用 $\delta=1/5,\eta=\beta/3$ 给出一个与 $\lambda$ 无关的常数 $K$，只需 $K$ 个组就可开始后续生成。每组给 $k$ 个真实参数及两个中心坐标，公共参数总数至多 $p=K(k+2)$。如 2052，第一个邻居参数由输入公式给出，另一个坐标用真实中心的仿射关系。随后只做两邻居操作。

至根的轮数只依赖固定的 $\lambda$ 及以上常数。任一输出都可**直接**写成这 $p$ 个数上的一个有理式。每次四则运算对分子分母的总次数上界至多取两输入上界之和，对对数系数和上界至多再加 $\log 2$。所有用于连线、求交的实际近似输入分母非零，因为误差至多 $m^{O_\lambda(1)}(\tau+e^{-m^\theta})$，每次横距或斜率差至少 $1/m$。初始有理式只在真实参数上使用，不需分母下界。最终次数及对数预算可取
$$
              D_*=O_\lambda(m^\nu),\qquad H_*=O_\lambda(1+m^\rho).
$$
用分母非零及一次交叉相乘定义每个输出，局部量词数为零。

以 $p$、零局部量词和 $\epsilon=1/4$ 取 [1901 第一项](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的常数 $C_0$。它不依赖 $\lambda$。取 $0<\nu<(\theta-\rho)/(4(C_0+1))$，则对任意固定的 $\lambda$，
$$
           (D_*+2)^{C_0}(H_*+\log(2m))=o(m^\theta).
$$
而在根的一侧有至少 $m^{2.7-o(1)}$ 个标号两坐标均可如此读出，违反该项。由子列反证即得固定幂损失。$\square$

<a id="matrix"></a>

## 2　任一固定维的矩阵递推

固定维数 $r$、参数个数 $k$ 和 $0\le\rho<\theta<1$。在同一中心按顺序取一段标号，为该段任选 $\zeta\in\mathbb R^k$ 及初始 $z_0\in\mathbb R^r$，令
$$
           z_j=A_j(\zeta) z_{j-1},\qquad
            v_j=\frac{c_j(\zeta)z_j}{d_j(\zeta)z_j}.
$$
$a$ 为任一矩阵或行向量条目时，允许 $a$ 是 $\zeta$ 和中心坐标上的整系数有理式，分子分母各有次数至多 $m^\alpha$、对数系数和至多 $m^\rho$。所有实际除法有定义。不同位置的矩阵、行向量和所用公式均可不同。每次重置 $\zeta,z_0$ 另算一段。若每个 $v_j$ 与真实参数相差至多 $\exp(-m^\theta)$，则存在仅依赖 $r,k,\rho,\theta$ 的 $\alpha>0$，使对任意固定 $\lambda>0$，合计至多 $m^{4-\lambda}$ 段只能覆盖 $m^{4-\sigma}$ 面旗，$\sigma>0$ 可依赖 $\lambda$。

取 $\rho'=(\rho+\theta)/2$。用第 1 节在 $k+r,\rho',\theta$ 下的 $\nu$，固定 $0<\alpha<\min(\nu/4,(\rho'-\rho)/3,1/4)$。将每段再切成长度最多 $\lfloor m^\alpha\rfloor$ 的小段，每一小段以它之前的实际状态为初值。这只需
$$
                  m^{4-\lambda}+m^{4-\alpha+o(1)}
                       \le m^{4-\min(\lambda,\alpha)/2}
$$
段。在每步将矩阵条目的分母一起清掉，引入的标量在最后比值中消去。分子与分母两行一起清分母。每步清分母后次数 $O_r(m^\alpha)$、对数系数和 $O_r(1+m^\rho)$。矩阵乘法每项至多相加 $r$ 项，故小段中任一比值的次数至多 $O_r(1+m^{2\alpha})$，对数预算至多 $O_r(m^\alpha(1+m^\rho))$。它们落在第 1 节的界内，得证。矩阵不要求可逆。求值时状态可以任意伸缩，只需不改动读数且不破坏后续定义。

<a id="gaps"></a>

## 3　两个直接检验

* 允许相继的邻居参数满足不同的分式线性递推 $t_{j+1}=(a_j t_j+b_j)/(c_j t_j+d_j)$。只要系数有第 2 节的短表示，用 $r=2$ 的齐次列即可。这里要求实际轨道或一条一致逼近它的轨道，单步残差小不能自动代替整段逼近。
* 令 $g_j=t_{j+1}-t_j$。若一段的相邻间距比 $g_{j+1}/g_j$ 都在同一组 $k$ 个任意实参数和中心坐标上有这种短有理表示，则用状态 $(t_j,g_j,1)$，按 $t_{j+1}=t_j+g_j$ 及 $g_{j+1}=(g_{j+1}/g_j)g_j$ 更新。首项可用恒等更新，最后只需由倒数第二项和最后一个已知间距得到末项。特别地，在每个中心的整个列表中，若除了少数断点外所有比值均是至多 $m^\rho$ 位的有理数，则断点合计至少为 $m^{4-o(1)}$ 个。否则用每个失败的比值切开一次，外加每中心的起始段，违反第 2 节。比值位长预算还可用任一略大的 $\rho<1$ 吸收常数。

这些是对假设达到 $3/2$ 的表的顺序限制。结论允许断点集占比趋零，不给出正比例断点。

---

<a id="english"></a>

# A uniform degree allowance on short pieces and repeated resets of a projective state

## 1. Choosing a degree exponent before choosing the length scale

Suppose the upper limiting exponent is $3/2$ and use the one-sided order of [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#main). Fix $k$ and $0\le\rho<\theta<1$. Give each piece up to $k$ arbitrary reals in addition to its center coordinates. Each reading may choose a new rational expression in these inputs with nonvanishing denominator. Both integer polynomials have total degree at most $m^\nu$ and log coefficient sum norm at most $m^\rho$, with the zero polynomial automatically within budget.

**Theorem.** There is $\nu>0$ depending only on $k,\rho,\theta$ such that for every fixed $0<\lambda<1$ there is $\sigma>0$ with the following property. At most $m^{4-\lambda}$ ordered pieces in total, with each selected neighbor parameter readable in its piece to error $\exp(-m^\theta)$, account for at most $m^{4-\sigma}$ flags. One can skip all untested flags before ordering.

The length exponent $\lambda$ can be arbitrarily small **after** $\nu$ has been fixed. Retaining all intermediate variables as quantifiers would introduce a dependence on $\lambda$.

**Proof.** Suppose there are $m^{4+o(1)}$ successful flags. Use [2052, Sections 2–3](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#piece) at bottom scale $T=m^{\lambda/2}$ with one address per center copy. For the whole-line cut take $\beta=1/20$. The group count is at most $T^{1+2\beta+o(1)}\le(T^{2+\beta})^{2/3}T^{-1/5}$. Apply [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) with $\delta=1/5,\eta=\beta/3$. At most $K$ initial groups suffice, for a constant $K$ independent of $\lambda$. Use at most $p=K(k+2)$ common reals including the true center coordinates. The first neighbor parameter comes from its formula and the second coordinate from the true center. Only ordinary two-neighbor steps follow.

The number of rounds to the root is bounded in terms of $\lambda$ and the fixed data. Each output is directly a rational expression in the $p$ common reals. Arithmetic operations add the bounds on numerator and denominator degrees, and add the log norm bounds with at most an extra $\log 2$. At joins and intersections the actual approximate inputs have nonzero divisors by the $1/m$ separation and errors of at most $m^{O_\lambda(1)}(\tau+e^{-m^\theta})$. The initial expressions are evaluated only at true parameters, requiring no lower bound on their denominators. Final budgets are
$$
              D_*=O_\lambda(m^\nu),\qquad H_*=O_\lambda(1+m^\rho).
$$
Require a nonzero denominator and cross-multiply to define the output without local quantifiers.

Take $C_0$ from part 1 of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) for $p$, zero quantifiers and $\epsilon=1/4$. It is independent of $\lambda$. Choose $0<\nu<(\theta-\rho)/(4(C_0+1))$. For every fixed $\lambda$,
$$
           (D_*+2)^{C_0}(H_*+\log(2m))=o(m^\theta).
$$
At least $m^{2.7-o(1)}$ labels on one side at the root have both coordinates so readable, contradicting that result. A subsequence argument gives the fixed power loss. $\square$

## 2. Fixed-dimensional matrix products

Fix $r,k$ and $0\le\rho<\theta<1$. For an ordered piece at one center choose $\zeta\in\mathbb R^k$ and an initial state $z_0\in\mathbb R^r$. Use
$$
            z_j=A_j(\zeta)z_{j-1},\qquad
            v_j=\frac{c_j(\zeta)z_j}{d_j(\zeta)z_j}.
$$
Every entry of a matrix or row may be a rational expression in $\zeta$ and the center coordinates with integer numerator and denominator of degree at most $m^\alpha$ and log norm at most $m^\rho$. All divisions are defined. Matrices, rows and formulas may change every time. Resetting $\zeta,z_0$ starts a fresh piece. Suppose $v_j$ agrees with each actual parameter to error $\exp(-m^\theta)$. There exists $\alpha>0$ depending only on $r,k,\rho,\theta$ such that for every fixed $\lambda>0$, at most $m^{4-\lambda}$ pieces cover at most $m^{4-\sigma}$ flags for some $\sigma>0$ possibly depending on $\lambda$.

Take $\rho'=(\rho+\theta)/2$ and let $\nu$ come from Section 1 with $k+r,\rho',\theta$. Fix $0<\alpha<\min(\nu/4,(\rho'-\rho)/3,1/4)$. Split again into pieces of length at most $\lfloor m^\alpha\rfloor$ and supply the actual state immediately before each piece. The new count is at most
$$
                 m^{4-\lambda}+m^{4-\alpha+o(1)}
                         \le m^{4-\min(\lambda,\alpha)/2}.
$$
Clear denominators jointly within each matrix. The scalar factors cancel in the final ratio. Clear the two output rows together. A step costs degree $O_r(m^\alpha)$ and log norm $O_r(1+m^\rho)$. Matrix multiplication sums at most $r$ terms per entry. Thus the total degree is $O_r(1+m^{2\alpha})$ and the log norm is $O_r(m^\alpha(1+m^\rho))$, within the bounds of Section 1. Invertibility is unnecessary. Rescaling a state is harmless provided all ensuing readings remain defined and unchanged.

## 3. Two tests

* Consecutive parameters may follow fractional linear rules $t_{j+1}=(a_jt_j+b_j)/(c_jt_j+d_j)$ with different coefficients each time. Use $r=2$ in homogeneous coordinates with the coefficient budgets of Section 2. This requires the actual trajectory or one approximating the entire piece. Small one-step residuals alone do not imply such an approximation.
* Put $g_j=t_{j+1}-t_j$. If all consecutive gap ratios $g_{j+1}/g_j$ on a piece are such short rational expressions in the same $k$ reals and the center coordinates, use state $(t_j,g_j,1)$ with $t_{j+1}=t_j+g_j$ and $g_{j+1}=(g_{j+1}/g_j)g_j$. Use the identity for the first output and the final known gap for the last update. In particular, across complete lists at all centers there must be at least $m^{4-o(1)}$ positions where the ratio is not a rational of at most $m^\rho$ bits. Otherwise cut once at each failure and add one initial piece per center, contradicting Section 2. Constants in the bit budget can be absorbed by slightly increasing $\rho$ below 1.

These are order restrictions under the $3/2$ hypothesis. The exceptional positions may still have vanishing proportion.
