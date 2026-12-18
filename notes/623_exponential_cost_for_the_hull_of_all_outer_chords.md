# 623　把整排两端的真实折线加入角列凸包，仍有指数矩

2026-12-18 · [English proof](#english) · [内点切口](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main) · [特殊片](621_extreme_fold_chords_survive_parallel_subdivision.md#main) · [读回子弦](622_reading_one_subchord_on_the_smaller_real_sample.md#main)

<a id="main"></a>

## 1　留下什么

对一般位置的 $n$ 张三角形，$m$ 个真三重交，取 $p=r/n$，$N=r^2+mp^3$，用 620 的 $\mathcal Q^*$。梯形格两端分别用 621 的外缘，带格按整排处理，没有需另取的外缘。记 $K_Q^+$ 为 $K_Q^*$ 再加上所有外缘两端的**本端真实高度点**后取凸包。对每只 $Q$ 列以下名单 $I_Q$，只列非真面标签，重复只计一次。

* 有原边进入 $Q^\circ$，或接触 $K_Q^*$。
* 其余只看进入 $Q^\circ$ 的三角形。依 [619 第 4 节](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#cap)，它们都是完整平面截面，分在上、下两方。上方以 $h$ 记其仿射高度，若在任一**闭上外缘**的投影上有一点 $h\le U_Q$，就列入。下方按翻转后的同一规则。

**定理 1。** 记 $g_Q=|I_Q\cap G|$。存在绝对常数 $c>0$ 使
$$
          \boxed{\displaystyle
          \mathbb E\sum_{Q\in\mathcal Q^*}
                    \exp(c(p|I_Q|+g_Q))=O(N).}                  \tag{1}
$$
全部满维 $K_Q^+$ 可以在期望 $O(N)$ 的规模内切成满足 $n/r$ 预算的四面体。未覆盖部分的正体积来自上下两端的四边形排，全部排数期望 $O(N)$。每排的外侧是连续的真实折面，沿一对相对边仿射，其余真折线全部从另一对边的一边直通另一边。内侧是四个真实角点给出的上凸壳，下端翻转解释。每个 $Q$ 中进入开格且未列入 $I_Q$ 的输入只进入其中一排的开部。

<a id="triple"></a>

## 2　沿一条真折线发生相交的项

只证上端。每条外缘 $f$ 沿两张真面的实际交线。令 $t_f$ 为与其闭段相交的纯标记数。则
$$
                          \mathbb E\sum_f e^{c_0 t_f}=O(N).     \tag{2}
$$
这是 [615 式 (3)](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#edge) 的同一有序表估计。给定定义对入真面，在其交段上按次序列其他真三角形的实际横穿，每个标签至多一次。按入 $R$ 位置分隔后，未选连续段的纯标记数有统一指数尾。开外缘不能穿过第三张真面，否则在其相对内点处有真面进入相应开格。真交线的同一位置只有常数次局部入射，按子段分摊指数减一，常数项按实际外缘数付。各对可能横穿总数 $3m$，定义对入样概率 $O(p^2)$，横穿入真面概率 $O(p)$。框不遇输入。即得 (2)。

上方第二类名单中，若 $h=U_Q$ 在 $f$ 上某处成立，那里确为真实三角形与 $f$ 的接触。因该三角形进入开格且无边进入，整个闭平面截面都落在三角形内。若 $h\le U_Q$ 在 $f$ 上有解而无等号，连续性给出在整条 $f$ 上严格小于。

<a id="sample"></a>

## 3　只读小子弦中点以下的第一个真截点

对上外缘 $f$，记 $j_f$ 为进入本开格、未遇 $K_Q^*$、分在上方且在整条闭 $f$ 上严格低于真上界的纯标记数。这些标签在开弦**每一点**的竖列都严格夹在 $K_Q^*$ 的上界与 $U_Q$ 之间，在那里都有真实截点。这里用的是 $h$ 在整个投影上高于原凸包上界，且平面截面完整。

固定 $A,S$，把 $B$ 独立减半为 $B'$。给定小样本，对 622 的小表中每条上子弦 $g$，从空间中点沿竖线向下，列出 $S$ 的实际截点，严格在出发点下方，遇第一个恢复后的真面即停止。常驻 $A$ 或已有 $B'$ 也使扫描停止。记停止前纯标记数为 $J_g$。每个未决定的标签以概率 $1/3$ 恢复，互相独立，且每标签只列一次。因此条件于小表，
$$
                  \Pr(J_g\ge k)\le (2/3)^k,\qquad
                  \mathbb E e^{c_1J_g}=O(1)                     \tag{3}
$$
对充分小的 $c_1>0$ 成立。可以取开子弦内避开意外等高的固定一般点代替中点。

反向先给出大样本。依 622，以至少 $2^{-b}$ 的条件概率读回某条小子弦，$b$ 为绝对常数。每次读回时 $j_f\le J_g$，因为用于读数的点投影在大格内部，从真上界到以上各截点以前无真面。同一小项的重数有界。于是
$$
 2^{-b}\mathbb E\!\left[\sum_f e^{c_1 j_f}\mid A,S\right]
       \le O(1)\mathbb E\!\left[\sum_g e^{c_1J_g}\mid A,S\right]
       = O(1+|L|^2+H+m_L).                                     \tag{4}
$$
(3) 只对小表项使用，未再条件于它最终被读到。若选大样本中点再在小表中要求找到它，622 不能提供这样的保证。

<a id="finish"></a>

## 4　转回全部标签和几何余部

每格每端只有常数条外缘。第一类名单的纯标记部分已有 620 的估计。第二类由 (2)、(4) 及其下端版本支付。用凸性取较小的指数常数，得 $\mathbb E\sum_Q e^{c_2g_Q}=O(N)$。在 $A,B$ 固定时，$I_Q$ 由闭格几何、该端的边界标记和原输入决定。带格和梯形可由投影辨认，带格两条正边都是直接墙而梯形至少有一条 $x=$ 常数边。由 620 对纯标记减半的整格保留和 [619 式 (3)](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer)，得 (1)。

未列标签若在上方，在所有原角列上和新增的上外缘端点上均严格偏高；新增的下端点也在它以下。因此它不会进入扩大凸包。下方同理。各凸包由常数点生成，开内部不交，按 619 的超平面切割每只付 $O(1+(p|I_Q|)^3)$ 即够。

用 [621 引理 3](621_extreme_fold_chords_survive_parallel_subdivision.md#hull)。上方未列标签进入本格的投影是非空开凸集 $\{h<U_Q\}\cap(\pi Q)^\circ$。它不遇上外缘，在各特殊片上也为空，因逐顶点作仿射比较即可。故只落入一排。下方翻转。各排数和每排两层的描述同由 621 得到。$\square$

这里还没有将相邻格的排端同步，也没有逐排支付其中的全部真折线。

<a id="english"></a>

## English proof

Use the generic construction of 620 with $p=r/n$ and $N=r^2+mp^3$. Take outer chords separately for the two roofs of each trapezoid as in 621, treating a band as a single chain with no additional chords to select. Enlarge $K_Q^*$ to $K_Q^+$ by including the actual upper endpoints of upper outer chords and the actual lower endpoints of lower outer chords.

List in $I_Q$ the nonreal labels with an edge entering the open cell or a triangle meeting $K_Q^*$. Of the other triangles entering the open cell, each gives a complete section lying strictly above or strictly below the original hull by 619. List an upper one if its affine height $h$ satisfies $h\le U_Q$ somewhere on a closed upper outer chord. Use the reversed rule below. Write $g_Q=|I_Q\cap G|$.

**Theorem.** For an absolute $c>0$,
$$
                 \mathbb E\sum_Q e^{c(p|I_Q|+g_Q)}=O(N).
$$
All full-dimensional enlarged hulls admit tetrahedral cuttings at the requested budget with expected total size $O(N)$. The remaining positive volumes are quadrilateral chains as in 621, in expected number $O(N)$. For each cell, every unlisted triangle entering its interior enters the interior of just one such chain.

**Proof.** Consider the upper side. For each outer chord $f$ let $t_f$ count ghost triangles meeting the closed spatial chord. We have
$$
                       \mathbb E\sum_f e^{c_0t_f}=O(N).
$$
Indeed use the ordered crossings on the true pair segment as in 615, equation (3). Each third label occurs at most once. The intervening runs between real crossings have a uniform exponential moment for the ghost count. An open chord cannot cross a third true face, which would enter the open cell. The local use of a position on a true line is bounded. Distribute the exponential minus one among subintervals and pay the constant term by the actual number of outer chords. The defining pair is real with probability $O(p^2)$, and there are $3m$ possible third crossings counted over all pairs, each real with probability $O(p)$. The frame meets no inputs.

If a listed upper section of the second type has equality on $f$, the intersection there is real since the entire closed plane section belongs to the triangle. Otherwise an inequality somewhere implies strict inequality throughout $f$. Let $j_f$ count the latter ghosts for that chord. At every interior point of the chord their actual heights lie strictly between the original hull top and the true roof.

Fix $A,S$ and thin $B$ by half. Given the small sample, start at each upper item $g$ in the list of 622, and scan straight down from its spatial midpoint. Count the ghost crossings $J_g$ strictly below the starting point until the first real face after restoration. Old real faces already stop the scan. Each undecided label appears at most once and is restored independently with probability $1/3$. Thus $\Pr(J_g\ge k)\le(2/3)^k$ conditionally on the small sample, and $\mathbb E e^{c_1J_g}=O(1)$ for small $c_1>0$. A fixed generic interior point avoids accidental ties.

In the reverse conditioning, 622 gives probability at least $2^{-b}$ to recover a complete small subchord of $f$. At any such recovery $j_f\le J_g$, as the small reading point projects into the large cell and its inward interval is free of real faces until all these crossings. Multiplicity is bounded. Hence
$$
  2^{-b}\mathbb E[\sum_f e^{c_1j_f}\mid A,S]
       \le O(1)\mathbb E[\sum_g e^{c_1J_g}\mid A,S]
       =O(1+|L|^2+H+m_L).
$$
The scan estimate has not been conditioned on the later use of the item.

There are boundedly many outer chords per cell. Combining both orientations with the original ghost estimate of 620 gives the exponential sum for $g_Q$. For fixed $A,B$ the list is determined by the geometry, marks and input. A band has two positive direct sides, whereas a trapezoid has a constant-$x$ side. The marks are read from the fixed true supports. Use whole-cell retention from 620 and the transfer in 619, equation (3), to finish the moment bound.

An unlisted upper section lies above every new upper generator and above the true lower generators. Thus it misses the enlarged hull. The reverse holds below. Bounded-size hulls with disjoint interiors can be cut for $O(1+(p|I_Q|)^3)$ each by the hyperplane step of 619. By Lemma 3 of 621 the remaining volumes are between the true roof and the hull of the four true corner heights of each chain. The nonempty open convex projection where an unlisted upper section satisfies $h<U_Q$ misses every outer chord and every special face by affine comparison at its vertices. It therefore lies in one chain. Reverse the lower roof. $\square$

These estimates do not yet synchronize chain ends across neighboring cells or pay separately for every true fold in a chain.
