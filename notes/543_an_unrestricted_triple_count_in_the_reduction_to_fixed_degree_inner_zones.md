# 543　任意三重交下，三维精确端归到固定次数曲线的内区

2026-12-18 · [English proof](#english) · [递归分室](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main) · [腔室](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#sum) · [直边子曲面](542_an_auxiliary_curved_roof_and_a_straight_subsurface_with_injective_homology.md#main) · [分支填充](538_the_first_cycle_of_each_surface_component_costs_no_logarithm.md#cut)

<a id="main"></a>

## 1　三重交数和位置都不设限

采用三维一般位置，$n$ 张三角形有 $m$ 个三重交。固定原边次序与竖直方向，在 190 的两端合计普通横穿数 $X$，其中 $Y$ 个不能从原边沿竖线直接看见。写
$$
 N=1+n^2+m,\quad L=\log_2(4+X/N),\quad W=1+\log^*(2+L),\quad
                   \mathcal A(x)=1+\alpha(\lceil x\rceil+2).
$$
用 [522](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#main) 的 $\Psi(u)$，即至多 $u$ 条弦、$2\le f''\le16$ 的凸图上所有不同贴弧面上链片数除以弦数后加一的上确界。再要求图满足一个次数至多 $d$ 的非零多项式方程，记为 $\Psi_d(u)$。

**定理 1。** 有绝对整数 $d_*$，使三维零冲突分割满足
$$
 \boxed{\tau_0=O\left(N+n^2\mathcal A(L)+
                  \min\{Y,n^2\Psi_{d_*}(n)\}+m W\right).}        \tag{1}
$$
这里 $d_*$ 固定，不随 $L,n$ 变化。$mW$ 中可把 $m$ 换为下文所选叶室内**恰有两个活跃标签**的三重交数 $t$。不再另有按分隔三重交或全部真相交对乘 $L$ 的项。对任意输入可与 [309 的一般上界](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact) 取小。

<a id="degree"></a>

## 2　单面检验只需固定次数的因子

540 的树用同一个绝对次数上限 $d_*$，可令 $d_*\ge2$。加强该篇式 (1)，可将其中 $\Psi(n)$ 改为 $\Psi_{d_*}(n)$。

在 [524 第 2 节](524_inner_zone_bounds_for_lateral_switches_and_a_two_degree_cutting_criterion.md#mark) 逐表沿原边开缝，令各分割树内节点的限制为 $p_j$。某个 $p_j$ 恒零的表按 516 第 3 节对总乘积处理。其余表取足够小的 $\eta_j>0$，小于所有开缝后端点处非零的 $|p_j|$，避开真横穿和恒值限制的相应值。各线段的接触点取新缝端点、落在原零集的端点及各道 $p_j=\pm\eta_j$ 上的点。排除支撑上恒取任一所选水平的有限多个值。

一侧若不能通向真端点，则沿这一侧或先遇缝端，或有某个节点因子在真端点为零，或在到达真端点前有零点。最后一种若端点值非零，便从该端先遇所选水平。因此即便横穿点本身落在零集，也有严格位于各所需方向的接触点。若一张定义段在两侧都不能通向真端点，横穿点落在该段首末接触的开区间内。每条定义段仍至多留一段。

所有保留段端点在
$$
                   (z-\delta)(z+\delta)
                   \prod_j p_j(p_j-\eta_j)(p_j+\eta_j)=0
$$
上，其中 $\pm\delta$ 是缝端高度。总次数至多 $c_1^k$，但每个因子次数至多 $d_*$。对 [523 第 3、4 节](523_single_faces_with_endpoints_on_a_curve_reduce_to_one_convex_arc.md#pieces) 的分列及合并，仍用总次数。每个开列内的解析根图却属于**一只因子**。可先去重并分解，开列内没有不同不可约根的交点。对同图弦组使用 522 时，只把这一因子交给它。旋转、反射、平移和纵向缩放都不增加代数次数。同图上只取一段或移动有限多端点仍可沿原图完成。故该项只需固定的 $\Psi_{d_*}$。固定倍数的弦数由 524 的分组论证同样吸收。总次数的影响仍在加法合并的 $\mathcal A$ 中。结合直接换面的 516 界得
$$
       E=O\left(n^2\mathcal A(\min\{n,c_1^k\})+
                      \min\{Y,n^2\Psi_{d_*}(n)\}\right).         \tag{2}
$$
这里对每个节点各取一次水平。若直接让整树乘积取非零水平，所得不可约分支次数可能随 $k$ 增大。

<a id="balance"></a>

## 3　树深的选择

令 $B_k=(1+k)^2 2^{-k}n^2$。由 541，$v_*=O(m^{1-\eta}B_k^\eta)$。按 542 构造 $Q$ 并应用 538，有
$$
 \begin{aligned}
 \tau_0
 &\le O\left(N+E+(B_k+v_*+t)W+(B_k+v_*)L\right)\\
 &=O\left(N+E+tW+(B_k+m^{1-\eta}B_k^\eta)L\right).              \tag{3}
 \end{aligned}
$$
取 $k=\lceil C\log_2(2+L)\rceil$，$C$ 为充分大的绝对常数。例如 $C=6/\eta$ 可使 $B_k=O(n^2(2+L)^{-2/\eta})$。于是末项为 $O(N)$。同时 $c_1^k=(2+L)^{O(1)}$，故 $\mathcal A(c_1^k)=O(\mathcal A(L))$，见 [514 第 1 节](514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#main)。代回 (2)–(3) 便给出 (1)。$\square$

<a id="scope"></a>

## 4　现在能推出什么

* 若 $Y=O(N)$，或者对**某个固定且足够大的次数上限**有 $\Psi_{d_*}=O(1)$，则 $\tau_0=O(NW)$。后者对 $Y$ 无要求，且可按 151 的一般位置极限传回退化输入，统一用 $L=O(1+\log(2+\alpha(n+2)))$。这里用了 $\mathcal A(L)=O(W)$。
* 若 $mW=O(n^2)$ 且上述任一条件成立，则 $\tau_0=O(N+n^2\mathcal A(L))$。即使 $m$ 很大，式 (3) 中也可直接用实际遗漏 $E$ 与实际 $t$。若 $E+tW=O(N)$，即可得到精确端目标。
* 一般三阶界只能给出 $\Psi_{d_*}(n)=O(\mathcal A(n))$。因此 (1) 尚未无条件改进**任意输入**的主上界，也未证明固定次数内区线性。即使该内区线性，$\mathcal A(L)$ 与 $W$ 仍可无界。这里也没有得到任意冲突门槛的删样稳定性。

<a id="english"></a>

## English proof

**Reduction of the spatial zero-conflict problem to fixed-degree inner zones, with arbitrary triples.** Use general position, $n$ triangles, $m$ intersecting triples and a fixed vertical direction and edge order in 190. Of the $X$ ordinary crossings at both ends let $Y$ be those without direct vertical visibility from their generating edge. Set
$$
 N=1+n^2+m,\quad L=\log_2(4+X/N),\quad W=1+\log^*(2+L),\qquad
                     \mathcal A(x)=1+\alpha(\lceil x\rceil+2).
$$
In [522](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#english) restrict the supremum over graphs with $2\le f''\le16$ to graphs satisfying a nonzero polynomial equation of degree at most $d$. Write $\Psi_d(u)$ for the resulting maximum ratio of ceiling pieces to chords, plus one, over at most $u$ chords and all distinct arc contacts as there.

For an absolute integer $d_*$,
$$
     \tau_0=O\left(N+n^2\mathcal A(L)+
                    \min\{Y,n^2\Psi_{d_*}(n)\}+m W\right).        \tag{1}
$$
One can replace $m$ in the last summand by the number $t$ of triples with exactly two active labels in the rooms used below. There is no additional cycle logarithm per separating triple.

**Bounded-degree factors.** Take $d_*\ge2$ to be the fixed node degree cap in [540](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#english). In the slit construction of [524](524_inner_zone_bounds_for_lateral_switches_and_a_two_degree_cutting_criterion.md#english), let $p_j$ denote the individual node restrictions in a slice. Deal with identically zero restrictions by the product and §3 of 516. In all other slices choose small $\eta_j>0$ below the nonzero values of $|p_j|$ at the slit or original endpoints, avoiding the values at true crossings and on constant restrictions. Exclude constant levels on trace supports. Collect slit endpoints, endpoints on the original zero sets and the contacts with $p_j=\pm\eta_j$.

In a direction failing to reach an original endpoint, one first meets a slit end, a zero at the original endpoint, or a zero before that endpoint. In the last case with nonzero endpoint value one passes the chosen level coming from that endpoint. Thus a trace failing in both directions has the crossing strictly between its first and last contacts, including when the crossing itself is a zero. Keep at most one interval per trace. All retained endpoints lie on
$$
                (z-\delta)(z+\delta)
                \prod_j p_j(p_j-\eta_j)(p_j+\eta_j)=0 ,
$$
where $\pm\delta$ are the slit end heights. The total degree is at most $c_1^k$, but each factor has degree at most $d_*$. Use total degree for the columns and the merge in [523](523_single_faces_with_endpoints_on_a_curve_reduce_to_one_convex_arc.md#english). Within each open column an analytic root graph belongs to a single factor, by square-free factorization and the separation of distinct roots there. For the same-graph chord groups in 522 use just this factor. The affine changes, subarcs and endpoint adjustments along the same graph preserve the degree bound. Fixed multiples of the chord count can be absorbed by the grouping argument of 524. Taking the smaller estimate with the direct-switch bound of 516 gives
$$
           E=O\left(n^2\mathcal A(\min\{n,c_1^k\})+
                      \min\{Y,n^2\Psi_{d_*}(n)\}\right).         \tag{2}
$$
Taking nonzero levels of the whole product instead could have produced irreducible factors of growing degree.

**Balance.** Let $B_k=(1+k)^2 2^{-k}n^2$. By [541](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#english), $v_*=O(m^{1-\eta}B_k^\eta)$. Use the straight subsurface and boundary refinement of [542](542_an_auxiliary_curved_roof_and_a_straight_subsurface_with_injective_homology.md#english) in [538](538_the_first_cycle_of_each_surface_component_costs_no_logarithm.md#english). This gives
$$
 \begin{aligned}
 \tau_0&=O\left(N+E+(B_k+v_*+t)W+(B_k+v_*)L\right)\\
       &=O\left(N+E+tW+(B_k+m^{1-\eta}B_k^\eta)L\right).          \tag{3}
 \end{aligned}
$$
Take $k=\lceil (6/\eta)\log_2(2+L)\rceil$. Then $B_k=O(n^2(2+L)^{-2/\eta})$ and the final term is $O(N)$. Since $c_1^k=(2+L)^{O(1)}$, [514](514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#english) gives $\mathcal A(c_1^k)=O(\mathcal A(L))$. Substitution proves (1). $\square$

**Scope.** Either $Y=O(N)$ or a uniform linear inner-zone bound for this sufficiently large fixed degree gives $\tau_0=O(NW)$ since $\mathcal A(L)=O(W)$. The latter assumption would work without a visibility restriction and pass to degeneracies by the limit argument of 151 with $L=O(1+\log(2+\alpha(n+2)))$. When $mW=O(n^2)$ either condition gives $O(N+n^2\mathcal A(L))$. More directly $E+tW=O(N)$ suffices in (3). Currently the general order-three bound gives only $\Psi_{d_*}(n)=O(\mathcal A(n))$. Thus an unconditional improvement on the best general input bound does not yet follow. Both $\mathcal A(L)$ and $W$ can diverge even if the fixed-degree inner zone is linear. Stability for arbitrary sampling rates remains separate.
