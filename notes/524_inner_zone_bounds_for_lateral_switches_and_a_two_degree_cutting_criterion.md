# 524　从单弧内区到侧向换面，再到两种分割次数的切割界

2026-12-18 · [English proof](#english) · [单面](523_single_faces_with_endpoints_on_a_curve_reduce_to_one_convex_arc.md#main) · [粗细两种次数](521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#main) · [直接换面](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#main)

<a id="main"></a>

## 1　只隔着一个固定二阶导数比的量

取 [522](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#main) 的 $\Psi$ 和 $\mathcal A$。沿用 [516](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#main) 对 $n$ 张一般位置三角形的原边作出的分割多项式 $f$ 及最大度 $O(n/D)$ 的名单 $B_D$。横穿点 $v$ 称为就近，如果沿两条定义截段分别可走到一个真实端点，两条闭路径都不碰 $Z(f)$。此时两标签必在 $B_D$ 中。

**定理 1。** 对任意 $s$ 个标签构成的子样本，只计这些标签的原边，不就近的换面总量满足
$$
                     O\big(s^2(\Psi(s)+\mathcal A(\min(s,D)))\big). \tag{1}
$$
这里包含侧向换面。可用 [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) 的全通道，也可用 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的实际顺序墙普通横穿。相应地，对 $p=r/n$ 的独立抽样和 [415](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) 的全换面权，
$$
                  \sum_{\{j,k\}\notin B_D} w_{jk}
                        =O\big(r^2(\Psi(r)+\mathcal A(\min(r,D)))\big).
                                                                    \tag{2}
$$
非整数参数的 $\Psi$ 向上取整。若只计直接可见部分，可由 516 去掉 $\Psi$。

<a id="mark"></a>

## 2　每条截段只给单面留下一个首末区间

按 [462 §2](462_localizing_direct_and_lateral_switches_at_true_edges.md#slit)，在每个竖直切片中把别的截段与原边 $e$ 的相交处开极小缝隙，所得至多 $2s$ 条段有一张共同参考面，所有要计的横穿在指定角一侧接触这张面。选坐标使 $e$ 在 $z=0$，开缝的新端点选在 $z=\pm\delta$，$\delta>0$ 充分小。不改变任何真横穿，且不使新端点重合。原平面上 $g=f|_{P_e}$ 恒零的至多 $\min(3s,D)$ 张表，用一般单面界，按 [516 §3](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#plane) 吸收。

在其余表内选 $\eta>0$ 小于原端点处所有非零的 $|g|$，还要避开真横穿处的 $|g|$ 和可能的常数值。对开缝后的每段，收集下列接触。

* 在新端点或原本 $g=0$ 的端点，收集端点本身。
* 在段上收集 $g=\pm\eta$ 的位置。避开整条支撑取等的有限多个禁值。

用首末两个不同接触之间的段作保留段，不足两个则空置。全部保留段的端点都在次数 $O(D+1)$ 的同一个非零多项式
$$
                         (z^2-\delta^2)g(g^2-\eta^2)
$$
的零集上。没有真横穿成为保留段的端点。每个不就近的位置有一条定义段在两个方向都不能无阻地到达原端点。某方向若先遇缝隙，则以新端点为接触。否则到原端点前有零点，或端点本身为零，按 [515 §3](515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#level) 必在该方向严格遇到接触。这包括 $g(v)=0$。因此 $v$ 在至少一条保留段的开部。

把全表在保留段两端的外侧开极小缺口，保留段本身不缩短，每条旧段另留至多两条外段。所有旧真横穿及其参考面一侧的可达性都保住。按 [345 定理 1](345_counting_old_sides_after_new_segments_are_added.md#main)，加入外段后来自保留段的贴面有向边侧至多为只画保留段时的相应总数加 $O(s)$。每个待计点都在其中一条边侧的端部，只能按常数重数。对保留段用 [523](523_single_faces_with_endpoints_on_a_curve_reduce_to_one_convex_arc.md#main)，得到每表 $O(s(\Psi(2s)+\mathcal A(\min(s,D))))$。

对固定倍数 $c$ 有 $\Psi(cu)=O_c(\Psi(u))$。事实上，贴弧面的上链分段都在弦排列的外面上，反向除上链外的边侧总和由 517 控制。把弦分成常数个至多 $u$ 条的组，用 348 的加法合并即可。对所有表求和给出 (1)。令原边标签也必须入样，期望就是 415 的权重和。对样本量至多 $4r$ 用倍增和二阶矩，其余用三次量及二项上尾，得 (2)。$\square$

<a id="cut"></a>

## 3　代回真正的零冲突分割

在 [521](521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#main) 的记号中取 $d=\lceil L\rceil,\ D=d^2$。把两个多项式下都就近的普通横穿保留。由 (1) 以及 $\mathcal A(D)=O(W)$，
$$
             \boxed{\tau_0=O\big(N W+n^2\Psi(n)+M_{\rm sep}L\big).}   \tag{3}
$$
这里 $\alpha(x)=O(1+\log^*x)$，由 [326](326_balanced_groups_and_unavoidable_envelope_switches.md#main) 的递推逐次增加一层至少可作一次指数增长。若 $Y$ 为 190 顺序墙中沿竖线不能从原边直接看见的普通横穿数，另由 516 可把 $n^2\Psi(n)$ 换成 $Y$，因为其余不就近点都在直接估计内。

特别在 $m=0$ 时，即使有二次多个两端内部裂缝，仍有
$$
                    \tau_0=O\big(n^2 W+\min(Y,n^2\Psi(n))\big).     \tag{4}
$$
例如 $Y=O(n^2)$ 时，剩余乘子只有 $W=1+\log^*(2+\log_2(4+X/N))$。若能给 $\Psi$ 线性内区结论，即 $\Psi=O(1)$，则同一乘子适用于**全部无三重交输入**。目前一般 $\Psi$ 的三阶界不足以让 (3) 无条件改善 [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main) 的一般上界。

**剩余任务。** (2) 控制名单外费用。名单内的处理在 (3) 用到了完整排列下的永久切口，尚未转成任意冲突预算下的填充。即使 $\Psi$ 有界，边界乘子 $W$ 和分隔三重交 $M_{\rm sep}$ 也仍须另证。

<a id="english"></a>

## English proof

### Lateral switches and two partition degrees

Use $\Psi,\mathcal A$ from [522](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#english) and the polynomial $f$ and graph $B_D$ from [516](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#english). A crossing is local if one can reach a genuine endpoint along each defining trace from the crossing with both closed paths avoiding $Z(f)$. This implies membership of the pair in $B_D$.

**Theorem.** For every subset of $s$ triangles the nonlocal switches on its own edges number
$$
                O\big(s^2(\Psi(s)+\mathcal A(\min(s,D)))\big),
$$
including lateral switches. This works for the full channels of [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) and the ordinary crossings of the ordered walls of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result). For independent sampling with $p=r/n$, the weights of [415](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) satisfy
$$
            \sum_{\{j,k\}\notin B_D}w_{jk}
                    =O\big(r^2(\Psi(\lceil r\rceil)+\mathcal A(\min(r,D)))\big).
$$

**Proof.** Use the tiny gaps at crossings with the original edge $e$ from [462](462_localizing_direct_and_lateral_switches_at_true_edges.md#slit). The resulting at most $2s$ segments in the vertical slice have a common reference face incident to the designated crossing sectors. With $e$ on $z=0$ choose the new endpoints at $z=\pm\delta$ for sufficiently small $\delta>0$. Preserve every proper trace crossing. At most $\min(3s,D)$ slices have $g=f|_{P_e}$ identically zero. Use the general single-face bound as in 516 to absorb them.

Otherwise choose $\eta>0$ below all nonzero endpoint values of $|g|$, avoiding its values at proper crossings or on constant restrictions to supporting lines. On each remaining segment take the new slit endpoints, any original endpoints with $g=0$, and all contacts with $g=\pm\eta$. Retain the interval between first and last distinct contacts, if any. Its endpoints lie on the common nonzero polynomial $(z^2-\delta^2)g(g^2-\eta^2)$ of degree $O(D+1)$ and are never proper crossings. At each nonlocal crossing one defining segment has no path on either side to an original endpoint avoiding $Z(g)$. On each side a slit endpoint or a zero endpoint suffices. Otherwise the level $\eta$ of $|g|$ intervenes strictly before a zero when approaching from the endpoint. This includes a zero at the crossing. The crossing is thus interior to a retained segment.

Put tiny gaps immediately outside the retained parts, preserving proper crossings, their accessible sectors and the retained endpoints. Each slit segment contributes at most two extra outer segments. By [345](345_counting_old_sides_after_new_segments_are_added.md#main) adding these increases the count of incident directed sides from retained segments by at most $O(s)$. Each required crossing is an endpoint of one such side with bounded multiplicity. Apply [523](523_single_faces_with_endpoints_on_a_curve_reduce_to_one_convex_arc.md#english) to the retained segments.

For constant $c$, $\Psi(cu)=O_c(\Psi(u))$. The ceiling sides lie on the exterior face of the chords and all other exterior sides have linear total cost by 517. Split the chords into constantly many groups of size at most $u$ and use [348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#english). Summing the slice bounds proves the first claim. Sampling the edge label as well gives the weights of 415 in expectation. Use the second moment up to size $4r$, and a cubic bound on the binomial tail. $\square$

**Zero conflicts.** Use $d=\lceil L\rceil$ and $D=d^2$ in [521](521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#english). Retain ordinary crossings local for both polynomials. The theorem and $\mathcal A(D)=O(W)$ give
$$
                   \tau_0=O\big(N W+n^2\Psi(n)+M_{\rm sep} L\big).
$$
Indeed $\alpha(x)=O(1+\log^*x)$ by the recursion of [326](326_balanced_groups_and_unavoidable_envelope_switches.md#main), since one further level eventually gives at least an exponential. If $Y$ counts ordinary crossings of the ordered walls that cannot be seen directly from the generating edge along the same vertical, use 516 on the remaining crossings to replace $n^2\Psi(n)$ by $Y$.

In particular when $m=0$ the result is $O(n^2 W+\min(Y,n^2\Psi(n)))$, including inputs with quadratically many internal slits. If $Y=O(n^2)$ only the multiplier $W=1+\log^*(2+\log_2(4+X/N))$ remains. A linear inner-zone theorem, $\Psi=O(1)$, would give the same multiplier for all triple-free inputs. The general order-three estimate alone does not improve the general bound of [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main). The boundary multiplier, separating triples and transfer of the treatment inside the graph to arbitrary conflict budgets still need to be addressed.
