# 796　三维中所有整条直通路径同时达到第七问的目标阶

2026-12-19 · [English proof](#english) · [路径定义](673_weighted_records_for_boundaries_with_contained_columns.md#main) · [全路径有公共折线](787_sharp_three_dimensional_cuttings_on_all_paths_with_a_common_fold.md#main) · [外墙穿出](792_a_partition_of_the_outer_chain_by_actual_exits_through_the_roof.md#main) · [回到前弦](793_return_to_the_preceding_chord_on_the_same_outer_wall.md#main) · [接入和交出](794_one_anchored_corner_and_a_short_rank_search_for_every_incoming_graph.md#main) · [归并次序](795_merge_the_new_rows_before_extending_the_old_prefix_on_a_path.md#main) · [有限核验](797_exact_checks_for_the_return_chord_and_the_two_sided_path_sweep.md#check)

<a id="main"></a>

## 1　结论与范围

对三维的 $n$ 张三角形及其 $m$ 个三重交，用 611 的一般位置和 612 的抽样，$1\le r\le n,\ p=r/n,\ N=r^2+mp^3$。用 779–782 的选择，在输出分割 $\mathcal Q_3$ 上分别看上端和下端的长列曲面。以整条长列为点，以两列间极大连续的红侧配对为边。取全部满足下列条件的**整个连通分支**。

* 此图为一路径，允许单点。
* 路径在每个中间列从一条红侧进入，从另一条红侧离开。

**定理 1。** 所取全部余层与 631 的全部中间部分可以同时分成四面体，开内部两两不交，开内部避开 $L$，每只开内部至多遇 $n/r$ 张原输入，期望总数为
$$
                      \boxed{O(r^2+m(r/n)^3).}                    \tag{1}
$$
两端行号可以任意折返、并列和跳变，整条路径可以没有公共行。无需限制一端为另一端作证的次数。计数在未条件化的抽样上进行。

这给出手册第七问在上述分支上的三维目标阶。若每个输出都只有这种分支，就有全体积的界。这里没有证明此性质总成立。把一般分支任意切成几条路径会产生新外墙，不能直接按本定理逐条计费。

<a id="proof"></a>

## 2　各类矩形求和

**证明。** 用 792 的分组和两棵原树，按 795 的次序执行。先核对 795 第 4 节第 1 类。完整根、各批新行、原树的 $x_X$、整块图和 $x_D^*$ 分别用 717、718、719 第 2 节、635 及 713 第 2 节。782 和 791 第 5 节核对了附加选择下的适用性。各有可求和的指数矩，两类从真屋面开始的切割期望共 $O(N)$。

离开两条外链的节点 $X$ 在组内左右均有已取走的相邻块，且其上端不高于 $t_X$。若齐平则用紧邻原列的端线，否则用最后一行的对岸单格。故有 787 第 2 节的两个端线起步。把该节局部论证用于这些节点时，按达到 $t_X$ 的**块数**分档。每个被取走的块只归一个组，取中位以后同端并列数减半。第 $j$ 档的节点数期望 $O(2^{-j}N)$，同档每条轴上的原区间和各向外扩一片的区间仍有界重，见 745 第 2 节。这也涵盖一块含任意多原列的情形。对 $s_X$ 取块内一条实际达到该端的原列即可。785、786 的探针检验只用节点矩形、两次起步、见证排及上述同档重数。故沿用 787 的逐档指数估计和柯西求和。这付清离链节点的终图，未对人为组界上的中途起步使用这一论证。

第 2 类的 $A_I,B_I$ 及原边项由 794 支付。单项的 $L_i$ 全宽为 $P_i=O_i\,u_i$。对 $O_i$ 先缩窄到该宽，再向两头延到 $[s_{O_i},t_{O_i}]$，对 $u_i$ 用整块。因此
$$
  x([L_i,U])\le {\bf1}_{O_i\ne\varnothing}x_{O_i}+x_{u_i}^*.
$$
两端 $e_{\{i\}},d_i$ 均在 $P_i$ 内达到，故用 710。各 $P_i$ 在同一树内两两不交，每份费用只用常数次。

<a id="power"></a>

## 3　只对分段次数付低阶矩

第 3 类的 $T_l$ 和重段终图的原边费分别至多 $x_l,x_i$。$T_l$ 的上端由 $u_{l-1}$ 的紧邻端线作证，重段由 $u_i$ 自己作证。这些价格重数有界。余下的是下端 $s_l$ 或 $s_i$ 的端价。对每次使用，在相应后缀选一条实际达到该端的原列。按组、树和该端线记录 $D$ 计其次数 $m_D$，价格 $C_D$。在一组内
$$
          \sum_D m_D\le C\Big(1+\sum_{\rm 本组外链}q\Big).
$$
所以用 792 式 (2) 及 710，
$$
 \mathbb E\sum_D m_D C_D^3
 \le C\mathbb E\sum_D (m_D^{3/2}+C_D^9)
 \le C'\mathbb E\sum_{\rm 组}\Big(1+\sum_{\rm 本组外链}q\Big)^{3/2}
              +O(N)=O(N).
$$
同一原列只归一组，每个方向独立计一次。这里用的是全部段数的 $3/2$ 阶矩，足以支持常面数局部切割的立方费用。不需要所有第 3 类图的指数和。

综上，795 第 4 节的立方和期望为 $O(N)$。覆盖用该篇第 3 节，下树及左外链分别反向；最后用 635 还原原列，按 781、782 并入中间部分一次。得 (1)。$\square$

<a id="scope"></a>

## 4　还需处理的几何情形

本证明把同一条路径的端点变化费用记到外露红小边上，保证 $\sum H=O(P)$。有分叉时，在一面墙上离开某条路径的许多小边仍可能贴着别的长列。它们既没有变成外露小边，也没有自动得到 718 中被对岸中间体封住的一侧。闭环也缺少两端。因而一般三维仍需新的全局计数或归并，高维也不由此得到。其他已知可处理的分支，例如 650 的无诱导多米诺情形，可按整分支择一方法处理，公共的中间部分只取一次。

<a id="english"></a>

## English proof

### 1. Statement and scope

For $n$ triangles and $m$ triple intersections in three dimensions use the general position of 611 and the sampling of 612, with $1\le r\le n,\ p=r/n,\ N=r^2+mp^3$. Use 779–782. On the output partition $\mathcal Q_3$ consider the upper and lower long-column surfaces separately. Take whole long columns as vertices and maximal continuous red contacts between them as edges. Select all **whole connected components** satisfying both conditions below.

* The graph is a path, possibly a singleton.
* At every intermediate column the path enters through one red side and exits through the other.

**Theorem 1.** All selected remaining layers and all middle pieces of 631 can be partitioned simultaneously into tetrahedra with pairwise disjoint open interiors. Each open interior avoids $L$ and meets at most $n/r$ original inputs. The expected total size is
$$
                    \boxed{O(r^2+m(r/n)^3).}                      \tag{1}
$$
Both endpoint sequences may reverse, tie and jump arbitrarily. There need be no common row on the path. The number of times a witness for one end is used at the other end is unrestricted. The expectation is unconditional.

This gives the three-dimensional target of Handbook Problem 7 on the indicated components. If every output has only such components this gives the full volume bound. We have not proved that property in general. An arbitrary decomposition into paths creates new outer walls to which the theorem does not directly apply.

### 2. Summing the graph prices

**Proof.** Group and form the two original trees as in 792 and use the order of 795. First consider class 1 of Section 4 of 795. Apply 717 to the whole roots, 718 to the fresh batches, Section 2 of 719 to the original $x_X$, and 635 and Section 2 of 713 to the whole-block graphs and $x_D^*$. Applicability under the added selections is verified in 782 and Section 5 of 791. The exponential moments are summable. The two kinds of cuttings starting from the true roof have combined expected cost $O(N)$.

An off-chain node $X$ has an already removed neighboring block within the group on each side, ending at or below $t_X$. In a tie use the terminal of the adjacent original column. Otherwise use the opposite singleton on the last row. Thus both starts required in Section 2 of 787 are terminals. To apply its local proof, bin by the number of **blocks** attaining $t_X$. Each removed block belongs to just one group and taking a median halves the multiplicity of the same tied end. Bin $j$ has expected size $O(2^{-j}N)$. On each axis the original intervals and the intervals extended by one panel on each side have bounded multiplicity within a bin by Section 2 of 745, also for blocks of arbitrary width. For $s_X$ use an original column attaining that end in its block. The probe tests of 785 and 786 need only the rectangle, the two starts, the witness run and the stated multiplicity. Thus the exponential estimate per bin and the Cauchy summation of 787 apply to the final graphs off the chains. This argument is never applied to a start in the middle of a run at an artificial group boundary.

In class 2 the graphs $A_I,B_I$ and their edge costs are paid by 794. The leaf graph $L_i$ has width $P_i=O_i\,u_i$. Restrict to $O_i$ and extend the row range to $[s_{O_i},t_{O_i}]$. On $u_i$ use the whole block. Thus
$$
   x([L_i,U])\le {\bf1}_{O_i\ne\varnothing}x_{O_i}+x_{u_i}^*.
$$
Both ends $e_{\{i\}},d_i$ are attained inside $P_i$, so apply 710. The $P_i$ are pairwise disjoint in one tree and each charge is used a bounded number of times.

### 3. A lower moment for the number of parts

In class 3 the edge costs of $T_l$ and the heavy final graphs are at most $x_l,x_i$ respectively. For the upper end of $T_l$ use the adjacent terminal of $u_{l-1}$ and for the heavy stop use $u_i$ itself. These prices have bounded multiplicity. It remains to pay the lower end $s_l$ or $s_i$. At each use choose an original column attaining this end in the relevant suffix. Count its uses $m_D$ by group, tree and terminal record $D$, with price $C_D$. In one group,
$$
         \sum_D m_D\le C\Big(1+\sum_{\rm chains\ in\ group}q\Big).
$$
By (2) of 792 and by 710,
$$
 \mathbb E\sum_D m_D C_D^3
 \le C\mathbb E\sum_D (m_D^{3/2}+C_D^9)
 \le C'\mathbb E\sum_{\rm groups}\Big(1+\sum_{\rm chains\ in\ group}q\Big)^{3/2}
              +O(N)=O(N).
$$
Each original column belongs to one group, counted once in each direction. The moment of order $3/2$ of the total number of parts suffices for the cubic cost of the local cuttings. An exponential sum on all graphs of class 3 is unnecessary.

The expected cubic sum of Section 4 of 795 is therefore $O(N)$. Use the coverage of Section 3 there, reversing the argument for the lower tree and left outer chains. Restore the original columns by 635 and include the middle portion once by 781 and 782. This proves (1). $\square$

### 4. Remaining geometry

The proof charges variation along a path to exposed red units, giving $\sum H=O(P)$. At a branch many units along one wall that leave a chosen path can still meet other long columns. They have no exposed-unit budget and no automatic blocking by an opposite middle piece as used in 718. Cycles also lack endpoints. General three-dimensional components still need a global estimate or a different merging order. Higher dimensions remain open. For other known classes such as those of 650 without an induced domino, one may select a method per whole component and take the common middle pieces just once.
