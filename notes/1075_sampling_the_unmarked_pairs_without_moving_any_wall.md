# 1075　不动任何墙，给未标记交段作一次独立观察

2026-12-23 UTC · [抽样](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md#main) · [近点](879_localizing_filled_direct_walls_after_two_colour_sampling.md#main) · [切片可达](884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md#main) · [实际交段](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md#route) · [原边墙](1059_zero_detour_for_every_surviving_red_contact.md#main) · [整批费用](1073_pricing_whole_batches_by_expected_registration_counts.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一条交线的全部横穿

仍取三维一般位置、$p=r/n$、$N=r^2+mp^3$。在 1053 中取 $q=1/2$，按 1066 选线。初始真集、最终真集、标记集分别为 $A\subseteq R\subseteq L$。给每个非真标签 $i\notin R$ 权 $\mu_i=p+{\bf1}_{i\in L}$。与 879 相同，写 $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$。

在实际开交段 $T_i\cap T_j$ 上，数与 940 第 3 节相同的红接触穿过。可扩大到全部满足下列条件的点。某条 $L$ 原边 $e$ 的竖平面 $P_e$ 与该段交于普通横穿 $x$，$x$ 在与 $e$ 具有开接触的初始凸通道闭包内。忽略两张定义面以外的先后次序。按观察边 $e$ 去重，记数为 $d_{ij}$。两张定义面均不能是边主，因为边主在 $P_e$ 上只给出该边。实际读表的局部入射只有常数重数。

**定理 1。** 对每个实数 $t\ge1$，
$$
 \boxed{\displaystyle
 \mathbb E\sum_{\{i,j\}\subseteq [n]\setminus R}
       \mu_i\mu_j\min(d_{ij},t)
                  \le C r^2\mathcal A(2+t).}                         \tag{1}
$$
特别地，对 $0<\delta<1$，
$$
 \mathbb E\sum_{\{i,j\}\subseteq [n]\setminus R}
     \mu_i\mu_j(1+d_{ij})^\delta=O_\delta(r^2).                      \tag{2}
$$
这里允许同一对有任意多个与真面的交点。(2) 里只给整对取一次幂。

<a id="inspection"></a>

## 2　观察与重新施工分开

**证明。** 在 $[n]\setminus L$ 上独立以概率 $p$ 取 $W$。记 $H=L\cup W$，$u=|H|$。不重作任何几何选择。固定原资料后，每对同时受观察的概率至少 $\mu_i\mu_j/4$。实际上每个标签的观察概率是 $1$ 或 $p$，且相互独立。因此对依赖原资料的任意非负价，可以先作无权观察再将期望乘四。

只给定 $H$ 后，$A$ 在 $H$ 中为独立样本，条件概率
$$
                  \theta=\frac{p}{1-(1-p)^4}\ge\tfrac14 .
$$
用 $H$ 的所有边建 879 的深度 $k$ 树。令 $E_k$ 为以 $H$ 的边观察、定义对取自 $H$ 的全部 884 零绕行非近横穿数。此时 884 的两个集合参数都用 $H$，不能再条件于原图册。每个被观察到的 $x$ 确实零绕行可达。沿闭通道向边上的一般点走，除出发点外避开两定义直线及全部其他初始截段，终点还可避开新增观察标签。于是
$$
       \mathbb E(E_k\mid H)\le C u^2\mathcal A(c^k).                \tag{3}
$$
有任一近点的不同标号对至多 $\sum_C\binom{s_C}2\le 2^{-k}u^2$，因为两标签都在同一叶室有实际原边。故已观察各对的截断和至多 $E_k+t2^{-k}u^2$。取 $k=\lceil\log_2(2+t)\rceil$，用 516 的固定幂比较和 $\mathbb E u^2=O(r^2)$，得 (1)。在 $t=2^h$ 上求和，用 $\sum_{h\ge0}2^{-(1-\delta)h}\mathcal A(2+2^h)<\infty$ 以及 $\mathbb E(\sum\mu_i)^2=O(r^2)$ 得 (2)。$\square$

<a id="stops"></a>

## 3　原边停止不再使用按档登记

对 942 的第 5 类，在两张实际片之一的原端停止时，把 $\chi$ 的这一端延至整条实际交段的同一端，两者相同。给定原几何，在该端读到第 $j$ 个位置时，开始横穿的优先数必须位于此前连同自身的前常数名。按 940 式 (6) 的逐端证明，条件期望重数至多 $C/j$。原交段只有两个原端。于是原边停止的总期望权积为
$$
       O\left(\mathbb E\sum_{\{i,j\}\subseteq [n]\setminus R}
           \mu_i\mu_j[1+\log(1+d_{ij})]\right)=O(r^2).             \tag{4}
$$
这一步允许 1073 所用的首末两端。若接下来改为在第三张真面停止，就不能把每个真面交点当成原端再用 (2)。该情形需要判定第三张面是否也在叶室活跃。

<a id="english"></a>

## English proof

Use the sampling and walls of Notes 1053 and 1066. For a pair of nonreal labels count its ordinary interior crossings with original vertical edge planes in the closures of initial channels having open contact with the generating edge. Count once per observer, before subdividing at real triangles. The whole-pair count $d_{ij}$ satisfies (1) and (2).

Observe each unmarked label independently at rate $p$, keeping all marked labels. This does not change any geometry. Conditional on the old data, observing both labels costs at most a factor four compared with their weight product. Conditional only on the enlarged list $H$, initial membership is independent at rate $p/[1-(1-p)^4]\ge1/4$. Every observed crossing is reachable with zero detours by joining it to a generic point of the generating edge in the convex channel. Apply Note 884 with both list parameters equal to $H$. Its bound (3) counts every possible non-near crossing. Any pair with a near crossing is active together in some leaf, so at most $2^{-k}|H|^2$ distinct pairs require the cap $t$. Choose $k=\lceil\log_2(2+t)\rceil$ and average. Dyadic summation gives every moment of order strictly less than one.

A physical stop of Note 942 is at one of the two original ends. The rank estimate in Note 940 costs at most $C/j$ at position $j$ from that end. The resulting logarithm per whole pair is summable by (2). This proves (4) without using width registrations. There need not be only two ends created by third triangles.
