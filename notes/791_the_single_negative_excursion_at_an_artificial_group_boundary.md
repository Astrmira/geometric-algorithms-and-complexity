# 791　人为组界上只余反端的负向穿越和端点变差

2026-12-19 · [English proof](#english) · [任意路径](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#main) · [边界抽样](673_weighted_records_for_boundaries_with_contained_columns.md#main) · [扩宽](741_extending_a_comparison_graph_into_the_two_neighboring_rows.md#main) · [整条路径](787_sharp_three_dimensional_cuttings_on_all_paths_with_a_common_fold.md#main) · [计数](789_one_fixed_start_and_one_start_in_the_middle_of_a_chain.md#main) · [新增竖切](790_two_marks_on_the_same_probe_and_the_price_of_new_endpoint_cuts.md#endpoint) · [两头读取](790_two_marks_on_the_same_probe_and_the_price_of_new_endpoint_cuts.md#main)

<a id="main"></a>

## 1　哪些节点需要新估计

取 $\mathcal Q_3$ 上所有 673 的整路径分支，不作初次截短。依 673 合块、分组，用 719 的两树和全高四角图。组内最小块高为 $H$，每组至多 $1+H/4$ 块。上树从 $t=\min_X b_i$ 读向 $s=\max_X a_i$，下树交换。根按 717 的极值价格付一次，以下只看非根。

组内边界或真正的路径端，总能在外墙的对岸取到端线 $t$，见 745 第 2 节。两侧皆如此的节点用 787。非根至多有一侧是人为组界。若这里对岸的 $t$ 不是端线，必在相邻块的紧邻原长列 $D$ 内部。记这种节点为 $\mathcal I$。另一侧取对岸实际起步 $\alpha$。在 $D$ 按 790 指定探针 $\beta$，在两侧按 741 扩宽。$D$ 所在排在共享红侧上覆盖整个本岸长列，故能从 $t$ 读过 $s$。不要求 $s$ 在 $D$ 内。

把 $\beta$ 上 $D$ 的两个真端点记为 $a,b$，方向从 $b$ 经 $t$ 到 $a$。记 $L(X)=1+|\Delta a_i|+|\Delta b_i|$ 为这道人为组界在 673 的权。以 $D^-_\beta$ 记在 $\beta$ 上**实际横穿**从 $t$ 到 $s$ 的真高弦、从 $t$ 处下方起步的标签。定义
$$
 \begin{split}
   \mathcal R_X=\{i\in D^-_\beta:\ &g_i(a)>U(a),\quad g_i(b)>U(b),\\
      & T_i\cap\operatorname{relint}(s_X)\ne\varnothing\},\\
   R_X&=\sum_{i\in\mathcal R_X}(p+{\bf1}_{i\in G}).
 \end{split}                                                       \tag{1}
$$
这里 $s_X$ 只取扩宽以前节点本身的那段真交线。$g_i$ 为支撑面的仿射高度，$U$ 为该探针原来的真高。一般微移事前避开无关支撑在这些位置的等号。$s$ 不必是端线。已知 $g_i(t)<U(t)$、$g_i(s)>U(s)$。若 $s$ 在 $a$ 以前，$a$ 处的正号由凸性自动成立。

**定理 1。** 存在 $c,C>0$ 和非负量 $Z_X$ 使
$$
 \boxed{\begin{aligned}
    \mathbb E\sum_{X\in\mathcal I} e^{c Z_X}&=O(N),\\
    \omega(V_X),\ \omega(s)
        &\le Z_X+C\log(2+L(X))+R_X .
 \end{aligned}}                                                    \tag{2}
$$
$N=r^2+mp^3$。特别地，令 $C_{j(X)}$ 为 719 的任一反端极值见证价格，路径余层和中间部分的切割规模在期望下至多
$$
   O\!\left(N+\mathbb E\sum_{X\in\mathcal I}
       \min\{ C_{j(X)}^3,\ \log^3(2+L(X))+R_X^3\}\right).           \tag{3}
$$
因而当端点跳幅有界时，只须处理 (1) 的一张实际侧图。尤其不再收两侧**同时正起步**所造成的复用费。

<a id="count"></a>

## 2　按一条实际列与一道内部折线计使用率

把上树 $t$ 并列数和下树相应并列数按 787 分为第 $j$ 档。各档期望节点数 $O(2^{-j}N)$，扩宽后的起步区间在每道真交线上有界重。确实整路径的极大行在组界处虽被截开，不同组的行开部仍不交，每端最多向外扩入一片，745 第 2 节逐档成立。由 673，
$$
    \Pr(\text{所用组界入选}\mid\text{大表})
                  \le C_0 L(X)/h_D .                              \tag{4}
$$
这里对每个潜在间隙用其自身的 $L$。若固定实际 $D$、这条侧及 $t$，在同档只供有界个节点，因使用时经过同一侧端点。若固定一份成功的先验顶点和探针支撑、岸与方向，在大表也只有有界份这样的 $D,t$。微移点在一只格的开投影中，紧下方的开高度决定这只格和对应排。内部折线只归一条列。故在限制 $L(X)\le B$ 时，一对确切先验位置的使用次数期望至多 $C B/h_D$。有多份时逐份相加。

说明这里对先验格顶点的使用。给定实际节点，按 790 使 $D$ 两头同时成功，并保住 $t$ 的两张真面。另在另一岸按 782 使 $\alpha$ 成功。每种所需先验中，这些事件共同有统一正概率。令 $u\ge1$，分别用参数 $u$ 列两张表。成功却超限的 $\alpha$ 在本档期望至多 $C e^{-c_1 u}N$ 次。每只成功而超限的 $D$ 在本档至多供 $C h_D$ 次，结合 (4)，相应次数期望至多 $C B e^{-c_1u}N$。这里按同一 $D$ 的两头一次定义其超限事件。保留 $t$ 只作为各次使用的附加要求，不把路径或抽样重新选择一遍。

<a id="signs"></a>

## 3　先按支撑符号和实际接触分开

对 $V_X$ 用 741 第 2、3 节。旧图的接触除原边费用外都送到扩宽图。去掉 $x_X$、两只外借格的 $p u_Q$ 和 $\omega(\widehat t)$ 的名单后，只用 740 的红弦读取。$x_X$ 仍由 719 支付。两侧的 $\omega(\widehat t)$ 只需在 $\alpha$ 读一次。$\alpha$ 的单侧负起步及该格的 $p u_Q$ 按 782 逐起步计。对 $\beta$ 格的 $p u_Q$，按 781 每列有可求和指数矩。本档内以 (4) 乘 $C h_D$，限制 $L\le B$ 后，各列合计只多因子 $O(B)$。

对 790 的新增端切，检查 $\beta$ 所在的整排从 $a,b$ 至 $s$ 涉及的探针部分。它在同一只先验格内，实际竖切不能贯穿。故全部可能新增的贯穿端切用 790 引理 2 的两向名单即可，包括 $s$ 在列外的情形。固定大表及先验后，一份成功标记对应的实际列数有界，每列至多 $C h_D$ 次。由 (4) 及该引理，代价超过 $z$ 的成功且未超限使用次数期望为
$$
                      O(B e^{C_1u-c_2 z} N).                      \tag{5}
$$
此处计数的标号先验未入样且在大表仍未入样，真实权就是 $p$。

现看其余标签。只在 $\beta$ 的 $[a,b]$ 中按插入单张后的实际分隔判断，称其可用，若 $t$ 仍与至少一头共格。它们可按留下的一头分两批。在任一批中放回任意子集，$t$ 和这一头仍共格。确实给定先验格内的端切和实际截段，整段在同一条无竖切的条中，限制只取交。由 790，支撑在 $\beta$ 的 $t$ 上方的一律可用。

不可用者必须在 $t$ 下方，且在 $a,b$ 均在上方。若横穿 $\beta$ 弦，暂留。若仅横穿 $\alpha$ 弦，负起步已付。其余在 $\alpha$ 处 $t$ 正、$s$ 负。此时 $\beta$ 处 $s$ 不可能为正，否则在 $\beta$ 上有实际弦穿越。为证实际性，不可用性保证新增真段在 $P$ 内确实切开了 $t$ 与端点的连弦。因第 2 节所用的两端之间以及到 $s$ 都无新增端切，这一实际段的约束在同一开条内完整。$ts$ 的开弦在该格内，严格异号就有实际穿越。若开弦在原上沿也可用闭包，段端点的意外接触已排除。

于是四角只有 $\alpha$ 的 $t$ 一角严格正。扩宽图上从 $\alpha$ 红侧实际接点出发，必须走到 $t$ 边。确实若到对角线就续入另一片，$s$ 和 $\beta$ 边都不能变号，途中又没有本标签的原边。与已去掉 $\omega(\widehat t)$ 矛盾。还须说明暂留项中为什么只须计原段 $s_X$。

假设标签确实碰到原图而不碰 $s_X$。在**原图**上用 740 第 2 节，等高线穿过两条旧红边，两头蓝边各自同号且相反。两只所借格中，平面在原墙的真高弦上都有真实接点，此点不在本标签的原边上。向本端两个真角分别取严格正、负的一点，略推入所借格即可知该平面穿过格的开部。由 710 第 3 节的完整截面证明和已去掉的 $p u_Q$，每只所借格中该截面都实际存在。故沿 $t$ 延伸时不能变号，否则横穿 $\widehat t$。暂留的标签在 $\beta$ 上 $t$ 严格负，于是原 $t$ 为负，原 $s$ 为正。

此时单用本节点**取走的块**的 $t$ 端价即可。按 710 第 3 节，从原横贯线进入该块，负端名单或 $\widehat t,\widehat s$ 可付。其中 $\widehat s$ 本身会重复，需作以下限制。选该块中位于原矩形内的一条原列，取它自身的两侧和整排横线。它在 $[s,t]$ 的两头横线都完全在原矩形宽度内，故两头严格符号沿本排不变，直接落在 $t$ 的负端名单。每块只取走一次。因而凡不碰原 $s_X$ 的暂留者都有可求和指数矩，保留 (1) 即够。

<a id="sum"></a>

## 4　对余下部分同时求和

剩下的标签要求可用。对两向差集、单侧负起步和共同正起步分别作估计。对差集及负起步用 739 的报告。对共同正起步用 785、786 的报告。这里 $s$ 的见证仍在 $X$ 中，785 的内部开段与两条外加窄条的证明没有用到探针的 $t$ 必须是所借排的端线。786 第 3 节若所借排有两条横侧且 $s$ 是它的外缘，原来的反向单侧价格仍可用。在 $\alpha$ 侧按原重数，在 $\beta$ 侧改按 (4) 乘 $C h_D$，每排只有常数道端线和列，超出 $z$ 的次数期望至多 $C B e^{-c_3 z}N$。其他情形只用固定对上的报告。每种检测按 782 使用各自的先验表。

为应用 789，候选不读取实际分组。对给定的一对探针，遍历所有合格目标及所有在同一细格内夹住 $t$ 的先验标记对。用 790 的细格定义，$h$ 取该细格在两标记间的先验顶点数。只保留能与指定一头同侧的名单部分。实际使用的 $h\le h_D$，所以 (4) 强于 789 的使用限制。在需要余量单射的地方，额外的细格、标记和分批限制都由状态及固定先验决定，不读该次要改变的独立余量。对同一目标的可用批次先取最大，再按 765 的首点或 769、783 的按余数分组取最大。因此单射仍可逆。交集、差集及方向的划分均为常数份。

由 789 式 (1)，各份合格使用超出 $z$ 的次数期望至多
$$
                 C e^{C_1 u}N\,(1/k+B k e^{-c_4 z}) .             \tag{6}
$$
使用 763 时权 $p,1$ 可先取实际权的一半。将 (5)、(6)、第 2 节的超限次数及各单项尾界相加。先取 $k=\lceil e^{c_4 z/3}\rceil$，再取 $u=\lceil\eta z\rceil$，最后取 $B=e^{\eta' z}$，$\eta,\eta'$ 依序十分小。按原成功概率换回。得到在一档内 $L(X)\le e^{\eta' z}$ 时，扣去 $R_X$ 后的费用超过 $C_2 z$ 的期望次数至多 $C N e^{-c_5 z}$。

定义 $Z_X$ 为两项左边的最大值扣去 $R_X$ 和 $C\log(2+L(X))$ 后的正部，$C$ 充分大。上界同时控制 $Z_X>C_2 z$，因为对 $L(X)>e^{\eta' z}$ 可从 $z$ 开始按整数阈值 $q$ 求和，用第一个满足 $L(X)\le e^{\eta' q}$ 的阈值。取 $C\ge 2C_2/\eta'$ 即够。逐档积分，再按 787 的柯西估计求和给出 (2)。

<a id="roots"></a>

## 5　把根和新行的旧证明用于附加切口

还要核对 717、718 的假设。630–633 的闭层、整段、真实接触及对岸保持由 781、782 给出。固定真面只减纯标记时，长列仍为至多九条，故 673、675、708 的带权读法不变。706、707、716 用的 705 **单头**表则要有 $O(N)$ 期望长度，不能只取 790 的增大限长表。按以下方式取。

固定 $A,S,K,J$，只把 $B$ 中各张独立减半。给定减后真面、入样集和两份余量，剩下各项独立以 $1/3$ 恢复。此时允许在小表直接检验两份余量，按 779、782 列**实际生效**的位置和间隙。规定保留其常数大小的证据下端、所用真高及换面支撑即可。名字费用不增，所检秩和分隔数不增，读出的真支撑及位置不变。恢复墙角用 782 第 2 节。小表期望长度由 779、782 的生效数给出，分布中的真色比例改为 $1/4$，适用 773 第 4 节。

其余用 705 第 2 节。从分点用来源侧，从外缘用内含小子弦上的竖直截线或保住的斜侧，从对岸特殊片沿用它的排。平行细分和子弦由 780 保证，入射及使用重数仍有常数界。原来与新增的带格选择只须在来源侧起步。这样分别从两头读，允许两线不同，不走到指定远侧。故 705 的预算、716 的双向相减及 707 的交对证法都保持，709 的整墙估计成立。于是 717 的根与 718 的新行均可取用，719 的接批及红拆证明也成立。非根两个起点均为端线时用 787 的同档论证，只把 $x_X$ 换成 719 的组界检验。其余在 (2) 与 719 第 2 节的逐节点界中取小，得 (3)。$\square$

式 (1) 的 $R_X$ 是一批标号的总权，可以含多张面。没有给所有这种负向穿越或任意跳幅的对数费用作无条件求和。

<a id="english"></a>

## English proof

### Which nodes need an estimate

Take the full path components of 673 on $\mathcal Q_3$ with no preliminary trimming. Combine blocks and make groups as in 673. Use the two trees and the full graphs of 719. Each group of minimum height $H$ has at most $1+H/4$ blocks. In the upper tree read from $t=\min_X b_i$ towards $s=\max_X a_i$, interchanging ends in the lower tree. Pay once for roots by 717.

At an internal seam of the group or at a genuine path end, a terminal $t$ is available across the outer wall by Section 2 of 745. Use 787 when both sides have such starts. At a nonroot at most one outer wall is an artificial group boundary. If $t$ is not a terminal across it, it is interior to the adjacent original long column $D$. Denote these nodes by $\mathcal I$. Use a genuine opposite start $\alpha$ on the other side and the probe $\beta$ of 790 in $D$, extending both ways as in 741. The entire run containing $D$ covers the original end column along the shared side, so the scan can pass $s$, even if $s$ is outside $D$.

On $\beta$ write $a,b$ for the two ends of $D$, directed from $b$ through $t$ to $a$. Set $L(X)=1+|\Delta a_i|+|\Delta b_i|$ at this artificial seam as in 673. Write $D^-_\beta$ for actual crossings of the open chord joining the two true heights at $t,s$ on $\beta$, starting strictly below. Put
$$
 \begin{split}
   \mathcal R_X=\{i\in D^-_\beta:\ &g_i(a)>U(a),\quad g_i(b)>U(b),\\
      & T_i\cap\operatorname{relint}(s_X)\ne\varnothing\},\\
   R_X&=\sum_{i\in\mathcal R_X}(p+{\bf1}_{i\in G}).
 \end{split}
$$
Use only the original segment $s_X$ before extension. Here $g_i$ is the affine height and $U$ the old roof on the probe. The generic shifts avoid unrelated equalities at the specified positions. We have $g_i(t)<U(t)$ and $g_i(s)>U(s)$. When $s$ precedes $a$ the positive sign at $a$ follows from convexity.

**Theorem 1.** There are $c,C>0$ and nonnegative $Z_X$ with
$$
 \boxed{\begin{aligned}
   \mathbb E\sum_{X\in\mathcal I} e^{c Z_X}&=O(N),\\
   \omega(V_X),\ \omega(s)&\le Z_X+C\log(2+L(X))+R_X .
 \end{aligned}}
$$
Here $N=r^2+mp^3$. For any opposite extremal price $C_{j(X)}$ of 719 the path layers and all middle pieces therefore have a cutting of expected size
$$
 O\!\left(N+\mathbb E\sum_{X\in\mathcal I}
       \min\{ C_{j(X)}^3,\ \log^3(2+L(X))+R_X^3\}\right).
$$
With bounded endpoint jumps, only the displayed one-sided list needs a further estimate. Common positive starts on the two sides incur no additional reuse charge.

### Multiplicity at an internal fold

Bin the number of ties at $t$ by powers of two as in 787. Each bin $j$ has $O(2^{-j}N)$ nodes in expectation. The expanded starting intervals have bounded depth on every true intersection line. Even when a maximal row is split by group boundaries, the interiors across groups are disjoint and each end extends into at most one more panel, as in 745. By 673, the conditional chance of the specified boundary given the large table is at most
$$
                         C_0 L(X)/h_D .
$$
For fixed $D$, side and $t$ there are boundedly many uses in the bin when selected, all through the same point. A retained prior vertex with its probe support, bank and orientation also determines boundedly many such large-table choices. The shifted point is interior in projection and its local lower side determines the cell and run. An interior fold belongs to just one column. Thus for $L(X)\le B$ an exact pair is used in conditional expectation at most $CB/h_D$ times, summed over boundedly many possibilities.

Retain both ends of $D$ by 790, the two supports of $t$ and the report of $\alpha$ by 782. Joint success has uniformly positive probability in each required prior experiment. Use parameter $u\ge1$ in both tables. Successful but over-limit $\alpha$ reports cost $O(e^{-c_1 u}N)$ uses in expectation per bin. Each successful over-limit $D$ can supply $C h_D$ uses before selection, so the analogous bound is $O(B e^{-c_1 u}N)$. The over-limit event for its two ends is fixed per column. We ask for retention of $t$ separately for each use, leaving the original choices unchanged.

### Separating signs and actual contacts

Transfer the original contacts to the extension by Sections 2 and 3 of 741. Remove the edge list $x_X$, the lists for $p u_Q$ of the two borrowed cells and the contacts on $\widehat t$. Use 719 for $x_X$. Read $\widehat t$ once from $\alpha$. Use 782 per start for negative crossings at $\alpha$ and its cell cost. At $\beta$, 781 gives a summable exponential moment of $p u_Q$ per column. Multiplying the boundary probability by the $C h_D$ possible uses costs at most a factor $O(B)$.

For the new endpoint cuts of 790 take the full portion of the run from $a,b$ through $s$. It lies in one prior cell with no through cut in the original sample. Lemma 2 of 790 pays for all potential new through cuts, also when $s$ is outside the column. On fixing the prior and large tables, a successful mark gives boundedly many actual columns with at most $C h_D$ uses each. Thus within the limits the expected number of successful uses of cost over $z$ is
$$
                    O(B e^{C_1u-c_2z}N).
$$
Only labels absent even in the large sample are charged here, each with weight $p$.

Call a remaining label eligible if inserting it alone leaves $t$ in a common cell with at least one end of $D$. Split by this end. Each subset of a batch preserves it because the restrictions inside the vertical strip are intersections. By 790 all supports above $t$ on $\beta$ are eligible.

An ineligible label is below at $t$ and above at $a,b$. Set aside those crossing the $\beta$ chord. Of those crossing only the $\alpha$ chord the negative starts have been paid. The others are positive at $t$ and negative at $s$ on $\alpha$. At $s$ on $\beta$ the sign cannot be positive. Indeed, ineligibility requires an actual cut of a chord between $t$ and an end. With no new endpoint cut through the strip extending to $s$, the line constraint is complete there, so opposite signs would give an actual crossing of the $\beta$ chord. Closure suffices if the chord is on the boundary. The only positive corner is now the $\alpha$ end of $t$. From the actual red contact the equality trace on the extended graph must reach the $t$ edge, continuing across the diagonal if necessary. Neither $s$ nor the other red side can change sign and no original edge of this label meets the graph. This contradicts removal of $\widehat t$.

Of the labels set aside consider one meeting the original graph and missing the original $s_X$. Section 2 of 740 on that graph gives a crossing of both old red chords and uniform, opposite signs on the two blue edges. The actual red contacts avoid the label's edges. The two strictly opposite signs at either wall persist just inside the borrowed cell. Hence the plane enters it, and by Section 3 of 710 and removal of $p u_Q$ the section is complete. Along $t$ the sign cannot change in the extension since this would meet $\widehat t$. At $\beta$ that sign is negative, so the original $t$ is negative and the original $s$ positive.

Pay this case by the $t$ price of the block taken out at this node. Apply Section 3 of 710 at an original column of this block, using the crossing of the original graph. Both full crossbars of that run at $s,t$ lie in the original width. Their signs are strict throughout, so the negative terminal list at $t$ suffices, without assigning a repeated charge to $\widehat s$. Each block is taken out once. Thus only the displayed list of contacts on the original $s_X$ remains of the ineligible labels.

### Summation

On the eligible part use the reports of 739 for differences and negative starts and those of 785 and 786 for common positive starts. The witness for $s$ is still in $X$. The absence of earlier interior signals in 785, including the two added strips, uses no terminal property at the borrowed $t$. In the reverse one-sided case of Section 3 of 786, $s$ itself is the outer fold of a run with two transverse sides. Use the original multiplicity at $\alpha$ and the boundary probability times $C h_D$ at $\beta$. There are boundedly many columns and terminals in that run, hence the expected tail count is $O(B e^{-c_3 z}N)$. The other reports are for fixed pairs. Use the appropriate prior of 782 for each.

Apply 789 without reading the actual grouping. For a given pair enumerate admissible targets and prior marks bracketing $t$ in its cell. Take $h$ to be the number of prior vertices of that cell strictly between the marks. Keep only the part preserving the specified end. The actual use has $h\le h_D$. The extra cell, mark and eligibility checks use only state and fixed prior data. They do not inspect the independent reserve being changed. Take the largest eligible batch for each target before maximizing with the first post of 765 or the residue classes of 769 and 783. This preserves the injective reserve change. There are constantly many types. Formula (1) of 789 bounds the expected tail count for each type by
$$
                 C e^{C_1u}N(1/k+B k e^{-c_4z}).
$$
One may use half the actual weights in 763. Combine with the through-cut and over-limit estimates and the individual prices. First take $k=\lceil e^{c_4z/3}\rceil$, then $u=\lceil\eta z\rceil$ and $B=e^{\eta' z}$ with successively small positive constants. Return by the uniform success probability. Per bin, among $L(X)\le e^{\eta' z}$, the expected number with the larger of the two prices minus $R_X$ above $C_2z$ is at most $CN e^{-c_5z}$.

Take $Z_X$ to be the positive part after further subtracting $C\log(2+L(X))$. For $L(X)>e^{\eta' z}$ use the first integer $q\ge z$ for which $L(X)\le e^{\eta' q}$ and sum over $q$. Taking $C\ge 2C_2/\eta'$ suffices. Integrate the tail in each bin and sum by the Cauchy estimate of 787.

### Roots and fresh batches after the extra cuts

The closed layers, full segments, actual prices and opposite preservation of 630–633 hold by 781 and 782. With real faces fixed, thinning ghosts retains a column as at most nine, as needed for 673, 675 and 708. For 706, 707 and 716 the single-start table of 705 must have expected length $O(N)$.

Keep $A,S,K,J$ fixed during thinning and retain each $B$ face independently with probability one half. Conditional on the retained faces, sample membership and reserves, restore the remaining faces independently at rate $1/3$. Here we may inspect both reserves in the smaller table. List the actually active positions and gaps of 779 and 782. Keep the bounded lower certificate, the specified real height and the switch supports. Name costs, ranks and separation counts do not increase, and the reported supports and positions survive. Use Section 2 of 782 at recovered wall corners. The active counts of 779 and 782 apply to the smaller distribution with true fraction $1/4$ by Section 4 of 773.

For other starts use Section 2 of 705, from a source side at a mark, a transverse line through a retained subchord or a retained slanted side at an outer fold, and the opposite run at an opposite special panel. Section 5 of 780 supplies the parallel refinement and subchord. Incidence and multiplicity remain bounded. Old and new band choices need starts only on the source sides. Read the two ends separately, possibly on different lines, with no trip to a prescribed remote side. Thus the budget of 705, subtraction in 716 and pair count in 707 persist, giving 709. Apply 717 to roots and 718 to fresh batches and use the operations of 719. At a nonroot with two genuine starts use the per-bin proof of 787 with the boundary edge test of 719. At other nodes take the better of the present estimate and Section 2 of 719. This proves the cutting bound. $\square$

The residual list can contain many labels. No unconditional summation of either that weight or the logarithmic jump charge is asserted.
