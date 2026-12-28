# 1928　用行长的四次方计算插值种子，并找出等号附近的稀疏性

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [整行分块](426_activating_line_blocks_by_alternating_incidence_steps.md#layers) · [树的余量](1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#masks) · [与普通两邻居规则的区别](1709_sharp_simultaneous_seed_and_round_bounds_for_two_sided_secant_graphs.md#main) · [应用](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) · [有限核验](../experiments/handbook_20261223/layer_readings_interpolation_masks_and_address_sampling.py) · [English proof](#english)

<a id="main"></a>

## 1　能从同行两点直接读出其余各点

取 [1927 第 1 节](1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#main) 的表与带权转移假设，$h\ge5$。本篇只用点、行及关联，不要求几何画法。激活一条行得到它的所有点，已有两个相异点即可激活一条含它们的行。一轮内所有更新并行。固定一个行族 $\mathcal E$，只使用其中的行。假定 $|\mathcal E|=m^{h+o(1)}$，每行长度 $m^{1+o(1)}$，度数上界和转移假设按原表。

**定理 1。** 任给固定 $\epsilon>0$，从至多
$$
                         \boxed{\ m^{h-4+\epsilon}\ }               \tag{1}
$$
条种子行出发，经有界轮可激活 $\mathcal E$ 中除 $o(|\mathcal E|)$ 外的行。轮数上界只需依赖 $h,\epsilon$。若只给点作种子，每条种子行用两点即可，增加一轮。

**定理 2。** 假定有如下限制。任意固定 $\gamma>0$、正整数 $t$，从至多 $m^{h-4-\gamma}$ 条行出发，$t$ 轮所能激活的行数至多 $m^{h-\sigma}$，其中 $\sigma=\sigma(\gamma,t)>0$。则有 $\mathcal E_*\subseteq\mathcal E$，只删去 $o(|\mathcal E|)$ 行，使下列结论同时成立。

任取固定 $C$ 条种子行和固定 $t$ 轮，在 $\mathcal E_*$ 内最多激活 $m^{o(1)}$ 行。种子和中间激活均可在整个 $\mathcal E$ 中选择，最终只数落入 $\mathcal E_*$ 的行。还可把种子改为任意固定个点。特别地，任意两个点集各自取为 $\mathcal E$ 的一行，能在两个集合中各取一点且两点相异的 $\mathcal E_*$ 行至多 $m^{o(1)}$ 条。

激活一条行即得它的全部邻点这一规则很重要。若还要求由两条已知行才能求出一个点，[1709](1709_sharp_simultaneous_seed_and_round_bounds_for_two_sided_secant_graphs.md#main) 给的是三次方，并有匹配例子。

<a id="one"></a>

## 2　若一批块都不太小，就能再省固定幂

记 $a=h-4$。给定 $0<\omega\le1$。设有 $m^{h+o(1)}$ 条指定行，从 $\mathcal E$ 取出，分块参数 $v\in[0,h]$。块数至多 $m^{v+\Delta}$。每块从至多 $Z$ 条种子出发经 $t_0$ 轮可激活。$Z,t_0$ 为固定常数。进一步，任意至多 $(2^H+1)Z$ 条种子在 $t_0+H+2$ 轮内激活的指定行数至多 $m^{h-v+o(1)}$。所有这些激活都可使用 $\mathcal E$。

取 $H\ge2$ 使 $2/2^H\le\omega/64$，取 $0<\Delta<\min(\omega/1000,1/(10h))$。则从
$$
 \begin{cases}
 m^{a-\Delta/2}& (v\le h-\omega),\\
 m^{a+\omega/2}& (\text{任意 } v)
 \end{cases}                                                       \tag{2}
$$
条以内的种子出发，经 $t_0+H+2$ 轮可激活至少一半指定行。取 $x=v-h+5$。若 $x<1/2$，则 $v<a-1/2$，直接把各块种子合并即可。以下 $v\ge1/2$，有 $\Delta<\lambda_h(v)$。

**抽样的图。** 仿照 [426 第 3 节](426_activating_line_blocks_by_alternating_incidence_steps.md#walk)，在指定行中先反复删掉当前度小于 $m^{1-o(1)}$ 的点或行，门槛选得相对初始最短行充分小，使损失 $o(1)$ 比例的行。具体地，若最短行长为 $l$、原表顶点总数 $n$，取门槛 $l|\mathcal W|/(n\log m)$，$\mathcal W$ 为指定行集。被删行的初始关联都在至多 $l|\mathcal W|/\log m$ 次损失内，故删行数为 $o(|\mathcal W|)$。

余行独立染两色，点度足以使每点每色均有 $m^{1-o(1)}$ 条行。每行将点分成三个不交的等大位置，至多舍去两项。可以独立均匀划分，使每点在每种行色及每个位置都有 $m^{1-o(1)}$ 次出现，由二项尾界和并界即得。自输入行出发每步经指定位置的随机点换到相反颜色在同一位置经过该点的随机行。各核单项至多 $m^{-1+o(1)}$，指定下一行的概率至多 $m^{-2+o(1)}$。对每种输入颜色单独做，下一颜色预定。一个结点行的入边及两个孩子使用三个不同位置。

**支撑。** 满结点所能取的全部行可由其叶块同时激活。有满孩子时，加上给定的上方行作种子，也能同时激活此结点的所有可能行。两次都使用了两个不同位置。种子数及轮数在假设以内，故有 [1927](1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#masks) 的两条支撑界。叶块给出的点再激活一轮的上界也成立，哪怕用的是同一位置的两个不同点。

**抽块。** $x\le4$ 用高度二，其余用 $H$。由 [1927 式 (3)、(4)](1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#masks)，$v\le h-\omega$ 时每个非空掩码都满足
$$
                         c_{\rm root}\ge k(v-a+4\Delta).
$$
确实非满根无需减二，满根有 $k=2^H$ 或适用高度二的界。对任意 $v$ 则有 $c_{\rm root}\ge k(v-a-\omega/4+4\Delta)$。按 [424 第 3 节](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#sample) 在各叶位独立抽块，第一种情形用概率 $\min(1,m^{a-v-2\Delta})$，第二种将 $a$ 换为 $a+\omega/4$。对每种输入颜色及两个入根位置都做。删去总概率 $o(1)$ 后，除 $o(1)$ 比例的输入外，每种所需推导的成功概率趋于一。两棵树激活的根行分别给出输入行的两个不同点。预期总种子费用至多为常数乘 $m^{a-\Delta}$ 或 $m^{a+\omega/4-\Delta}$，故取一次同时满足 (2) 和行数要求的选择即可。

<a id="layers"></a>

## 3　从大块往小块分

取网格 $0=v_0<\cdots<v_b=h$，步长至多 $\Delta$。末级取任意固定 $Z_b\ge1,t_b\ge0$，逐级反推 $Z_{j-1}=(2^H+1)Z_j,\ t_{j-1}=t_j+H+2$。按 [426 第 2 节](426_activating_line_blocks_by_alternating_incidence_steps.md#layers) 在第 $j$ 级，只要能以 $Z_j$ 条种子、$t_j$ 轮激活至少 $m^{h-v_j}$ 条未分块行，就把激活的全部未分块行取作一块。允许始终使用全族作中间行。最后一级阈值一。

在某级的任意 $m^{h+o(1)}$ 条行上，继承块划分，能用第 2 节，参数 $v=v_{j-1}$。上一级停止给所需的全体上界，首级用总行数。块数实际至多 $m^{v_j+o(1)}$，取网格步长至多 $\Delta/2$ 即可吸收此损失。

对定理 1 取 $\omega\le\epsilon$。每一级在未覆盖部分反复用 (2) 的第二行。严格说，取使激活行数最大的合法种子，若不能激活余下的一半就停止。停时余量为 $o(|\mathcal E|)$，否则沿子列有 $m^{h+o(1)}$ 条而可再用 (2)。至多 $O(\log m)$ 次，全部并行，故得 (1)。

对定理 2，凡 $v_{j-1}\le h-\omega$ 的级别都只有 $o(|\mathcal E|)$ 条行，否则 (2) 第一行违反假设。也可将网格在一个固定 $v_b=h-\omega$ 处结束，不再收尽。取 $Z_b=C,t_b=t$，删掉已经分块的行。依末级停止条件，任意 $C$ 条种子经 $t$ 轮在余行中激活不到 $m^\omega$ 条。对 $C,t$ 逐步增加、$\omega$ 逐步下降到零作对角选择。固定个点作种子时，各取任一含它的 $\mathcal E$ 行代替，不出现的点可忽略。$\square$

---

<a id="english"></a>

## A fourth power in the seed bound for interpolation and sparsity near equality

Assume the incidence and weighted transition hypotheses of [1927](1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#english) with $h\ge5$. Use only a family $\mathcal E$ of $m^{h+o(1)}$ rows of lengths $m^{1+o(1)}$. Measure degrees and transitions against the original table. A known row gives all its points, and two distinct known points on a row activate it. Updates are parallel. No drawing is needed.

**Theorem 1.** For each fixed $\epsilon>0$, at most $m^{h-4+\epsilon}$ seed rows suffice to activate all but $o(|\mathcal E|)$ rows in boundedly many rounds depending only on $h,\epsilon$. One can replace each seed row by two points at the cost of one round.

**Theorem 2.** Suppose that for each fixed $\gamma>0$ and positive integer $t$, at most $m^{h-4-\gamma}$ seed rows activate at most $m^{h-\sigma}$ rows in $t$ rounds, for some $\sigma(\gamma,t)>0$. There exists $\mathcal E_*\subseteq\mathcal E$, missing only $o(|\mathcal E|)$ rows, such that any fixed number of seeds in any fixed number of rounds activates at most $m^{o(1)}$ rows of $\mathcal E_*$. Seeds and intermediate steps may use all of $\mathcal E$. Seeds can also be points. In particular, given any two rows of $\mathcal E$, at most $m^{o(1)}$ rows of $\mathcal E_*$ can draw one point from each with the two points distinct.

Giving all points of a known row is essential to the argument. In the two-neighbor process requiring two known rows to recover a point as well, [1709](1709_sharp_simultaneous_seed_and_round_bounds_for_two_sided_secant_graphs.md#english) obtains a third power with matching examples.

### A gain for blocks of positive power size

Write $a=h-4$. Fix $0<\omega\le1$. Suppose $m^{h+o(1)}$ designated rows in $\mathcal E$ are partitioned into at most $m^{v+\Delta}$ blocks, $0\le v\le h$. Each block is activated by at most $Z$ seeds in $t_0$ rounds, where $Z,t_0$ are fixed. Assume that any $(2^H+1)Z$ or fewer seeds in $t_0+H+2$ rounds activate at most $m^{h-v+o(1)}$ designated rows. All operations may use $\mathcal E$.

Choose $H\ge2$ with $2/2^H\le\omega/64$ and $0<\Delta<\min(\omega/1000,1/(10h))$. We claim that half the designated rows can be activated in $t_0+H+2$ rounds within budget (2). If $x=v-h+5<1/2$, take all block seeds since $v<a-1/2$. Otherwise $v\ge1/2$, so $\Delta<\lambda_h(v)$.

**Sampling graph.** Write $\mathcal W$ for the designated rows, $l$ for their minimum length and $n$ for the total original vertex count. Peel points and rows below degree $l|\mathcal W|/(n\log m)=m^{1-o(1)}$ in the designated graph. The initially incident edges of removed rows are among at most $l|\mathcal W|/\log m$ losses, so only $o(|\mathcal W|)$ rows are lost. Randomly color remaining rows with two colors and independently divide the points in each row into three equal disjoint positions, leaving at most two points aside. Binomial tails and a union bound allow every remaining point to have $m^{1-o(1)}$ occurrences in each color and position. Use random transitions through a prescribed position to a row of the opposite color containing the point in that position. Treat the two input colors separately so that the destination color is preset. Each elementary probability is at most $m^{-1+o(1)}$ and each specific row-to-row probability at most $m^{-2+o(1)}$. Use the three positions separately for the incoming edge and the two children.

**Support.** All possibilities for a full node can be activated simultaneously by its prescribed leaf blocks. When there is one full child, add the given parent as a seed and again obtain every possible row at this node. Each argument supplies two different positions. The assumed budgets cover the two support bounds in [1927](1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#english), and also the extra round after a leaf block, even when two different points belong to the same position.

**Sampling blocks.** Use height two for $x\le4$ and $H$ otherwise. For $v\le h-\omega$ every nonempty mask satisfies $c_{\rm root}\ge k(v-a+4\Delta)$ by 1927. Indeed a nonfull root needs no subtraction and a full one has $k=2^H$ or the height-two bound. For arbitrary $v$ we have $c_{\rm root}\ge k(v-a-\omega/4+4\Delta)$. Use [424](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#english) to sample blocks independently at each leaf with probability $\min(1,m^{a-v-2\Delta})$, increasing $a$ by $\omega/4$ in the second case. Do this for both input colors and two incoming positions. After a total loss $o(1)$, for all but an $o(1)$ fraction of inputs each required derivation succeeds with probability tending to one. The two root rows give the input row two distinct points. Expected total seed cost is at most a constant times $m^{a-\Delta}$ or $m^{a+\omega/4-\Delta}$. Thus the coverage and budget in (2) are simultaneously attainable.

### Taking larger blocks first

Use a fixed mesh $0=v_0<\cdots<v_b=h$ of step at most $\Delta/2$. Fix any $Z_b\ge1,t_b\ge0$ and recurse backwards by $Z_{j-1}=(2^H+1)Z_j,\ t_{j-1}=t_j+H+2$. As in [426](426_activating_line_blocks_by_alternating_incidence_steps.md#english), at level $j$ take the entire newly covered set as a block whenever $Z_j$ seeds in $t_j$ rounds activate at least $m^{h-v_j}$ unassigned rows. All intermediates remain available. The last threshold is one. Any $m^{h+o(1)}$ rows in one level inherit a partition satisfying the preceding hypotheses at $v=v_{j-1}$. The previous stopping rule gives the support bound, using the total size initially. There are at most $m^{v_j+o(1)}$ blocks, absorbed by the mesh choice.

For Theorem 1 take $\omega\le\epsilon$. On each level repeatedly take a best legal seed set under the second budget in (2), stopping if it cannot cover half the remainder. The remainder at stopping is $o(|\mathcal E|)$, since otherwise it has size $m^{h+o(1)}$ on a subsequence and (2) applies again. Run the $O(\log m)$ choices in parallel.

For Theorem 2 every level with $v_{j-1}\le h-\omega$ contains only $o(|\mathcal E|)$ rows, by the first budget in (2). End the mesh instead at $v_b=h-\omega$, with $Z_b=C,t_b=t$. Remove the assigned rows. The final stopping rule gives fewer than $m^\omega$ hits on the remainder by any $C$ seeds in $t$ rounds. Diagonalize as $C,t$ increase and $\omega$ decreases to zero. A point seed can be replaced by any incident row of $\mathcal E$ or ignored if isolated. $\square$
