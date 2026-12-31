# 2331　逐行另选原点和单位的短有理位置，临界早图也只有平方量级

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2326](2326_propagating_bounded_spans_along_incidence_walks.md) · [2327](2327_a_rank_lower_bound_for_linear_prediction_errors.md) · [2330](2330_sublinear_interpolation_seeds_for_any_positive_row_exponent.md) · [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md) · [有限核验](../experiments/handbook_20261223/contact_selectors_masks_and_homogeneous_recovery.py)

<a id="main"></a>

<a id="s1"></a>

## 1　主结论和精度

假设一般平面弱网函数的上极限主幂为 $3/2$。下面都在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图上工作。把点或行中的一侧叫作位置，另一侧叫作行，写作
$$
               z_p=c_i t_p+d_i+O(\tau),
               \quad L=\ln(1/\tau)\ge m^{1-o(1)}
$$
如 [2321 第 2 节](2321_seven_thirds_for_rational_single_coordinate_predictions.md#s2)。若选原点为位置则 $t_p$ 为横坐标，若选原行为位置则 $t_p$ 为斜率。图有遗传关联界且两位置至多共一行。

**定理。** 固定 $0<\alpha\le1$，选取至少 $m^{2+\alpha}$ 个位置。取 $H\ge1$，$B>0$，满足对某个固定 $\xi>0$
$$
        \frac{\min(B,L)}{H+\ln(2m)}
                            \ge m^{\,1-\alpha/4+\xi}.              \tag{1}
$$
对充分大的 $m$，不可能在这些位置上同时做到下述预报。每条行 $i$ 可自选两个实数 $a_i,b_i$，行上每个入选位置可自选一个有理数 $r_{pi}$，分母与分子绝对值均至多 $e^H$，使
$$
                    |t_p-a_i r_{pi}-b_i|\le e^{-B}.                \tag{2}
$$
只须在每个入选位置保留的 $m^{1+o(1)}$ 条邻行上做到 (2)，每个位置可各自删去其余旗。行的原点和单位任意，不要求落在短表里。

特别地，$H=m^{o(1)}$、$B\ge m^{1-o(1)}$ 时，一张短有理数表能读出横坐标或斜率的标号数分别至多 $m^{2+o(1)}$。这也允许对每个标号独立选有理数。在 (2) 的逐行约定下，本定理数的是保有 $m^{1+o(1)}$ 个成功邻居的位置。对全局预报成功的位置，乘最大度即可得到 $m^{3+o(1)}$ 面旗。

[2321](2321_seven_thirds_for_rational_single_coordinate_predictions.md#s1) 在亚幂位长及更细的精度下，给整个增长参数表上的有理式 $7/3$ 界。本篇对有理数和行内相对位置把门槛降到平方，不要求水平位置本身在全局上有理。

<a id="s2"></a>

## 2　先证带齐次权的形式

可令 $T=\min(B,L)$。给每个入选位置一个非零实数 $\lambda_p$，要求 $|\ln|\lambda_p||\le T/20$，在其所有邻行上使用同一个值。写
$$
                       U_p=\lambda_p(t_p,z_p,1)^\top .
$$
每面保留旗用一根二维有理列 $w_{pi}$，按 [2327 第 1 节](2327_a_rank_lower_bound_for_linear_prediction_errors.md#s1) 共用分母计高度至多 $C(H+\ln(2m))$，$C$ 固定。每行一份任意实 $3\times2$ 矩阵 $M_i$。下面排除同时满足
$$
                  \|U_p-M_i w_{pi}\|_\infty\le e^{-T/2}.           \tag{3}
$$
同行任意两根不同位置的 $w$ 必线性无关。确实，$U_p,U_q$ 在第一和第三坐标的小式模至少为 $e^{-T/10}/m$，换成右边的近似列只改变 $O(e^{-T/2+T/20})$。

(2) 是其特例。取 $\lambda_p=1$，$w_{pi}=(r_{pi},1)^\top$，矩阵使
$$
                 M_i w_{pi}=
        (a_i r_{pi}+b_i,\ c_i(a_i r_{pi}+b_i)+d_i,\ 1)^\top .
$$
原斜率 $c_i$ 有界，故即使 $a_i$ 极大也满足 (3)。

<a id="s3"></a>

## 3　一次插值给出所有分量的线性读法

反设 (3) 成立。沿子列记入选位置数主幂为 $2+\alpha'$，$\alpha'\ge\alpha$。按 [2321 第 2 节](2321_seven_thirds_for_rational_single_coordinate_predictions.md#s2) 分档剥低度，得到行数 $m^{j+o(1)}$、位置度 $m^{1+o(1)}$、行长 $m^{b+o(1)}$ 的图，$j+b=3+\alpha'$，因而 $1\ge b\ge\alpha$。按 [2330 第 1 节](2330_sublinear_interpolation_seeds_for_any_positive_row_exponent.md#s1) 取
$$
                           s\le m^{1-b/4+o(1)}
$$
条种子行，经 $o(\ln m)$ 轮激活 $m^{j+o(1)}$ 条行。这里可以选择任意慢的对角速度。

将种子矩阵的六个实数逐条列入 $Z$。行已知就按 (3) 读出相邻位置的全部 $U_p$。两个不同位置已知就按
$$
                  [U_p,U_q]\,[w_{pi},w_{qi}]^{-1}
$$
读取相应行的 $M_i$。每个标号固定一种首次读法。所有系数有理，二阶小式非零就有 $\exp(-O(H+\ln(2m)))$ 下界。每份输出展开有 $m^{o(1)}$ 个节点，故按同一整数分母合并每根系数行，分母和整数分子的对数至多
$$
                             H_0=(H+\ln(2m))m^{o(1)}.
$$
确实，二叉合并时可用两孩子分母之积再乘当前固定多个有理因子的公共分母，新增位数只按节点相加。每步误差先加 $O(e^{-T/2})$ 再乘 $\exp(O(H+\ln(2m)))$，故终值误差至多 $e^{-T/3}$。不要求种子表本身有界。

<a id="s4"></a>

## 4　把近似关系变成向量关系

只取已激活的行及其邻位置。对这批行剥低度，仍可保有两个度数主幂 $1,b$。用 $A_p Z$ 和 $C_i(Z)$ 分别表示第 3 节关于 $U_p$ 和 $M_i$ 的线性读法，$A_p$ 为三行系数阵，$C_i$ 的每个元素均为线性读法。在全部所留旗上列齐次线性误差
$$
                        A_p Z-C_i(Z)w_{pi}.                         \tag{4}
$$
最大残差至多 $e^{-T/4}$。系数高度至多 $O(H_0)$。这批行的秩至多 $6s$，而 (1) 保证
$$
                           (1+s)H_0=o(T).                          \tag{5}
$$
完全按 [2327 第 2 节](2327_a_rank_lower_bound_for_linear_prediction_errors.md#s2) 只改主元坐标，得到在核内的一个新实际参数，使所有 $U_p$ 的读数误差至多 $e^{-T/5}$。同时将所有读法限制到这个核，关于非主元自由变量的系数高度至多 $O((1+s)H_0)$。关键在于 (4) 现在对**所有自由变量**作为线性式恒等成立。

将每个 $A_p$ 限制后的三行依次拼成一根向量 $v_p$。同行全部向量由 (4) 落在至多二维的线性空间内，生成元是 $C_i$ 两列相应的拼接。由 [2326 第 4 节](2326_propagating_bounded_spans_along_incidence_walks.md#s4) 可在同一个固定维空间中找到至少 $m^{2+b/2}$ 条原行各自至少两个位置的 $v_p$。选这些 $v_p$ 中的一组基。按固定阶小式求线性组合，每个系数的位长至多 $O((1+s)H_0)$。

<a id="s5"></a>

## 5　回到真实坐标

只将每个基向量的三个分量读法在新实际参数上的值列为公共表，表长有固定上界。各选定位置的三项读数都为这些值的有理线性组合。以末项作分母，按 $|\lambda_p|\ge e^{-T/20}$，得到 $(t_p,z_p)$ 的误差至多 $e^{-T/8}$。每条所选行从两个位置用实际隔距至少 $1/m$ 的直线插值，得到 $(c_i,d_i)$ 的误差至多 $e^{-T/10}$，已计入 $O(\tau)$。

最终各式只用固定个参数，总次数固定，系数对数一范数至多 $O((1+s)H_0)=o(T)$。这是按各个坐标各自的固定次运算清分母。由 [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s1)，不能有 $m^{2+b/2}$ 个原图同侧标号同时满足这样的读数，矛盾。

结论限制了一类输入能有多少可以有理插值的位置。一般的实数行未必有如此精细的插值系数，因而还没有排除一般平面主幂 $3/2$。
