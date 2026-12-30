# 2119　未知顶点的参照数也未知，恢复坐标时一起消去

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1944](1944_controlled_charts_and_values_at_small_gradients.md) · [1948](1948_group_generation_and_two_inputs_in_either_orientation.md) · [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) · [1951](1951_three_nearby_references_detect_noncollinear_rates.md) · [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md) · [2118](2118_changing_scalar_coordinates_at_a_middle_flag.md) · [有限核验](../experiments/handbook_20261223/changes_of_scalar_coordinates_and_two_private_reals.py)

<a id="main"></a>

采用 [2118](2118_changing_scalar_coordinates_at_a_middle_flag.md#s1) 的固定中间旗、两端传递式及各顶点各自的备用换算。坐标记为 $X=(x,y), L=(s,b), Z=(x,s,b)$。本篇证明可在平衡层 $t=m^{3/8}$ 留下 $m^{4-o(1)}$ 面旗，在每块给两侧指定共用的一阶导数行 $U_X,V_L$，使
$$
 U_X\binom{dx}{s\,dx+x\,ds+db}
 \simeq F_x\,dx+F_s\,ds+F_b\,db+F_v V_L\binom{ds}{db}.              \tag{1}
$$
这里只让几何坐标和标量标记变化。难处在 [1951](1951_three_nearby_references_detect_noncollinear_rates.md)、[1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md) 做坐标恢复的过程中，未知点的 $z$ 和未知行的 $w$ 都不能作为已知参数。

<a id="s1"></a>

## 1　用一个方程组同时消去中间变量

在固定有理有界盒子中给一个短式描述的系统 $E(d,r)=0$，$E$ 为局部 $C^1$ 函数，$E_r$ 方阵可逆。取一个短式实输出 $f(d,r)$，在所用处也为 $C^1$。若在实际解上
$$
                 \|f_d-f_r E_r^{-1}E_d\|\le\eta ,
$$
则可只用系统的公共及已知实参数、统一门槛 $\eta$ 短读 $f$，误差 $D^{O(1)}\eta$。$d,r$ 的维数固定，允许各自为空。若有显式中间函数可直接复合，不必放进 $r$。

证明沿 [1944](1944_controlled_charts_and_values_at_small_gradients.md) 引理 2。把正规性及所示不等式作为限制，用柱状分解先按 $f$ 值、再按 $d,r$ 选格。值在点格时直接读。否则沿开区间选有界解析曲线 $(d(v),r(v))$，每一点都满足全部限制且 $f=v$。求导有 $1\le\eta\sum_l|d_l'(v)|$。每个坐标的总变差至多 $D^{O(1)}$，因为图的短描述给出次数 $D^{O(1)}$ 的非零二元方程，除有限个水平值外水平截面最多这么多点。故区间长至多 $D^{O(1)}\eta$，读任一有限端点。这个证明不要求在整个盒内选一张固定的隐函数图。

若起初只有可忽略残差、温和的逆及二阶界，可先固定真实 $d$ 用压缩映射到达可忽略距离内的精确解。只要上式所用的一阶量也有温和的局部 Lipschitz 界，误差仍可忽略。固定次依次求根时，合在一起的 $E_r$ 为块下三角阵，逆仍温和。以下用到的导数表达式至多含原传递式的一阶导数，所需二阶界只用原式前三阶。

<a id="s2"></a>

## 2　只对一个参照分量求导

在真值处定义两个行向量
$$
                 C_X=-H_z/H_u,\qquad C_L=-K_w/K_v .                \tag{2}
$$
用各顶点**固定**的备用式。由 [2118](2118_changing_scalar_coordinates_at_a_middle_flag.md) 式 (4)、(5)，同一顶点任一面余旗上
$$
                   F_z\simeq C_X,\qquad F_w+F_v C_L\simeq0 .        \tag{3}
$$
反向也成立。若在一份计算中把未输入的 $z,w$ 当作形式变量，称标量微分合格，指几何坐标关于这些变量的微分可忽略，且标量的微分分别为
$$
                           du\simeq C_X\,dz,\qquad dv\simeq C_L\,dw .
$$
已知的数据不动。推导时总是只对一个顶点的一个参照分量求导，别的参照不动。因此只用一次改一端的公式。由 (3)，若几何坐标微分可忽略，则任意一端的合格微分经传递后仍合格。把当前顶点换到备用标量 $H$ 或 $K$ 后，关于其原参照的导数也可忽略。

以下的式子先在真值处比较。计算中出现的割线替换、近似反演均只改变可忽略量，因为导数和分母倒数都有温和界。涉及从传递式再求一次偏导的比较，也可对参照分量再求一次导数，依据正是 [2118](2118_changing_scalar_coordinates_at_a_middle_flag.md#s1) 的二阶比较。

<a id="s3"></a>

## 3　离散仿射拟合仍成立

写 $\mathcal X=\partial_x,\ \mathcal Y=\partial_s-x\partial_b$，
$$
                         R=\mathcal X F,\qquad T=\mathcal YG .
$$
在点、行度数及近邻段数估计中，固定参照后的图只是原图的满幂旗集。取 $t=m^{3/8}$，在宽 $t/m$ 的横段及斜率段上应用 [1951](1951_three_nearby_references_detect_noncollinear_rates.md) 第 2、3 节的微分和抽样。暂把全部参照作常数时，若同行三个 $T$ 不仿射的行列式在满幂多的近邻三元组上有温和下界，则可在 $m^{3-o(1)}$ 个目标点处，各选三个已知点 $r_1,r_2,r_3$，以
$$
                     W_{r_2}-W_{r_1}=W_{r_3}-W_{r_1}=0             \tag{4}
$$
非奇异地读出目标点。这里 $W_r$ 用目标与 $r$ 取割线，先以 $G$ 从已知标量传到该行，再以 $F$ 传给目标。计数与原文相同，每个目标有 $m^{1-o(1)}$ 条行各提供 $t^2m^{-o(1)}$ 对，每格从大小至多 $mt^2m^{o(1)}$ 的池取 $tm^{o(1)}$ 个已知标号。抽样时只用微分存在及其数值，已知标号可附其全部参照数及标量。

实际求根时，把目标点和至多三条割线的未给参照合在 $d$ 中。固定目标坐标时，每个 $W_r$ 的微分都是 $C_X dz$ 至可忽略误差，因中间行的参照变化在第二次传递中抵消。故 (4) 两式关于 $d$ 的偏导都可忽略，而对目标坐标的雅可比逆温和。按第 1 节，可去掉 $d$，仍仅给三个已知标号。每格至多 $t^3m^{o(1)}$ 组，与 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 第 4 节的 $9/8<7/6$ 计数矛盾。对偶同理，这次目标行的微分同为 $C_L dw$。故两侧每个固定温和下界的坏三元组数都有固定幂节省。按 [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md) 第 2 节选两项插值、同时删例外，得到
$$
                  R\simeq U_0+sU_1,\qquad T\simeq V_0-xV_1 .        \tag{5}
$$

<a id="s4"></a>

## 4　检验插值导数时的换算

在同一行上要用 [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md) 式 (4) 的单根方程。已知两个带标记点 $c,d_0$，连线给 $s,b$，用 $c$ 经 $G$ 给 $v$。由这两点的 $T$ 值作仿射插值 $\ell(\xi)$。要解的方程为
$$
      D(\xi)=(\mathcal YG)(\xi,s,b,z,w,F(\xi,s,b,z,w,v))
                                                -\ell(\xi)=0.      \tag{6}
$$
在 $G$ 中标量列写在末位，$\mathcal Y$ 的系数取 $\xi$。末点的 $z$ 暂时未知。对 $\xi$ 的导数在所检验的违例处有温和下界，中心残差可忽略。

**换点端。** 当只改变某个点的参照 $z$ 时，换到该点的备用式。沿 $\mathcal Y$，点的几何坐标 $(x,sx+b)$ 固定。故在已知点计算 $T$ 时，把该点的标量改成 $H$ 后，$\mathcal YG$ 不变至可忽略量。在待求点先用 $F$ 后代入 $\mathcal YG$ 也一样。比较包括对参照分量的一阶导数。若所用已知点的数据微分合格，改写后其标量导数可忽略，备用式又不含原来的 $z$。于是固定 $\xi$ 时 (6) 对该参照的总导数可忽略。

**换行端。** 令 $v'=K(L,w,w',v)$。每个点的 $T$ 在备用式中变成
$$
                             T'=K_s-xK_b+K_vT .                    \tag{7}
$$
偏导在同一行的同一份标量处取值。沿 $\mathcal Y$ 求导就得到 (7)。在两个已知点处 $G$ 算出的 $v$ 可以换成由 $c$ 给出的同一个 $v$，因为真值相近且两者都有合格微分。待求点复合中 $G(F)=v$。因此备用式的左端为 $K_vD(\xi)$ 至可忽略误差，连同关于 $w$ 的一阶导数成立。这里使用仿射插值保留 $K_s-\xi K_b$。备用式不含 $w$，且 $v'$ 的导数可忽略。由于 $D$ 在真值处可忽略，$K_v$ 有温和下界，故固定 $\xi$ 时 $D$ 的总导数可忽略。

综上，只要前面得到的数据微分合格，(6) 所给的根对全部未给参照的导数都可忽略。随即用直线和 $F$ 补上坐标与标量，仍合格。两条已知行求交也保持合格。已有点或行重复使用时，可以复用先前的参照变量。整个证明只是在实际计算树上检查导数，备用参照值和换算式都不需要输入计算树。

<a id="s5"></a>

## 5　合在一起消元

若 (6) 对应的导数违例占满幂，按 [1948](1948_group_generation_and_two_inputs_in_either_orientation.md)、[1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 第 4 节第二项安排有界次数的生成。初始给定标号的资料含各自真实参照和标量。每一个输出的固定大小计算树中，未给的参照全部放在第 1 节的 $d$ 内，所有用 (6) 求的根放在 $r$ 内。每步只解该次局部非奇异根，前两节的估计保证总系统有附近的正规解及所需导数界。最后只把**几何坐标**当作 $f$，它们的总导数可忽略，故可同时抛掉所有未给的参照。每个几何坐标仍由有界个共同起始标号短读。由 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 的后续扩张，与 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 矛盾。

对偶的 $\mathcal X F$ 插值用同样办法。点端换算时相应的仿射加项是 $H_x+sH_y$，倍率为 $H_u$。故按固定温和下界逐一排除满幂违例后，得到 [2111](2111_compatible_derivatives_with_a_changing_reference_point.md#s1) 式 (2) 型的两条导数等式。实际参照固定，用该篇第 4 节的混合偏导恒等式即得 (1)。
