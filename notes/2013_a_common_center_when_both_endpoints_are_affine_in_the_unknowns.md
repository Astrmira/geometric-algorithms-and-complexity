# 2013　两个端点都关于未知系数仿射时，在整个矩阵上选共同中心

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [固定消元矩阵的做法](1994_affine_anchor_equations_for_adjacent_unread_rows.md#main) · [同号约束](2010_reading_cones_control_the_differentials_of_all_tests.md#main) · [物理方向](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#shear) · [有限核验](../experiments/handbook_20261223/log_cones_and_ordered_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　一个附加条件下的读数界

取 $d=t+k,\ k\ge2,\ t\ge1,\ e=k-2,\ n=d-1$。输入为 $(a,z,y)$，$a$ 为 $t$ 维投影齐次列，$z\in\mathbb R^e,\ y\in\mathbb R^2$。用 $v$ 表 $a,z$ 拼成的 $n$ 维列。设
$$
            \Lambda=[L\ B],\qquad
                  y_1-\Lambda_1 v=w,\qquad |w|\asymp G>0 .
$$
另有尺度 $H>0$，$H/G$ 在有序组间按足够大的倍数递增或递减。给定一份预选的有限表，每项由二元行 $N(a)$ 和标量 $D(a,B)$ 给出。它们关于 $a$ 的次数有界。$D$ 对 $B$ 仿射，$N$ 不用 $B$。允许各标号选择不同的表项，要求对某一个公共实数 $r$，
$$
 \begin{split}
     &N_2\ne0,\qquad |-N_1/N_2-r|\asymp H/G ,\\
     &|N(a)La+D(a,B)|\le\delta |N_2| H,\\
     &|N(a)(y-Bz)+D(a,B)|\le\delta |N_2| H .                          \tag{1}
 \end{split}
$$
$\delta>0$ 充分小。这里 **两份** 表达式都是未知矩阵 $\Lambda$ 的仿射函数，比只要求关于末两维仿射更强。

**定理。** 在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部预选框架内，若 $d\ge2k$，则按任意附加子表指数
$$
                                P>\max(t,2e)                         \tag{2}
$$
可以读出 $G$ 至固定倍数及有界个共同正单位。最后的编码维数是 $t$，没有实参数。若第二端的每个模板另只用 $B$ 的至多 $c$ 个固定线性组合，(2) 中的 $2e$ 可换成 $c$，允许每个模板有不同组合。

这里和下文均需足够长的组及固定正比例的标号。原有分割、选组、正组合的费用条件仍须分别检查。一般消元多项式不保证有 (1) 的仿射性。

<a id="center"></a>

## 2　将两个锥的限制相交

把 $\Lambda$ 及常数一拼成 $z_0=(\operatorname{vec}\Lambda,1)$。将 (1) 中两端的仿射式用这个末坐标齐次化。第一端只用投影 $a$，第二端只用 $B$，故按 [2010 第 2 节](2010_reading_cones_control_the_differentials_of_all_tests.md#two) 的两份选锥，可以在除去少量例外以后，得到预选的两个多面锥，实际向量在其中，各自的相应测试在所用锥上没有严格反号。两类都可用一次单项式。对第一端，从全部投影代表的同号锥中只取实际所用的至多固定多条生成元的正张成，保证锥本身的复杂度有统一界。第二端锥也有定长生成表。把锥沿相应线性映射取逆像，再取交，并交上末坐标非负的闭半空间。得到 $\mathcal C$。它完全由预选数据给出，所有实际使用的测试在 $\mathcal C$ 上各自同号。对于附加情形，对每个模板的 $c$ 维参数锥分别选取，逆像一起相交。子表费用相加。

为消除直线，给 $\mathcal C$ 再交上一个含 $z_0$ 的坐标正交象限。取实际表示
$$
       z_0=\sum_{i=1}^b\lambda_i (M_i,\tau_i),\qquad
       \lambda_i>0,\quad \tau_i\ge0,\quad b\le 2n+1 .
$$
$M_i$ 按矩阵写，来自极射线，可用预选数据枚举。象限内锥以坐标绝对值之和为一截取即为紧多面体，故可作此选择。即使模板很多，表示长度 $b$ 只受环境维数限制。选 $i_0$ 使 $\lambda_{i_0}\tau_{i_0}\ge1/b$，令
$$
         \Lambda^0=M_{i_0}/\tau_{i_0},\qquad
                 X_i=\lambda_i(M_i-\tau_i\Lambda^0).
$$
则
$$
             \Lambda-\Lambda^0=\sum_i X_i,\qquad
                  |N(a)X_i v|\le 2(b+1)\delta |N_2| H .            \tag{3}
$$
确实，每个端点的齐次式 $T$ 在各生成元上同号，故 $|\lambda_i T(M_i,\tau_i)|\le|T(z_0)|$ 且 $|T(\Lambda^0,1)|\le b|T(z_0)|$。由 $\lambda_i\tau_i\le1$，得到 $|T(X_i,0)|\le(b+1)|T(z_0)|$。两端相减，$D$ 的全部系数抵消，剩下的正是 $N X_i v$。这给出 (3)，包括 $\tau_i=0$ 的情形。

<a id="read"></a>

## 3　用全部投影和全部自由坐标编码

将 $X_i$ 的第一、二行分别堆成 $W,V$，各有 $n$ 列。若叠起后列秩不足，加入坐标矩阵的足够小正倍数，令 (3) 的不等式在新行仍成立。实际标号有限且 $N_2 H$ 非零，故可以选择。新方向固定，倍率不参与编码，(3) 的和仍只用原来的项。由 (3)，对 $\rho=-N_1/N_2$ 有
$$
   |(\Lambda_1-\Lambda^0_1)u|\lesssim\|Wu\|_\infty,\qquad
                        \|Vv-\rho Wv\|_\infty\lesssim\delta H .
$$

按 [2002 第 2 节](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#origin) 在小比例一端预留一组，用投影代表及其 $N(a)$ 给出 $\rho_*$，使 $|\rho-\rho_*|\asymp H/G$。这是不含任何未知参数的有限选择，因为 $N$ 只用投影和预选模板。把 $V$ 换成 $V-\rho_* W$，各行的方向已知，每行共用的未知倍率消去。取
$$
                        b_*=n-t=k-1,\qquad n\ge2b_*+1 .
$$
按 [1992](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#proof) 及 [2002](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#main) 的奇数情形，在除去有界个组后可以选 $b_*$ 维核，编码 $\pi v$ 和 $y_1-\Lambda_1^0 v$，以 $\pi v$ 的一个非零分量齐次化。$\pi v=0$ 时直接用后一坐标。和 [1999 第 4 节](1999_removing_code_coordinates_paid_for_by_anchor_values.md#code) 相同，在核坐标及比例上求导，误差代价为 $O(\delta |Z|)$。这次 $\delta$ 出现在矩阵束余量中。编码共 $n-b_*=t$ 维，预选的中心、核及斜率原点均无移动参数。故可用 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 的 $c=0$ 情形。分辨率按投影、参数锥和最后编码依次选取，(2) 的余量足以支付。$\square$

**条件的一个例子。** 若同一份测试为 $N Y+d(a)+N B\zeta(a)$，其中 $N$ 为该模板的固定行，$\zeta$ 有 $e$ 个分量，则标号端只有 $N B$ 的 $e$ 个实数。此时若满足 (1)，读数指数只须超过 $\max(t,e)$。没有从一般多项式分割推出这一特殊形式。

---

<a id="english"></a>

## A common center for the full matrix when both endpoint tests are affine in the unknowns

Take $d=t+k,k\ge2,t\ge1,e=k-2,n=d-1$. Stack the homogeneous projection $a$ of length $t+1$ and $z\in\mathbb R^e$ into $v$. Let $\Lambda=[L\ B]$, $|y_1-\Lambda_1v|\asymp G$ and $H/G$ be strongly separated between groups in either direction. At each label allow a preselected template with bounded-degree $N(a),D(a,B)$ where $N$ is a two-entry row independent of $B$ and $D$ is affine in $B$. Assume (1) with a common $r$ and small fixed $\delta$.

**Theorem.** In the local framework of Note 1978, if $d\ge2k$, reading $G$ up to bounded factors and common units needs only additional exponent $P>\max(t,2e)$. The final code uses $t$ coordinates and no moving parameters. If each second-endpoint template uses at most $c$ fixed linear combinations of $B$, possibly different per template, replace $2e$ by $c$. The earlier partition and marking costs remain separate. General elimination does not ensure the required joint affinity.

**Proof.** Homogenize both tests on $z_0=(\operatorname{vec}\Lambda,1)$. Use the two cone choices of Note 2010, with degree-one monomials. The first test uses only the projection and the second only $B$. After the indicated exceptions, each test has no opposite strict signs on its selected cone. For the first batch retain just the cone generated by the bounded number of generators used at the actual vector. Pull the cones back by the respective linear maps and intersect with each other, the nonnegative last halfspace and an orthant containing $z_0$. For the additional assertion select the smaller parameter cones separately per template, pulling back and intersecting all of them. Sublists add.

The intersection is pointed. Slicing at unit sum of absolute coordinates gives a compact polytope. Express $z_0=\sum_i\lambda_i(M_i,\tau_i)$ using $b\le2n+1$ prelisted extreme rays, with $\lambda_i>0,\tau_i\ge0$. Choose $\lambda_{i_0}\tau_{i_0}\ge1/b$ and put $\Lambda^0=M_{i_0}/\tau_{i_0}$, $X_i=\lambda_i(M_i-\tau_i\Lambda^0)$. Then $\Lambda-\Lambda^0=\sum_i X_i$. For either homogenized test $T$, sign coherence gives $|\lambda_i T(M_i,\tau_i)|\le|T(z_0)|$ and $|T(\Lambda^0,1)|\le b|T(z_0)|$. Since $\lambda_i\tau_i\le1$, we obtain $|T(X_i,0)|\le(b+1)|T(z_0)|$. Subtracting cancels all terms of $D$, giving (3).

Stack the first and second rows of $X_i$ as $W,V$. Ensure full stacked column rank if necessary by appending small positive multiples of coordinate matrices satisfying the bound in (3). This is possible on the finite list with $N_2 H\ne0$. The sum representation still uses just the original terms. Thus $|(\Lambda_1-\Lambda^0_1)u|\lesssim\|Wu\|_\infty$ and $\|Vv-\rho Wv\|_\infty\lesssim\delta H$ for $\rho=-N_1/N_2$.

Using a group at the small-ratio end, take a projected representative and its $N(a)$ as in Note 2002 to obtain $\rho_*$ with $|\rho-\rho_*|\asymp H/G$. This finite choice has no unknown real parameters. Replace $V$ by $V-\rho_* W$. Each row direction is known because the common multiplier cancels. Put $b_*=n-t=k-1$. Since $n\ge2b_*+1$, Notes 1992 and 2002 give a $b_*$-dimensional kernel outside boundedly many groups. Code $\pi v$ and $y_1-\Lambda^0_1v$ normalized by a nonzero entry of $\pi v$, using only the latter corrected coordinate if $\pi v=0$. As in Note 1999 the differential error is $O(\delta |Z|)$, now with $\delta$ in the pencil residual. The $n-b_*=t$ coordinates use no moving parameters. Note 1989 applies at $c=0$. Choose the projection, parameter and code resolutions in turn. $\square$

For example $N Y+d(a)+N B\zeta(a)$ with $N$ fixed per template has only the $e$ entries of $NB$ at the second endpoint. When (1) holds the added reading exponent need only exceed $\max(t,e)$. This special form is an additional hypothesis.
