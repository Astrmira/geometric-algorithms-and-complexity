# 2017　非线性端点方程只需一端斜率足够接近一份投影读数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两端的物理坐标](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#coefficients) · [共同中心](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) · [长距离平移](2016_bounding_normal_displacement_on_long_translations_by_two_endpoint_derivatives.md#main) · [有限核验](../experiments/handbook_20261223/relative_frames_and_long_translations.py) · [English proof](#english)

<a id="main"></a>

## 1　横向范围决定斜率精度

考虑 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 中的一个未读行对。用 [2011](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#main) 的记号
$$
  d=t+k,\quad e=k-2,\quad n=d-1,\quad v=(a,z)^\top,\quad
      \Lambda=[L\ B],\qquad
  y-\Lambda v=(w_1,rw_1+H)^\top,\qquad |w_1|\asymp G .
$$
按该篇的选择有 $|w_1|\le2G$。每个标号取该篇的一份 $F(a,Y,B)$，两端 $Y_0=La,\ Y_1=y-Bz$ 的斜率为
$$
              \rho_i=-F_1(a,Y_i,B)/F_2(a,Y_i,B),\qquad
                     |\rho_i-r|\asymp H/G\qquad(i=0,1).
$$
下标 $1,2$ 表示两个物理偏导。$H/G$ 在有序组间充分分离。给有限份只用投影 $a$ 的预选半代数函数 $\sigma(a)$，单份复杂度有统一界。允许不同标号取不同的 $F,\sigma$。

**定理。** 设 $d\ge2k$。在两端分支已有的费用以外，只须增加任意指数 $P>\max(t,2e)$ 的子表费用，就可以取第 2 节的一份定长预选表 $\Phi$。用实际 $\Lambda$ 作参考点，令 $K$ 为 [2015](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) 的 $K_\eta$，$\eta>0$ 是先固定的小常数。记
$$
                 M_x=\max\{G,\ \sup_{\Lambda'\in K}
                                    |y_1-\Lambda'_1 v|\}.
$$
在保留的长组序列中，若每组有固定正比例的标号满足
$$
           \boxed{\qquad M_x\min_{i=0,1}|\rho_i-\sigma(a)|
                                              \le\epsilon H \qquad} \tag{1}
$$
其中 $\epsilon$ 充分小，就能在这些标号中保留固定正比例并读出 $G$，至固定倍数及有界个共同正单位。编码维数为 $t$，无移动参数。只要求 (1) 在实际点成立，无须给出 $M_x$ 的数值。若在预选 $\sigma$ 以前已取了别的此类共同约束，可将其保留，$M_x$ 只会减小。

这给出非线性方程的一个充分条件。第 4 节还给出只检验零端斜率变化的版本。没有断言任意多项式分割都满足 (1)。

<a id="table"></a>

## 2　在同一邻域比较两端

对 [2010 第 1 节](2010_reading_cones_control_the_differentials_of_all_tests.md#main) 的固定表示，将正系数及重建残差一起放入 $\Phi$。只要各 $\Phi$ 在相对误差 $\eta$ 内不变，实际为零的残差仍为零。因给定测试在各生成元上同号，全部保留测试都满足
$$
                    |T(\Lambda')-T(\Lambda)|\le\eta |T(\Lambda)|
                                  \qquad(\Lambda'\in K).            \tag{2}
$$
这次用的是有限差。取 $\Lambda$ 的所有坐标也为测试，保证 $K$ 有界。所用的是两个定长单项式列及所选生成元，表的复杂度上界与标号数、树深度和分割分辨率无关。

对每个 $F,\sigma$，沿固定的 $u=(1,\sigma(a))^\top,\ v_2=(0,1)^\top$ 作零端的全部 Taylor 系数测试。在另一端取值、$\partial_u F$ 及全部纯垂直偏导。前者仅用 $a$ 与 $\Lambda$，后者在未知量中只用 $B$ 的 $2e$ 个分量。故 [2010 第 2 节](2010_reading_cones_control_the_differentials_of_all_tests.md#two) 给出 (2)。第一类系数在这里可为 $a$ 的有界复杂度半代数函数。在投影分割上，给定一个生成元以后，每个三值符号可由有界个有界次投影多项式的符号确定，逐个除去不恒定的部即可。部分定义的函数同时检验定义域。第二类允许任意标号系数。

记 $b_*$ 为 [2011 第 2 节](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#coefficients) 的尺度。对任意预定小常数 $\epsilon>0$，在尚未读出长度时可取
$$
 \begin{split}
   |F(a,Y_i,B)|&\le\epsilon b_*,
                 &|F_2(a,Y_i,B)|&\asymp b_*/H,\\
   |(\partial_1+r\partial_2)^l\partial_2^j F(a,Y_i,B)|G^lH^j
                            &\le C\epsilon b_* &&(l+j\ge2).         \tag{3}
 \end{split}
$$
后一个界来自该节中总阶高于匹配阶的项，先把那些项的容差取足够小，再用二项式平移。若有较大的高阶项，它与零端匹配项比较，配合已有的 $h/g$ 读数，就能读长度。常数项原本有 $O(b_*)$ 的界，若超过 $\epsilon b_*$，从同端 $|F/F_2|\asymp_\epsilon H$ 即可读出。这里第二端这两个物理测试都只需 $B$。

<a id="width"></a>

## 3　从法向宽度得到预选方向

对满足 (1) 的一个标号固定 $\sigma$。因 $M_x\ge G$，有 $|\sigma-r|\asymp H/G$。把 (3) 中的 $r$ 换为 $\sigma$，二项式展开保持高阶界。对 $\Lambda'=[L'\ B']\in K$ 令
$$
 \begin{split}
   P_{\Lambda'}(X,Y)&=
     \frac{F(a,L'a+GXu+HYv_2,B')}{H F_2(a,L'a,B')},\\
   x_{\Lambda'}&=(y_1-\Lambda'_1v)/G,\\
   y_{\Lambda'}&=\bigl(y_2-\Lambda'_2v-\sigma(y_1-\Lambda'_1v)\bigr)/H .
 \end{split}                                                        \tag{4}
$$
分母由 (2) 不为零。第二个端点恰在 $(x_{\Lambda'},y_{\Lambda'})$。参考点上 $|x_\Lambda|\le2,\ |y_\Lambda|\lesssim1$，且所有非线性系数为 $O(\epsilon)$。水平线性系数与终点水平偏导分别是
$$
      \frac{G}{H}(\sigma-\rho_0),\qquad
      \frac{G}{H}(\sigma-\rho_1)\frac{F_2(a,Y_1,B)}{F_2(a,Y_0,B)} .
$$
由 (1) 它们至少一个模为 $O(\epsilon G/M_x)$。参考点两端的水平偏导相差 $O(\epsilon)$，故两个都是 $O(\epsilon)$。在参考点用 (3) 和 (4) 的终点值，遂得 $|y_\Lambda|=O(\epsilon)\le2$。同理终点的垂直一阶导数为 $1+O(\epsilon)$，其余纯垂直偏导都是 $O(\epsilon)$。

对全体 $\Lambda'\in K$，由 (2) 和分母的同种比较可用 [2016](2016_bounding_normal_displacement_on_long_translations_by_two_endpoint_derivatives.md#main)。其中水平长度为 $M_x/G$，相对误差上界为 $C(\eta+\epsilon)$，小值容差为 $C\epsilon$。$K$ 是半代数连通分支，因而道路连通。也可用 [2015 第 3 节](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#box) 的格邻接图看出这一点。格内道路连通，对闭包上的给定一点，可在格内半代数地选取离该点距离小于 $s$ 的点，在充分小的正 $s$ 区间上选择连续，添上极限就给出接到该点的道路。先定 $\eta$，后取 $\epsilon$ 足够小。由该篇式 (3) 及 (4) 两次相减，得
$$
           \sup_{\Lambda'\in K}
                |(\Lambda'_2-\Lambda_2-\sigma(\Lambda'_1-\Lambda_1))v|
                                                  \lesssim\epsilon H . \tag{5}
$$

对整个目标只用一次 [2015](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main)，取 $f(\Lambda)=\Lambda$，矩阵看作 $2n$ 维向量。得预选中心 $\Lambda^0$ 和基方向 $C_j$，写 $\Lambda-\Lambda^0=\sum_j d_j C_j$。对每个标号以 (5) 中的线性形式使用该篇式 (1)，得到
$$
          \sum_j |d_j|\, |((C_j)_2-\sigma(C_j)_1)v|
                                       \le C_\eta\epsilon H .       \tag{6}
$$
这里方向和分解系数对所有标号相同。$C_\eta$ 在取 $\epsilon$ 以前有界。

把 $d_j C_j$ 的第一、二行分别堆成 $W,V$。于是 $|(\Lambda_1-\Lambda^0_1)q|\lesssim\|Wq\|_\infty$ 对一切 $q$ 成立，且 $\|(V-\sigma W)v\|_\infty\le C_\eta\epsilon H$。按 [2013 第 3 节](2013_a_common_center_when_both_endpoints_are_affine_in_the_unknowns.md#read) 补入足够小的固定方向使叠矩阵列满秩。在 $H/G$ 小的一端用 [2002 第 2 节](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#origin) 取投影代表给出预选的 $\sigma_*$，使工作处 $|\sigma-\sigma_*|\asymp H/G$。代表只用 $\sigma(a)$，不需 $M_x$。按该篇和 [1992](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#proof) 对 $W,V-\sigma_*W$ 取 $k-1$ 维公共核方向作未编码坐标，所需 $n\ge2(k-1)+1$ 即 $d\ge2k$。行的未知倍率在选择公共核时消去。编码投影商坐标及 $y_1-\Lambda^0_1 v$，作一次齐次化，共 $n-(k-1)=t$ 维。按 [1999 第 4 节](1999_removing_code_coordinates_paid_for_by_anchor_values.md#code) 恢复 $|w_1|$ 的乘子误差为 $O(C_\eta\epsilon|w_1|)$，取 $\epsilon$ 足够小即可。[1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 完成读数。预选的不同方案可以按顺序另作分割，费用指数均有严格余量。$\square$

<a id="slope"></a>

## 4　无需事先猜出斜率的两个检验

可先用 [2010](2010_reading_cones_control_the_differentials_of_all_tests.md#two) 取得定长表 $\Phi^0$，含全部矩阵坐标和用于零端 $F_2$ 的同号表示。以之定义 $K^0,M_x^0$ 如第 1 节。另记
$$
                \mathcal B^0=\{X: |d\Phi^0_j(X)|\le|\Phi^0_j|\quad\text{对每个 }j\}.
$$
下面两种量中有一个足够小，就得到 (1) 所需的读数条件。
$$
 \frac{M_x^0}{H}\sup_{\Lambda'\in K^0}|\rho_0(\Lambda')-\rho_0(\Lambda)|,
       \qquad
 \frac{M_x^0}{H}\max_{X\in\mathcal B^0}|d\rho_0(X)| .               \tag{7}
$$
确实，对第一项用 [2015](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) 的标量情形，输出取 $\rho_0$，把投影 $a$ 作为已知外部参数，分母的非零和有界性由 (2) 保证。对第二项用 [1998 式 (4)](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#support) 的标量估值，仍只把 $a$ 加入已知参数。两种方法都给出只依赖投影及预选数据的有限份 $\sigma(a)$。对这些 $\sigma$ 作第 2 节的第二轮选择，同时保留 $\Phi^0$，使 $M_x\le M_x^0$。先固定两轮的描述复杂度上界及 $\eta$，再选 (1) 的容差，最后定 (7) 所需的小常数。这里 $\rho_0$ 对 $B$ 的变化也要计算，未固定消元矩阵。

因此，若一个长段仍不能由本方法读出，则可在留下的标号上同时要求 (7) 两项都有固定正下界。要把这条限制用于一般上界，还需要限制两项都大时的方向数或另行处理这些标号。[2016 第 3 节](2016_bounding_normal_displacement_on_long_translations_by_two_endpoint_derivatives.md#examples) 的例子只针对平移引理，未构成弱网问题的反例。

---

<a id="english"></a>

# A projected estimate of either endpoint slope for nonlinear equations

## 1. Conditional reading theorem

Use the two-row branch of [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) and [2011](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#main) with $d=t+k$, $e=k-2$, $n=d-1$, $v$ the concatenation of $a,z$, and $\Lambda=[L\ B]$. Write $y-\Lambda v=(w_1,rw_1+H)^\top$ with $|w_1|\asymp G$, $|w_1|\le2G$. For the selected polynomial $F(a,Y,B)$, the slopes $\rho_i=-F_1/F_2$ at $La$ and $y-Bz$ satisfy $|\rho_i-r|\asymp H/G$. The ratios $H/G$ are strongly separated between groups. Allow a finite preselected list of bounded-complexity semialgebraic functions $\sigma(a)$, with the template and the function chosen separately at each label.

For $d\ge2k$, at additional sublist exponent $P>\max(t,2e)$ we can select a bounded prelisted family $\Phi$ as in Section 2. Let $K$ be its relative component from [2015](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) about $\Lambda$, with a fixed small radius $\eta$. Put $M_x=\max(G,\sup_K |y_1-\Lambda'_1 v|)$. If a fixed positive fraction in each group of a long sequence satisfies (1) with sufficiently small $\epsilon$, we can read $G$ on retained fixed positive fractions up to bounded factors and boundedly many common units. The final code has dimension $t$ and no moving parameters. Additional earlier constraints may be retained. This is a sufficient condition. Its universal validity is open.

## 2. Comparing all tests on one neighborhood

Include the reconstruction residuals and the positive coefficients of the representations from [2010](2010_reading_cones_control_the_differentials_of_all_tests.md#main) in $\Phi$. Residuals stay zero and equal signs of the summands give the finite comparison (2) for every retained test. Include the matrix coordinates to guarantee boundedness. The two monomial lists and selected generators have complexity bounded independently of partition depth and resolution.

At the initial endpoint take all Taylor coefficients in the directions $(1,\sigma(a))^\top$ and $(0,1)^\top$. At the other take the value, the derivative in the first direction, and all pure vertical derivatives. The first family uses only $a$ and $\Lambda$. In transferring a generator sign to actual labels, bounded-complexity semialgebraic coefficients in $a$ are allowed since the sign and domain conditions reduce to boundedly many bounded-degree polynomial signs. The other family uses only $2e$ entries of $B$ among the unknowns. Apply [2010, Section 2](2010_reading_cones_control_the_differentials_of_all_tests.md#two).

Use (3) with any prescribed small tolerance on the remaining branch. Indeed the higher terms come from orders above the matching order in [2011, Section 2](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#coefficients), where any larger term reads a length by comparison with the matching terms and the available $h/g$. Choose their tolerance before translating by the binomial formula. Values at both endpoints are already $O(b_*)$. A value larger in modulus than $\epsilon b_*$ reads $H$ from $|F/F_2|$ at that endpoint.

## 3. From translation to one frame

Condition (1) and $M_x\ge G$ give $|\sigma-r|\asymp H/G$. The nonlinear bounds in (3) persist with $\sigma$ replacing $r$. Use the polynomials and points (4), with nonzero denominator by (2). At the reference parameter the two coordinates are bounded, the first by two, and all nonlinear coefficients are $O(\epsilon)$. The horizontal linear coefficient is $(G/H)(\sigma-\rho_0)$ and the terminal horizontal derivative is $(G/H)(\sigma-\rho_1)F_2(Y_1)/F_2(Y_0)$. One is $O(\epsilon G/M_x)$ by (1). Their difference is $O(\epsilon)$ by the nonlinear bounds, so both are $O(\epsilon)$. The terminal value now gives $|y_\Lambda|=O(\epsilon)\le2$. The terminal first vertical derivative differs from one by $O(\epsilon)$, and higher vertical derivatives are $O(\epsilon)$.

Apply [2016](2016_bounding_normal_displacement_on_long_translations_by_two_endpoint_derivatives.md#main) on the path-connected semialgebraic component $K$ using (2) for all numerators and the denominator. The horizontal length is $M_x/G$, the relative tolerance is $O(\eta+\epsilon)$ and the small-value tolerance is $O(\epsilon)$. Fix $\eta$ first. Subtracting the vertical displacements proves (5).

Apply [2015](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) once to the whole matrix. The center $\Lambda^0$ and basis directions $C_j$ are preselected. Writing $\Lambda-\Lambda^0=\sum_j d_j C_j$, use (5) for each label in the simultaneous estimate to obtain (6). The constant $C_\eta$ is bounded before choosing $\epsilon$. Stack the first and second rows of $d_j C_j$ as $W,V$. The center error on any $q$ in the first row is $O(\|Wq\|_\infty)$ and $\|(V-\sigma W)v\|_\infty\le C_\eta\epsilon H$.

Complete to full stacked rank as in [2013, Section 3](2013_a_common_center_when_both_endpoints_are_affine_in_the_unknowns.md#read). A projected representative in a group with small $H/G$ gives $\sigma_*$ with $|\sigma-\sigma_*|\asymp H/G$ on the working groups by [2002](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#origin). It uses the projected formula alone. The pivot argument of [1992](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#proof) with the odd case in [2002](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#main) gives $k-1$ hidden directions for $W,V-\sigma_*W$ since $n\ge2(k-1)+1$. Unknown row multipliers cancel in the kernel selection. Encode the quotient coordinates and $y_1-\Lambda_1^0 v$, normalizing once, for dimension $t$. The multiplier error in [1999, Section 4](1999_removing_code_coordinates_paid_for_by_anchor_values.md#code) is $O(C_\eta\epsilon |w_1|)$, small enough for [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main). All the additional partition costs have strict slack. $\square$

## 4. Two tests without a supplied slope

First choose a bounded list $\Phi^0$ as in [2010](2010_reading_cones_control_the_differentials_of_all_tests.md#two) including coordinates and the representation for the initial $F_2$. Define $K^0,M_x^0$ as before, and let $\mathcal B^0$ be its body of logarithmic differential constraints. Either quantity in (7) being sufficiently small is enough. For the oscillation use [2015](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) on the scalar $\rho_0$ with known external parameter $a$. The denominator is bounded away from zero on the component by (2). For the differential use [1998, formula (4)](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#support) with the same external data. Both yield finite preselected lists of functions of $a$. Refine for these lists while retaining $\Phi^0$, so $M_x\le M_x^0$. Fix the complexity bounds and radius first, then the tolerance in (1), then the small constants in (7). Variations include those of $B$.

The remaining case requires both quantities to stay bounded below. Controlling those directions is still needed for an unconditional improvement. The examples in [2016](2016_bounding_normal_displacement_on_long_translations_by_two_endpoint_derivatives.md#examples) concern the translation lemma alone.
