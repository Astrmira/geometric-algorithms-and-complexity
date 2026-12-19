# 713　裁过的批次只须为第一批留一面开放侧墙

2026-12-19 · [English proof](#english) · [父体切割](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) · [开余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#pairs) · [原费用](694_one_nested_list_for_each_new_row_of_a_moving_base.md#cost) · [旧封侧](695_one_blocked_side_suffices_and_only_the_group_roots_can_repeat.md#closed) · [分界](711_clipping_two_independent_sweeps_at_a_shared_fold.md#order) · [分批](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md#batches)

<a id="main"></a>

## 1　留下的全部费用

在每条有共同严格内部折线的完整路径上作 711、712，分界与两根的第一批按下节选取。两树都计。列出一组**未经裁剪的**四角图 $\mathcal V$，按节点计重。

* 每个非根节点 $X$ 的 $V_X(s_X,d)$。
* 每批 $[v,w)$ 的 $V_X(s_X,w)$。

零批次节点的第一张图就是终图。其他节点的终图由最后一批给出。$N=r^2+mp^3$，权重用 710。

**定理 1。** 上述路径余层连同中间部分的切割，开内部不交、避开 $L$，各遇原输入至多 $n/r$ 张，期望规模至多
$$
             \boxed{\displaystyle
                O\left(N+\mathbb E\sum_{V\in\mathcal V}
                                                \omega(V)^3\right).}       \tag{1}
$$
这里不需要 $f$ 附近的竖直截面有任何冲突矩。

<a id="small"></a>

## 2　分界、常面数操作与实际原边

为使首批在完整比较中只多借同阶数量的真行，取
$$
          f=\left\lfloor\frac{\max a_i+\min b_i}{2}\right\rfloor.
$$
共同区间至少两行，故上下两半的根高之比至多二。若根 $\ell_X\ge4$，设 $j=\lfloor\log_2\ell_X\rfloor$。对 712 的首批只从最大一张表中取 $2^{j-1}\le t_X-w\le 3\cdot2^{j-2}$ 的位置。选择数至少是原表一半，712 式 (2) 的常数至多放大两倍。若根 $\ell_X<4$，直接用 712。这样首批长度至少为 $\ell_X/4$。下树反向实施。

各节点的 $x_X(t_X)$ 已由 712 式 (1) 支付。再给每个最终整块 $i$ 记 $x_i^*$，用该整块全宽的 $Y_{\{i\}}(a_i,b_i)$。有
$$
                  \mathbb E\sum_i e^{c x_i^*}=O(N).
$$
确实按 635 第 3 节在整块一条蓝外线的轴上读两条极端原列，再按 636 第 2 节唯一延续真实上沿，即可用 634 的无标记名单检验。每原列只归属一块。整块图本身和最后归还原列的拆分都用 635。

对节点 $X$ 的红拆，令 $i$ 为中位块。把至多两次拆分连同拆出的图一起计。所有取出体都在各孩子终态的 $Y$ 或整块 $i$ 的 $Y$ 内。因为缩窄宽度只使四角图降低，再向行的两头延长也只使它降低。由 629 的旧图追溯，接触者若不遇节点终图，必有原边遇到上述某一闭层。途中即使经过一次临时合在一起的子段，该子段图也不低于最终各项在公共投影内的图。因此可以用
$$
                  \omega(V_X(s_X,t_X))+x_i^*
                              +\sum_{D\ {\rm 孩子}} x_D(t_D)       \tag{2}
$$
支付。只用母层的 $x_X(t_X)$ 在这里不够，因为红拆取得的部分可能已低于母图。

对孩子第 1 步改端的夹层，若实际接触不在上、下图上，沿该平面向两图共用的远端 $d$ 走。两图在该端都取真高度，必遇到其中一图或自己的原边。全程在孩子的 $Y_D(s_D,t_D)$ 内，上图已在父节点红拆中计入，下图在 $\mathcal V$ 中。最后止块改端同理，用 $x_i^*$。这给所有常面数操作的立方和以 (1) 右端的界，继承和分支数有绝对上限。使用 635 第 4 节的局部切割。

<a id="pairs"></a>

## 3　沿另一半的比较图回到共同端

记一批 $[v,w)$ 裁后的开层为 $Z^\circ$，用开投影和严格高度，先不按下图仿射片分开。简写 $s=s_X$，$V_w=V_X(s,w)$，非首批时 $V_v=V_X(s,v)$。以下“首批”专指**本树根的第一批**，所以其余情形均有 $v>f$。如 638，所有 $Z^\circ$ 属于 632 的 $\Omega_R$，开部两两不交。真实交段在一个这样的开层中至多给两次开到访，下图是至多两个仿射式的最小值。

取一对非真面在 $\Omega_R$ 中的一条实际交段。检查一次开到访的端点。

* 若在段端，按段端支付。若在 $V_w$ 或 $V_v$ 上，按该图权的平方支付。真屋面不在 $\Omega_R$。
* 红外侧的 $[v,w]$ 部分对面为已删单格。邻格中间体上界在此取真高度，下界在 $s,w$ 两头不高于真高度，故低于或等于 $V_w$ 的侧弦。因此这里没有余域内的端点。
* 对非首批，在红外侧 $[f,v]$ 或竖直分界 $f$ 上，若点在 $V_w$ 与 $V_v$ 之间，对每张标签分别在其平面上向 $s$ 走。在投影的完整矩形 $[s,v]$ 内，$V_w\le V_v$，二者在 $s$ 同取真高度。走到首次遇图或遇原边为止，全程在 $Y_X(s,w)$ 内。即使走过 $f$，这份完整名单仍适用。故按
$$
                   \big(x_X(w)+\omega(V_v)+\omega(V_w)\big)^2
$$
支付该批这类交对。每对每批只需常数次。
* 首批缺 $V_v$，只留下分界 $f$ 一面可能未付。一条直线不能从同一平面进出开半空间。若在此平面内，则没有开到访。因此这批也总有一头可付。

以 $I_Z$ 计开层中实际相交对权积和。每个段端最多接两次开到访。由 632、712，
$$
             \mathbb E\sum_Z I_Z
                 =O\left(N+\mathbb E\sum_{V\in\mathcal V}\omega(V)^2\right).
                                                                    \tag{3}
$$
两只凸父体分别计同一对至多再乘二。

<a id="parent"></a>

## 4　父体截面和顶点数

记 $B_Z$ 为 $V_v$ 权与本批新行真图权之和。首批无 $V_v$，另把该根 $[s,f)$ 的真行图权加入。它们在根的整段宽度均存在，因使用整条路径，仍是完整极大行。各行总重数有常数界，平方和期望由 630 给出 $O(N)$。

每只父体的开部实际标签权至多 $x_X(w)+B_Z$。在**未裁**的完整比较中，向下图原仿射片的适当角点走，该角在旧图上，至迟到角会遇旧图或原边，见 694。非首批旧图为 $V_v$ 拼接全宽新行，首批为 $[s,w)$ 的真屋面。因而沿途越过 $f$ 也能计费。

截面顶点数的权和为 $O(x_X(w)+B_Z)$，因为除本批新行外只有常数个面，包括裁剪新加的面。用 631 的副本、592 式 (3) 及 694 第 2 节。令 $x=x_X(w)$，$l=w-v$，除全局项、截面、父体顶点和 (3) 外，每批费用至多
$$
                         O\big(x(1+l+B_Z)+x^2+x^3\big).
$$
首批额外使用的另一半真行数至多 $8l$，因此 $B_Z$ 至多含 $O(1+l)$ 项。对 $x B_Z$ 逐项用平方和，$(1+l)x^2$ 用 712 式 (2)，其余各项用同式及 630。结合 (2)、(3) 得到 (1)。$\square$

<a id="english"></a>

## English proof

Use Notes 711 and 712 on whole paths with a common strictly internal fold. In both trees keep the following multiset $\mathcal V$ of full graphs before clipping. At each nonroot include $V_X(s_X,d)$, and for every batch $[v,w)$ include $V_X(s_X,w)$. This includes the terminal graph even at a node with no new rows. The expected cost of cutting these residual layers and the middle parts, avoiding $L$ in every open interior with at most $1/p$ input conflicts, is
$$
                     O\left(N+\mathbb E\sum_{V\in\mathcal V}\omega(V)^3\right).
$$

Use $f=\lfloor(\max a_i+\min b_i)/2\rfloor$. The two root heights differ by a factor at most two. When the root height $\ell$ is at least four, put $j=\lfloor\log_2\ell\rfloor$ and restrict the first choice in Note 712 to $2^{j-1}\le t-w\le 3\cdot2^{j-2}$, reflecting in the other tree. This retains at least half the choices, doubling the bound at most. For smaller heights leave the rule unchanged. Each first batch has length at least a quarter of its root height.

The terminal $x_X(t_X)$ are covered by Note 712. The corresponding edge costs $x_i^*$ of the full final blocks have summable exponential moments as well. Use both extreme columns on one blue axis as in Note 635, continue the roof uniquely as in Note 636, and apply Note 634 to the mark-free lists. Each column belongs to a single block. Note 635 also pays for the block graphs and restoration of original columns.

For the at most two red splits at $X$, with median $i$, all contacts including the output graphs are paid by
$$
           \omega(V_X(s_X,t_X))+x_i^*+\sum_{D\text{ child of }X}x_D(t_D).
$$
Indeed every lowering lies in the union of the children's terminal layers and the full block layer. Narrowing and then extending the rows can only lower the hull. Trace back by Note 629 until reaching the old graph or an edge in that union. The mother's layer alone could omit such an edge. For the compact change of the opposite end at a child, follow a contacting plane towards the common end $d$. It must meet a bounding graph or an edge in the child's terminal layer. Use the same argument at the final block. This bounds the cubic cost of the constant-facet operations by bounded multiplicity and Note 635.

For a clipped open batch $Z^\circ$ use the strict height range on the open footprint, before splitting by the lower graph. Put $s=s_X$, $V_w=V_X(s,w)$, and $V_v=V_X(s,v)$ unless this is the first batch of the root. The open batches are disjoint in $\Omega_R$. Each is a union of at most two open convex regions, since the lower graph is a minimum of at most two affine functions. Look at the ends of an open visit by an actual pair segment of Note 632. Charge segment ends directly, and graph contacts to squared graph weights. True roofs are excluded. On each exterior red side over $[v,w]$ the opposing singletons give the true roof as the opposite middle body's upper boundary, and its convex floor lies below the side chord. No visit ends there in $\Omega_R$.

In every batch except the first at the root, a point on a red side over $[f,v]$ or on the dividing plane between the graphs can be followed separately on each plane towards $s$ in the full footprint of $[s,v]$. There $V_w\le V_v$ with equality at $s$. The continuation until the first graph or original edge stays in $Y_X(s,w)$, even on the other side of $f$. Charge these pairs to $(x_X(w)+\omega(V_v)+\omega(V_w))^2$. In the first root batch only the dividing plane is unpaid. A line cannot enter and leave an open half-space through that plane. Thus each visit has a paid end. Each segment end serves at most two visits. By Notes 632 and 712 the expected sum of actual pair weights over the batches is $O(N+\mathbb E\sum_{\mathcal V}\omega(V)^2)$. Splitting the parent costs at most a factor two for these counts.

Let $B_Z$ include the incoming graph weight where present and the true new row weights. In the first root batch also use the rows of $[s,f)$, at most eight times the batch length $l=w-v$. They are whole maximal rows and add bounded multiplicity. In the full comparison follow a contacting plane towards a suitable original corner of the lower affine piece as in Note 694. There must be an old graph contact or an edge encounter, possibly beyond the dividing plane. The old graph is the incoming graph with the new roof, or the whole true roof on $[s,w)$ in the first root batch. Thus the total weight entering each parent and the weighted section vertex count are $O(x+B_Z)$ with $x=x_X(w)$, since only the true new rows supply a variable number of facets.

Apply the copies of Note 631, equation (3) of Note 592 and the accounting of Note 694. Beyond the global terms, sections, parent vertices and pairs, one needs $O(x(1+l+B_Z)+x^2+x^3)$ per batch. Apply the square bound termwise in $xB_Z$, using $O(1+l)$ summands and Notes 712 and 630. This proves the claimed reduction.
