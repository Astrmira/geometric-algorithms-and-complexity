# 1061　任意选取几根已登记竖列，凸包和投影内的原边都有逐点价格

2026-12-23 UTC · [原始格内的位](1054_four_plane_tests_price_any_choice_of_corners_in_a_raw_cell.md#price) · [起点](1057_synchronizing_the_original_sides_by_spatial_marks.md#recovery) · [带格的重复使用](1060_one_bank_pays_the_four_point_core_at_every_recovered_mark.md#tree) · [同步规则](983_synchronizing_both_roof_atlases_without_losing_the_column_moment.md#sync) · [English proof](#english)

<a id="main"></a>

## 1　名字按空间副本计

在 1057 的同一只 $Q$ 中给出以下几类名字。

* 第 1057 篇的空间标点落在正厚闭侧面上时，记其投影 $v$ 和整根真实闭列 $J_v$。每个投影角也取。允许沿同一支撑上有正长重叠的闭列传递这一投影，按 983 第 2 节。
* 非条格中另可用所有特殊片的角及 1057 入选横线的两端。取各自的投影和完整闭列。在投影内部的特殊角也可用。
* 带格中，可用入选横线的任一可选端所在的闭列。并给该项附上整条蓝线 $f_v$ 的空间点，含另一端。**只给来源一侧的完整闭列**，另一端若无单独证据就只给线上一点。其余名字的 $f_v$ 为空。

对同一投影的传递，沿闭列之间的重叠链只传空间起点。没有要求在每个传递位置继续选换面点。每名给集合 $B_v=J_v\cup f_v$。对任意闭凸集 $K\subseteq Q$ 记
$$
 \Lambda_Q(K)=\sum_{i:T_i\cap K\ne\varnothing}\mu_i
     +p\,\#\{i:\text{某原边进入 }Q^\circ
                   \text{ 的部分投影遇 }\pi K\}.
$$
这里 $\mu_i=p+{\bf1}_{i\in L}$，第一项连真标签也计，第二项用**闭投影**。

**定理 1。** 存在每名价格 $D_v\ge1$，使
$$
  \mathbb E\sum_{Q,v} e^{c D_v}=O(N),\qquad
  \boxed{\displaystyle \Lambda_Q\left(\operatorname{conv}
                \bigcup_{v\in J} B_v\right)
                          \le C_h\sum_{v\in J} D_v}            \tag{1}
$$
对每只格、每个至多 $h$ 项的非空子表 $J$ 同时成立，$h$ 固定。价格在选 $J$ 前给出。没有按入选端数重复使用整只高边数非条格的原边名单。

<a id="marks"></a>

## 2　同步及闭接触

每个投影位置至多在常数条原边投影支撑上。非强制的真实横截高度不能在本侧面闭列的相对内部，因向格内移动会进入开格。可能的例外须在真面自己的原边上，仍只有常数个。正长交叠的链因此只在常数个相邻空隙和局部扇区中传递。到另一支撑的拐角本来就在表中，收缩列不负责再传。与 983 相同，给定原起点，至多有常数个目标。用正长重叠，故保住链中各原始侧支撑、目标处及各步的两个真端高后，在原始格扩大的同时仍有原链。在带格只需该岸时用 1056 的外端原始格。若链中间的带格在删纯时要保留完整，可用 1053 逐一保住。源点按 1057 引理 2 保留，故上述两种单独抽薄和非条格的联合抽薄都符合相应恢复条件。非条格中给投影内点另加上下真支撑即可保住该处闭列。

每个集合 $B_v$ 是常数个有界支撑点生成的线段之并。对它们的凸包 $K$，除去定义标签和强制关联，有接触即在相对内部有实际相对内部横穿，并严格分开两生成点。可以对每个固定的支撑组用一般位置，有限组同时满足。若退化成一点则除定义关联外无接触。横穿点邻近的两异侧点向 $Q^\circ$ 略移仍有真实接触。因此第一项中的 $R$ 标签只有 $O_h(1)$ 个。

<a id="nonband"></a>

## 3　非条格

对每个名字的上下端用 1054，取两个价格之和。上述记录给小表上全部坐标及所属初始原始格。任意两端的联合恢复和有界重数已由 1057 及上节给出。用 1058 式 (2) 的闭接触论证控制第一项。

若某原边进入 $Q^\circ$ 且该进入部分的投影遇 $\pi K$，该边所在竖平面在 1054 的初始原始格内有完整竖切。要么两生成点在异侧，要么某一生成点恰在其上。前者由对应的第一、二、三位之一支付；后者对每点只有常数张竖平面。$R$ 或纯标记的原边本来就不能进入。这给出第二项。此处未把整张三角形在投影内的出现当作原边进入。

<a id="band"></a>

## 4　带格

取
$$
             D_v=1+\omega(I_Q)+\omega(J_v)+\omega(f_v).
$$
这里 $\omega$ 沿用 1058，只数非真面，$I_Q$ 为 1060 的体名单。按 1060 和第 2 节的传递恢复，这些价格有 (1) 第一式。

第二项的原边都由 $I_Q$ 直接支付。若某标签没有原边进入，实际横穿给完整平面截面。若它也不碰任一 $B_v$，则在每个连通集 $B_v$ 上严格同侧。使用 $f_v$ 时，它与整列确有共同端点。每根整列都遇 $K_Q$，因四角凸包覆盖整个投影。既然该平面分开所取的点，就在 $K_Q$ 内给接点，属于 $I_Q$。由此得 (1)。$\square$

<a id="cone"></a>

## 5　对 1058 的简化

每个带格取全部入选横线的本端点及原四角，按 1057 形成 $P_Q$。这些点都已被定价，取一条横线时，同一个价格可付两个端点。每条原始侧边只给一张竖面，两端沿横线次序各由四角上壳接成，故点的邻面数和邻边数有绝对界，退化合面时按 1055 处理。与非条格相同，逐面交替取耳，从最便宜的点向面三角形取锥。每个锥的闭接触总权至多底面三价之和的常数倍。上式也直接适用于单列的四角图。由此给出 1058 中带格切割和列图矩的另一证明，省去 626 的新旧交对分类。极大行仍用 1058 第 4 节。

<a id="english"></a>

## English proof

A name gives a marked closed fibre, optionally with the whole selected crossbar through its supported end in a band. The opposite end of that crossbar is a point only, unless it has its own certificate. Permit synchronization of source marks by positive overlaps on the same carrier. Each propagation chain has bounded length: a genuine transverse real height cannot lie inside a side fibre, and only boundedly many exceptional heights lie on actual rims. Preserve the successive supports and heights. The recovery and multiplicity bounds of Notes 1056–1057 still hold.

In a nonband apply Note 1054 to both endpoints of each fibre. A nondefining closed contact with the convex hull gives an actual relative transverse intersection and can be moved inside the cell. An entering edge whose projection meets the closed projected hull forces differing active vertical bits or a tie at a generator. The latter costs boundedly many labels.

In a band use the per-mark core price of Note 1060, the fibre and its supported crossbar. These sets are connected per name. Every fibre meets the four-tip core because it spans the projection. A full plane section separating generators but missing all the named sets must meet that core. An entering rim is already on the core list. This proves both simultaneous inequalities (1).

The selected hull in a band has bounded vertex degrees, and a single eligible price can supply both ends of its crossbar. Zigzag facet triangulations and coning from a cheapest vertex now give the middle cutting and column graph moments directly. This proof does not need the old and new pair accounting in Note 626.
