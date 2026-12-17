# 478　一般近极值表的二次约束恢复，只需亚幂个真实点

2026-12-18 · [English proof](#english) · [局部二次约束](477_recovering_actual_chords_from_pins_and_quadratic_inequalities.md#main) · [行列抽样](474_disjoint_balanced_quadruples_with_a_short_local_width_list.md#lists) · [有界深度的恢复](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　真实输入的个数与辅助变量的个数分开计算

采用 [405 第 2 节](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 中 $3/2$ 指数没有固定改进时的近极值表，同时保留 [370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) 的行内横距条件。具体地，用 475 的假设，$0\le x\le1$，各行割线斜率距 $s_i$ 至多 $10H_i$，按 $H_i>0$ 非递减排列。共用标号的异行方向差大于 $F\max(H_i,H_j)$，$F$ 超过 $m$ 的任意固定次幂。采用 [403 式 (1)](403_one_recovered_point_per_label_preserving_many_error_scales.md#main) 的带内重数界和该篇的带宽条件。

**定理 1。** 可以用 $m^{2-o(1)}$ 套输入恢复 419 的同一批长行和三点误差。不同套所取原标号两两不交。每套都具有以下性质。

* 实输入只有 $m^{o(1)}$ 个原标号的真实点坐标。另有 $m^{1+o(1)}$ 位离散数据，指定至多 $m^{o(1)}$ 份独立的 477 型二次优化问题，变量及约束总数各至多 $m^{1+o(1)}$，整数系数各用 $O(\log m)$ 位。另给每个查询 $O(\log m)$ 位的端点地址。全体查询的地址不计入前述离散数据长度。
* 每个问题取任意一个最优解。每个保留标号在每套中只用一次两线求交读出一个点。在 $m^{3+o(1)}$ 行上各保留 $m^{1-o(1)}$ 个标号。每行除 $o(1)$ 比例的三点组外，横序不变，竖直内插误差绝对值 $e>0$ 与恢复误差绝对值 $\hat e$ 满足
$$
                    |\hat e/e-1|\le 2^{-a_*},\qquad
                         a_*=m^{1-o(1)} .                          \tag{1}
$$
  仍有 $m^{1-o(1)}$ 个以上依次相隔至少两倍的误差区间，每行归属一个区间，合格三点的两种误差都在其中。行、标号、合格性、区间和地址可在求解前选好。同一三点组中各标号可以各选一套。
* 有 403 的公共窗口条件时，可继续得到该篇的固定窗口匹配。

此处没有 [460](460_subpower_seed_exponents_from_auxiliary_incidence_models.md#main) 的短整数辅助表示假设。代价是用带辅助变量的二次优化来代替有界深度的连线和求交。后者在 [419](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main) 无条件只需 $m^{1/3+\sigma}$ 个种子，仍有独立用途。

<a id="time"></a>

## 2　一行的误差最多放宽到哪一个截止时间

取 $L=\lceil\log_2(2J)\rceil$。选 $t=m^{1-o(1)}$ 使 $Nt=o(I)$，$h=\lfloor t/((B+1)L^3)\rfloor$，$g=\lfloor h/16\rfloor$。取整数 $K=m^{o(1)}$ 充分大使
$$
                         J L/(K m g^2)=o(1).
$$
按行号分成 $K$ 个尽量等长的连续段，作为 476 的颜色。一段内某标号若出现至少 $g$ 次，称它在本段过重。[397 式 (3)](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) 给出所有段中过重出现总数
$$
                 O(J+J^2 L/(K g^2))=o(I).                         \tag{2}
$$
使用 476–477，分别在每个块和宽度中按颜色建表，每表的 $H$ 取该颜色的最大高度。完成删组后用 474 第 4 节指定弦及标记。在标号的**原出现序列**中，把位置 $r$ 的高度记为 $Y_r$。

只对标记的出现按行号用 473，取足以包括全部先前方向的半径。第一批 $t$ 次及该定理例外总共 $o(I)$ 次。再放弃原位置 $r\le 2g$ 以及第 $r-2g$ 个原出现恰在其颜色过重的目标，代价由 (2) 仍为 $o(I)$。对余下目标的两个 $h$ 元组，各去掉最后 $4g$ 个原位置内的行，仍各有至少 $h-4g$ 条。每条留下的参考行所在颜色的最大高度都至多 $Y_{r-2g}$。确实，第 $r-2g$ 个出现所在段内该标号不足 $g$ 次，所取参考行必在更早段。这一步按倒数位置核对，不能只查目标自己的颜色。

<a id="read"></a>

## 3　各套输入共用同一份地址选择规则

对全部清单用 474 定理 1。每套只需 $m^{o(1)}$ 个块，每块只用 $m^{o(1)}$ 份表。分隔位置和固定点均来自本块，每套的输入量由 477 相加即得。每个目标在一套内的两份清单各选一条有指定弦的参考行。因为清单内的标号已标记，该弦可以远离目标标号所在的块。

每个标号按原出现顺序每 $g$ 次分一批，尾批可短。每套中将批内各保留目标所选参考行合并，取原方向差最大的一对，地址固定在此。对批中任一保留目标 $i$，这对方向差记为 $D$，两方向到 $s_i$ 的距离均至多 $(4096+1)D$，由目标自己的参考对和三角不等式得到。两条弦所在表的高度均不超过 $Y_{r-g}$，因为批内位置相差不到 $g$。

按 477 读取两条弦并求交。即使某弦来自颜色内很早的行，其斜率误差也只保证到颜色的最大高度。这里有
$$
        D\ge F H_i/4097,\qquad
          m^{o(1)} Y_{r-g}\le m^{o(1)} H_i=o(D).
$$
故两条读出直线的斜率之差至少 $D/2$。由它们在 $x_u$ 处的高度误差和上述角度界，交点相对真实点的误差满足
$$
      |\delta y-s_i\delta x|\le m^{o(1)}Y_{r-g},\qquad
      |\delta x|\le m^{o(1)}Y_{r-g}/(F H_i).                       \tag{3}
$$
这些界对任何最优解一致，选最大方向差时用的原斜率没有进入读出算式。

<a id="finish"></a>

## 4　统一到一个标号一个点

按 [397](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) 去掉总度大于 $\lceil\sqrt{J/m}\,L^2\rceil$ 的标号，损失 $o(I)$。每标号剩余批数至多 $m^{o(1)}$。(3) 给出 [419 式 (3)](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#sets) 所需的同批共同估计，且 $g=m^{1-o(1)}$。为取偶数可在开始时将 $g$ 向下取偶。

具体地，在原出现序列上，向前 $\ell=\log^{O(1)}m$ 次仍未减半的位置由 403 的重数条件只占 $o(I)$，其中 $\ell$ 取 419 第 3 节的参数。按这 $\ell$ 次的行号差分档、分块后，除 $o(I)$ 次出现外，当前误差下标高度 $h_b$ 满足
$$
             Y_{r-g}\le 2^{-g/(4\ell)} h_b .
$$
这里直接用 [419 第 3 节](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#window) 的跳过失败位置论证。代入 (3)，按 419 第 4 节只选一次批号。所有套都按同一批号取点。横序及竖直误差比较只用 (3)，在合格三点上给出 (1)，例如可取 $a_*=\lfloor g/(8\ell)\rfloor$。窗口抽样同该篇。$\square$

**尚缺的推论。** 对辅助变量逐个消元可能极大地增加次数。因此本篇不能代入 [404](404_additive_structure_of_logs_of_bounded_rational_expressions.md#main) 的固定次数子集和估计。即便每份优化只有二次约束，也还没有排除 $m^{1-o(1)}$ 个误差尺度。

<a id="english"></a>

## English proof

**Theorem.** Use the near-extremal tables of [405 §2](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale), retaining the rowwise abscissa condition of 370. Equivalently, impose the hypotheses of 475, $0\le x\le1$, heights ordered increasingly, secant slopes within $10H_i$ of $s_i$, direction gaps exceeding $F\max(H_i,H_j)$ on shared labels for superpolynomial $F$, and the strip and multiplicity assumptions of [403](403_one_recovered_point_per_label_preserving_many_error_scales.md#main).

One can recover the long rows and errors of [419](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main) with $m^{2-o(1)}$ sets of inputs disjoint in original labels. Each set uses just $m^{o(1)}$ original points, $m^{1+o(1)}$ bits specifying $m^{o(1)}$ independent quadratically constrained problems of type 477 with a total of $m^{1+o(1)}$ variables and constraints, and a separate $O(\log m)$ address per queried point. Query addresses are outside the preceding bit count. Any optima can be used. Read one point per retained label per set by intersecting two chords. There are $m^{3+o(1)}$ rows of $m^{1-o(1)}$ retained labels. Outside a vanishing fraction of triples per row, horizontal order is unchanged and the absolute interpolation errors satisfy (1). The true and recovered errors lie in the same assigned intervals, one per row, with at least $m^{1-o(1)}$ intervals separated by factors of two. All choices preceding optimization are shared as applicable, and the sets of inputs can be mixed label by label. The window conclusion of 403 also holds under its additional hypothesis.

**Proof.** Set $L=\lceil\log_2(2J)\rceil$, choose $t=m^{1-o(1)}$ with $Nt=o(I)$, take $h=\lfloor t/((B+1)L^3)\rfloor$ and round $h/16$ down to an even $g$. Color consecutive rows by $K=m^{o(1)}$ nearly equal time intervals with $JL/(Kmg^2)=o(1)$. By [397, (3)](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main), occurrences at labels of degree at least $g$ in their color cost (2) in total. Apply 476 and 477 with $H$ the maximum height of the color. Then prescribe chords and mark incidences by 474. Write $Y_r$ for the height at the original position $r$ of a label.

Apply 473 in time order on the marked incidences. Its exceptions and the first $t$ per label cost $o(I)$. Drop targets at $r\le2g$ and those for which the original occurrence at $r-2g$ has degree at least $g$ in its own color. This costs $o(I)$ by (2). Remove from both lists the preceding $4g$ original positions. At least $h-4g$ choices remain per list. The color of each ends before the color containing position $r-2g$, so its maximum height is at most $Y_{r-2g}$.

Apply 474 to these lists. Each collection uses $m^{o(1)}$ blocks and as many tables. Its real inputs are local to the blocks, including the separator labels. For every target and collection use one row with a prescribed chord from each list. Group original occurrences of a label in batches of $g$. In each collection choose from all references selected for retained targets of a batch the two with maximum original slope gap $D$. For every such target $i$ both original directions are within $4097D$ of $s_i$ by its own pair and (2) of 473. Both table heights are at most $Y_{r-g}$ because positions in a batch differ by less than $g$. We have $D\ge F H_i/4097$, whereas slope errors in 477 are at most $m^{o(1)}Y_{r-g}=o(D)$. Intersecting the readout lines, whose slope gap is at least $D/2$, gives (3) by their errors at $x_u$ and the relative angle bound. This argument uses the full color tolerance.

Discard labels of total degree above $\lceil\sqrt{J/m}\,L^2\rceil$ at cost $o(I)$ by 397. The batch count per label is now $m^{o(1)}$. Apply [419 §§3–4](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#window) to (3). For its polylogarithmic comparison lag $\ell$, failures of halving occupy $o(I)$ positions by 403. Skipping failures after binning the lag in row order gives $Y_{r-g}\le 2^{-g/(4\ell)}h_b$ outside $o(I)$ occurrences. Choose the same batch index across collections, using the comparison in 419 to obtain (1) with $a_*=\lfloor g/(8\ell)\rfloor$. All estimates hold uniformly over the optima. This also permits mixing collections on a triple and the window sampling of 403. $\square$

The short integer representation of 460 is unnecessary here. The price is the auxiliary variables. Eliminating them can raise degrees, so [404](404_additive_structure_of_logs_of_bounded_rational_expressions.md#main) does not yet apply to this recovery.
