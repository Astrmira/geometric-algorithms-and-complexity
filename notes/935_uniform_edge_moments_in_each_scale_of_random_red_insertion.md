# 935　随机插入红缝时，每个宽度档的原边费都有统一指数矩

2026-12-23 · [插入顺序](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#main) · [区间树](839_extending_merge_intervals_by_a_variable_distance.md#order) · [沿真折线读墙](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#read) · [English proof](#english)

<a id="main"></a>

## 1　要估计哪些闭层

在三维使用 782 的抽样及原长列曲面，$N=r^2+mp^3$，$p=r/n$。两端合计。给每条完整红接触独立连续均匀优先数，按升序做 838 的插入，用 839 的递归对每批待撤蓝分界归并。优先数独立于全部几何抽样。对完整矩形 $J$ 仍写
$$
  Y_J=[V_J,U],\qquad x_J=p\#\{i:\partial T_i\cap Y_J\ne\varnothing\}.
$$
$\partial T_i$ 在这里指原片的三条闭边。区别于接触图的整片数，只有原边进入才计入 $x_J$。取以下**带重数的检验**。

1. 一只红拆前的旧块 $B$ 若至少含两行，检验 $B$ 和拆出的两只孩子。三次都以 $w=\operatorname{width}B$ 为尺度。单行红拆不降高度，不列入。
2. 每批蓝并的 839 区间树中，每个节点 $I$（包括叶）检验实际矩形 $K[I]$ 和延长矩形 $J_I$，两者都以 $w=D+h_I$ 为尺度。这里 $D$ 是批次的实际宽度，$h_I$ 是两端原距离的最大值。根的两次相同，可以照计。

**定理 1。** 有绝对常数 $c,C>0$，对每个整数 $i\ge0$，
$$
       \mathbb E\sum_{2^i\le w<2^{i+1}}\exp(c x_J)\le C N.           \tag{1}
$$
其中期望同时取几何抽样和插入顺序。此界不含 $i$，不要求列图无环。不能把左边换成对所有插入顺序取最大。

关键是**不对小表的候选位置取最大值**。先给定完整几何表，积分掉插入优先数。再做删样时，按位置数付出的倍数恰被积分给出的概率消掉。

## 2　候选与必要的先后次序

固定大表，给出端线记录 $q$、沿它的普通真折线以及第一行的入射侧。紧邻记录允许从对岸已删单格进入。所有入射和方向只有常数种。沿第一行的红分隔各属不同红接触，见 [842 引理 1](842_a_fourth_log_moment_on_blue_contacts_for_spatial_cuttings.md#main)。此处不要求别行也与它们独立。以下 $W=2^i$，三种读法在同一宽度档 $[W,2W)$ 内分别使用 $d=3,2,2$ 个红位置。

**红拆，$d=3$。** 取旧块第一道蓝端上的 838 引理 1 见证 $q$。旧块高度至少为二，故在第一行已有一条通往下一行的整段蓝配对。这条蓝配对位于两道已插入的红横穿之间。其左右界 $l,f$ 必为已插入的红接触，不会是没有红优先数的自然行端。事实上从第一行沿配对走到任一端，在到达蓝接触的原端以前，必先过一道已插入的红分隔，或者该端本身就是这道分隔。旧块恰在第一道这样的分隔处结束。

现在插入内部位置 $e$。必要条件是 $l,f$ 比 $e$ 早，旧宽内其余 $w-2$ 道内部红分隔都比 $e$ 晚。其概率为
$$
            \int_0^1 t^2(1-t)^{w-2}dt
                    =\frac{2}{(w-1)w(w+1)}=O(W^{-3}).           \tag{2}
$$
固定记录、入射、$l,e,f$，至多常数只检验：每种实际矩形的两面墙来自这三处，另一道蓝端可暂时未知。更准确地说，旧块的高度可以随次序改变，下文只取这些可能高度中原边最多的一份，故**每个具体次序**每个名字至多使用常数次。

**蓝并的根，$d=2$。** 以在新缝 $e$ 右边归并为例。取根的一道蓝端见证 $q$，它在块内或紧邻，另一侧红分界为 $f$。根内至少有一条刚撤的蓝线，故 $f$ 比 $e$ 早，宽 $D$ 内的 $D-1$ 条内部红分隔都比 $e$ 晚。这些分隔及 $e,f$ 沿根的第一行同样出现，其中 $e$ 和 $f$ 各为接触而非自然边界。必要事件概率为
$$
                    \int_0^1 t(1-t)^{D-1}dt
                      =\frac1{D(D+1)}=O(W^{-2}).                  \tag{3}
$$
同一到达角的这一侧在同一次插入中只属一批。

**其余蓝节点，$d=2$。** 节点 $I$ 有父节点。固定用**父节点刚选为中位的那条分界** $z$ 作蓝端，取它在左方原蓝接触端点的记录 $q$。父节点按最短距离选分界，其原有两端距离均不超过这次最短距离。因此
$$
                    h_I=\delta_z\ge1.                            \tag{4}
$$
平局照样用刚选的 $z$，不用更早的端。由 [839 引理 1](839_extending_merge_intervals_by_a_variable_distance.md#main)，$q$ 恰在延长矩形的左边界或其紧邻处。实际矩形在 $e,f$ 之间，延长矩形在 $q$ 所在的这道墙和 $f$ 之间。$e$ 到 $q$ 的 $\delta_z-1$ 道内部红分隔和 $e$ 到 $f$ 的 $D-1$ 道内部红分隔都未插入，$f$ 已插入。它们在紧贴 $z$ 的这条行上相异，故必要事件概率为
$$
              \int_0^1 t(1-t)^{D+\delta_z-2}dt
                         =\frac1{(w-1)w}=O(W^{-2}).               \tag{5}
$$
一个 $z$ 一次只作为父分界产生两个孩子。记录和入射给出了它从哪一头走来，沿该行到达 $e$ 的位置决定撤线处。因此每个 $q,e,f$ 在一个具体次序中只用常数次。这一步只为原边检验选择记录，**没有**宣称另一道蓝端的整片价格也只使用常数次。

<a id="tail"></a>

## 3　删样只为几何读法作证

把 §2 中同一类型、同一入射、同一 $q$ 和 $d$ 个位置叫作一个名字。检验哪一只孩子、向哪边延长也列入名字，只有常数种。不同名字按实际墙与真折线上的位置计，不按优先数、另一道蓝端或节点深度计。固定大表，令 $M_d(u)$ 是本档内至少在一个次序中能给出 $x_J\ge u$ 的此类名字数。若有多份实现，预先为每个名字选一份。证明
$$
                    \mathbb E M_d(u)\le C N W^d e^{-u/4}.          \tag{6}
$$

按 [800 §2](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#read) 固定真面和两份余量，独立减半纯标记。保住 $q$ 及用到的常数道实际红位置的入射长列，必要时同时保住对岸。由 633、781、782 的保留结论，联合成功概率有绝对正下界。这里不保留插入顺序，也不要求大表的批次在小表存在。

对小表每一记录，沿给定折线读两个方向的前 $22W+O(1)$ 个正长开格区间。实际走过至多 $2W$ 列，每列在小表至多占十一格，见 [799 §4](799_bounded_overlap_of_the_refined_cells_under_deletion_of_pure_marks.md#walk)。每格只试常数条直侧，故有 $O(W^d)$ 个位置元组。非根蓝节点中，$q$ 给出的原端所在墙已经知道，不能再为它枚举一个宽度。蓝端在记录和实际矩形之间全在同一真交间隔内，实际矩形不含 $q$ 也可沿此真线读取。每个成功的小表名字在同一大表中只读到常数个大表名字。确实同一实际位置、同一入射扇区紧贴真面的一侧只有一根相应红分隔，保住的端线记录也按格、侧及位置至多常重。即使可能高度很多，也已在取名字时合并。

每个检验的起始蓝端及两道实际侧线现在已经给出。按 [712 §1](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md#main) 与 800 的读法，另一端的候选按包含排序。两个候选在共同部分用同一真屋面。较短者的四角图接上余下真屋面仍凹，故较短的闭层包含在较长的闭层内。原边名单亦嵌套。只试第一个 $x_J\ge u$ 的候选。若所选大表检验成功，其较小名单中必无标记原边，因 629 的整个闭层避开所有标记原边。条件于小表，若已含标记则不可能成功，否则各未列的非真标签独立以至少 $p/4$ 补回，所需空缺概率至多 $e^{-u/4}$。小表记录数期望 $O(N)$。这证明 (6)。

给定大表，检验次数在每个名字上有界，且使用它必须满足 (2)、(3) 或 (5)。即使 (6) 选择的具体高度在这一插入次序中没有出现，必要的先后条件仍对同一名字的所有高度有效。如果同一名字容许不同的 $w$，实际同一行上的固定两道位置之间有固定原列数，所以相应必要条件不变。取插入顺序的期望，再取几何期望，得到
$$
   \mathbb E\,\#\{\text{本档检验}:x_J\ge u\}
           \le \sum_d C W^{-d}\mathbb E M_d(u)
           \le C' N e^{-u/4}.
$$
从零开始积尾即得 (1)。$\square$

## 4　能合并多少档

记所有检验的总数为 $L$，$w_b$ 为原蓝接触 $b$ 的内部红横穿数。按 [838 引理 2](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#event)，每次进入旧块或撤除蓝分界，除每条红接触的第一块以外，必在蓝接触上从某一头创造一次前缀纪录。每个纪录至多付常数次，每棵二叉树节点数为内部节点数的两倍加一。故
$$
  \mathbb E_\pi L\le C\left(P+\sum_b\log(2+w_b)\right).
$$
对任意固定 $a>0$ 还有
$$
 \mathbb E\sum_{\rm 检验}x_J^a
 \le C_a\left(N+\mathbb E\sum_b\log(2+w_b)
                \,[1+\log\log(3+w_b)]^a\right).                 \tag{7}
$$
事实上第 $i$ 档先给每次检验 $A_a\log(2+i)$ 的额度，$a$ 次方超额由 (1) 及 $\sum_i(2+i)^{-2}<\infty$ 支付。红检验都在自己的旧块内，根的尺度至多为任一待撤线邻接的旧块宽，其余节点按 (4) 用父分界两旁的旧块宽。每只旧块用常数次。给定从一头数第 $j$ 个横穿成为纪录，由 842 引理 1 的积分拆分可得对 $1+\log w$ 的任意固定次矩为 $O_a((1+\log j)^a)$。这里只需其一次矩：条件于该位置优先数 $t$，平均旧宽至多 $j+1+2/t$，故积分 $\log(j+2+2/t)$ 对密度 $j(1-t)^{j-1}$ 得 $O(1+\log j)$。再对加充分大常数后为凹的对数幂使用 Jensen 不等式，乘纪录概率 $1/j$ 求和即得 (7)。

<a id="english"></a>

## English proof

Use independent uniform priorities for the red contacts. For a split of a block of height at least two, both side walls must already be present, since a retained internal blue pairing lies between two inserted red crossings. On the first row the probability of the necessary order is $2/((w-1)w(w+1))$. Name the two walls and the inserted wall. For a merge root name the new and the old wall. Their required order relative to the intervening crossings has probability $1/(w(w+1))$. For any other node use the divider selected by its parent as the starting blue end. Even in a tie this divider has the larger of the two endpoint distances, so its original record gives the far side of the extension for free. Name the new wall and the old wall on the opposite side. By the prefix record condition and the absence of any other earlier cut inside the new block, the probability is $1/((w-1)w)$. The same parent divider is used this way for only two children.

For each name admitting a large edge count in some order, fix one such occurrence before thinning. Retaining the starting record and the constantly many incident columns has probability bounded below. By Notes 799 and 800, on the smaller table a record sees only $O(W)$ possible walls along the designated fold at scale $W$. With $d$ named walls there are $O(W^d)$ choices. Each recovered name has bounded multiplicity on the original table. Heights need not be named. Once the two sides and the starting fold are given, the possible layers are nested. Test the first list reaching the threshold $u$. The no-mark condition costs at most $\exp(-u/4)$. The expected number of candidate names is therefore $O(NW^d\exp(-u/4))$. Each such name can be used only a bounded number of times in any one order, with necessary priority probability $O(W^{-d})$ for the fixed original table. Integration proves (1). A logarithmic allowance in the scale index and the harmonic prefix probabilities give (7). This last step uses a logarithmic moment of the conditional width, not its mean. $\square$
