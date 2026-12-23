# 1073　按宽度档的预期登记数给整批计费

2026-12-23 UTC · [每档登记](1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md#main) · [二次收费](1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md#main) · [整批](936_counting_actual_pairs_once_in_a_whole_blue_merge.md#cost) · [贯穿对](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md) · [上行归类](942_returning_to_the_same_crossing_before_changing_the_old_endpoint.md#climb) · [按实交登记](943_a_logarithmic_moment_on_actual_segments_and_blue_contacts.md#uses) · [原边停止](1029_charging_physical_stops_on_a_probe_rim_by_a_single_real_gap.md#gap) · [真面停止](1030_a_real_stop_is_next_to_a_blue_contact_as_wide_as_the_walk.md#neighbour) · [English proof](#english)

<a id="main"></a>

## 1　先给一个可测的充分条件

取 1066 的局部选线，$s_i$ 是 1072 的期望登记数。对每条原蓝接触 $b$ 令 $d_b$ 为其列数，$w_b=d_b-1$ 为内部红横穿数。记
$$
 t_i=\mathbb E\#\{b:d_b\ge 2^i\},\qquad
 \Phi_N(t)=t[3+\log(1+N/t)]^2,\quad
 \Phi_N(0)=0,\qquad N=r^2+mp^3.
$$
极大行、原接触和登记均在上下两端合计。以 $\tau$ 记开内部不交且各开内部冲突数至多 $n/r$ 的普通四面体切割的最小规模。

**定理 1。** 对三维一般位置输入，
$$
   \boxed{\displaystyle
       \tau\le C\left[N+\sum_{i\ge0}
                  \big(\Phi_N(s_i)+\Phi_N(t_i)\big)\right].}      \tag{1}
$$
对退化输入，只须对一列一般位置逼近统一控制该式。这里没有 $i$ 的额外因子。$\Phi_N$ 单调，若两表均为 $O(N/(1+i)^{1+\gamma})$，任意固定 $\gamma>0$，便得手册所求的三维界。下面不假定这个条件。

<a id="batch"></a>

## 2　整批只切一次

第一，1058 已支付中间凸包，起始状态是各行的真高度。按 838 进行红拆、蓝并，最终的子列按 1068 还原。所有取出的正体积开部不交，由 629 的高度单调和闭层包含保证；拼接处不要求共形。只须估计中间的拆并。

第二，用 1034 的自适应估计同时处理所有拆并父体。此处标记率 $1-(1-p)^3$ 在 $[p,\min(1,3p)]$ 内。1034 的证明仍成立，因 1033 的空迹估计可直接按真实标记率使用，$p$ 乘原始点数只变小，标记总数期望至多增常数倍，且 $\mathbb E[W_0^2+M]=O(N)$。所有开父体避开 $L$ 原边。旧块一行的红拆不取体积。其他红拆的旧图由两端固定名单及旧块的 $x$ 定价，入体标签必在旧图名单或旧块入边名单中，由 629 追角法。常数面数的父体按这些价格加一的平方收费。

第三，**每一批蓝并只用整棵树的根**。取 936 的 $Z_K=[V_K,F_K]$，上图 $F_K$ 是 $h$ 个初始叶图的拼接，$h\ge2$。它是凹的，故按底图对角线分成至多两个凸父体。记 $a_J=\omega(V_J)$ 为实际叶图价。每个父体的截面顶点逐叶计，见 936 第 3 节。由 1034，除实际交对及全局费用以外，整批至多花
$$
           C\left[h(1+x_K^2)+\sum_{J\ {\rm 叶}} a_J^2\right].    \tag{2}
$$
这里使用 $2x_K\sum_J a_J\le h x_K^2+\sum_J a_J^2$。同一个实际对在开区中至多收费两次。按 940 引理 1，除贯穿对以外，只需另加根图的价格平方及 (2) 的常数倍。叶的实际图用 936 式 (1)，以 1065 的固定名单代替 710 的名单。根用自己的两个端。叶端在相邻叶中至多用两次。$h x_K^2$ 由 1072 的末款支付。

以下用一个简单的求和规则。若宽度档内的非负登记价 $y$ 满足 $\mathbb E\sum e^{cy}\le CN$，期望项数为 $s$，则
$$
                        \mathbb E\sum (1+y)^2=O(\Phi_N(s)).      \tag{3}
$$
将计数尾界 $\min(s,CN e^{-cu})$ 积分即可。因而上述全部费用为 $O(N+\sum_i\Phi_N(s_i))$。

<a id="through"></a>

## 3　贯穿对只按最终一次归类

使用 942 的上行法，取选中根为整批根。下面核对新墙所需的接口。

* 1065 给出与另一端无关的名单。排除实际入边后，标签或实际碰到蓝端的真交间隔，或在所指端处严格偏低。由 839 的延长及 942 第 2 节，从窄图接触可追到宽图。贯穿对在新缝处的交点固定，每次换端都回到同一交点，更换的最大节点严格上行。该段论证只使用完整矩形和这两类端标志。
* 对非条格的任一岸、带格的来源岸，942 第 3 类用 [1069](1069_pair_scans_from_any_nonband_end_and_the_source_end_of_a_band.md#main)。交点高于两端弦，因而高于整个侧面的底弦 $\ell_F$。当墙恰是实际三角形的原边墙且到达原边时，在原矩形内已被闭层回避所排除，借用外格走到远侧时可用 1069 的实际单侧到达规则。
* 未能预读的只有带格另一岸。若有一张参与片的原边入该带格开部，在这张墙上按 [1070](1070_band_rim_pair_scans_use_a_single_chain_of_zero_sides.md#main) 的 $R_\sigma$ 计，属第 4 类。此时交点仍在延长矩形内，墙主不能以自身原边相交。否则两片在带格中都有完整截面。按 942 第 4 节行至来源岸。借用外格时，先碰其四角图即用公共弦或端轴返回，两图在共墙都取端点弦。若在到达前由实际原端或第三真面停止，用第 5 类。借格中有原边进入开部的情况已提前计入第 4 类。
* 第 1、2 类合计用 942 式 (1)。式中的 $U_I$ 由 936 式 (2) 给出，除所指的旧端外，只收本节点、孩子、当前分界和父分界等有界项。每份登记在这些短表中出现常数次，端表按整个端取并。即使各项登记档不同，也只先用有界项平方和，随后各自回到原档。故用 (2)、(3) 及 1072 即可。第 3 类同一分界的同一入射按所有最终交对的并计，至多一次 $\smash{M_\alpha}$，亦用 (3)。

对剩余两类需区分**单次登记**和**每个实际交点**。令
$$
           b_i=3+\log(1+N/s_i)
$$
仅在 $s_i>0$ 的档使用。取足够大绝对常数 $A$。

第 4 类按 $u$ 的分界档登记，外端取批宽。若 $R_\sigma\le A^2 b_i^2$，同批、同端、同方向的实际交对是该任务交对的子集，收一次即可，期望 $O(\Phi_N(s_i))$。否则固定该任务和实际交点，用 943 引理 2。沿交点所在行，给定宽度档有 $O(2^{2i})$ 组新旧墙位置，每一组必要次序概率 $O(2^{-2i})$，一批中同一对只收一次。因此该档的大项期望至多
$$
          C\mathbb E\sum_\sigma R_\sigma
                    {\bf1}_{\sqrt{R_\sigma}>A b_i}
                  \le C'N e^{-c' A b_i}\le C''s_i.
$$
此处固定的是原墙上的实际交点；证明 1069、1070 时的微移不用来定行。没有给每个候选端复制一次任务价格。

<a id="stops"></a>

## 4　实际终点与真面停止

第 5 类的原边停止按最后访问节点 $H$ 的延长宽度登记。由 1029，停止点在 $Y_{J_H}$ 中，边主未标记。该边遇这个层至多两段，只用至多两个真横穿之间的间隔。以 $Z_g$ 计一个这样的间隔中的非真横穿权。1029 式 (2) 仍成立，因为真概率至少 $p$、至多 $3p$，纯概率至多 $p/2$，各标签独立。$Z_g\le A b_i$ 的部分只用 $O(b_i x'_H)$，按 (3) 与 $2b_i x'_H\le b_i^2+(x'_H)^2$ 收。其余按 1029 引理 2 对每个实际点先积优先数，每档期望重数 $O(1)$。该档的总尾费至多 $C r^2 e^{-c'A b_i}=O(s_i)$。

真面停止另算。按 1030 的指派，每条蓝接触供至多六行，含在两端可能删去的相配单格。$d(\rho)$ 是行 $\rho$ 被指派的最大列数，未指派取一。用 1058 的整行、单格价格 $z_\rho$。由 1030 式 (2)，按次序的条件期望至多
$$
                     C\sum_\rho z_\rho^2(1+\log d(\rho)).
$$
这里宽度的证明只用完整延长矩形和一格对岸。对岸对应的全排由 1066 引理 1 保证。常数项期望为 $O(N)$，其余逐个 $i\ge1$ 对 $d(\rho)\ge 2^i$ 的行收一次平方。这些行的期望数至多 $6t_i$，整行指数矩由 1058 给出。用 (3) 合计得 $O(N+\sum_i\Phi_N(t_i))$。

相加即为 (1)，取一份不超过期望常数倍的切割。$\square$

<a id="english"></a>

## English proof

Pay for the middle bodies and the final restoration by Notes 1058 and 1068. Split each nontrivial red body at constant complexity and use the entire root of each blue batch. Note 1034 applies jointly, since open parents are disjoint and free of marked rims. Its empty-trace proof also works for marking probability between $p$ and $3p$. Use the leaf section count of Note 936 and the actual through-pair reduction of Note 940. The local charge outside the through pairs is (2) plus the squared root graph price. Every leaf uses two adjacent ends. Note 1072 pays the root rim square with its full leaf multiplicity. Integrating the smaller of the expected count and the exponential tail gives (3).

Use the last charge in the climb of Note 942. Note 1065 supplies fixed lists and the two pointing tests. Use Note 1069 on nonbands and source sides. On the remaining band side use Note 1070 if a participating rim enters the open band. Otherwise both sections are complete and the continuation to the source side is valid. The short lists, endpoint unions and source charges have bounded repetition per registration. Square before returning each term to its own scale. Truncate the remaining band task at $A^2 b_i^2$ per registration and pay its tail per actual intersection using Note 943.

For physical stops apply Note 1029 at the last extended width. Small gaps cost at most a constant times $b_i x'_H$ per visit node. For the tail each actual point has bounded expected multiplicity per scale. For true stops use Note 1030. Each dyadic level of the assigned width uses at most six rows per sufficiently long blue contact. The row moments of Note 1058 with (3) give the second sum of (1).
