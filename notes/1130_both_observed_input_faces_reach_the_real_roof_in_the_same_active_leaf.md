# 1130　实际红侧退出处，两张观察片都能在同一活跃室中走到真上沿

2026-12-23 UTC · [独立观察](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#inspection) · [原来的出口](1120_a_reduction_to_repeated_red_exits_of_pairs_with_many_observers.md#side) · [短行段](1127_a_bounded_height_window_for_every_unpaid_actual_pair_in_the_sweep.md#windows) · [凸内短路](1129_convex_shortcuts_make_the_walk_bound_exponential_in_the_number_of_links.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先定交段，再加观察标号

仍用 1126 的 $B$ 和独立红次序。在每只 $B$ 的实际开体内，每对非真片选至多一处交点。允许保留 1127 中严格高于 $V_J$ 的见证。沿实交段在 $Y_J=[V_J,U]$ 内走，令高度减 $V_J$ 不降，直到原端、真上沿或外红侧。前两种在原来的 $Y_B$ 中也是原端或真面停止。这里只研究退出在 $V_J<z<U$ 内的红侧点 $x$。也可不切 $B$，直接用 $J=B$。

在上述选择后作 1075 的独立观察。令 $H=L\cup H_0$，在未标记标号上以概率 $p$ 独立取 $H_0$。只留定义对都入 $H$ 的记录，按出现次数计，不加权。原来的期望权积和至多是这些记录数期望的四倍。以下好坏判定在这份**无权观察表**上进行，不要求逐个未被观察的标号都有同一株树。

固定 $b>0$。在操作档 $W$ 用 879 的树，深度 $k=\lceil b\log_2(2+W)\rceil$。有绝对数 $\epsilon>0$，记
$$
                 j_W=1+\lfloor\epsilon\log(2+W)\rfloor .
$$
**定理 1。** 可以删去期望总数 $O_b(r^2)$ 的记录。每个保留的记录同时满足如下条件。

1. 在该红侧的竖平面 $P_e$ 中，取 $Y_J$ 的闭侧面 $D$。从 $x$ 沿任一张定义片的实际截线，至少有一个方向可以到达真上沿。两条相应的闭直段都在同一叶室。各次所到的真支撑、两个定义标号以及沿途遇到的每个观察截段的标号均在该室活跃。
2. 只要始终留在 $D$ 内，从 $x$ 出发，沿任意 $H$ 截段走至多 $j_W$ 步，途中可以在普通横穿处转向。整条行走都在同一叶室内，不能到达所走截段的实际端点。再次经过普通横穿时，两张定义片也都在该室活跃。允许在真上沿继续沿支撑面走，到真实换面时改向。

第一项并不要求两次到达的是同一张真支撑。

<a id="cap"></a>

## 2　为什么能用同一个凸区域

$D$ 的下沿是仿射线段，上沿是真实凹折线，两端相等，中间有正厚度。由 1071 引理 2，开侧面避开所有真面，两侧贴近该上沿的空隙一致。整段在 1066 的原长列闭红侧上，原列的图不高于 $V_J$。所有 $L$ 原边均不进 $D$。不同原墙的无关投影角在这段上已被排除。

该竖平面来自一条标记原边 $e$。如 1059 引理 1、1084 第 2 节和 1120 第 3 节，侧面上每个普通观察横穿都属于 884 的零绕行表。具体地，从上沿以下的侧面点，使用此处的原始墙片，取包含它的初始凸通道的闭包。向通道在 $e$ 上开接触内的一般点连线，除起点外留在开通道中，两定义直线只在起点经过。上沿点用相邻片的闭包。原始正侧属于 1053 的全墙分割；合并带格时只在所用外侧取相邻的原始片。即使需要不同的通道，各点分别零绕行即可。$e$ 的主人在该竖平面只可能由自身原边出现，已排除。

在两定义片的任一截线上取高度减去下沿不降的方向。它从严格正值出发，不可能先碰到底弦，蓝端也没有正厚度。若不能达到真上沿，就必先在实际截段端终止。两个普通横穿之间即使另有很多非真横穿，走完仍只算一步。由 1129，删掉相应坏起点后，这一终止不可能。到达真面时得到普通横穿，因是实际非真片内部且不同标签的横穿不会在无关第三面上共点。沿路的其他横穿也可截为终点。得两项局部结论。

<a id="sum"></a>

## 3　同一坏起点可能被许多小段选用

先固定全部几何和独立观察，暂不看红次序。1129 的坏起点表只取决于观察资料和初始样本，可以取成所有允许失败的起点的并。固定表点 $x$ 的观察边、交对和实际高度。它在真空隙中指定紧邻的上沿和当地定向小边，按 1120 有界重数。一个操作的一个交对只用一次，即使新分段依赖次序或交对，也不按候选小段数乘开。由 1113、1114，固定表点在该档的条件期望使用重数为 $O(1/W)$。

将该折扣乘 1129 的估计，用 $\mathbb E|H|^2=O(r^2)$ 及固定幂比较 $\mathcal A(c^k)=O_b(\mathcal A(2+W))$。选 $\epsilon$ 使 $C_0^{j_W+1}\le C W^{1/4}$。第 $W$ 档只须删去期望
$$
                  O_b\big(r^2\mathcal A(2+W)W^{-3/4}\big)
$$
份记录。二进求和证明定理。$\square$

这里没有假定所有见证在同一张真面上的次序相同，也没有把下方别的障碍填平。给定焦点以后的行走只在它自己的竖平面内进行。

<a id="english"></a>

## English proof

Fix the actual witnesses before taking independent observations. Retain a red exit only when both defining labels are observed. The side above the four-corner chord and below the true contour is a convex region with no initial crossing in its interior. Every ordinary crossing there can reach the observer edge in an initial channel. The channel may be chosen separately for each crossing.

Apply Note 1129 to this side. On either defining segment one direction has nondecreasing height relative to the bottom chord. It must reach the true roof unless it reaches a physical endpoint, which the surviving starts exclude. All intermediate observed labels and both roof supports are active in the same leaf. At a fixed physical crossing the exterior or new separator rule gives expected multiplicity $O(1/W)$. Taking a sufficiently small constant times the logarithm of the width for the walk length leaves a summable loss over all width bands.
