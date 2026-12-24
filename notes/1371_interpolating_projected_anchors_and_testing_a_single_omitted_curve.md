# 1371　用投影锚点内插，在每次计算中空出一条曲线

2026-12-24 UTC · 手册第 2 问 · [曲线锚点](1370_obtaining_one_plane_curve_per_projected_anchor_by_leaving_a_flat.md#curves) · [有限锥覆盖](1369_a_finite_cone_cover_for_polynomial_tests_at_the_parameter_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　内插误差在中间组上自动变小

沿用 1370 的记号，假设 $g,h$ 在全维顺序中相邻，$g$ 在前。将锚点分在缺口两边，每个可见行各一组，保持行序。两批之间有许多工作组。在末尾缺失时，所有锚点均在工作组之前。首端缺失可同时倒转组和坐标次序。在内部缺失时，左、右最近可见下标记为 $L,J=L+1$。末尾缺失时只用 $L=m-1$。

由 $u$ 的比值分离，代表 $a_i$ 为一组基。记
$$
          a=\sum_i \lambda_i(a)a_i,\qquad
          \zeta_i=\Lambda a_i+p\alpha_i+q\gamma_i
$$
其中 $\zeta_i$ 为 1370 式 (4) 的曲线点。系数 $\lambda_i$ 是已知线性形式。对工作组中任意一列 $v=(a,y)$，写
$$
  y-\sum_i\lambda_i(a)\zeta_i
          =p\widetilde g(v)+q\widetilde h(v),\qquad
  \widetilde g=g-\sum_i\lambda_i\alpha_i,\quad
  \widetilde h=h-\sum_i\lambda_i\gamma_i .
$$
对充分大的 $H$ 一致有
$$
  |\widetilde g/g-1|+|\widetilde h/h-1|\le 10m/H.                    \tag{1}
$$

**证明。** 对有序的 $m$ 列，用 $u$ 坐标排成矩阵。行列式等于对角乘积乘 $1+O_m(1/H)$，因为每纠正一个相邻逆序就把乘积放大超过 $H$ 倍。用克拉默法则把 $a_i$ 换为 $a$ 再排序，若 $i\le L$，有
$$
      |\lambda_i(a)|=(1+O_m(1/H))\frac{u_L(a)}{u_i(a_i)}
                         \prod_{k=i+1}^{L}\frac{u_{k-1}(a_k)}{u_k(a_k)} .
                                                                       \tag{2}
$$
符号为 $(-1)^{L-i}$。右侧 $i\ge J$ 类似，前因子用 $u_J(a)/u_i(a_i)$，乘积为 $\prod_{k=J}^{i-1}u_{k+1}(a_k)/u_k(a_k)$，符号 $(-1)^{i-J}$。

若 $v'=(a',y')$ 在原锚点组 $A_i$，则 (2) 中的乘积至多 $u_i(a')/u_L(a')$，因为 $a_k$ 都在更后的组的预选区间内。把 $\alpha_i$ 的上界代入，以 $v'$ 取到该最大比值，
$$
           |\lambda_i(a)\alpha_i|
             \le 2u_L(a)\frac{g(v')}{u_L(a')}
             \le 3g(v)/H.
$$
最后一步用 1370 式 (2) 与 $g/F_L$ 的分离。右边用 $g/F_J$ 的反向分离，$h$ 也一样，得到 (1)。特别地对每个固定 $i$，$|\lambda_i|$ 在工作组上都等于已知正常数乘相邻侧的 $u_L$ 或 $u_J$ 再乘 $1+O_m(1/H)$。常数可以随 $i$ 及输入变化，组间不变。

<a id="test"></a>

## 2　只用其余曲线点的多项式

记 $C_i(Y)=P_i(a_i,Y)$，这是次数不超过 $B$ 的非零平面多项式，$C_i(\zeta_i)=0$。取
$$
  Y_i(v)=\frac{y-\sum_{j\ne i}\lambda_j(a)\zeta_j}{\lambda_i(a)}
        =\zeta_i+\frac{p\widetilde g(v)+q\widetilde h(v)}{\lambda_i(a)}.  \tag{3}
$$
第一式只用其余 $m-1$ 个曲线参数。考虑三个量
$$
       C_i(Y_i),\quad (\partial_1 C_i)(Y_i),\quad(\partial_2 C_i)(Y_i).  \tag{4}
$$
乘上 $\lambda_i^B$ 就成为各 $\zeta_j$ 的定次多项式，系数由输入标号和预选数据给出。由 1368，参数乘积 $\prod_{j\ne i}\mathcal C_j$ 上次数至多 $l$ 的函数空间维数为 $O_{B,m}((1+l)^{m-1})$。

给定 $s\ge2$，将三个量乘清分母后写成有界个单项式的线性评价。对 $3n$ 个评价一起应用 1369。所得选单有
$$
                       O(s^{m-1}\log^{O(1)}(2s))                     \tag{5}
$$
个锥，每个锥有至多 $3n/s$ 个异常标号，按三个测试取并。对应实际参数的一个锥，存在有界个非负系数 $d_l$，使每个非异常标号、每个测试的绝对值形如
$$
                         \sum_l d_l W_l(v).
$$
$W_l(v)$ 为非负的已知量，由该测试在生成向量上的绝对值再除以 $|\lambda_i(a)|^B$ 得到。只在分母非零处用。非零时选一最大项，给出常数倍的读数。导数的最大绝对值可先选一分量再按同样方式读。标号之间只要选中同一项，其未知比例就相同。选单不需要知道任何 $d_l$，也不需要把参数量抬到 $m$。这里可以对不同 $i$ 分别做选单，递归只按**各自的异常表**做，只有局部候选公式需要联立。

<a id="perturb"></a>

## 3　末端情形允许的锚点移动

假定两行均在末尾缺失。在一列较早的工作标号 $v_*=(a_*,y_*)$ 处，任选若干锚点，各移动
$$
            \zeta_i'-\zeta_i=
            \frac{p\widetilde g(v_*)x_i+q\widetilde h(v_*)y_i}
                 {\lambda_i(a_*)},\qquad |x_i|,|y_i|\le 3.          \tag{6}
$$
这里 $x_i,y_i$ 只是位移系数。对所有严格较后的工作组，仍有
$$
            y-\sum_i\lambda_i(a)\zeta_i'=p g'(v)+q h'(v),\qquad
           |g'/g-1|+|h'/h-1|=O_m(1/H).
$$
事实上，(2) 给出 $|\lambda_i(a)/\lambda_i(a_*)|\le2u_L(a)/u_L(a_*)$。两个缺失行除以 $u_L$ 后都增长至少 $H/2$ 倍。逐项代入 (6) 即可。无需新点在原曲线上，但要另外证明新点参数的函数空间增长仍够小。$\square$

<a id="english"></a>

## English proof

Assume the two missing rows $g,h$ of 1370 are consecutive, in that order. Put one projected anchor per visible row, with all working groups in the gap, or after all anchors for a terminal gap. Reverse both orders for an initial gap. Write $L$ for the nearest left visible index and $J$ for the nearest right if present. In the known projected basis $a_i$ write $a=\sum\lambda_i(a)a_i$.

Every ordered projected determinant in the $u$ coordinates equals its diagonal product times $1+O_m(1/H)$, by correcting adjacent inversions. Cramer's rule with the replacement column sorted into the gap gives (2) on the left, with sign $(-1)^{L-i}$. On the right use $u_J(a)/u_i(a_i)$ and the product of $u_{k+1}(a_k)/u_k(a_k)$ for $J\le k<i$, with sign $(-1)^{i-J}$. On the left the product is at most $u_i(a')/u_L(a')$ for any original column in the anchor group $A_i$, by separation of the prescribed interval bounds. Taking the column $v'$ maximizing $g(v')/u_i(a')$, the bound on $\alpha_i$ in 1370 gives
$$
        |\lambda_i(a)\alpha_i|\le2u_L(a)g(v')/u_L(a')\le 3g(v)/H .
$$
The last estimate uses alignment and separation in the full system. Apply the reversed comparison on the right, and the same argument for $h$, to obtain (1).

The point (3) uses only the other $m-1$ curve parameters. Evaluate the omitted curve polynomial and its two partial derivatives there. After multiplying by $\lambda_i^B$ these are linear evaluations of a bounded list of monomials in the parameters. Their domain is a product of $m-1$ plane curves. By 1368–1369 we have (5) cones at parameter $s$, each with at most $3n/s$ exceptional labels for all three evaluations. On the appropriate cone each absolute value is a sum of a bounded number of known nonnegative functions of the label multiplied by unknown nonnegative coefficients common to the labels, after division by $|\lambda_i|^B$. A largest term gives the value up to a bounded factor. Different omitted indices have separate exception lists. Only the local formulas require simultaneous choices.

For a terminal gap one may move the anchors as in (6) at an earlier working column. At later groups (2) bounds every ratio $|\lambda_i(a)/\lambda_i(a_*)|$ by $2u_L(a)/u_L(a_*)$. Both missing coordinates divided by $u_L$ grow by at least $H/2$. Thus after the move the two residuals still agree with the true missing coordinates to relative error $O_m(1/H)$. The moved points will need a separate parameter count. $\square$
