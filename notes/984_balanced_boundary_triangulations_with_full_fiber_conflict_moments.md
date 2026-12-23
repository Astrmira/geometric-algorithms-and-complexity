# 984　给任意多的墙边分点作平衡剖分，整列凸包的冲突仍有指数矩

2026-12-23 · [同步竖列](983_synchronizing_both_roof_atlases_without_losing_the_column_moment.md#main) · [角列凸包](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main) · [整侧的计数](618_charging_new_projection_cuts_by_thinning_the_real_faces.md#main) · [English proof](#english)

<a id="main"></a>

## 1　可以在选高度以前结账

沿用 983 的格 $Q$、投影 $D_Q$、边界点 $V_Q$、权 $\mu_i$、闭接触 $\omega$。$D_Q$ 的真正拐角至多四个，一条直边上可以有任意多个分点。对投影三角形 $\Delta$ 定义
$$
          C_Q(\Delta)=\operatorname{conv}
                        \bigcup_{t\in{\rm vert}(\Delta)}J_Q(t).
$$
这里取三个位置的**完整闭列**，并非上、下曲面在整只三角形上夹出的区域。

**定理 1。** 每个 $D_Q$ 有相合直边三角剖分 $\mathcal D_Q$，在周界上恰用 $V_Q$，内点可加，三角形数 $O(|V_Q|)$。同时对某个绝对 $c>0$，
$$
     \boxed{\displaystyle
        \mathbb E\sum_Q\sum_{\Delta\in\mathcal D_Q}
                \exp(c\,\omega(C_Q(\Delta)))=O(r^2+mp^3).}          \tag{1}
$$
因此允许在全部格间联合求解任意高度约束。只要最终每只三角形上所用的中间体包含在该三列凸包内，选高本身无需删样稳定。每只中间体若是常复杂度凸体，可用同一预算切割，开部避开全部标记面且至多遇 $1/p$ 张原输入。

<a id="triangulation"></a>

## 2　靠边的三角形怎样放

在直边上按序记 $t_0,\ldots,t_k$。$k=1$ 时不处理。$k\ge2$ 时，在边内侧建一只极薄的三角形，底为整边，尖点在 $t_{\lfloor k/2\rfloor}$ 向内的短法线上。各边可取足够薄，使三角形除公共角外不交，余下中心是简单多边形，顶点数至多八。中心只用它已有的角作三角剖分。

递归处理区间 $[i,j]$ 的三角形，尖点为 $z$，其极限位置是 $t_h$，$h=\lfloor(i+j)/2\rfloor$。由 $z$ 连 $t_h$ 分两半。对于左半，若 $h-i=1$，直接保留。否则在左半三角形内贴底放子三角形，尖点 $z'$ 沿 $t_{\lfloor(i+h)/2\rfloor}$ 的内法线取，距底足够小。余下两只是
$$
                  (z,t_i,z'),\qquad(z,z',t_h).
$$
对子三角形递归。右半对称。每个非叶区间直接贡献至多四只三角形。不在原边上增添任何点。先作一份这样的剖分，各边的贴边部分再各自沿法向压缩同一倍数 $\delta\downarrow0$，每次重剖中心即可。

每只贴边三角形的极限三个位置均为该区间内的分点或端点。中心所用的极限位置只有四个原角和至多四个根尖点的来源。沿紧凸多面体的投影，端高是连续分片仿射函数。给定实际样本和全部输入，取 $\delta>0$ 充分小，任何标签若碰到三列凸包，就碰到相应的极限凸包。确实，不相交紧集有正距离，候选三元组有限。以下只给极限凸包定价。整个构造一直使用非退化投影三角形。

<a id="sign"></a>

## 3　没有碰到所用列的平面，每个尺度只算常数次

记 $K_Q^*$ 为 620 的原角列及三面分点列的凸包。令
$$
 A_Q=\{i\notin R:T_i\cap K_Q^*\ne\varnothing\},\qquad
 s_Q=\sum_{i\in A_Q}\mu_i,\qquad N=r^2+mp^3 .
$$
由 620 及其证明中的纯标记矩，
$\mathbb E\sum_Q \exp(c_0(s_Q+p u_Q))=O(N)$。不在这个式子前面乘 $|V_Q|$。

先只计进入 $Q^\circ$ 的标签。有原边进入的合计至多 $p u_Q$。其余每张给出完整平面截面。具体说，平面与开格的交凸且连通，在其中实际三角形没有相对边界，又非空。取闭包，各闭截点也都在三角形上。设其高度为 $H$。若它碰到所用任一极限竖列，就记该列。否则，要遇三列凸包，必在两列上有相反严格符号，即在一处 $H>U_Q$，另一处 $H<L_Q$，其中 $U_Q,L_Q$ 是格的上、下端。$K_Q^*$ 在整个投影上都有非空列且包含于 $Q$，故这张三角形计入 $A_Q$。

对于中心三角形，常数份 $s_Q$ 就够。对一边的贴边三角形，按其付费区间 $[i,j]$ 的长度分档
$$
                      2^a\le j-i<2^{a+1},\quad a\ge1.
$$
在一档内，递归区间有界重叠。连续分两次后长度严格小于该档下限，同一代不交只指开部。分点的覆盖次数也有常数界，因为最小区间长度至少二，沿分点两侧各至多有两层包含。故各极限列只被用常数次。

对一张固定的完整截面，在一条直边上，
$$
                 \{H\le U_Q\},\qquad \{H\ge L_Q\}
$$
各是区间。若两处严格异号，二者之间必有第一只区间的一个端点。这一判断容许某个分点整列退为一点。每档含这些端点的递归区间只有常数个。于是同一旧标签在一档内只给常数只三角形作异号贡献。

<a id="sum"></a>

## 4　闭接触与求和

只触及 $C_Q(\Delta)$ 而不进 $Q^\circ$ 的标签，每只另加常数即可。用 [631 §5](631_the_middle_cutting_can_avoid_all_marked_triangles.md#touch) 的一般位置。对于任意至多六顶点的凸包 $X\subset Q$，若输入相对内部遇 $X$ 且其平面严格分隔 $X$ 的两点，从接点向两点各行一小段，再略向 $Q^\circ$ 推，必有实际相交进入开格。若未严格分隔而有接触，支撑面含 $X$ 的某个顶点。其余只在输入边界相遇。原顶点在 $X$ 的面平面上、原边遇 $X$ 的棱，均只有常数个标签。原边的开部遇二维面的相对内部时，若不在面平面内，沿边一侧进入体内，或在 $X$ 本身二维时使输入的相对内点也落到这张面上。若共面就按原顶点付。$X$ 降为线段或点时直接用棱线和顶点界。这一段对实际三列凸包使用，不要求退极限后保持一般位置。

每只三角形的价格因而至多为常数、$p u_Q$、三个极限列价格及其异号名单权重之和。给定一档，每格 $p u_Q$ 的重数至多 $O(|V_Q|)$，用 983。列价格同样用 983。异号名单 $E_\Delta\subset A_Q$ 的逐标签重数有界，故
$$
     \sum_{\Delta\ {\rm 本档}}
        \left(e^{c_0\sum_{i\in E_\Delta}\mu_i}-1\right)
                       \le C(e^{c_0s_Q}-1)
$$
在一格内成立。例如对 $0\le x\le s_Q$ 用指数减一的割线界。取充分小的 $c_1$，先用凸性分开各项，再对格求和。每档有
$$
        \mathbb E\sum_{\Delta\ {\rm 本档}} e^{c_1\omega(C_Q(\Delta))}=O(N),
        \qquad
        \mathbb E\#\{\Delta\ {\rm 本档}\}=O(N\,2^{-a}).
$$
第二式按区间长度和有界重叠得到。两式用 Cauchy–Schwarz 合并，在指数 $c_1/2$ 处每档 $O(N2^{-a/2})$。中心由 §3 直接求和，得 (1)。

最后，按 [635 §4](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#cut) 在每个常复杂度中间体内以遇到的支撑平面作三维切割。给标记面另添 $\lceil1/p\rceil$ 份，费用 $O((1+\omega)^3)$，可由 (1) 支付。若中间体本身没有体积则无需切。$\square$

<a id="english"></a>

## English proof

Mark the boundaries as in Note 983. On each projected triangle use the convex hull of the three **entire** fibers. There is a conforming triangulation, adding only interior points, for which the sum of the exponential moments of all weighted closed contacts is $O(N)$, where $N=r^2+mp^3$. Thus any subsequent choice of two affine heights on the triangle within these fibers is allowed.

On a side carrying $k\ge2$ elementary intervals put a very thin triangle on the whole side with apex just inside the median mark. Divide from that apex to the median. In either half with at least two elementary intervals put a thinner child triangle on its base with apex just inside the new median. The remainder of the half consists of two triangles incident to the old apex. Recurse. The constant-size center can be triangulated using its own vertices. Compress each side construction normally toward its side, retriangulating the center. All vertex limits are marked positions. For a sufficiently small positive compression factor every contact with a three-fiber hull is a contact with the corresponding limiting hull by compactness and finiteness. No triangle used in the construction needs to degenerate.

Charge labels entering the open cell first. Those with an edge entering cost at most $p u_Q$. The others have full plane sections. Unless one of the at most three limiting fibers is hit, a plane meeting the limiting hull is strictly above the true upper endpoint on one fiber and strictly below the lower endpoint on another. It therefore meets the old core $K_Q^*$, which spans the projection. The old weighted list has a summable exponential moment by Note 620. Do not repeat its entire cost at every mark.

Group the recursion intervals by lengths in $[2^a,2^{a+1})$. Each point lies in boundedly many intervals in one group since splitting twice reduces the length below the group. Each limiting fiber is used boundedly often. For a fixed plane of height $H$, the set $H\le U_Q$ on a side is an interval. Opposite strict signs require an endpoint of that interval within the recursion interval. Thus each old label contributes by opposite signs only boundedly often in a group. The exponential minus one of these list weights sums to a constant times the corresponding quantity for the old list, by the secant bound. For the boundedly many central triangles the old list can be used directly.

Contacts not entering the open cell have bounded multiplicity on the actual hull by the general position of Note 631. A transverse relative interior contact separating two hull points can be pushed into the cell. A nonseparating support contains a vertex. The remaining boundary contacts use an input vertex in a face plane or an input edge meeting a hull edge. In a two-dimensional hull, a transverse edge meeting its relative interior also gives nearby relative interior contacts. Segments and points use just the line and vertex bounds.

Note 983 pays the column and input-edge terms. With a small fixed exponent the expected exponential sum in each group is $O(N)$, while its expected size is $O(N2^{-a})$ by bounded overlap. Cauchy–Schwarz at half the exponent gives a summable geometric series. The last assertion follows by the weighted plane cutting of Note 635, at cubic cost in one plus the local weight.
