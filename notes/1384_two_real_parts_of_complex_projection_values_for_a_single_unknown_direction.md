# 1384　一份未知投影方向同时控制两份复例外值的实部

2026-12-24 UTC · 手册第 2 问 · [内插乘积界](1380_two_separated_gaps_and_a_product_bound_for_the_interpolation_errors.md#product) · [移心](1381_removing_the_constant_part_of_an_interpolated_row_at_a_gap.md#shift) · [偏导读数](1382_extracting_a_row_by_higher_physical_derivatives_when_the_two_scales_go_in_opposite_directions.md#apply) · [双盒引理](1383_a_complex_projection_value_for_two_translated_boxes_with_opposite_polynomial_dependence.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一次失败后必须存在的两个投影值

沿用 1380–1382。两批工作组同用 $m$ 个预选锚点以及 $i=L,U=L+1$ 两份空出一个点的测试，第二批另留出一段更晚的组。考虑两批各有一个标号 $v,w$，分别对这两个测试都满足 1382 式 (1)、(2)。用 1381 的移心。对每个 $i$ 取
$$
               F(x,y)=C_i(\zeta_i+p x+q y).
$$
取 1383 的 $b=-\kappa_i,\ a=-\rho_i$ 和 1381 式 (6) 的四个尺度。于是
$$
 \begin{split}
   |X_A|&\asymp g(v)/|\lambda_i(v)|,\qquad
   |Y_B|\asymp h(w)/|\lambda_i(w)|,\\
   |b|+|Y_A|&=O_m(E(v)/|\lambda_i(v)|),\qquad
   |a|+|X_B|=O_m(D(w)/|\lambda_i(w)|).
 \end{split}
$$
由 1380 式 (2)，1383 式 (1) 两个比值均为 $O_m(1/H)$。取 $H$ 对次数上界及维数充分大。双盒引理表明，每个 $i$ 都存在归一化投影例外值，其绝对值至多为 $|Y_B|$。

取非零实线性形式 $\psi$，使 $\psi(p)=0$，并选择其两个系数之一归一化为一。因 $p,q$ 线性无关，$\psi(q)\ne0$。投影变量为 $\psi(Y)$ 时，1383 的例外集经 $y\mapsto\psi(\zeta_i)+\psi(q)y$ 变换。故 $C_i$ 有一个投影例外值的**实部** $b_i$ 满足
$$
       |b_i-\psi(\Lambda a_i)|
          \le |\psi(q)|\left(|\gamma_i|+
                       2h(w)/|\lambda_i(w)|\right)
          \le 3|\psi(q)|h(w)/|\lambda_i(w)|.                         \tag{1}
$$
这里用了 1380 第一行在第二批对 $h$ 的估计。没有要求两份例外值同为实根，所用的实投影方向却完全相同。

对 $j\ne L,U$ 任取 $b_j=\psi(\Lambda a_j)$。任一更晚的第二批标号 $w'$ 满足
$$
          \psi(y(w'))-\sum_j \lambda_j(w') b_j
                =\psi(q)h(w')\big(1+O_m(1/H)\big).                  \tag{2}
$$
因为 $i=L,U$ 都在第二个缺口之前，$|\lambda_i|$ 为 $u_K$ 的固定倍数乘 $1+O_m(1/H)$，而 $h/u_K$ 跨组至少增长 $H/2$。式 (1) 的两项误差相对于右端主项都变小。不需要求出 $p,\psi,\Lambda$ 或任一 $\zeta_i$。

<a id="dimension"></a>

## 2　投影值实部不花新的参数

写 $\psi=(1,\theta)$ 或 $(\theta,1)$，配上另一个物理坐标作纤维变量。对每份固定实曲线先取无平方因子部分，用实系数，因为共轭因子可一并取。再作该行列式为 $\pm1$ 的坐标变换。在有限种纤维次数和例外多项式次数下，1383 的例外多项式 $D_i(\theta,z)$ 是次数有界的二元实多项式。按关于 $z$ 的实际次数分开，首项系数非零。无根的常数分支略去。置
$$
            E_i(\theta,b)=
               \operatorname{Res}_z(D_i(\theta,z),D_i(\theta,2b-z)).
$$
对每个这样的 $\theta$，$E_i(\theta,\cdot)$ 非零。它的根只来自两根的半和。由于共轭也为根，投影例外值的实部必为这个多项式的根。允许一重根与其自身配对。以上多项式次数均只依赖原次数 $B$。

将两条约束 $E_i(\theta,b_i)=0$ 同时施加在 $\theta,b_0,\ldots,b_{m-1}$ 上，其余 $m-2$ 份标量自由。限制于此的总次数至多 $e$ 的多项式函数空间维数为
$$
                             O_{m,B}((1+e)^{m-1}).                   \tag{3}
$$
确实，对每份 $E_i$ 再按实际次数分支。把 $b_i$ 幂次降到该次数以下，统一乘上两份首项系数各自的 $e$ 次幂清分母。每次降幂只增加有界的 $\theta$ 次数，故余式中 $\theta$ 次数为 $O_B(1+e)$。清分母不改变分支上的函数秩。余下是 $\theta$、$m-2$ 个自由标量以及两份次数有界的幂，计数即得 (3)。最后对有界数目的分支相加。

现在把 (2) 左边作为每个标号的一份已知系数测试，用 1379 引理 3 在参数 $s$ 下覆盖。按 (3) 代价为 $O(s^{m-1}\log^{O(1)}(2s))$ 份锥，每份至多 $n/s$ 个异常标号。对适用的锥选绝对值和式中的最大项，就在更晚一批非异常标号上读出 $h$，仍只需固定种数的选择。$\square$

<a id="english"></a>

## English proof

Use the notation of 1380–1382 with projected indices $i=L,U=L+1$. Suppose there is a label $v$ in the first batch and a label $w$ in the early second batch giving the two small-coefficient conditions of 1382 for both omitted polynomials. For each $i$ apply 1383 to $F(x,y)=C_i(\zeta_i+px+qy)$ with shifts $b=-\kappa_i$, $a=-\rho_i$ and the four scales of (6) in 1381. We have $|X_A|\asymp g(v)/|\lambda_i(v)|$, $|Y_B|\asymp h(w)/|\lambda_i(w)|$. Also $|b|+|Y_A|=O_m(E(v)/|\lambda_i(v)|)$ and $|a|+|X_B|=O_m(D(w)/|\lambda_i(w)|)$. By (2) of 1380 the two ratios in the box lemma are $O_m(1/H)$. Hence each polynomial has a projection exception of magnitude at most $|Y_B|$ in these coordinates.

Take a real linear form $\psi$ annihilating $p$, with one coefficient normalized to one. The exception set for the physical projection by $\psi$ is obtained by $y\mapsto\psi(\zeta_i)+\psi(q)y$. Thus one real part $b_i$ of a complex exception satisfies (1) by the second-gap estimate for $\gamma_i$. For the other $m-2$ indices take $b_j=\psi(\Lambda a_j)$. For every later label $w'$ in the second gap we have (2) because $|\lambda_i|$ is a fixed multiple of $u_K$ up to small relative error, and $h/u_K$ grows between groups. The direction $\psi$ is common to the two exceptions.

Write $\psi=(1,\theta)$ or $(\theta,1)$, using the complementary physical coordinate as fiber coordinate. The coordinate change has determinant $\pm1$. Take the fixed squarefree part before the change. In each branch of fixed actual fiber and exception degrees the exception polynomial $D_i(\theta,z)$ has bounded degree and real coefficients. Skip nonzero constant branches. The polynomial $E_i(\theta,b)$ in Section 2 above is nonzero in $b$ for each such $\theta$, since its roots come only from half sums of two roots of $D_i$. Real parts are included by conjugation.

On the parameters $\theta,b_0,\ldots,b_{m-1}$ impose $E_i(\theta,b_i)=0$ for $i=L,U$. The dimension of polynomial functions of degree at most $e$ is $O_{m,B}((1+e)^{m-1})$. Indeed on each branch of fixed actual degrees reduce powers of the two constrained variables by their respective equations. Clear denominators by a common power $e$ of each nonvanishing leading coefficient. This costs $O_B(1+e)$ in $\theta$ degree and leaves bounded powers of the two constrained variables. Count monomials in $\theta$ and the $m-2$ other scalars and sum over the bounded number of branches.

Apply Lemma 3 of 1379 to the left side of (2), at cost $O(s^{m-1}\log^{O(1)}(2s))$ cones each with at most $n/s$ exceptions. On the applicable cone a largest summand reads $h$ on later nonexceptional labels up to a common unit, after a bounded choice of summand index. $\square$
