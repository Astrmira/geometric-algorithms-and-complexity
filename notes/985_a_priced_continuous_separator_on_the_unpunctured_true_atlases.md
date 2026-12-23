# 985　按原预算取得连续中间面，保留两张完整的真图册

2026-12-23 · [贴边剖分](984_balanced_boundary_triangulations_with_full_fiber_conflict_moments.md#main) · [双侧插值](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) · [固定长列的对照](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不在所有人工接头强制等高

用 983 的抽样、格 $Q$ 和同步位置，$N=r^2+mp^3$。三维一般位置，将 $R$ 的真面和外框当作实际边界。上端在墙两岸接回时只看紧邻上端的空隙，下端独立。每张图册都沿用真面切片本身的拓扑，不在人工分点处挖孔。记 $U_Q,L_Q$ 为各格上、下界。在两端用 984 的同一份红剖分。

**定理 1。** 存在上图册连续的 $a$ 和下图册连续的 $b$，在各自红三角形上仿射，且
$$
             L_Q\le b\le a\le U_Q.                                      \tag{1}
$$
两端在各自图册边界上取真正端高。允许在每个点单独减去任意仿射函数。$a$ 和 $-b$ 的内部严格局部极大点合计为 $O(1+|R|)$。每个红三角形 $\Delta$ 上写
$$
              M_\Delta=\{(x,z):x\in\Delta,\ b(x)\le z\le a(x)\}.
$$
对于某个绝对 $c>0$，
$$
      \boxed{\displaystyle
         \mathbb E\sum_\Delta e^{c\,\omega(M_\Delta)}=O(N).}             \tag{2}
$$
即使把 $M_\Delta$ 换成任何依赖于选高的三列凸包子集，(2) 也成立。中间部分的全部正体积可按期望 $O(N)$ 只四面体切完，开部避开 $L$ 中的面且至多遇 $1/p$ 张原输入。

剩下的两层按整张图册处理。边界处厚度为零。作一般位置的竖截时，各层的开区间都不交。**没有**另行要求每条纯标记边留在中间体，也没有给填完两层的所有中间四面体定价。

<a id="proof"></a>

## 2　插值与冲突

用 983 的共同边界顶点，另用 984 放入内部的尖点。真正的上下空隙没有改变。原图册内点仍有完整的星形邻域。按 335 固定本端的边界顶点，还固定对侧真实端点是原顶点或框顶点的那些内部副本。每个这种原顶点只在常数个局部扇区出现，新尖点严格在原格投影内部，也未引入新的真实原顶点。

在上图册其余点，以邻点重心表示的最高平均值更新高度，在下图册取最低平均值。从两端原高度开始。335 §3 的下障碍比较只用一条穿过真实下端点的短直径和入射三角形的重心表示，所以对新增尖点也适用。下图册对称。若当前角的开高度区间内还有其他真实片的点，按上下两星的对侧障碍维持次序。否则两星在共同开高度附近用同一批格和同一份红剖分，任一组邻点权重即可维持次序。这个论证也覆盖没有墙的内部尖点。单调取极限，得 (1)。各非固定内点都等于某组邻点的重心平均值，因而不可能有严格峰。边界在两相邻分点间仿射，因为未配对段来自轮廓或终止的真边。于是边界处处取等。

$M_\Delta$ 是六个端点的凸包，允许重复顶点，全部在 $C_Q(\Delta)$ 内。由 984 立即得到 (2) 及中间切割。正体积的中间体之间开部不交。上端取 $a\le z\le U_Q$，下端取 $L_Q\le z\le b$，在各自的配对墙上两岸高度都一致。若一端的厚度在内部也降为零，仍保留域上的那一点，不能据此增加拓扑秩。一般竖线上的覆盖和不交性给出实际空间中的覆盖和开部不交，低维接缝用闭包处理。$\square$

<a id="guard"></a>

## 3　若要封住标记原边，哪些点足够

记 $E$ 为 $L$ 的原边，$Z$ 包括它们的原顶点和与其他 $R$ 真面的实际交点。可以在上述构造中只对指定的一部分纯标记边另作要求。

**推论 2。** 对选中的边，在相应的每个闭格竖列包含 $Z$ 中该边事件的地方，把两端红点各固定到自己的真实端高。每个事件只增加常数个固定点。(1)、(2) 不变，峰数上界增加 $O(\#\text{所用事件})$。这些选中边都在中间体的并中。

确实，由 [628 §§2、5](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#seal)，原边同一个闭格的交只投在投影边界。其端点若不在投影角，则来自原顶点、实际面命中或沿边到达相应墙段的端部。穿过另一道墙时也可在投影角结束。**投影角本身没有自动取满列**，所以尚需检查边在人工角继续时的高度。下面给出这个检查，不能对每道人工角都直接加固定点。

对上端逐轮证明如下不等式。凡入射闭列含所选纯标记边 $e$ 的点且其投影 $v$ 是红顶点，都有 $a_i(v)\ge H_e(v)$，其中 $H_e$ 是边高。初值成立。若固定则自动成立。令 $I(v)$ 为**此上端顶点全部入射格的下端最大值**。当 $H_e(v)\le I(v)$ 时，335 的障碍比较已经给出结论。其余情形必有
$$
                    I(v)<H_e(v)<U(v).
$$
右边若取等就是实际命中，已固定。因而在这个上端星的每一个扇区中，靠近 $v$ 的对应高度严格在列内。沿 $e$ 的投影向两侧各走一小步，都在本星中，且必须沿红边走，否则原边会进入开格。

沿这两条射线各走到下一红点以前，实际边不会中止，也不会因遇真面而离开所在闭列，因为每个这样的事件都已分段。取闭包，两个邻红点在相应格的列内仍含实际边高。其旧值由归纳分别支配 $H_e$，二者的投影以 $v$ 为重心，故最大算子的新值仍支配 $H_e(v)$。这里用的是两个**邻点**，只在短直径上比较后去掉中心权重会受旧中心余量的干扰。翻转高度证明下端。沿每段红边仿射插值即可。两端原先的单调性和次序论证均未改变，新增固定点仍在 984 已有的列上。$\square$

全选时 $\mathbb E|Z|=O(N)$，不再有 $O(r)$ 个峰的保证。特别是纯标记边横穿真上界时，交点能在上图册内部。若要求整边在中间部分，交点的上端必取真实高度。不能从该点往高于屋面的方向延续标记边，再以双向平均为由消去这个约束。下端同理。

<a id="english"></a>

## English proof

Use the common triangulation of Note 984 on the two end atlases of Note 983. The simultaneous interpolation of Note 335 gives (1), equality with the true heights along the respective boundaries, and only $O(1+|R|)$ possible interior strict maxima of $a$ and $-b$ after arbitrary affine tilts. Indeed the added tips are ordinary interior vertices. The lower-obstacle comparison uses a short diameter on the true face and barycentric coordinates in its local star. At a gap containing a true trace the two obstacle bounds imply the order. Otherwise both stars use the same red triangulation at a common height. Iterating from the two true heights preserves the order, and equality with a neighbor average at every free vertex excludes a strict maximum. Fixed interior copies are incident to true original vertices. Each middle prism lies in its entire three-fiber hull, giving (2) and the weighted cutting by Note 984. Rejoining only the paired walls preserves continuity. A contact of zero thickness in the interior is retained in the parameter surface. The two outer layers have not been priced by this argument.

For selected pure-marker edges additionally fix the two endpoints of the fibers containing an original vertex or a meeting of that edge with a true face. Use all incident cells there. There are boundedly many local copies. The marked edge lies on projected cell boundaries by Note 628. At an unfixed upper vertex, a height at most the maximum incident floor is already dominated by Note 335. Otherwise the edge lies strictly above every incident floor and strictly below the common ceiling. Both projected rays thus start in this star and follow red edges up to the two next vertices. Every true meeting and original endpoint is already marked. At artificial cell corners the continuation may use a different wall segment. The two neighboring red vertices are therefore available in the same end atlas. Their old heights dominate the edge height by induction, and their barycentric average at the center dominates it as well. The upper maximum update preserves the inequality. At true meetings use the fixed values, and at a lower obstacle use Note 335. Reverse the argument for the other end. This proves the additional containment with bounded cost in possible maxima per event. Using only a short diameter with uncontrolled old central slack would not justify this step. A crossing of the ceiling really does force equality there if the entire marked edge must stay in the middle.
