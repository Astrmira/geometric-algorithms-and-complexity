# 312　沿凸多边形的边合并弦端，兼顾任意凸窗口

2026-12-17 · [English proof](#english) · [带权弦与有序树](311_weighted_chord_routing_in_a_cyclic_leaf_order.md#main) · [平面排列中的应用](313_triangulating_a_segment_arrangement_for_convex_windows.md#main)

<a id="main"></a>

## 1　能在哪里添点

$P$ 是有 $k\ge3$ 条边的凸多边形。取有限条有正权的直弦，每条连接两条不同边的相对内部，开弦在内部，所有端点互异。记总权为 $L$，相交弦对权积和为 $X$，按无序对计。给定闭凸窗口 $W$，记 $s(W)$ 为遇到它的原边数，$b(W)$ 为一端在 $W$ 内另一端在外的弦权和。窗口边界避开弦端，新增分点按闭窗口计。

**定理 1。** 可以只在 $P$ 的边上增加分点，将它分成内部不交的三角形，满足

1. 新增分点数 $O(L)$。每只 $W$ 中的新增分点数为 $O(s(W)+b(W))$，同一份分点同时适用。
2. 每弦按其权乘它所穿过的三角形数，再对所有弦相加，至多 $C(k+L+X)$。

允许共线边界点，计非退化三角形。可使新增点避开原弦端。单独把每个弦端隔在一条小边上，会给完全包含许多近乎平行弦的窗口留下过多分点。这也是为什么不能直接对所有弦端使用 [311](311_weighted_chord_routing_in_a_cyclic_leaf_order.md#main)。

## 2　用同一对原边分组

以所连的无序原边对为组 $g$，其总权为 $m_g$。记
$$
  D_g=m_g^{-1}\sum_{c\in g}w_c\sum_{f:\,f\text{ 横穿 }c} w_f,
  \qquad
  a_g=\frac{m_g}{1+m_g+D_g}.
$$
因此 $\sum m_gD_g=2X$。在每一侧取本组端点的一枚加权中位数，左右两边连同中位数各有至少一半质量。沿每条原边，按这些中位数给各组排次序。

**中位数计数。** 对每条原边上与 $W$ 的交区间，取中位数在其中的组。在所有边上，这些 $a_g$ 的总和为 $O(s(W)+b(W))$。

先看这条边上组内少于 $m_g/4$ 的质量在该区间中的情形。左右外侧各有至少 $m_g/4$。任意两个这样的组连接不同的对边。它们各有一侧的四分之一和另一组相反一侧的四分之一完全横穿，因为两组在对边处的先后次序固定。若这样的总质量为 $M$，则 $D_g\ge(M-m_g)/16$。故本边这部分的 $a_g$ 之和至多 $16$。

其余组若另一条边不遇 $W$，按 $a_g\le m_g$ 将费用记给 $4b(W)$。对于两边都遇 $W$ 的所有组，给组独立的速率 $m_g$ 的指数钟。只留比所有与它有四条不同且交替的原边的组都先响的组。保留概率至少为 $m_g/(m_g+D_g)$，因为这种组之间的所有弦都交叉。保留组在 $s(W)$ 个圆周点上形成无交叉简单图，故期望数不超过 $2s(W)$。每组最多记两次。计数得证。

把 $a_g\ge1/2$ 的组称为大组，每个大组在两边都单独占一块。在两大组之间按上述顺序累加其余的 $a_g$，每当达到一即收成一块，末尾允许不足一。首尾的段同样操作。每个小块 $A$ 的质量 $M_A=\sum_{g\in A}m_g$ 满足
$$
    M_A^2\le\left(\sum_{g\in A}a_g\right)
               \sum_{g\in A}m_g(1+m_g+D_g)
        \le 3\sum_{g\in A}m_g(1+D_g),                         \tag{1}
$$
因为小组的 $m_g<1+D_g$。对每块取组中位数的加权中位数 $z_A$，权为 $m_g$。本块实际端点在 $z_A$ 两侧各有至少 $M_A/4$ 的质量，计入该点。任一原边区间所含的块中心数至多为常数乘一加其中各组中位数的 $a_g$ 之和。只有首尾两块可能部分进入，各不足一的小块之间必有大组。故所有边上落入 $W$ 的中心合计 $O(s(W)+b(W))$。全表只对有弦的原边分块，每边块数减一的总和为 $O(L)$，但非空原边各自的第一块未必能由 $L$ 支付。

<a id="cores"></a>

## 3　把名义上的块变成真实边界区间

以下另付每条非空原边的常数个分点。因此若有任意小的弦权，先约定只有端点总权至少一的原边才做下述分割。在端点总权小于一的边上始终保留整边，平方负载直接由总权支付。这样的边没有大组，因为 $m_g\ge 1+D_g$ 才是大组。中心计数和 (1) 仍可使用。

在每条需要分割的原边上，若名义上在前的块 $A$ 有一个端点排在后块 $B$ 的一个端点之后，称此对为逆序，记两端权积。令 $I_A$ 为涉及 $A$ 的逆序费用。则
$$
                             \sum_A I_A=O(X).                  \tag{2}
$$
确实，对两个不同组，若中位数次序是两组不横穿所需的次序，每一逆序就是横穿。若中位数次序相反，两组已经有至少 $m_gm_h/4$ 的横穿，可支付全部逆序。不同组最多共享一条原边。

令 $u_A=\sqrt{I_A}$。若 $u_A\ge M_A/8$，本块不设核心。否则从左、右各扫本块端点，直到累计质量首次严格大于 $u_A$。两个停止端点间的闭区间称为核心，可退化为一点。它含 $z_A$，外漏质量至多 $2u_A$。所有核心依次不交。若前块右端越过后块左端，这两份质量产生的逆序将严格超过 $u_Au_B$，却又至多 $\min(I_A,I_B)$。进入核心的别块端点总质量至多 $2u_A$。来自前块的每单位质量与左侧超过 $u_A$ 的本块质量逆序，来自后块的在右侧同理。$u_A=0$ 时也无混入。

在核心两侧紧邻处切开，各得到一条只包含核心所含端点的小边。余下每个间隙，再在其中的每一枚块中心紧后方切开。所有切口放在相邻端点间，必要时靠近所指定的端点。分点数是 $O(L)$。每个核心含本块中心，故一条原边区间触及的核心数至多为其中中心数加二。紧邻切口落入区间但相应的端点没有落入时，只多计穿过区间两端的相邻端点间隔内的常数个切口。第 1 项遂由中位数计数得到。

**间隙负载。** 所有间隙小边上的端点总权各自平方再求和是 $O(X)$。先对单块数。没有核心时 $M_A^2\le64I_A$，有核心时外漏量平方至多 $4I_A$。故各小边上同一块内的平方项已足够。对一条间隙小边，按本块中心在其左或右把所含端点分为两批，中心本身归右。先对左批求平方。若两来源块为 $A<B$，每个来自 $A$ 的端点都在 $z_B$ 之后，故与至少 $M_B/4$ 的 $B$ 质量逆序，足以支付它与本小边全部 $B$ 端点的乘积。对不同小边，所用 $A$ 端点不同。右批反向处理，最后用 $(x+y)^2\le2(x^2+y^2)$。结合 (2) 即得结论。

<a id="match"></a>

## 4　树中的大权匹配

令小边作为圆周叶子，把各弦的两端送到它们所在的叶子。交替权积不会增加。对在两端都有核心的大组，把两端都在相应核心的弦合成一条特殊需求。两端是该大组独占的不同叶子，故这些需求组成匹配。删去它们后剩余需求的各叶度 $r_i$ 满足
$$
                         \sum_i r_i^2=O(k+L+X).                 \tag{3}
$$
小块核心用 (1) 加混入量平方。大组在某一端没有核心时，整组质量平方由该端 $64 I_A$ 支付。有两核心时，在一个核心内本组未交给特殊需求的端点总质量至多为另一端的外漏量。再加混入、间隙及整条保留的轻边费用即得 (3)。

下面的处理也适用于任意已经指定、满足 (3) 的匹配。特殊需求权记作 $h$，所有与它交替的需求总权记作 $t$。若 $t\ge h$，先把这份特殊需求放回普通需求。因 $\sum_{t\ge h}h^2\le2X$ 且匹配端点互异，(3) 仍成立。余下特殊需求不可能相互交替，否则较轻者已被放回。并且
$$
                    \sum_{\rm 余下} t^2\le\sum_{\rm 余下} ht\le 2X .
$$

在辅助圆盘中画余下的匹配弦，切成若干凸区。普通需求沿弦直走，在穿过的每区里留下连接两处的需求。每区把每条界上的匹配弦缩为该区一个端口，将在它上面穿进穿出或在它两端发出的本区需求都交给这个端口。其他原叶各留在唯一区中。同端口的需求不必在区内走。对一条端点为 $i,j$ 的匹配弦，两侧端口的度各至多为 $t+r_i+r_j$，其中 $r$ 按放回后的表计算。所以全部区的度平方和仍为 $O(k+L+X)$。区内交替权积总和至多 $X$，因为四个端口或叶子真交替时，相应原弦在该区内部横穿。原需求共端点的情形可直接按闭弦看，绝不会在同一区中产生四个不同的交替端点。每个端口在区的周界上只占一段。

区内应用 311 定理 1，使用 $d^{3/2}\le1+d^2$，一至二个叶子的区直接处理。区、端口和叶出现总数均为 $O(k+L)$。在每条匹配弦处用一个四度接点连接两侧树和两个原叶，按圆周次序拆成两个三度点。空的一侧可省去并压掉二度点。区邻接图是树，所得仍为树。每条特殊需求只走常数步。普通需求的接合费用合计为 $O(L+\sum t)=O(k+L+X)$，由 (3) 及端口平方和可见。故总路长满足第 2 项所需的界。

最后，固定叶序的三度树是同循环次序多边形三角剖分的对偶，叶对应边。可从内边给出的连续区间逐一画不交的对角线。弦穿过的三角形数至多为两叶间的树距离。共线边界点可先严格凸化，保留边界点及各弦端在相应小边内的分比，再取极限。非退化三角形仍覆盖，原弦进入开内部的见证在充分小扰动下仍在。弦在 $P$ 内部不可能沿一条对角线直走，因为端点避开边界分点。故计数传回，定理得证。$\square$

[有理数核验](../experiments/verify_weighted_chord_routing.py)在 320 份表上检查 72,112 个原边区间、2,607 个核心和 430 条保留的匹配需求。检验只涉及离散计数。

<a id="english"></a>

## Merging chord ends without overcharging a convex window

Let a convex $k$-gon $P$ contain straight positive-weight chords between distinct sides, with distinct ends in the relative interiors. Write $L$ for total weight and $X$ for the sum of weight products over crossing pairs. There is a triangulation using only $O(L)$ new points, all on the boundary, with total weighted chord visits $O(k+L+X)$. In every closed convex window $W$ avoiding chord ends on its boundary, the number of added points is $O(s+b)$, where $s$ counts original sides met by $W$ and $b$ is the total weight of chords with exactly one end in $W$.

**Groups and centers.** Group chords by their two original sides. Write $m_g$ for the weight of a group, $D_g$ for the average crossing weight of its chords, weighted by their own weights, and $a_g=m_g/(1+m_g+D_g)$. Thus $\sum m_gD_g=2X$. On each side order the groups by a weighted median end from each group.

The $a_g$ summed over median ends in $W$ total $O(s+b)$. On one side, if less than $m_g/4$ lies in the window interval but the median lies in it, a quarter lies on each exterior side. Any two such groups cross in weight product at least $m_gm_h/16$, since their other sides are different and one order forces a crossing. For these groups of combined mass $M$ we have $D_g\ge(M-m_g)/16$, giving total score at most $16$ there. For the remaining medians whose opposite side misses $W$, charge $4b$. Among groups with both sides met, keep a group if its independent exponential clock of rate $m_g$ rings before all groups on four alternating original sides with it. Their entire mass crosses this group, so the retention probability is at least $m_g/(m_g+D_g)$. The retained pairs form a noncrossing simple graph on $s$ cyclic vertices, of size at most $2s$. Each group has at most two median ends.

On sides of load below one make no cuts. Else make each large group $a_g\ge1/2$ a separate block. Within each remaining run collect groups until the score reaches one, restarting and allowing a short last block. For each small block $A$ of mass $M_A$, Cauchy gives
$$
        M_A^2\le\left(\sum_{g\in A}a_g\right)
                     \sum_{g\in A}m_g(1+m_g+D_g)
                   \le 3\sum_{g\in A}m_g(1+D_g).
$$
Here $m_g<1+D_g$ on small groups. Choose a block center $z_A$ as a weighted median of its group medians with weights $m_g$. A quarter of the actual end mass lies on either side including the center. In any side interval, except for two boundary blocks, the blocks with center inside have all their group medians inside. Short blocks are separated by large groups. The number of centers in $W$ is thus $O(s+b)$, and the total on sides being cut is $O(L)$.

**Physical intervals.** Count inversions between actual ends of different blocks against their block order on a side. Let $I_A$ be the total weight product of inversions involving $A$. Then $\sum I_A=O(X)$. For two groups in noncrossing median order, each inversion is a crossing. In reversed median order a quarter of their weight product already crosses. Two distinct groups share at most one side.

Put $u_A=\sqrt{I_A}$. If $u_A\ge M_A/8$ give $A$ no core. Else scan its ends from either end, stopping just when the mass strictly exceeds $u_A$ at each end. Take the closed interval between stops. It contains the center, and at most $2u_A$ escapes. Cores are disjoint and ordered, since a reversal would cost more than $u_A u_B$ in inversions, exceeding $\min(I_A,I_B)$. Mass from other blocks in the core is at most $2u_A$ by charging inversions against one of the two tails of weight greater than $u_A$, also valid at zero.

Isolate each core by cuts immediately to its sides. In the remaining gaps cut immediately after every block center there. Use positions between consecutive ends. The bound on centers gives the asserted point counts, since only two cores per interval can meet it without their centers, and only a constant number of cuts lie in either end gap of an interval.

The sum of squared loads of all gap pieces is $O(X)$. The same-block terms cost $O(\sum I_A)$ by the no-core test or the escape estimate. On a gap piece group the ends according to whether their own center lies to the left or to the right, assigning a center itself to the right. For blocks $A<B$ in the left part, every contributing $A$ end is after $z_B$ and inverts with at least $M_B/4$ of $B$, paying the cross term. Distinct pieces use distinct $A$ ends. Reverse for the right part and use $(x+y)^2\le2(x^2+y^2)$.

**Large pairs.** Collapse each boundary piece to a leaf. This cannot introduce alternating pairs. For a large group with both cores present mark as special the combined demand with both ends in its own cores. These demands form a matching. The other degrees $r_i$ satisfy $\sum r_i^2=O(k+L+X)$. This follows from the small-block estimate, the intrusion and gap bounds, and total weight on untouched light sides. A missing large core pays its whole squared group mass from $64I_A$. With both cores present the unmatched own mass on either core is at most the leakage at the other end.

For a special demand of weight $h$ let $t$ be the total weight alternating with it. Return demands with $t\ge h$ to the regular list at squared cost $O(X)$ since their ends are disjoint and $\sum h^2\le2X$ on that list. The remaining matching does not cross itself and $\sum t^2\le2X$. Draw it inside an auxiliary disk. In each resulting region use a single port for each bounding matching chord, including its two ends. Route regular demands straight through the regions between the indicated ports or other leaves. Ignore within-port pieces. A port at $ij$ has degree at most $t+r_i+r_j$ using the updated degrees. Thus the regional squared degrees total $O(k+L+X)$, and regional alternating products total at most $X$, since distinct alternating ports force a genuine crossing in that region. Shared original ends cannot cause such a crossing.

Apply Note 311 with $d^{3/2}\le1+d^2$, treating regions with at most two terminals directly. The total number of regions and terminal occurrences is $O(k+L)$. Join the regional trees at a matching chord to its two original leaves by an ordered degree-four junction, resolved into two degree-three vertices. Omit empty sides and suppress degree-two vertices. Region adjacency is a tree. Special routes cost $O(L)$, and extra regular travel costs $O(L+\sum t)=O(k+L+X)$. The resulting plane tree is dual to a triangulation in boundary order. Triangles visited by each chord are bounded by its tree distance. For collinear boundary vertices first use a strictly convex perturbation with ends in the same relative positions on sides. Discard flat triangles in the limit. Interior visits persist under small perturbations, and no given chord can follow a diagonal since its ends are not cut points. This proves both bounds. $\square$
