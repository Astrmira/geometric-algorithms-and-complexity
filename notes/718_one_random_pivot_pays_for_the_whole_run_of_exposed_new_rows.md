# 718　新行有一侧外露时，一处随机分界就能付完任意长度

2026-12-19 · [English proof](#english) · [边界记录](673_weighted_records_for_boundaries_with_contained_columns.md#mass) · [新行图](706_pricing_new_row_graphs_without_a_row_repetition_term.md#groups) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [树次序](711_clipping_two_independent_sweeps_at_a_shared_fold.md#order) · [原边检验](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md#main) · [公共带](717_the_entire_common_band_of_every_group_at_target_cost.md#main)

<a id="main"></a>

## 1　先独立处理新增的部分

在 673 的任意路径分组上，用 711 的两树。每组整体的公共行已按 717 处理。仍写上树，下树反向。非根节点 $X$ 的新增行恰为 $[d,t)$，$d$ 是父节点上端，$t=\min_{i\in X} b_i$。令 $\ell=t-d$。当 $\ell>0$ 时，记
$$
                   V^{\rm new}_X=V_X(d,t),\qquad
                   Y^{\rm new}_X=[V^{\rm new}_X,U].
$$
只在新增区间本身作图。图的两端都是该批的真高度。下文还记 $x(Y)$ 为 $p$ 倍闭层内实际原边名单大小。

**定理 1。** 全部非根 $Y^{\rm new}_X$ 可以按期望规模 $O(N)$ 切成开内部不交、避开 $L$ 且每只至多遇 $1/p$ 张原输入的四面体。并有
$$
       \mathbb E\sum_{X:\ell>0}\exp\!\big(c(x(Y^{\rm new}_X)
                                  +\omega(V^{\rm new}_X))\big)=O(N). \tag{1}
$$
因此这部分不用 712 的对数批数，也不使用本节点的反端见证。

<a id="read"></a>

## 2　一张有序轴上的两种方向

每个新增行都是一组内的极大连续行段。它至少有一条红侧正对已删单格，因一侧邻接父中位块，而该块在 $d$ 处终止。另一侧如不是组界，也有相同的外露性质。用 $(X,y)$ 遍历所属节点和 $d\le y<t$。对每份可任选该行的上边或下边作轴，在两条外侧读到位置、墙线及向内的真支撑。

组内外露处用单格，质量一。组界用 673，给候选列每个可用单位质量 $w/h_E$，$w$ 为凭据权。至多有一个组界。总质量期望 $O(N)$。同一条实际行在空间中的每个位置只按局部扇区使用常数次，给两种轴分别计即可。给定两份样本后，指定读法的期望使用次数至多常数乘质量积，因票据的概率已计，确切两侧和一行就给出有界个使用位置。

据此有
$$
 \mathbb E\sum_{X:\ell>0}\sum_{d\le y<t}
    \left(e^{c x(Y_X(d,y+1))}+e^{c x(Y_X(y,t))}\right)=O(N).      \tag{2}
$$
第一项在 $y+1$ 的轴上读，未知 $d$ 向内延长。第二项在 $y$ 的轴上读，未知 $t$ 朝另一向延长。每次的全部候选原边名单都按包含排序。用 712 第 1 节的第一个达到阈值的候选及 717 第 1 节的有质量计数。这里用到了每条新行只加入一次。特别地取第一项的最后一行即得 (1) 中的原边估计。$d,t$ 两端均能用父中位块一侧的外露单位在对岸作证，见 641 第 3 节。各外露单位只付常数次，故 710 给出 (1)。

<a id="pivot"></a>

## 3　一次选择给两半各一份检验

若 $\ell=1$，图已是真高度。其余节点各取一道均匀随机的 $z\in\{d+1,\ldots,t-1\}$。令
$$
                  Y^- =Y_X(d,z),\qquad Y^+=Y_X(z,t).
$$
取 (2) 中 $y=z-1$ 的第一项和 $y=z$ 的第二项，由 $\ell/(\ell-1)\le2$ 得
$$
           \mathbb E\sum_X \ell\big(e^{c x(Y^-)}+e^{c x(Y^+)}\big)
                                  =O(N).                          \tag{3}
$$
只在确有两半的节点求和。也可选使括号最小的 $z$。两张半图的端点均由相应外露单位作证。新增的内端 $z$ 按上述相邻两行使用，不同节点用的单位仍不重复。因此半图权重的指数和也由 710、(3) 支付。

<a id="cut"></a>

## 4　不需要再借另一端的行

从真屋面分别降到两张半图。每半至少有一条红侧全被对岸中间体封住。具体沿该红侧每单位正对单格，中间体上界取真高度，下界凸且不高于半图的侧弦。半图蓝端没有厚度。因此在 632 余域内，每次实际交段的开到访，除段端和下图以外只可能从另一条红侧进出。直线不能经同一面墙进出，故至少一端可按段端或图权平方支付。开层内部不交，段端只有常数重数，各半图只有两片。总实际交对权积和期望 $O(N)$。

用 694 第 2 节的父体切割。两半都仅含新行，真行平方和由 706 式 (4) 给出。原边项和原边乘新行图权由 (3) 及逐项平方和支付。最后把两半图一次降到 $V_X(d,t)$。由 629，遇到夹层者或遇半图，或有原边碰到 $Y^{\rm new}_X$。这些量的可求和指数矩已证，故用 635 的常面数局部切割。得定理。$\square$

关键是先让整批新增行形成独立的图，最后才接到原有部分。若直接在每个所选位置都用横跨旧行的完整图，就会多次调用同一个反端见证。

<a id="english"></a>

## English proof

Use the two trees of Note 711 within the groups of Note 673. Process the common bands by Note 717. At each upper nonroot let $[d,t)$ be the run of $\ell=t-d$ new rows. Reflect in the lower tree. For $\ell>0$ use the graph $V^{\rm new}_X=V_X(d,t)$ on just this run and put $Y^{\rm new}_X=[V^{\rm new}_X,U]$. These layers have a cutting at expected cost $O(N)$ with the required avoidance and conflict bounds. Moreover
$$
               \mathbb E\sum_X e^{c(x(Y^{\rm new}_X)+\omega(V^{\rm new}_X))}=O(N).
$$

Each new row is a maximal run within its group. At least one red side faces a deleted singleton because the adjacent parent median ends at $d$. The other side does so as well unless it is a group boundary. Read the two exterior positions, wall lines and incident supports along either end of the row. Use singletons of mass one on exposed sides and the tickets of Note 673 of mass $w/h_E$ per possible unit at a group boundary. There is at most one such boundary. Total expected mass is $O(N)$, interval depth is bounded by local incidence, and expected use of a specified reading given both samples is bounded by a constant times its product mass.

On the upper axis $y+1$ extend towards the unknown $d$. On the lower axis $y$ extend towards the unknown $t$. The nested tests of Note 712 and weighted count of Note 717 give
$$
 \mathbb E\sum_X\sum_{d\le y<t}
    \left(e^{c x(Y_X(d,y+1))}+e^{c x(Y_X(y,t))}\right)=O(N).
$$
Use the last row of the first term for the whole new layer. Both ends have opposing singleton witnesses on the exposed side, using the entire strip of Note 641. Each unit has bounded use, so Note 710 gives the graph estimate.

A single row is already at its true height. Otherwise choose one uniform internal line $z$. Use the first test for $y=z-1$ and the second for $y=z$. Since $\ell/(\ell-1)\le2$,
$$
       \mathbb E\sum_X \ell\big(e^{c x(Y_X(d,z))}+e^{c x(Y_X(z,t))}\big)=O(N).
$$
Minimizing the bracket works as well. The two half graphs also have summable exponential moments using exposed units next to their ends.

Lower the true roof on the two halves first. At least one red side of each half is blocked throughout by the opposing middle body. Its upper boundary takes true height on the opposing singletons and its convex floor is below the side chord. There is no thickness at the blue ends. In $\Omega_R$ a line cannot both enter and leave an open visit through the sole remaining red side. Pay by segment ends of Note 632 and squared bottom graph weights. Each layer has at most two pieces and all open layers are disjoint. The parent costs of Note 694 use the row squares of Note 706 and the length-weighted tests above. Finally lower the two graphs together to $V_X(d,t)$. By Note 629 a contacting triangle meets a half graph or has an original edge in $Y_X(d,t)$. Use Note 635 for this constant-facet operation. Throughout this construction the opposite maximizer of $X$ has not yet been used.
