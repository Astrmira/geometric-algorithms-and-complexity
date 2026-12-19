# 646　混合方向列树的附加费只看压缩后的最长路径

2026-12-18 · [English proof](#english) · [起终态矩](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#ends) · [列树](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#main) · [内部起始墙](643_column_trees_can_start_at_an_unregistered_interior_red_wall.md#main) · [侧面交点](644_only_edges_meeting_the_moving_side_can_invalidate_a_shorter_test.md#test) · [局部二次项](645_a_quadratic_local_cost_for_repeated_labels_from_one_list.md#main)

<a id="main"></a>

## 1　不再限制内部墙的方向

考虑 643 的列树，允许从任意内部红侧起步。$N=r^2+mp^3$。只给下列树记附加费。根侧为非外露的平行切片或横墙，且内部还有其他方向的红缝。每棵这样的树 $T$ 有 $h_T$ 行。按 641 把连续等高且整侧相接的列压成一个节点。以 $d_T$ 记一条根至叶路径上最多有多少**压缩后**的节点，计入根及叶。记 $D_T$ 为二分合并树从一条行出发最多经过多少次蓝并。稍后选择二分树。

**定理 1。** 所有列树的余层连同中间凸包可以切成开部避开 $L$、各遇原输入至多 $1/p$ 张的四面体，总数的期望为
$$
 \boxed{\displaystyle
            O\left(N+\mathbb E\sum_T d_T\log^2(2+d_T)\right).}       \tag{1}
$$
特别是逐树 $d_T\le C h_T/\log^2(2+h_T)$ 时达到三维目标阶。也允许相应的不等式只在总和意义成立，且在分叉处不要求行数按固定比例下降。

只给压缩后仍很深的树多收费。一条没有分叉但不断从端部少一行的路径，可使 $d_T$ 与 $h_T$ 同阶。若它的根侧是外露的或在直接墙上，或者内部接缝平行于平行根侧，则由 643 仍无附加费。

<a id="balance"></a>

## 2　同时控制经过一条行的次数和每档的总数

在压缩节点 $A$ 处，记所占行数为 $h$，各项的行数为 $h_i$，项数为 $q$。给每一项长度
$$
                   \lambda_i=\frac{1}{2q}+\frac{h_i}{2h}
$$
并依次铺满 $[0,1)$。在每个区间中取一段含于其中的二进区间，长至少 $\lambda_i/4$。确实在长度介于 $\lambda_i/4$ 与 $\lambda_i/2$ 的二进网格上必有一整格。将这些二进区间在二分树中的位置连到根，压掉单孩子节点。这给出尊重原次序、每次恰合并两项的方案。第 $i$ 项的深度至多
$$
        \min\{\log_2 q,\ \log_2(h/h_i)\}+3.                   \tag{2}
$$
沿一条行走遍祖先，各级 $h_i$ 即下一级的 $h$，最后为一。故
$$
                          D_T\le 3d_T+\log_2 h_T.              \tag{3}
$$

对节点内从根算起深度为 $v$ 的每次蓝并，用档号 $j=\lceil\log_2 q\rceil+3-v\ge0$。固定 $j$，同节点所用项组开区间不相交，个数至多 $16q\,2^{-j}$。所以 641、643 的同档重数、单次撤线、在新列内寻找 $d$ 的三项检查不变，档内对象数仍有 $O(N2^{-j})$ 的期望。644 式 (3) 及 643 式 (1) 中红弦、蓝边的总指数矩均保持。这里改的是二分树的形状和分档依据，旧图和交还顺序没有改变。

<a id="point"></a>

## 3　每个根侧交点只沿一条路径计

对树 $T$，在第一长列的起始侧，把从本列整侧红弦到真实上沿的闭面板记为 $P_T$。$B_T$ 收录原边遇此面板的全部标签。没有 $L$ 中的标签，见 629。记 $b_T=p|B_T|$。有
$$
                        \mathbb E\sum_T e^{c b_T}=O(N).         \tag{4}
$$
这里只需平行起始侧。原边投影不平行于该侧。除定义标签外，接触不能在原顶点，不能落在面板的上边界，因为那里是若干条由在场标签确定的空间直段。对不在 $L$ 的标签可同时要求这两项一般位置，连同所有样本和侧的有限选择一起要求即可。下弦严格高于本格下沿，见 644。所以一有接触就有原边进入第一列所在的 $Q^\circ$。用于起步的原列互不重复。由 630 第 3 节的
$\mathbb E\sum_Q (1+|F_Q|)e^{c p u_Q}=O(N)$
及每格排数有界即得 (4)。

每步 $K$ 令 $B_K$ 为原边遇 644 所用实际面板 $\Gamma(K)$ 的标签，$b_K=p|B_K|$。真实屋面在直侧上凹，故短区间的弦不低于整侧红弦，$\Gamma(K)\subseteq P_T$。每条原边对起始侧至多有一个交点。它的投影落在一条行的闭区间上，可能属于相邻两行。每条行只在自己的二分祖先里使用，连带的红拆已经算在蓝并内。于是
$$
          b_K\le b_T,\qquad
          \sum_{K\in T} b_K^2
                \le b_T\sum_{K\in T} b_K\le 6D_T b_T^2 .       \tag{5}
$$

<a id="cost"></a>

## 4　对每棵树只用一张名单

按 635 将每个蓝并和紧随的一次红拆取出体分成常数只四面体。在 645 的加权式中每棵树为一组，用 $B_T$ 作共同名单。第一类只取实际入格且在 $B_K$ 中的标签。由 643 式 (1) 的逐标签证明，其余入格标签由两条右弦、三条蓝边及 644 的 $I^-(K)$ 覆盖。$I^-(K)$ 在实际大样本上没有标记。由第 2 节，这第二类的四次费用总和期望为 $O(N)$。全局三元组由 631 支付，整张名单的三次费用用 (4)。故所需切割的期望大小为
$$
           O\left(N+\mathbb E\sum_T D_T b_T^2\right).          \tag{6}
$$
已对齐的各组整列最后仍用 635。式 (6) 允许按实际交点费用 (5) 直接估计。

对 $D\ge1,b\ge0$ 有
$$
             D b^2\le C_c\left(e^{c b}+D\log^2(2+D)\right).
$$
在 $b\le(2/c)\log(2+D)$ 时用第二项，否则将 $D$ 吸收进半个指数。用 (3)、(4)，并注意 $\log(2+h)\log^2(2+\log(2+h))=O(h)$，得到 (1)。所有 $h_T$ 的和由真实外露行端数控制，期望 $O(N)$。$\square$

式 (5) 里的逐步平方和还可以更小。若许多起始侧交点分别落在不同的孩子上，它们从分叉处起就不再共同贡献平方项。单取最大路径长会舍弃这项信息。

<a id="english"></a>

## English proof

Allow any interior red starting side in 643. Charge only trees $T$ with an unexposed parallel starting side, possibly transverse, and some internal seam of a different direction. Write $h_T$ for the number of rows and $d_T$ for the maximum number of compressed nodes, including both ends, on a root-to-leaf path after contracting equal full sides as in 641.

**Theorem.** All the column trees and the middle bodies have a cutting with the open conflict and mark guarantees of 643 and expected size
$$
                      O\left(N+\mathbb E\sum_T d_T\log^2(2+d_T)\right).
$$
Thus $d_T=O(h_T/\log^2(2+h_T))$ suffices for the sharp order. The condition can also be used in aggregate. Repeated losses of just one row can still give linear depth.

At a compressed node on $h$ rows, give the $q$ items of sizes $h_i$ consecutive intervals of lengths $1/(2q)+h_i/(2h)$ partitioning $[0,1)$. In each take an included dyadic interval of length at least one quarter of that length, using the grid with spacing between one quarter and one half. Take their paths to the root and contract vertices with one child. The ordered binary merger tree gives item $i$ depth at most
$$
                   3+\min(\log_2 q,\log_2(h/h_i)).
$$
Along a path to a single row the log ratios telescope, so the maximum number $D_T$ of blue mergers on a row satisfies $D_T\le3d_T+\log_2 h_T$. For a merger at local depth $v$ use class $j=\lceil\log_2 q\rceil+3-v$. Within a node the groups at a single depth have disjoint interiors and number at most $16q\,2^{-j}$. Thus the depth, unique division and new-column reading arguments of 641 and 643 apply and the expected class counts are still $O(N2^{-j})$. We retain the summed exponential moments of 644 and those for the right chords and blue lines in 643.

Let $P_T$ be the closed panel on the starting side of the first column, from the full red chord up to the true roof. Let $B_T$ list labels with an original edge meeting the panel and put $b_T=p|B_T|$. No label is marked by 629. Edges are transverse to the vertical plane of a parallel starting side. General position for labels outside $L$ excludes an original vertex there and an intersection with the finitely defined straight segments of the upper boundary, simultaneously over all sample choices. The chord is strictly above the floor by 644. Therefore a meeting edge enters the original open cell $Q$. Distinct trees start in distinct columns. By the bounded number of chains and the estimate for $(1+|F_Q|)\exp(cpu_Q)$ in 630 §3,
$$
                        \mathbb E\sum_T e^{c b_T}=O(N).
$$
Let $B_K$ use the actual starting panel $\Gamma(K)$ of a merger in 644 and $b_K=p|B_K|$. It is a subpanel of $P_T$ by concavity on the side. Each of the three edges gives at most one position, belonging to at most two closed rows. Each row occurs only in its merger ancestors, an immediate red split included. Hence
$$
                 \sum_{K\in T} b_K^2\le b_T\sum_{K\in T} b_K
                                         \le6D_T b_T^2.
$$

Divide each step into constantly many tetrahedra as in 635. Apply weighted 645 with one group per tree and list $B_T$. Use entering labels from $B_K$ as the first class. All other entering labels are covered by the two right chords, the three blue sides and $I^-(K)$ of 644 by the per-label proof in 643. The last list contains no marks on the actual block. The second-class fourth powers therefore cost $O(N)$ in expectation. The triple term is paid by 631 and the common-list cubes by the preceding exponential bound. The aligned final splits use 635. This gives expected size
$$
                     O\left(N+\mathbb E\sum_T D_T b_T^2\right).
$$
Use $Db^2=O_c(e^{cb}+D\log^2(2+D))$, splitting at $b=(2/c)\log(2+D)$. Insert the depth bound, use $\log(2+h)\log^2(2+\log(2+h))=O(h)$ and sum the row counts against the exposed ends. This proves the theorem. $\square$
