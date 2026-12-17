# 479　同时把真实输入和二次优化的总规模压到行长以下

2026-12-18 · [English proof](#english) · [二次约束恢复](478_subpower_many_real_inputs_for_unconditional_quadratic_recovery.md#main) · [重叠抽样](457_sampling_overlapping_tables_by_a_cubic_moment.md#weighted) · [对偶分组](454_dual_cells_for_rows_with_disjoint_secant_intervals.md#main)

<a id="main"></a>

## 1　交换关系

采用 478 的全部条件。固定 $0<b<1$，$\xi>0$。

**定理 1。** 在 478 定理 1 的精度、份数、共用标号与三点组结论下，每套所需的规模可以改为
$$
 \begin{array}{ll}
   \text{输入的真实点数}                      & \le m^{2(1-b)/3+\xi},\\
   \text{每个局部优化问题的变量及约束个数}     & \le m^{b+o(1)},\\
   \text{全部局部问题的变量、约束和说明位数}   & \le m^{(2+b)/3+\xi}.
 \end{array}                                                       \tag{1}
$$
读出允许有界深度的连线、求交，深度只依赖 $b,\xi$。每一查询另用 $O_{b,\xi}(\log m)$ 位地址。每次连线、求交都直接作用于局部最优解或先前读出结果。构造和选择地址时可查看原表。

例如 $b=2/3$ 时，真实点和总规模的指数分别为 $2/9+\xi$、$8/9+\xi$。任给 $\sigma>0$，可以把真实点数压到 $m^\sigma$ 内，同时把总规模压到 $m^{1-\delta}$，其中 $\delta=\delta(\sigma)>0$。

<a id="radius"></a>

## 2　局部解还能保留本表的长度单位

在 477 中考虑生成森林的一棵树。它至少有一个固定标号。否则在整个连通分量上赋 $(X,Y)=(0,1)$、在其他分量赋零，所有被检查的残差均为零，固定标号处也为零，违反 476 的逐项估计。于是沿森林路径，[477 式 (2)](477_recovering_actual_chords_from_pins_and_quadratic_inequalities.md#program) 还能给出 $|X_u|\le m^{-2}d$。

在余组内用分居两侧的两个最优解点读出一条弦 $g$，对本组任一原标号 $u$ 都有
$$
       |g'-s_j|\le m^{o(1)}H,\qquad
       |g(x_u)-y_u|\le m^{o(1)}H d .                              \tag{2}
$$
确实，由新横距界，外推只走至多 $3d$，再用 477 式 (4) 和原割线界。这里 $H$ 是本表颜色的高度上界。

<a id="cells"></a>

## 3　先在小表里做二次优化

取 474 分块及四元组。在每块按宽度 $d$ 分成父表，标号在父表之间复制。在每个父表用 $k=m^b$ 和 [454](454_dual_cells_for_rows_with_disjoint_secant_intervals.md#main) 分配四元组。若父表有 $n_0\le k$ 个标号只用一个孩子，否则取 $s=\lceil n_0/k\rceil$。只要组中有一项被删就丢掉整组。每个父表损失至多 $O(n_0^2/k)$ 项，因为一对标号只在一个组中共现。父表共有至多 $m^{2+o(1)}$ 张，标号总数至多 $m^{3+o(1)}$。合计损失 $o(I)$。每个父表有至多 $m^{2(1-b)+o(1)}$ 个孩子，每个孩子至多 $k m^{o(1)}$ 个标号。

按 478 分时间颜色，其中 $h,g$ 用合并回父表后的总副本数来选，即仍有 $h,g=m^{1-o(1)}$，足够使父表副本总数乘 $t$ 为 $o(I)$。在每个孩子内再按颜色建表。重复 475 的删组，所有孩子连颜色的副本总数至多 $I k^{-1}m^{o(1)}$，故本步阈值可取 $k m^{-o(1)}$，两组参考行的长度也为 $k m^{-o(1)}$。473 仍用于所有复制后的整行，各处的共同横距表不变。用 476–477 及第 2 节，每个孩子只需 $m^{o(1)}$ 个真实点、$k m^{o(1)}$ 个变量和约束以及 $k m^{o(1)}$ 位说明。生成森林的精度分母仍用 $m^4$。提供 $d$ 的标号来自本块，可以不在孩子中。

<a id="tree"></a>

## 4　向上交替使用两条线和两个点

在父表内合回同一标号，只用有 (2) 的四元组。在每个父副本按行号用 473 选两份各 $h$ 条先前行的清单。去掉例外并按 478 第 2 节用原出现序列的 $r-2g$ 位置及最后 $4g$ 个位置筛选，保留每份至少 $h/2$ 条。颜色过重的费用仍按原标号计算，故总损失 $o(I)$。对目标 $(i,u)$，每一参考行的整个颜色高度至多 $H_i$。从两份清单各任取一个孩子提供的线，方向差至少 $F H_i/4096$，由 (2) 求交得到
$$
 |\delta y-s_i\delta x|\le m^{o(1)}H_i d,\qquad
                         |\delta x|\le m^{o(1)}d/F.                 \tag{3}
$$
这里两条参考行的**原方向差**满足上述下界，读出斜率之差至少为其一半。

以下各轮均在父表完成。若某组内已有四个 (3) 的点估计，则用分居两侧的两个估计点连线，以 $H_j$ 为容差得到行 $j$ 上的 (2)。两点横距至少 $d/3$，且到本组其余项横距至多 $3d$。任给目标项作父点，都可以避开该项选两个子点。整组缺项就扔掉，各轮至多把前轮损失乘四。再按 473 取两组先前行，直接用各行的 $H_j\le H_i$ 即可，无需再等颜色截止。每次都在长行上应用 473。经任意固定轮数，仍只损失 $o(I)$ 次，(3) 仅乘亚幂因子。

<a id="budget"></a>

## 5　同一批孩子供应所有查询

用 [457](457_sampling_overlapping_tables_by_a_cubic_moment.md#weighted) 的树，各行结点均从一份先前清单均匀抽行，子点在本四元组中指定。因此树中行长为四，同行子点与父点互异。最底层的两次独立选择是 §4 第一次求交的参考行，取自已经按颜色筛过的清单。

令 $r_C(u)$ 为父表中 $u$ 经孩子 $C$ 提供的行数，各色相加。由不重对 $r_C(u)\le k m^{o(1)}$，且 $\sum_C r_C(u)\le m^{1+o(1)}$。每次末端选择命中 $C$ 的概率至多 $m^{-(1-b)+o(1)} r_C(u)/k$。用 457 推论 2，以 $A(u,C)=r_C(u)/k$ 计，取
$$
     \psi(u,v)=\min\left(1,\frac{\sum_C r_C(u)r_C(v)}{mk}\right).
$$
由 $\sum_v r_C(v)\le k^2 m^{o(1)}$ 得 $\sum_v\psi(u,v)^3\le k m^{o(1)}$。于是可以用 $e=b$。取固定的足够大树深，每个父表只需
$$
              m^{1-b-(1-b)/3+\xi/2}=m^{2(1-b)/3+\xi/2}
$$
个孩子就能提供全部有树的估计。所有地址只选择一次，各局部解可以共用。再由点估计得到指定弦，外推至原行只花 $m^{o(1)} H_j$，因为斜率误差已受控，原行横坐标在单位区间。

至此可按 474 第 4 节抽块，照 478 第 2–4 节向全表传递。此时参考弦已有本行的误差控制，也可继续使用较宽的颜色上界。每套至多用 $m^{o(1)}$ 个块及父表，代入每个孩子的费用便是 (1)。$\square$

(1) 中的总规模小于行长仍不足以对一般二次系统作低次数消元。还需使用这些系统内特殊的共线结构。

[有理数复算](../experiments/verify_pinned_chord_recovery.py)覆盖 473–479 的若干关键步骤。在 $4^3$ 个标号的三方向例上，原投影约束秩为 88，192 项交替插值关系都在其行空间内。另核对 60,680 次四点内插、2,016 次含横移的残差估计和 640 次跨尺度求交。有限检验不证明渐近界。

<a id="english"></a>

## English proof

**Theorem.** Under the assumptions of 478 fix $0<b<1$ and $\xi>0$. All its conclusions on common labels, triples, accuracy and disjoint sets hold with at most $m^{2(1-b)/3+\xi}$ real input points per set. Each program uses at most $m^{b+o(1)}$ variables and constraints. Their total count and the total description length are at most $m^{(2+b)/3+\xi}$. Readout now uses bounded-depth joins and intersections, with depth depending on $b,\xi$ and $O_{b,\xi}(\log m)$ additional address bits per query.

**Proof.** Each tree of the forest in 477 has an anchor. Otherwise a vertical unit displacement on that component and zero on all others has zero tested residuals and vanishes at the pins, contradicting 476. Summing along paths gives $|X_u|\le m^{-2}d$. A readout chord across the central gap therefore satisfies (2) at any original label of the quadruple, by extrapolating at most $3d$ and using (4) of 477.

Take the blocks and quadruples of 474, forming parent tables per block and width. In each apply 454 with $k=m^b$, using just one child if its size $n_0$ is at most $k$ and otherwise $s=\lceil n_0/k\rceil$. Discard an entire quadruple on losing any member. By pair uniqueness the loss is $O(n_0^2/k)$ per parent, hence $o(I)$ overall since the total number of parent copies is at most $m^{3+o(1)}$ and $n_0\le m^{1+o(1)}$. Each parent has at most $m^{2(1-b)+o(1)}$ children, each on at most $k m^{o(1)}$ labels.

Use time colors as in 478, choosing the outer thresholds for the number of parent copies. Subdivide children by color. There are at most $I k^{-1}m^{o(1)}$ child copies including colors. Accordingly the global deletion in 475 uses thresholds and reference list sizes $k m^{-o(1)}$ at this step. As always 473 is applied to long rows on the copied label set. By 476–477 and the first paragraph each child needs $m^{o(1)}$ real points and $k m^{o(1)}$ variables, constraints and bits. Width providers can be outside the child but are in its block.

Merge copies back in each parent. Apply 473 in time order at parent copies with two lists of size $h=m^{1-o(1)}$, and apply the $r-2g$ and $4g$ exclusions of 478 to original occurrence positions. At most $o(I)$ occurrences are lost, with lists still of size at least $h/2$. At target $(i,u)$ every reference color ends with height at most $H_i$. The two original reference directions across the lists differ by at least $F H_i/4096$, so readout chords retain at least half the separation. Their intersection gives (3) by (2).

For each further round within a parent discard incomplete quadruples at a cost at most four times the preceding loss. Across a surviving gap join two point estimates, avoiding any prescribed parent label. Their horizontal separation is at least $d/3$, and extrapolation to any member costs distance at most $3d$, so (3) yields (2) with the row's own height. Apply 473 again on the long rows to get (3) at the next targets, using the earlier row heights directly. A fixed number of rounds costs $o(I)$ in total and only subpower error factors.

Use the tree of [457](457_sampling_overlapping_tables_by_a_cubic_moment.md#weighted) with rows of size four in the parent and the initial color-filtered lists for its two independent terminal choices. Write $r_C(u)$ for the number of rows available at $u$ via child $C$, summing over colors. Pair uniqueness gives $r_C(u)\le k m^{o(1)}$, $\sum_C r_C(u)\le m^{1+o(1)}$ and $\sum_v r_C(v)\le k^2m^{o(1)}$. A terminal choice hits $C$ with probability at most $m^{-(1-b)+o(1)}r_C(u)/k$. With weights $r_C(u)/k$, the capped overlap in §5 satisfies $\sum_v\psi(u,v)^3\le k m^{o(1)}$, so one may take $e=b$. For sufficiently large fixed depth, at most $m^{2(1-b)/3+\xi/2}$ children per parent supply all targets with trees. Read a final chord from point estimates and extrapolate over the unit interval at cost $m^{o(1)}H_j$ for row $j$. Apply 474 and 478 again for the global step. Each collection uses just $m^{o(1)}$ parents, proving (1). $\square$

In particular $b=2/3$ gives exponents $2/9+\xi$ and $8/9+\xi$. The sublinear system size alone does not justify bounded-degree elimination.
