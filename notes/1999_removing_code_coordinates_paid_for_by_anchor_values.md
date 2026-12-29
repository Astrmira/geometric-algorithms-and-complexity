# 1999　给锚点付一个实参数，同时从编码删去一个坐标

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [斜率与截距](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#main) · [主元](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#main) · [移动编码](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) · [有限核验](../experiments/handbook_20261223/curvature_products_and_anchor_budgets.py) · [English proof](#english)

<a id="main"></a>

## 1　预选表所需的资料

沿用 [1995](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 至 [1998](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#main)。工作标号另有一对可由本标号和 $\theta$ 按预选公式给出的坐标
$$
                        y_1=L_1a+g,\qquad y_2=L_2a+h .
$$
$\theta$ 有 $c$ 个实参数，$h/g$ 在组间按充分大倍数分离。锚点共 $q$ 个，其中 $q_0$ 个指标在 $T_0$，有 [1997 式 (4)](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main)。$\delta$ 及 1998 的 $\epsilon$ 均预先取充分小，先定 $\epsilon$。假定
$$
                              m-2q+q_0\ge 2c+4 .                   \tag{1}
$$

**定理。** 在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部构造中，可按任意 $p>t=m-1$ 的新增子表费用读到 $g$，至固定倍数及有界个公共正单位。保留任意预定固定个有序组和每组的固定正比例即可。只要求 $U_i/h$ 在左、右段分别强递减和强递增。由 [1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main)，满足
$$
                           m\ge 9(2c+4)-4                          \tag{2}
$$
即能安排 (1)。单位个数与估计倍数不依赖全维树深度、投影分辨率或此前测试总份数。

<a id="subtract"></a>

## 2　先从输入和方程同时减去插值

取 $\theta$ 及 $q$ 个 $v_i=L_1a_i$ 为公共参数。若 [1998](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#main) 第一种估计适用，$|y_1-d_1|$ 在 $[3g/4,5g/4]$ 内，直接用 [1984 第 4 节](1984_a_finite_list_from_a_small_logarithmic_differential.md#reading) 及 [1976 第 4 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones)。所用参数数目 $c+q\le m-1$，由 (1) 得。即使有很多候选公式，量词消元后单式次数有统一界，对全部公式共用参数单项式及一份锥。以后可只处理第二种估计。确实每组保留一种情形的最多类，再取长的同类组序列即可。

取 1998 式 (3) 中的 $v'_i$，只在 $T_0$ 上使用。用 1997 的插值系数作
$$
 \begin{split}
        \bar a &=a-\sum_{i\in T_0}\lambda_i(a)a_i,\\
        d(a)&=\sum_{i\in T_0}\lambda_i(a)(v_i,v'_i)^\top,\qquad
        \bar y=y-d(a).
 \end{split}                                                        \tag{3}
$$
$\bar a$ 落在各 $U_i$（$i\in T_0$）的公共核内，其维数为 $m'=m-q_0$。在该核上用预选基写 $\bar a$，以 $\bar L$ 表 $L$ 的限制。$L a-\bar L\bar a-d(a)$ 的第一分量为零，第二分量的模由 [1997 式 (4)](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) 至多为 $C\delta h$。所以
$$
  \bar y_1=\bar L_1\bar a+g,\qquad
      |N(a)\bar L\bar a+d_0(a)|\le 2\epsilon h,\qquad
                       N(a)=(-\sigma,1),\quad |\sigma|\asymp h/g . \tag{4}
$$
此处 $d_0(a)=N(a)d(a)-d_2(a)$，用 1998 式 (2) 并取 $C\delta\le\epsilon$。第一分量精确，第二分量的误差仅进方程。并未宣称 $N,d_0$ 是 $\bar a$ 的函数，它们仍可用整个投影 $a$。

<a id="basis"></a>

## 3　在原投影上选代表，在较小空间中取基

用原 $t$ 维投影另作分割。对各代表、各个预选的有限值分支，在 $2m'$ 维矩阵空间取行
$$
                A(X)=N(a)X\bar a,\qquad
                        |A(\bar L)+d_0(a)|\le 2\epsilon h' .
$$
$h'$ 在包含工作标号全部 $h$ 的一个紧正区间内遍历。加坐标形式和足够大分母，从 $A/h'$ 中取行列式模最大的基，写成 $A_i/h'_i$。关于各未缩放行，取相应仿射方程的精确解 $D$，以及对偶矩阵 $Z_i$。这两者只依赖预选代表和测试、$\theta,(v_i)$ 及有限值选择。已选 $v'_i$ 是有限值，未另付参数。与 [1994 第 2 节](1994_affine_anchor_equations_for_adjacent_unread_rows.md#select) 一样，对固定的一套基，询问有没有合格的 $h'$ 和分支使 $|A(h'_i Z_i)|>h'$。这个检验仅关于原投影 $a$，故能在丢弃少量例外以后将行界传到实际标号。枚举基的选择时只取有限种未缩放行，区间端点、$h'_i$ 及 $\bar L$ 均不进入枚举。

把 $h'_i Z_i$ 的第一行堆成矩阵 $W$，第二行堆成 $V$。叠起后列满秩。由基上的仿射误差和工作处的行界，
$$
 \begin{split}
       |(\bar L_1-D_1)t'| &\le 4m'\epsilon\|Wt'\|_\infty
                                             &&(t'\in\mathbb R^{m'}),\\
       \|V\bar a-\sigma W\bar a\|_\infty&\le h
                                             &&(\text{各工作标号}).
 \end{split}                                                        \tag{5}
$$
矩阵中各行的方向去掉 $h'_i$ 后即知。行的模只在证明中使用。

<a id="code"></a>

## 4　只估第一行

令
$$
                        b_*=c+q-q_0+1 .
$$
由 (1)，$m'\ge 2(b_*+1)$。对 $W,V,\sigma,\bar a$ 用 [1992](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#main)。因 $|\sigma|\asymp h/g$，只需去掉有界个组。每个所需的核 $H$ 可由行方向预列，维数为 $b_*$。取 $\pi$ 满秩且核为 $H$。

若 $\pi\bar a=0$，在 1992 式 (1) 取 $t'=\bar a$、比例变化为零，由 (5) 得 $|(\bar L_1-D_1)\bar a|\lesssim\epsilon g$。直接读 $|\bar y_1-D_1\bar a|$。否则选非零分量 $\ell$，令 $\pi'\bar a$ 为余下分量，使用
$$
         u=\left(\frac{\pi'\bar a}{\ell},
                   \frac{\bar y_1-D_1\bar a}{\ell}\right)
                 \in\mathbb R^{m'-b_*}.
$$
$\ell$ 表示选中分量的数值。相应地 $\tilde a=\bar a/\ell=a_0(u)+t'$，$t'\in H$。以 $t'$ 的坐标及 $\sigma$ 为隐变量，按 [1993](1993_moving_codes_from_the_row_directions_of_two_linear_maps.md#proof) 取
$$
        E=V\tilde a-\sigma W\tilde a,\qquad
                    Z=u_{m'-b_*}-(\bar L_1-D_1)\tilde a=g/\ell .
$$
由 1992 和 (5) 得任意变化都满足
$$
          |dZ|\lesssim\frac{\epsilon}{|\sigma|}\|dE\|_\infty,
              \qquad \|E\|_\infty\le h/|\ell| .
$$
保范延拓给出 $dZ=\sum\mu_i dE_i$，$\sum|\mu_i E_i|\lesssim\epsilon |Z|$。故 [1990 第 3 节](1990_weak_nets_with_codes_moving_independently_for_each_target.md#differential) 读到 $|Z|$。另用同一批参数的锥读 $|\ell|$ 即可。这里始终用第一行，即使 $h$ 远大于 $g$ 也成立，因为 (5) 第一式里只有 $W$。

编码中的 $\pi,D_1,\bar a,\bar y_1$ 均可由预选数据、原标号和 $c+q$ 个参数给出，有限分支可全部预列。$W,V,\bar L_1$ 的实际数值仅作输出检验的公共系数。每个目标还只需有界种核和非零分量的选择，故单位数有统一界。由
$$
                        (m'-b_*)+(c+q)=m-1
$$
及 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main)，即得所需费用。投影及参数锥各级先定门槛常数，再取充分大分辨率。每一先前的有限选择可以另付一批子表，因 $p>t$ 可使各批的总费用任意小，子比值均至多 $R/2$。$\square$

---

<a id="english"></a>

## Paying one real parameter at an anchor and removing one coordinate from the code

In Notes 1995 to 1998 let the working coordinates $y_1=L_1a+g,\ y_2=L_2a+h$ be available from the label and $c$ parameters $\theta$. Assume $h/g$ is strongly separated between groups. Let $q=|T|,\ q_0=|T_0|$. Choose $\epsilon$ sufficiently small, then $\delta$ sufficiently small.

**Theorem.** If $m-2q+q_0\ge2c+4$, the local procedure of Note 1978 can read $g$ up to bounded factors and boundedly many positive common units at any additional cost exponent $p>t=m-1$. One may retain any prescribed fixed number of groups and a fixed positive proportion in each. With the left and right behavior of $U_i/h$ from Note 1997, $m\ge9(2c+4)-4$ suffices. Unit counts and factors are independent of depth, resolution and the earlier test count.

**Proof.** Pay for $\theta$ and $v_i=L_1a_i$, $i\in T$. In the first case of Note 1998, $|y_1-d_1|$ already estimates $g$ within fixed factors. Use Notes 1984 and 1976 with $c+q\le m-1$ parameters. The same parameter monomials serve all formulas by uniform individual degree bounds. Retain a majority case per group and a long common subsequence. It remains to treat the second case.

Use the finite estimates $v'_i$ from Note 1998 only for $i\in T_0$. Define $\bar a,d(a),\bar y$ by (3). The common kernel of the corresponding $U_i$ has dimension $m'=m-q_0$. Write $\bar a$ in a preselected basis there and $\bar L$ for the restriction of $L$. By (4) of Note 1997 the first component of $La-\bar L\bar a-d(a)$ vanishes and the second has modulus at most $C\delta h$. Thus (4) holds with $N=(-\sigma,1)$ and $d_0=Nd-d_2$, taking $C\delta\le\epsilon$. These coefficients may still depend on the whole original projection $a$.

Partition that original projection afresh. At representatives take all finite branches of the rows $A(X)=N(a)X\bar a$ in dimension $2m'$, using positive denominators $h'$ in a compact interval containing the actual $h$ and requiring $|A(\bar L)+d_0|\le2\epsilon h'$. Add coordinate forms with large denominators. Take a maximum absolute determinant basis $A_i/h'_i$. Let $D$ solve the selected affine equations exactly, and let $Z_i$ be dual to the unscaled rows. Both are given by the preselected data, $\theta,(v_i)$ and finite choices. The estimates $v'_i$ cost no further real parameters. For the fixed selected basis the test for existence of an eligible $h'$ and branch with $|A(h'_i Z_i)|>h'$ is false at all representatives. As in Note 1994 this is a test of the original projection alone and transfers outside a small exception. Enumeration uses only the unscaled rows.

Stack the first rows of $h'_i Z_i$ to form $W$ and the second rows to form $V$. Together they have full column rank, and the basis residuals and transferred tests give (5). Row directions need no $h'_i$.

Put $b_*=c+q-q_0+1$. The hypothesis gives $m'\ge2(b_*+1)$. Apply Note 1992 with $W,V,\sigma,\bar a$, losing boundedly many groups since $|\sigma|\asymp h/g$. Prelist the allowed kernels $H$ from row directions. Take a full rank $\pi$ with kernel $H$. If $\pi\bar a=0$, apply the pencil bound to $\bar a$ with zero ratio variation. By (5), $|(\bar L_1-D_1)\bar a|\lesssim\epsilon g$, so the corrected first coordinate suffices.

Otherwise use a nonzero component $\ell$ of $\pi\bar a$ and the other components $\pi'\bar a$ to code
$$
        u=(\pi'\bar a/\ell,\ (\bar y_1-D_1\bar a)/\ell).
$$
Write $\tilde a=\bar a/\ell=a_0(u)+t'$ with $t'\in H$. Use $t'$ and $\sigma$ as hidden variables in $E=V\tilde a-\sigma W\tilde a$ and $Z=u_{m'-b_*}-(\bar L_1-D_1)\tilde a=g/\ell$. By Note 1992 and (5),
$$
            |dZ|\lesssim(\epsilon/|\sigma|)\|dE\|_\infty,\qquad
            \|E\|_\infty\le h/|\ell|.
$$
Norm-preserving extension gives $dZ=\sum\mu_i dE_i$ with $\sum|\mu_i E_i|\lesssim\epsilon|Z|$. Read $|Z|$ by Note 1990, Section 3, and $|\ell|$ separately by the same parameter count. This estimates the first row even for very large $h/g$ since only $W$ appears in the first bound of (5).

The code uses only the original label, preselected data and $c+q$ parameters. Actual $W,V,\bar L_1$ occur only in the common output tests. Kernel and component choices per target are bounded in number. The code dimension plus parameter count is $(m'-b_*)+(c+q)=m-1$. Note 1989 applies. Choose each projection and cone resolution sufficiently large after its threshold constants. Since $p>t$, even summed over the earlier finite choices the new costs can be made arbitrarily small and all subratios at most $R/2$. $\square$
