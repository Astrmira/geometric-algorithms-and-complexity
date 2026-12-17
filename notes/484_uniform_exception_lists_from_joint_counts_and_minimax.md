# 484　每条基线的特殊档与每个标号的打包数，主指数同时收紧

2026-12-18 · [English proof](#english) · [原来的三份表](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) · [双树计数](480_two_entropy_sums_for_pairs_of_coordinate_scales.md#main) · [允许终止的分裂](483_paying_for_opposite_branches_when_one_interval_can_stop.md#main) · [数位下界](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#limits)

<a id="main"></a>

## 1　结论与交换关系

给 $M\ge2$ 个带编号的仿射函数 $g_i(x)=a_i x+b_i$。对任一标号 $(t,y)$，$t>0$，置
$$
            h_i=y-g_i(t),\qquad I_i=[a_i,(y-b_i)/t]\quad(h_i\ge0).
$$
对正数 $v$ 写 $[v]=\lfloor\log_2 v\rfloor$。令 $L=\log(2M)$，取 $z\ge 8$，记
$$
    P=e^{z/2}L^2+\frac{e^z}{z}(L+L^2/z^2),
        \qquad Q=\exp((\log 2)L/z).
$$

**定理 1。** 可单凭函数表对每个 $i$ 给出三份各长 $O(P)$ 的特殊档表 $X_i,D_i,H_i$，同时满足以下两条。

1. 对每个标号，保留 $h_i>0$ 且 $[t]\notin X_i,\ [h_i/t]\notin D_i,\ [h_i]\notin H_i$ 的区间。其中两两不交者至多 $O(Q)$ 个。
2. 只排除 $[t]\in X_i$，允许 $h_i=0$。若所取一组下标两两满足 $t|a_i-a_j|>5\max(h_i,h_j)$，则至多 $O(Q)$ 个。

常数绝对。第一条也给出 $O(Q)$ 个刺点，逐一写成 $a$ 并配 $b=y-ta$ 就得到 [365](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) 中的数对。

特别地，取 $z=\sqrt{(\log 2)L}-(\log L)/4$，对充分大的 $M$，
$$
             \boxed{\ \max(P,Q)\ll L^{1/4}\exp\sqrt{(\log 2)L}\ }.  \tag{1}
$$
由 482 的显式例子，任何在第二条中同时使用的两项上限，其最大值至少为 $\Omega(L^{1/8}\exp\sqrt{(\log 2)L})$。这里的特殊档表不能随标号变化。

<a id="weights"></a>

## 2　先对任意一组权重分配费用

只需对有限多个标号同时做选择。每种违例取超过目标数目的下标，在这份有限子表上记下所有有关档号。对无限多标号的情形，在各表的零一指示变量上施加所有这样的有限限制，另加任取超过预算的档号不可全选。由紧致性即够。这里也可用对角子列，因为下标、整数档号和有限下标组只有可数多种记录。

给任意概率向量 $\lambda_i$，对参数点 $(a_i,b_i)$ 赋重量
$$
                      w_i=1+M\lambda_i,\qquad \sum_iw_i=2M .
$$
对全部可能用的格子与矩形均用这组权重。480 的证明适用于每项至少一的实权重。非零子块重仍至少一，补到单标号叶子后，两个混合差分的和分别为 $2M L^j-\sum_i w_i\log^j w_i$，$j=1,2$。

采用 [481 §2](481_a_direction_incidence_bound_from_joint_rectangle_counts.md#rect) 两轴各三套网格，取 $d=21$ 的细分。在当前标号的一份不交区间子族中，令 $D$ 为全跨度，$u$ 为最左端，$v$ 为最右端。在 $a$ 轴取包含 $[u-D,v+D]$ 的宽 $W\in[16D,32D)$ 的格子，在 $b$ 轴对 $[y-tv,y-tu]$ 同样向外各扩 $tD$，取高 $H\in[16tD,32tD)$ 的格子。只需有限层。这样左端点在 $a$ 轴，右端点经 $r\mapsto y-tr$ 放在 $b$ 轴。还原到区间坐标后，每个主格长度都小于 $D/2^{15}$。以 $m$ 记整个矩形的总重，$p,q$ 分别为两轴在主格外的相对重量。置 $\eta=e^{-z/4}$。

为每个 $i$ 的每类档号分配非负费用，初始为零。下文每次增加只对当前格子相应的有限档号，费用可叠加。总费用指将各项按其 $w_i$ 加权求和。

<a id="short"></a>

## 3　第一类费用只记入 $X_i$

对每个矩形检查其中每个编号为 $i$ 的参数点，记到所有与 $H/W\in[t/4,4t]$ 相容的 $[t]$ 上，只有常数档。

* 若该点不在任一外部比例至多 $\eta$ 的主格中，记一。由 481 §2 的删除计数，总费用为 $O(M L^2/\eta^2)$。该计数只用主格、外部比例和共同矩形，不需要割线条件。
* 在 $p,q\le\eta$ 时，若只在横主格，记 $\gamma p$。若只在纵主格，记 $\gamma q$。这里 $\gamma=10(\log 2)e^z/z$。每个矩形加权费用为 $O(\gamma mpq)$，由 480 第二式取 $s=z/4$，总费用为 $O(\gamma M(L+L^2/z^2))$。

<a id="long"></a>

## 4　长区间的额外费用只用一轴的档号

在一份子族中若 $h_i/t\ge D/4096$，就有
$$
        D/4096\le h_i/t\le D,\qquad tD/4096\le h_i\le tD .
$$
所以由 $W$ 可将 $[h_i/t]$ 限于常数档，由 $H$ 可将 $[h_i]$ 限于常数档。

固定一个横格 $V$。只要存在一个配对纵格，使其中点 $i$ 的横向细格在该矩形所占比例小于 $1-\eta$，就对 $D_i$ 的上述相容档各记一，整个 $V$ 只记一次。纵轴对称，记在 $H_i$。这步必须容许条件分布随另一轴格子改变。

令 $E_V$ 为 $V$ 中不在**只按横格**选出的最重细格内的重量。这些点都计入上界。对其余点，若条件比例不足，则相应纵格中来自这份外部集合的重量超过矩形重量的 $\eta$ 倍。在每套纵网格内取满足该不等式的极大格，彼此不交，所含矩形重量合计至多 $E_V/\eta$。因此本横格的费用为 $O(E_V/\eta)$。一棵树所有节点的外部重量和至多根重量乘 $O(L)$，因为每次进入非主孩子重量至少减半。分深度模 $d$ 并交换两轴，得额外总费用 $O(ML/\eta)$。

<a id="uniform"></a>

## 5　从逐行不等式到每个函数的预算

写 $c^X_i([t]),c^D_i([h_i/t]),c^H_i([h_i])$ 为所得费用，对出现 $i$ 记 $c_i$ 为三者之和。在第二条的行中只取第一项。断言每份符合相应几何条件的子族 $S$ 都有
$$
                      |S|\le 200 Q+\sum_{i\in S}c_i .              \tag{2}
$$

先删 $c_i\ge1$ 的项，费用已足。对余项递归使用上述矩形。由 §3 第一项，每项至少落在一个外部比例至多 $\eta$ 的主格。在第一条中，由 §4，每个长区间两端所在的细格条件比例都至少为 $1-\eta$，故均是主格。

**第二条的处理。** 第二条不使用 §4。将每个下标改成只看参数点 $(a_i,b_i)$，其两两满足
$$
             \tfrac45 t|\Delta a|\le|\Delta b|\le\tfrac65t|\Delta a| .
$$
对它们使用 481 §3 的分裂，以两轴的各自跨度取矩形。这里的长宽比也在 §3 的相容范围内。没有当场停止的内部项。

对第一条用 [483 引理 2](483_paying_for_opposite_branches_when_one_interval_can_stop.md#intervals) 分裂。横主群的下一矩形总重至多 $qm$，纵主群至多 $pm$，因为下一矩形位于当前矩形内且避开对侧主格。确实下一矩形的宽高分别小于 $D/64,tD/64$，而当前矩形在各轴留有 $D,tD$ 的缓冲。单项叶子取环境重一。第二条由 481 的同一计数也有这两项比例。每个参数点沿路径用到的矩形互异，§3 第二项已经覆盖所有过边费用乘 $\gamma$。因此用 [483 式 (1)](483_paying_for_opposite_branches_when_one_interval_can_stop.md#main) 即得 (2)。

在有限多个标号上，只保留会被读取的费用坐标。对每个 $i$ 令 $C_i$ 为三份费用表的总和。上面已证明对于任意概率向量 $\lambda$ 都能做到
$$
           \sum_i\lambda_i C_i\le M^{-1}\sum_i w_i C_i\le C_* P,      \tag{3}
$$
$C_*$ 绝对。由于 §3 的比例可连续变化，将每个正费用向上舍入为二的整数次幂，以便只需考虑有限多份费用表。非零外部比例至少为 $1/(2M)$，故总费用至多加倍，(2) 保持。对这些费用表和函数下标做有限极小极大，取一份凸组合使每个 $C_i\le 2C_*P$。式 (2) 是线性不等式，故对平均表仍成立。

对每个函数，将每份平均费用表中至少 $1/6$ 的档号列为特殊档。每份表长至多 $12C_*P$。对余下任何一份所求子族，(2) 中右边的总费用至多 $|S|/2$，于是 $|S|\le400Q$。得证。$\square$

<a id="english"></a>

## English proof

For $M\ge2$ affine functions $g_i(t)=a_i t+b_i$, put $h_i=y-g_i(t)$ and $I_i=[a_i,(y-b_i)/t]$ at a label $(t,y)$ with $t>0$ and $h_i\ge0$. Use $[v]=\lfloor\log_2 v\rfloor$ for positive quantities. Write $L=\log(2M)$ and, for $z\ge8$, put
$$
 P=e^{z/2}L^2+(e^z/z)(L+L^2/z^2),\qquad Q=\exp((\log 2)L/z).
$$
For each function there are three lists $X_i,D_i,H_i$ of $O(P)$ exceptional bins each. Simultaneously at all labels, the positive-height intervals avoiding the three lists at $[t],[h_i/t],[h_i]$ have disjoint subfamilies of size $O(Q)$. Also, just outside $X_i$, every subfamily with $t|a_i-a_j|>5\max(h_i,h_j)$ for distinct indices has size $O(Q)$, including zero heights. Interval piercing by the smallest right endpoint gives the pairs in [365](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#english). With $z=\sqrt{(\log 2)L}-\frac14\log L$ and large $M$, both budgets are $O(L^{1/4}e^{\sqrt{(\log 2)L}})$. The second assertion requires at least $\Omega(L^{1/8}e^{\sqrt{(\log 2)L}})$ for the larger budget by [482](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#english).

It suffices to handle finitely many labels. Each violation is witnessed by finitely many indices and bin queries. There are only countably many distinct such finite conditions, including the list size constraints, so the general case follows by a diagonal subsequence on the binary list indicators.

Fix a probability vector $\lambda$ on the functions. Give each parameter point $(a_i,b_i)$ mass $w_i=1+M\lambda_i$. The proof of [480](480_two_entropy_sums_for_pairs_of_coordinate_scales.md#english) works with real masses at least one. Nonzero block masses are at least one, and the full sums after extending to singleton leaves are $2ML^j-\sum_i w_i\log^j w_i$ for $j=1,2$.

Use the three grids per axis in [481](481_a_direction_incidence_bound_from_joint_rectangle_counts.md#english), with jumps of $21$ levels. For a disjoint family of span $D$ from $u$ to $v$, cover $[u-D,v+D]$ on the first axis by a cell of width $W\in[16D,32D)$. Cover $[y-tv,y-tu]$ extended by $tD$ at each end on the second axis by a cell of height $H\in[16tD,32tD)$. Thus in interval coordinates the two main subcells for left and right endpoints have lengths below $D/2^{15}$. Only finitely many levels are needed. Use $m$ for total ambient mass in a rectangle and $p,q$ for the two fractions outside the corresponding main subcells. Put $\eta=e^{-z/4}$.

Assign nonnegative charges to individual bins in the three lists, initially zero. In each rectangle charge each parameter point inside at the constantly many bins $[t]$ consistent with $H/W\in[t/4,4t]$. Charge one if the point belongs to neither of the main subcells having outside fraction at most $\eta$ (both subcells, one or none may qualify). By the deletion count in 481 this costs $O(ML^2/\eta^2)$ in total weighted charge. When $p,q\le\eta$, charge $\gamma p$ for membership in the horizontal main subcell only, and $\gamma q$ for membership in the vertical one only, with $\gamma=10(\log 2)e^z/z$. This costs $O(\gamma mpq)$ per rectangle, hence $O(\gamma M(L+L^2/z^2))$ in total by 480.

If $h_i/t\ge D/4096$, then $[h_i/t]$ has constantly many possibilities given $W$, and likewise $[h_i]$ given $H$. For each horizontal cell $V$ charge one to the compatible bins in $D_i$ whenever some paired vertical cell containing the point makes its horizontal subcell have conditional fraction below $1-\eta$. Charge only once per $V$ and bin. Do the same for $H_i$ in the other coordinate. To bound this cost, let $E_V$ be the mass outside a most populated subcell of $V$ without any vertical restriction. Count those outside points directly. For the others, a bad conditional fraction implies that the corresponding vertical cell contains, within $V$, more than an $\eta$ fraction from the outside set. The maximal such vertical cells in each grid are disjoint and account for mass at most $E_V/\eta$. Summing over $V$ costs $O(ML/\eta)$ since entering a nonmain child at least halves the mass, with only constantly many depth classes and grids.

For an occurrence let $c_i$ sum its three bin charges, or just the first in the separated case. We claim for each eligible family $S$ before excluding bins that
$$
                         |S|\le 200Q+\sum_{i\in S}c_i.
$$
Remove occurrences of charge at least one. In each remaining disjoint subfamily every interval has a main endpoint with outside fraction at most $\eta$. For lengths at least $D/4096$ both respective endpoint subcells have conditional fraction at least $1-\eta$, hence are main. Apply the interval splitting in [483](483_paying_for_opposite_branches_when_one_interval_can_stop.md#english). Each new rectangle lies inside the previous one by the margins and misses the opposite main cell by the separation of the groups. Its lengths are below $D/64,tD/64$. Hence the left and right groups have ambient ratios bounded by $q,p$ respectively. Give singletons ambient mass one. In the separated case use instead the splitting in 481 for the parameter points themselves, since $|\Delta b|/(t|\Delta a|)\in[4/5,6/5]$. The rectangle aspect ratios are still covered. Rectangles on each path are distinct, so the first list charges cover all edge costs times $\gamma$. The tree bound in 483 proves the claim.

Keep only bin charges read by the finite labels. Let $C_i$ be the total charge in the three lists of function $i$. We have $\sum_i\lambda_i C_i\le M^{-1}\sum_i w_iC_i\le C_*P$ for an absolute constant $C_*$. Round every positive charge upwards to a power of two, at most doubling this bound. Only finitely many resulting tables are possible since nonzero outside fractions are at least $1/(2M)$ and the grids are finite. Apply finite minimax between these tables and the function indices. A convex combination has every $C_i\le2C_*P$. The displayed bound on $|S|$ survives averaging. List each bin with mean charge at least $1/6$. Each list has length at most $12C_*P$, and the remaining families have $|S|\le200Q+|S|/2$. This proves both assertions. $\square$
