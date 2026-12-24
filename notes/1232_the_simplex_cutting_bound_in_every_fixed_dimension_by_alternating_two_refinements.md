# 1232　手册第 7 问，任意固定维数的单形切割界

2026-12-24 UTC · [Mustafa–Varadarajan §47.6 第 7 问](https://arxiv.org/pdf/1702.03676#page=22) · [切割及极限](151_handbook47_cuttings_and_exact_subdivisions.md#general) · [English proof](#english)

<a id="main"></a>

## 1　定理

**定理 1。** 对每个固定 $d\ge3$，存在常数 $C_d$。给 $\mathbb R^d$ 中 $n$ 个有标号的闭 $(d-1)$ 维单形，记 $m$ 为有公共点的无序 $d$ 元子族数。任取实数 $1\le r\le n$，存在覆盖全空间、内部两两不交的闭满维单形划分 $\mathcal D$，满足
$$
   \boxed{\displaystyle
    |\mathcal D|\le C_d\big(r^{d-1}+m(r/n)^d\big),\qquad
    \max_{\Delta\in\mathcal D}
      \#\{i:T_i\cap\Delta^\circ\ne\varnothing\}\le n/r .}         \tag{1}
$$
框外允许通常的无界单形。允许新增顶点以及不共形的公共分界。只对实际原片计冲突，对公共点按标号组计一次。

本证明对所有固定维数使用同一组引理。它既不从六维反向应用 [维度转移](173_dimension_transfer_for_unrestricted_cuttings.md#result)，也不预设 [单室直线条件](1224_a_line_only_criterion_in_a_short_window_of_vertex_counts.md#main) 成立。证明给出存在界，常数可依赖维数，未给出相同量级的构造时间。

<a id="chain"></a>

## 2　只保留两项归纳量

在紧大单形 $W$ 内，以 $q$ 记当前配额的倒数。用一份内部不交的单形划分，开配额为 $1/q$，当前输入相对它一般。记 $F$ 为单形数，$Y$ 为真实边界面进入旧开单形的次数乘以 $q$，有 $Y\le dF$。用 $p$ 记下一配额的倒数，$U(p)=(np)^{d-1}+mp^d$。

下面列出证明所用的放大步骤。每行的两项都是输出费用除以放大率的 $d-1$ 次幂后的条件期望上界。

| 放大率 | 单形数 | 真实边界量 |
|---|---|---|
| $t$ | $t^C F$ | $t^{-\alpha}F+B_tU(p)$ |
| $s$ | $s^{-\beta_0}F+B_s(Y+U(p))$ | $s^\epsilon Y+B_sU(p)$ |

$C,\alpha,\beta_0$ 是固定正数。对任意充分小的 $\epsilon>0$ 可固定第二行的 $s$，第一行的 $t$ 可以在此后选得足够大。

* [引理 1](1226_two_elementary_arrangement_estimates_for_the_two_scale_cutting_argument.md#main) 在单格的排列中分别估计室顶点数与框壁顶点数、标记输入顶点数的乘积。标记来自固定框壁时，微分式中每个面偶至少少付一次入样标号。
* [式 (3)–(6)](1227_one_rim_measure_and_two_contact_counts_in_a_single_old_simplex.md#visits) 通过下一输入的实际边界面数开室及框内截面顶点。有框内截面顶点的到访由唯一交点支付。其余截面都在框壁顶点的凸包中。
* [第一种放大](1228_a_polynomial_cost_step_that_contracts_the_entire_physical_rim_measure.md#main) 在框壁顶点少时单独留下这个凸包，允许外壳使用多项式数目的单形。在框壁顶点多时用混合乘积求和。两类合计给表的第一行。
* [实际交段与删面](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#construction)、[式 (3)](1226_two_elementary_arrangement_estimates_for_the_two_scale_cutting_argument.md#seam) 和 [第二种放大的总数](1229_restore_old_simplex_walls_only_inside_complex_chambers_of_the_merged_partition.md#cost) 用第一次抽样消去大量旧分界，补抽后只在复杂的普通室中恢复。恢复的费用由框壁乘积和已计的真实交支付。
* [第二种放大的边界量](1230_the_rim_bound_after_restoration_has_only_logarithmic_growth_and_no_parent_term.md#ordinary) 在给定初批后，先逐窗去掉成功条件，再在上界中共用一份未条件化的补抽，按每只原单形重新组成完整排列。例外窗的入样和到访合计给出二次小量。由此表中右下项不含 $F$，且增长只有多对数。

特别地，第一种放大的单形总数可以很大，第二种放大的边界量也不必收缩。令 $k=\lceil(C+1)\log t/(\beta_0\log s)\rceil$，$H=t s^k$。由 [上三角矩阵的乘积](1231_one_rim_reduction_followed_by_many_size_reductions_yields_a_fixed_contraction.md#proof)，只须先取 $\epsilon<\alpha\beta_0/[4(C+1)]$，再依次固定 $s,t$。一次第一种放大接 $k$ 次第二种放大，有一条确定路径给出
$$
             F_{\rm end}\le \tfrac12 H^{d-1}F+C_H U(Hq).         \tag{2}
$$
只对整个组合步选一次不超过最终均值的路径。

<a id="state"></a>

## 3　相对一般位置和开配额

给定目标输入，取让所有原来为空的 $d$ 元交仍为空的小邻域，故全程可用目标 $m$。先取坐标代数独立的一份输入。每次固定有限划分、抽样候选和辅助选择后，再在它们及先前坐标生成的域上选代数独立的下一输入。可以同时满足 [同标号支撑分离](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#whole) 和 [混合闭接触退回开接触](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#test)。所有选择都是有限的，不要求对事后出现的无穷多个输入同时一般。

在每次补抽时，[双抽样检验](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#quota) 保证任意室内开单形对当前输入的配额至多 $1/(2p)$。在一只事后决定的满维单形 $\Delta$ 上，最多还有 $d(d+1)$ 个标号碰闭格而不进开格。确实，若发生这种接触，则 $0$ 在满维差体 $\Delta-T_i$ 边界上。取过 $0$ 的一个面中 $d$ 个仿射独立顶点差，行列式为零。把原片整体平移即可使这一行列式非零，故该标号在加入输出单形全部坐标后的域上至少亏一个超越次数。输出单形只有 $d(d+1)$ 个坐标。不同标号坐标表不交，代数独立给出所求上界，详见 [差体证明](1145_closed_contacts_delta_and_second_perturbation_relative_to_a_fixed_polyhedral_partition.md#main) 与 [高维版本](1158_a_sufficient_sublinear_flat_crossing_condition_for_the_full_cutting_problem.md#weights)。因而在 $p\le 1/(2d(d+1))$ 时，充分近的下一份输入恢复 $1/p$ 开配额。

固定上述全部放大率以后选常数 $p_0>0$，同时满足前述限制、所有抽样率至多一以及起步所需限制。在每个有限分支结点先固定共同的下一输入，即可继续按条件期望计算；并不要求下一步与此前各步独立。

<a id="iteration"></a>

## 4　起步、终点与任意输入

设 $p=r/n\le p_0$。令 $u_0=r/H^a\in[1,H)$，$a=\lfloor\log_H r\rfloor$。在 $W$ 上按 1157 的检验，以 $c_d(u_0/n)\log(2H)$ 为率对全部标号抽样，取一份成功结果。样本有 $O_d(H\log(2H))$ 位，直接单形化只给固定数量的单形。配额检验用 $s=H$，初始名单数 $n\le H/(u_0/n)$。微扰后得到起点。

用 (2) 迭代 $a$ 次。在 $p_j=H^j u_0/n$ 处产生的外部项，到末步至多为 $C_H 2^{-(a-j)}U(p)$，因为
$$
             H^{(a-j)(d-1)} U(p_j)\le U(p).
$$
起步项至多为常数倍的 $r^{d-1}$。几何求和得到 (1)。

若 $p>p_0$ 且 $p_0 n\ge1$，先做到 $p_0 n$，再在每格中把至多 $1/p_0$ 个实际进入的标号支撑全部切开，按旗标重分，只乘固定常数。若 $p_0n<1$，直接精确切全部支撑。最后对缩至目标输入的邻域各做一遍有限构造，按 [第 3 节](151_handbook47_cuttings_and_exact_subdivisions.md#general) 取闭单形顶点的收敛子列。开命中保持，低维极限可由稠密性略去，满维极限仍开部不交。框外补固定数目无界单形。定理得证。$\square$

<a id="english"></a>

## English proof

Fix any $d\ge3$. The state is a simplicial partition with quota $1/q$ and a relatively generic input. Retain only its size $F$ and the total number of physical rim visits multiplied by $q$, denoted by $Y\le dF$. Equations in Section 2 are conditional expectation bounds, normalized by the growth factor to power $d-1$.

The first refinement isolates the hull of wall vertices, using the mixed wall moment on chambers where that hull has too many generators. The second erases seams before a quota sample and restores them only inside large ordinary chambers. Its rim estimate reassembles the first sign cells in each old simplex under a common unconditioned second draw. This is why the rim row contains no general term proportional to $F$. The detailed arguments are in Notes 1226–1230.

Choose $\epsilon$ first, then $s$, and then $t$. Use the first refinement once followed by $k$ repetitions of the second. Note 1231 gives (2) for a deterministic path. After each refinement the next generic input preserves the quota by the difference-body argument in Section 3. Use the original common-intersection count as an upper bound throughout.

Start at $u_0\in[1,H)$ with a constant-size quota sample. Iterate (2) up to $r$, using the geometric sum in Section 4. Above the fixed maximum sampling rate finish by exact local arrangements. Compactness removes the genericity assumption. This gives (1) for arbitrary labeled inputs, without a restriction on support directions or a conforming-mesh hypothesis.
