# 182　各固定维数的单对数切割上界

2026-12-16 · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [标记面](175_real_two_faces_and_one_logarithm.md) · [嵌套区域格的多尺度计数](181_marked_zone_averages_by_endpoint_lifetimes.md) · [递归整平面模型的限制](171_two_round_cuttings_and_grid_obstructions.md)

<a id="result"></a>

## 1　当前结论

固定 $d\ge3$。给 $\mathbb R^d$ 中 $n$ 个有标号的闭 $(d-1)$ 维单形，$m$ 为有公共点的无序 $d$ 元组数。对每个 $1\le r\le n$，存在覆盖整个空间、内部两两不交、每格内部遇到至多 $n/r$ 个标签的单形切割，大小为
$$
 \boxed{O_d\left(r^{d-1}(1+\log r)+m(r/n)^d\right)}.       \tag{1}
$$
在精确端 $r=n$，三角化前的凸格可由 $O_d(1+\log n)$ 轮局部完整超平面排列产生，内部完全避开输入。

- 三维允许任意单形切割时，可用[166](166_three_stage_cutting_with_ordered_vertical_gaps.md#result)的 $O(r^2(1+\alpha(r))+m(r/n)^3)$。 后续[缩墙后的删样估计](202_sublinear_power_of_inverse_ackermann_at_every_scale.md)在三维将额外因子降至严格小于一次的幂。
- 当 $m(r/n)^d\ge r^{d-1}(1+\log r)$ 时，(1) 已在手册预算内。但只要稀疏情形未处理，一般题面仍然开放。
- (1) 的主要改进在四维及以上和递归整平面框架中。它保留真实相交项的常系数。没有把 $\alpha$ 当常数。

<a id="transfer"></a>

## 2　同一个固定截面上的轮次和

按[174](174_log_squared_cuttings_by_lower_dimensional_zones.md#zones)及[175](175_real_two_faces_and_one_logarithm.md#mark)，取足够大的维数常数 $B_d$。大参数时令 $h=\lfloor\log_{B_d}r\rfloor$，$b=r^{1/h}$，$p_j=b^j/n$，$p=p_h$。则 $B_d\le b\le B_d^2$。下文与 $b$ 有关的常数可在这整个区间统一选取。在[181 §7](181_marked_zone_averages_by_endpoint_lifetimes.md#finish)中用 $(B_d^2)^\eta\sqrt\lambda<1$ 即可。小参数用普通超平面切割。

先取一般位置。在一个固定 $a$ 维截面 $M$ 和其中的固定超平面 $L$ 上，保留相同的排除名单。用 $R_{a,t,j}$ 表示第 $j$ 轮后遇 $L$ 的截面格上，有同一个真点满足所有紧支撑的 $t$ 维面数之和，外壁不需真输入。记
$$
 u_{a,t,j}=\frac{\mathbb E R_{a,t,j}}{(np_j)^{a-1}} .
$$
则对 $2\le a\le d-1$ 有
$$
 \sum_{j=1}^h\big(u_{a,0,j}+u_{a,1,j}\big)=O_d(h).          \tag{2}
$$

**二维。** 一般位置下有标记的棱与相应真段有正长接触。由[181 定理 1](181_marked_zone_averages_by_endpoint_lifetimes.md#main)，棱数满足 (2)。标记顶点由棱的端点数控制。这里用的是实际凸格的棱，未用[176 式 (7)](176_harmonic_envelopes_and_apertures.md#transfer)关于任意可见开边的假设。

**高一维。** 对 $a\ge3$，由[175 引理 2](175_real_two_faces_and_one_logarithm.md#mark)，标记顶点和棱的和至多为标记二维面数的维数常数倍。按[175 §5](175_real_two_faces_and_one_logarithm.md#two)的首次出现、额外一线、额外两线三项，保留降维标签 $g$ 的身份，在固定输入上写成
$$
 u_{a,2,j}\le\frac12 u_{a,2,j-1}
   +\frac{C_d b}{n}\sum_g u^{(g)}_{a-1,1,j-1},
 \qquad j\ge2.                                            \tag{3}
$$
第一项系数来自 $C_d/b$。在第二项中，$u^{(g)}$ 对应 $M\cap H_g,L\cap H_g$，并从所有轮次中排除 $g$。该截面和名单对全部 $j$ 是同一个。确实，指定 $g$ 在本轮首次加入，支付 $p_j$。再对其余约束提前入样，系数至多 $C_d b^{a-1}$。将低一维费用乘 $(np_{j-1})^{a-2}$，高一维除以 $(np_j)^{a-1}$，系数成为 $C_d b/n$。第一轮归一化量有常数上界。先对 $j$ 求和、吸收一半，再对每个 $g$ 用低维归纳，得到 (2)。逐轮更换最坏截面会使这一步失效。

<a id="last"></a>

## 3　虚支撑与最后一轮

按[175 §6](175_real_two_faces_and_one_logarithm.md#last)分类。最终顶点所用支撑全真或有外壁时，期望费用 $O_d(1+r^{d-1}+mp^d)$。其余顶点取沿祖先路径最后加入的一道虚支撑 $H_f$，轮次为 $j$。第一轮总共只需 $O_d(r^{d-1})$，因 $b$ 有维数常数上界。

若只有这一道虚支撑，在 $M=H_f$ 上取相对边界面支撑 $L$。对每个固定的 $(f,L)$，另 $a=d-1$ 个标签提前到上一轮的费用至多
$$
 C_d p_j(p/p_{j-1})^a (np_{j-1})^{a-1}
                     u^{(f,L)}_{a,0,j-1}
   =\frac{C_d b}{n} r^{d-1}u^{(f,L)}_{a,0,j-1}.
$$
用 (2) 先对各轮求和，再按至多 $dn$ 个 $(f,L)$ 计算，总计 $O_d(h r^{d-1})$。

若至少两道虚支撑，另指定一道不会在 $j$ 以后加入的虚支撑。由[175 式 (11)](175_real_two_faces_and_one_logarithm.md#last)，所有轮次合计至多
$$
 C_d b r^{d-1}\sum_{j=2}^h j p_j/p
       =O_d(h r^{d-1}).
$$
故末层顶点期望满足 (1)。末轮再独立减半也成立，因为 (2) 只用于前 $h-1$ 轮的截面，末轮入样率只在上界中使用。沿用[170 §6](170_window_zones_and_successive_sampling.md#finish)的最低顶点取锥、末轮删样存留、冲突矩与重格超平面补切即可。一般位置的去除和外部覆盖见[151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general)，精确端保留轮次见[171 §5](171_two_round_cuttings_and_grid_obstructions.md#limit)。

<a id="scope"></a>

## 4　为什么还要改变分割办法

若要求精确端由递归完整超平面排列产生，哪怕允许任意轮次、任意辅助平面，$m=0$ 的最坏规模仍夹在
$$
 \Omega_d(n^{d-1}\log n/\log\log n)
 \quad\text{与}\quad O_d(n^{d-1}(1+\log n))
$$
之间，见[171 的提升](171_two_round_cuttings_and_grid_obstructions.md#lower)。因此继续只在此模型内压缩计数，不能得到手册的零冲突必要条件。三维的[提前隔断](169_early_stops_with_finitely_many_directions.md)也显示，固定有限个方向再立可见墙有自己的限制。

另一条不必等待完整分割的用途见[部分切割](177_partial_cuttings_from_chamber_derivatives.md)和[相交超图的逆定理](178_sharp_zarankiewicz_for_simplex_intersections.md)。后者已经用正比例真交点得到紧阶。它不控制本篇最后需要的整个剩余空间。

**另一条平面证明。** [按支配集切分线段](183_dominating_segments_and_single_face_complexity.md)和[单面的调和计数](184_harmonic_single_faces_and_all_visible_edges.md)证明了 176 式 (7) 的自由方向版本。由 176 命题 3 也可得本篇式 (1)。三维各个参数分别选择切割时还有[尺度和上界](185_sharp_average_cuttings_and_intermediate_degrees.md)。
