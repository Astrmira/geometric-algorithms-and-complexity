# 453　任意排序和固定种方向下，实穿通道竖墙的最坏代价

2026-12-18 · [English proof](#english) · [第 7 问的口径](151_handbook47_cuttings_and_exact_subdivisions.md#sources) · [原截短规则](268_cuttings_from_the_channels_met_by_input_edges.md#first) · [窄挡片](452_local_end_shields_protect_the_whole_lateral_extension.md#main)

<a id="main"></a>

## 1　给算法更多截短机会

在三维大四面体内，给每条原边 $f$ 选一个不平行于它的无向方向 $v_f$，令 $P_f$ 是二者张成的平面。所有选择合计至多 $k$ 种方向。在指定参考边 $e$ 的切片内，忽略它自己的输入标签，只取开内部被 $e$ 穿过的凸通道，按 [451](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#main) 要求输出边界覆盖各列中固定正比例 $c$ 的长度。

只查参考线右侧延长中位于参考边投影以内的尾部，宽度小于通道最大宽度的 $\eta$ 倍，且已过最后一根最宽列。允许以下豁免。自右侧离开 $e$ 起至所查列为止，若存在一列的开间隙中有一点能在另一原边 $f\ne e$ 的 $P_f$ 内从 $f$ 直达，就可免查该列及其右方。直达沿 [452](452_local_end_shields_protect_the_whole_lateral_extension.md#main) 的开线段定义。还可把直达集合的闭包算进去。无需 $f$ 先插入，也无需它真的在该处留下墙。只要求对未豁免范围几乎每列满足长度条件。横标正向沿各自给定的参考边。

**定理 1。** 任意固定正整数 $k$、固定非负整数 $s$，任给 $0<c\le1$ 和 $0<\eta<1$，对所有充分大的规模存在一般位置输入，使
$$
 \begin{array}{ll}
      m=0,\qquad &\text{自由零冲突分割只需 }O_k(n^2),\\
      &\text{带上述额外条件的分割至少需要 }
                         \Omega_{k,s}(n^2\alpha(n)).
 \end{array}                                                       \tag{1}
$$
第二行允许每个开单元有至多 $s$ 张输入进入。方向、先后次序都可依赖输入。常数独立于 $c,\eta$。对 $c=1$ 只需取较小比例的下界实例。

特别地，在**一根共同竖直方向**下，[268 §2](268_cuttings_from_the_channels_met_by_input_edges.md#first) 的顺序截短不能把这种最坏代价压回二次。其较早墙来自别边穿过的凸通道，故属于相应直达集合的闭包。正长阻挡必遇开间隙。即使只保留未被截去尾部的某个正比例，(1) 也成立。另一方面，用共同方向保留完整的顺序截短墙，按 [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) 在全样本下的构造以及每边 $O(n\alpha(n))$ 的单面界，可以做到 $O(n^2\alpha(n))$。因此在 $m=0$ 时这类要求的最坏阶已经确定。

<a id="outer"></a>

## 2　防止别组的原边提供截短

取 $2k+1$ 组。每组中心为 $o_i$。下面先写在各自以中心为原点的坐标中。固定一个全局单位向量 $w$。在 $w\cdot x=1$ 与 $w\cdot x=-1$ 上各放一张三角形作外挡片，内部覆盖各自以 $\pm w$ 为圆心、半径 $1/4$ 的圆盘。取全部三角形在中心半径 $4$ 的球内。每组还指定一个局部竖轴 $u_i$。

对每组列出七根单位法向。第一根是 $u_i$，其余六根各来自一条外挡片边与原点张成的平面。要求**从三个不同组各任取一根，三根线性无关**。确可这样选。固定前面的组后，只需令新组的每根法向避开有限条大圆及有限个方向。每根挡片边的支撑线都可在其所在平面内作开集微动，和原点张成的平面的法向也有开集自由度。前述覆盖、大小条件可先留严格余量。逐条排除有限个闭的空内部条件即可，不要求同一组三角形的三边独立移动。

由紧致性存在 $\gamma>0$，任一单位方向至多使两组出现某根法向与它的内积绝对值小于 $\gamma$。否则可取趋向零的序列，固定三组及各自选中的法向，极限方向将垂直于三个独立向量。因此任意 $k$ 个方向至少留下一个组，全部方向对该组所有法向的内积绝对值都不小于 $\gamma$。

在这样的组里，每根外挡片边沿任一所用方向张成的平面，均与中心有统一正距。事实上若边支撑上取点 $a$，单位边向量为 $d$，相应法向为 $(a\times d)/|a\times d|$，则距离为
$$
     \frac{|a\cdot(d\times v)|}{|d\times v|}
                         \ \ge\ \gamma |a\times d| .              \tag{2}
$$
分子非零也保证平面有定义。

沿 $w$ 方向把各组中心拉开，例如相邻间距取 $200$。每组中心周围取半径 $\sigma<1/100$ 的小球，另令它远小于 (2) 的全部下界。任一小球内点到别组半径 $4$ 球内点的线段，都在相对内部横穿本组一张外挡片。沿 $w$ 的位移至少 $195$，到达相应平面所需比例小于 $2/195$，横向移动小于 $5\cdot2/195$，仍在所覆盖的圆盘内部。故别组原边无法在此提供直达。

<a id="compress"></a>

## 3　在一组中保留全部尾部

在每组的小球内放一份 [452](452_local_end_shields_protect_the_whole_lateral_extension.md#main)，以 $u_i$ 为竖轴。先沿竖轴压扁，使得任意与它的内积绝对值至少 $\gamma$ 的方向，逆变换后都在 452 的有效开邻域内。若压扁系数为 $\kappa$，拉回后同轴的夹角正切至多 $\kappa/\gamma$。再整体缩小，连同所用的工作盒都严格放在小球内。保留充分余量，允许最终作一般位置扰动。平面坐标可沿原边和拉回的方向分别选取，列内的比例和同一通道内各列宽度的比不变。

对任意方向表取 §2 留下的组。每个所用通道从起始列到末个取样区间的开带都在小球内。外部输入不能进入。外部截段发出的端点竖线若指向开带，先碰到穿过该列的真底边或护线。因而这些列仍属于被原边穿过的同一通道。左方较宽的比较列也保留，足以确定取样列仍位于要求的尾部。

现在对每个所查开间隙中的点，其他边只有三种来源。

- 同一小球的其他原边，由 452 的窄挡片或带界及投影分离排除。
- 同组外挡片的边，由 (2) 排除。
- 别组的边，由穿过本组外挡片排除。

这里对直达集合取闭包也无妨。若有趋向该点的直达点，沿紧边取出发点的收敛子列。452 的近端情形中该点严格在带内，极限开段仍横穿一张真面。其余横穿和投影分离都有严格余量。于是尾部的指定区间一个也不能豁免。

每个指定平面有 $\Omega(b\alpha(b))$ 个取样和 $O(b)$ 个带。用 [451 式 (2)](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#charge)，每个平面需要同阶面数。指定原边两两异面，故对 $b$ 条边相加再除以四，得 $\Omega(b^2\alpha(b))$。有界冲突照 451 细分。

<a id="cost"></a>

## 4　没有把困难放进真实三重交数里

小球内用 452 的自由分割。每组外挡片各自远离本组小球且互不相遇，不同组也分开。把小球内的工作盒当作单独的分割区域，盒外可用所有盒的界面和全部外挡片支撑切开，只涉及 $O_k(1)$ 个平面，允许悬挂节点。所有分隔都可在有界闭区域内留余量，一般位置仍有 $m=0$。取 $b$ 为 $n$ 的充分小的固定比例。若需补足标签，在每组小球内复制**参考三角形的设置**，增加至多 $O_k(b)$ 张互相分开的窄参考三角形，在选方向开邻域和压扁量之前一起安排。452 的证明与费用不变。于是 $b=\Theta_k(n)$，$\alpha(b)=\Theta(\alpha(n))$，得到 (1)。$\square$

<a id="growing"></a>

## 5　方向数也可以增长

**推论 2。** 若 $n/k$ 足够大，上述额外条件在某些 $m=0$ 的输入上至少需要
$$
                 \Omega_s\left(\frac{n^2}{k}
                       \alpha(\lfloor n/k\rfloor)\right)         \tag{3}
$$
个四面体。隐藏常数与 $k,c,\eta$ 无关。同一输入有 $O(n^2/k)$ 个四面体的自由零冲突分割。特别地，若要靠这种墙在所有输入上保证统一的 $O(n^2)$，最坏方向预算至少是 $\Omega(\alpha(n))$。

取 $4k+1$ 组。任何方向表至少留下 $2k+1$ 个可用组，组与组的指定边支撑也取成异面。每组取 $b=\lfloor n/(C_0 k)\rfloor$，$C_0$ 为足够大的绝对常数，余量均匀分到各组的参考三角形。压扁量和扰动尺度可依赖 $k$，组内标签数、每条边的取样数和收费常数不需要这种依赖。求和得 (3)。自由分割先按 $w$ 的坐标把各组分入单独的平行层，每层用前述工作盒及两张外挡片，费用 $O(1+b^2)$。最后若 $k\le\sqrt n$，由 [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#count) 的逆 Ackermann 约定，$\alpha(\lfloor n/k\rfloor)=\Theta(\alpha(n))$。例如 $A_{d+1}(3)$ 对充分大 $d$ 已超过 $A_d(3)^2$。若 $k>\sqrt n$，方向预算的结论直接成立。$\square$

[通道核验](../experiments/verify_terminal_channels.py)用有理数计算。带 `--deep` 时给宽度一的递归基例增加一枚独立端口，使较小规模也能同时核对第三层新增的长行和继承的长行。共核对 392 项严格查询、196 个尾部列和变换前后 3,136 项三点比较。[挡片核验](../experiments/verify_ordered_channel_shields.py)另用两条横投影完全重叠的带，检查 48 张窄挡片、192 项远端阻挡及五组中的 3,430 个法向三元组。数值核验不代替一般证明。

**对原题的影响。** [手册第 7 问](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=22) 允许自由选择单形。这里的同一输入已有二次自由分割。定理排除的是先用上述直达阻挡截短、再按列保留正比例的通道墙。若新方法能在没有别边直达时就结束一面墙，或先把多面墙合在一起改变填充，仍有可能避开本下界。

<a id="english"></a>

## English proof

### Statement and stopping rule

For each input edge $f$ choose a direction $v_f$ transverse to its supporting line and use the plane $P_f$ spanned by the two. At most $k$ unoriented directions are used in total. In each designated section omit the designated triangle. For the convex channels whose open interiors meet the designated edge $e$, test the length requirement of [451](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#english), only in right lateral extensions within the edge projection, after the last widest column and at width less than $\eta$ times the maximum.

Allow the following exemption. Starting where the channel leaves $e$ to the right, if a column has any point of its open gap directly reachable from another edge $f$ in $P_f$, exempt that column and the entire extension beyond it. Use the open-segment definition of [452](452_local_end_shields_protect_the_whole_lateral_extension.md#english) and even allow the closure of the directly reachable set. No insertion priority or actual wall at the stopping location is needed. Require length fraction $c$ on almost every unexempted tested column.

For any fixed $k\ge1$, $s\ge0$, any $0<c\le1$, $0<\eta<1$ and every sufficiently large $n$ there are $n$ triangles in general position without triple intersections. A free zero-conflict subdivision costs $O_k(n^2)$, whereas the extra condition requires $\Omega_{k,s}(n^2\alpha(n))$ tetrahedra even with at most $s$ interior conflicts per cell. The constants are independent of $c,\eta$. For $c=1$ use an instance for a smaller fraction.

For a common direction, an earlier wall under the [ordered rule of 268](268_cuttings_from_the_channels_met_by_input_edges.md#first) is contained in the closure of the corresponding directly reachable set by convexity. Positive-length blocking meets the open gap. Thus the lower bound applies to every order of that rule. Keeping its full walls with a common direction also gives $O(n^2\alpha(n))$ by the full-sample construction of [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) and the $O(n\alpha(n))$ single-face estimate per edge. This identifies the worst order of growth for these wall requirements when $m=0$.

### External shields and the choice of a group

Take $2k+1$ groups. Work first about each group's own center as origin. Fix a global unit vector $w$. On each of the two planes $w\cdot x=\pm1$ put a triangular outer shield whose relative interior contains the disk of radius $1/4$ centered at $\pm w$. Keep the shields inside radius $4$. Designate a local vertical $u_i$ per group.

List seven unit normals per group, namely $u_i$ and the normals to the six planes spanned by the origin and one outer shield edge. Require any three chosen from three different groups to be independent. After choosing earlier groups one avoids finitely many great circles and directions for each new normal. Varying an edge support within the shield plane gives an open set of normals. All size and covering conditions have slack, so the finitely many closed conditions with empty interior can be avoided simultaneously.

By compactness there exists $\gamma>0$ such that each unit direction has absolute dot product below $\gamma$ with some listed normal in at most two groups. Otherwise a limit direction would be perpendicular to three independent normals. For any $k$ directions, at least one group has all the absolute dot products at least $\gamma$.

In such a group every plane through an outer shield edge in one of the allowed directions stays away from the center. For a point $a$ on the edge line, a unit edge vector $d$ and direction $v$ the distance is at least $\gamma |a\times d|$ by (2). This also ensures transversality. Place consecutive centers at distance $200$ along $w$. Around each center take a ball of radius $\sigma<1/100$ much smaller than all the distance lower bounds. A segment from this ball to another group's radius-$4$ ball crosses a local outer shield in its relative interior. The displacement along $w$ is at least $195$, the fraction needed to reach the shield plane below $2/195$, and the transverse displacement to that point below $5\cdot2/195$. It lies inside the covered disk.

### Protecting the columns

Put a copy of [452](452_local_end_shields_protect_the_whole_lateral_extension.md#english) at each center, with axis $u_i$. Compress it along that axis by a factor $\kappa$ sufficiently small that directions with absolute axial dot product at least $\gamma$ pull back into the valid neighborhood of 452. The tangent of the pulled-back angle is at most $\kappa/\gamma$. Then shrink the entire working box into the small ball. Retain slack for a final general-position perturbation. The affine map preserves both length fractions along columns and ratios between widths in one channel.

Take the group supplied above for the chosen direction list. The channel portions from their starting columns through their final test intervals stay inside its small ball. Outside inputs cannot reach them. An endpoint fence from an outside trace toward such a gap first hits a true spanning floor or guard. The wider comparison column on the left persists as well. Thus the test intervals are still in the required tails of channels actually crossed by the edges.

No other edge provides an exemption. Edges in the small ball are excluded by 452. Local outer shield edge planes miss the ball by (2). A segment to any foreign edge crosses a local outer shield. For closure, take a convergent subsequence of starting points on the compact edge. At a limiting point strictly inside the gap the transverse obstruction persists, including the near case of 452 with one endpoint strictly outside the strip. Plane separation also persists.

Each designated plane carries $\Omega(b\alpha(b))$ tests and $O(b)$ strips. The charge bound of [451](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#english) forces that order of faces per plane. The $b$ designated lines are pairwise skew. Sum and divide by four. Bounded interior conflicts are handled by refinement as in 451.

### Free cost

Use the free subdivisions of 452 inside the working boxes. Outer shields are mutually disjoint and separated from all the boxes. In the complement use the box planes and the outer shield planes, only $O_k(1)$ planes. Hanging nodes are allowed. All separations persist in general position, so $m=0$. Choose $b$ a sufficiently small fixed fraction of $n$ depending on $k$. To attain any exact larger count, include up to $O_k(b)$ extra separated narrow reference triangles in the local setup before fixing neighborhoods and compression. The proof and free bound in 452 are unchanged. Thus $b=\Theta_k(n)$ and $\alpha(b)=\Theta(\alpha(n))$. $\square$

### Growing direction budgets

**Corollary 2.** For sufficiently large $n/k$ the lower bound is
$$
             \Omega_s\left(\frac{n^2}{k}\alpha(\lfloor n/k\rfloor)\right)
$$
with constants independent of $k,c,\eta$. The same instances have free subdivisions of size $O(n^2/k)$. A uniform quadratic guarantee for the wall requirement therefore needs a worst-case direction budget of at least $\Omega(\alpha(n))$.

Use $4k+1$ groups, leaving at least $2k+1$ good ones for every list. Make the designated lines skew across groups too. Use $b=\lfloor n/(C_0k)\rfloor$ with a large absolute $C_0$, distributing the spare labels evenly among the sets of reference triangles. Compression and perturbation scales may depend on $k$, while the local size and charge constants are uniform. Sum over good groups. For the free subdivision first separate groups by parallel slabs normal to $w$, then use the box and two outer shields in each slab for $O(1+b^2)$ per group. For $k\le\sqrt n$, $\alpha(\lfloor n/k\rfloor)=\Theta(\alpha(n))$ under the [321 convention](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#count), since $A_{d+1}(3)>A_d(3)^2$ for large $d$. For larger $k$ the necessary direction budget is immediate. $\square$

[Exact channel checks](../experiments/verify_terminal_channels.py) with `--deep` include a three-level test with one extra independent port in the width-one base case. They cover 392 strict queries, 196 tail columns and 3,136 triple comparisons before and after transformation. [Shield checks](../experiments/verify_ordered_channel_shields.py) use two strips with identical query projections and check 48 inner shields, 192 far obstructions and 3,430 triples of normals from five groups. These finite checks do not prove the general statements.

[Handbook Problem 7](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=22) allows arbitrary simplicial cuttings. The same instances have quadratic free subdivisions. Ways of ending walls without direct reach from another edge, or reorganizing several walls together before filling, are outside the lower bound.
