# 1987　相邻两行若仍缺绝对量级，全部投影行至多排成两条链

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [原二分](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) · [梯度测试](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#representatives) · [正组合](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#main) · [有限核验](../experiments/handbook_20261223/logarithmic_differentials_and_ordered_columns.py) · [English proof](#english)

<a id="main"></a>

## 1　比值间的额外关系

沿用 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部构造。写 $d=t+k,\ m=t+1,\ k\ge2$，取
$$
             P>\max\{d/2,\ t,\ 2k-3,\ k+\lfloor(t+2)/2\rfloor\}.   \tag{1}
$$
在原有序坐标行中，把对应于 $m$ 个预选投影线性坐标的行称为投影行，仍用其预选坐标 $U_1,\ldots,U_m$ 表示，按原次序编号。其余已读行不计入这 $m$ 行。

**定理。** 在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的子表总费用和局部候选点费用下，可对未命中目标再要求如下性质。对余下未读行中的**任意**一对 $g,h$，按出现次序 $g$ 在 $h$ 之前。全体投影行可以分成至多 $2k-4$ 条递增下标链，允许单点链。在每一条链中，相继两下标 $i<j$ 满足
$$
                         U_j/U_i\asymp c_{ij}\,h/g                 \tag{2}
$$
在全部保留的工作标号上同时成立。$c_{ij}>0$ 可以各自不同，但不随标号变。链的划分可以依赖行对。

当 $k=3,\ d\ge10$ 时可取每个 $P>d-3$，链数至多二。特别地，若未读的相邻两行之前、之后分别至少有一条投影行，则两侧各为一整条链。每一侧全部连续投影行的相邻比都要按 (2) 同步变化。只有一侧非空时允许两链交错。这里与下文的比较因子可以在全维树的深度以前固定。

这仍是带例外情形的结论。式 (2) 限制投影行的相对增长，没有给出 $g$ 或 $h$ 的绝对量级。

<a id="sorting"></a>

## 2　正数表的比较

给定固定有限批正函数，一列有序组以及需要的比较倍数 $H>1$。只需初始组数足够大，就可以留预定固定多组，每组保留固定比例，使每对函数之比满足以下三种性质之一。

* 先后两组之间至少增长 $H$ 倍。
* 先后两组之间至少减小 $H$ 倍。
* 在全部所留标号上最大值与最小值之比至多 $H^2$。

只须对一个比值证明，随后依次进行。若要保留 $b$ 个组，先取 $B>2b^3$ 个原组，设 $\epsilon=1/(10B)$。在每组分布上各放总质量一，按比值的以 $H$ 为底的对数下取整分档。若某整数档在至少 $b$ 个组中各有 $\epsilon$ 质量，直接保留这些组在该档的项。

否则依次从左向右取能让某一尚未选过的组在本段达到 $\epsilon$ 质量的最短初段，给该组用这个段，再跳过一个整数档。每次将本次指定的组，以及在末档或跳过的档有至少 $\epsilon$ 质量的组，全部从后续选择中去掉。每次去掉至多 $2b-1$ 个组，未去掉的组损失不到 $3\epsilon$ 的原有质量。只要还有组就能继续，故得到至少 $b^2$ 个互隔一档的段，分给不同原组。按原组次序看段的次序，由单调子序列定理可取 $b$ 个同向或反向排列。段中每一指定组保留至少 $\epsilon$ 原质量。这证明所需比较，实际上同档时倍数至多 $H$。$\square$

应用于
$$
              1,\qquad A_i=U_i/g,\qquad D_i=U_i/h,\quad
                                      1\le i\le m .                \tag{3}
$$
同类内部各按下标增长分离，与常数一也按相应原行位置分离。初始分离倍率取远大于 $H^4$，吸收投影行与原行的重置倍数。两类间若是第三种性质，称其配对。配对是匹配，因为一个项不能同时与同类中的两项保持可比。配对 $A_i,D_j$ 恰有 (2)，且必有 $j>i$，因为 $h/g$ 增长而 $U_j/U_i$ 在 $j\le i$ 时不增。按下标从 $i$ 向 $j$ 连有向边，每个点入度和出度都至多一且无圈。因此配对边将这 $m$ 个点分成若干链。

<a id="parameter"></a>

## 3　每多一条链，就能少用一个参数

设链数为 $c$，则配对数为 $m-c$，两类中各有 $c$ 个未配对项。按 [1986](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main) 的物理 $e_1$ 方向比较，必要时临时交换 $g,h$。保留全部第一类，再从第二类中保留所有未配对项。与常数一合并，有 $m+c+1$ 项。任两项之间已有确定的强分离方向，这些方向传递，故能全排序。若
$$
                           c\ge2k-3,                              \tag{4}
$$
就用 [1986](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#representatives)，取 $e=k-2$，$|I|=c$。让常数一所在的槽位容纳需要的所有工作组，其他槽位分配各一个锚组。该篇新增参数数目为
$$
                      2(k-2)+m-c\le m-1=t .
$$
因而至少一个未读行又有绝对读数。这里的临时交换只影响哪一类全部保留，不改变配对数。

还须核对所用投影能保持不变。原全维坐标是可逆的。$m$ 个投影行的线性组合在对应的 $m$ 个原行上构成可逆子矩阵，由 [1379 第 5 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的对角占优即得。于是 $k$ 个未对准的原行限制到投影核后线性无关，其中任意两行都能在剩下的 $k$ 个物理坐标上找到非零二阶子式。取相应两坐标为 $y$，其余为 $z$，在 [1975](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) 消去 $z$。因此第一批测试以及新锚点都用同一 $a$。

对每一对当初只读方向的行，$h/g$ 在组间增长足够大。在 $e_1$ 的两项比较中，至多一组碰到 [1986 式 (2)](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main) 的两种主项都不能用的区间。若有一个系数为零则直接用另一项。类似地，可使 $\|p\|_\infty g,\|q\|_\infty h$ 的占优项在所取组上一致且至少大两倍。比值单调分离保证舍去有界个组后可取任意预定固定长度。两项比较都在安排 (3) 的排序和锚组之前完成。

<a id="conclusion"></a>

## 4　同时化和费用

如 [1978 第 2 节](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#select)，先按每对的长度分支或纯方向分支及其单位着色。在所有仅留方向的分支中可用 [1986 式 (1)](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main)。对每一对顺次作第 2、3 节的操作，只有固定多对。已得到的比较在子组上不变，若 (4) 成立，按新估值的单位取最多颜色的子组和同色组序列。否则留存链分解。去掉所有已读行后，剩余任两行都已有所称分解。若没有相邻未读行，按 [1978 第 3 节](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#isolated) 局部命中。

先固定全维基数和单项次数，取第 3 节所需比较倍数。按所有读数的单位数、有限次选组以及各槽位安排倒推组数和保留比例。每个要用的测试只需有界次数，锚组内固定测试的选择可随后进行。再定全维树深度和投影门槛。选好投影分辨率后，枚举锚点、方程和表内位置。最后给新增测试选参数锥，固定表内位置可在最后取最多项，不损失组数。每次只对实际用到的一份锥去掉一个小例外集，门槛可小于已定的组质量常数。新增子比值至多为 $C R/s$，子表数至多 $C' s^t\log^{O(1)}(2s)$，$P>t$ 使其总费用可任意压小。其他费用同 1978。锚点皆为投影代表，没有增加局部正组合的标号数。

$k=3$ 时至多两链。若 $g,h$ 相邻，不能从 $g$ 左侧的投影行连到 $h$ 右侧的投影行，因为此时
$$
                    (U_j/U_i)/(h/g)=(g/U_i)(U_j/h)
$$
在组间增长超过比较门槛。若两侧均有投影行，各自恰好一条链，得到第 1 节的具体结论。$\square$

---

<a id="english"></a>

## At most two chains of visible rows when three coordinates are omitted

Use the local alternative of Note 1978 with $d=t+k,\ m=t+1,\ k\ge2$ and
$$
                P>\max\{d/2,t,2k-3,k+\lfloor(t+2)/2\rfloor\}.
$$
Call the rows corresponding to the $m$ preselected projected linear coordinates the projection rows. Write $U_i$ for those coordinates in their original order.

**Theorem.** With the same sublist and local candidate costs, we can impose the following additional property on a missed target. For any pair of remaining unread rows $g,h$, in this order, the $m$ projection rows split into at most $2k-4$ increasing chains, allowing singletons. On each successive pair $i<j$ of a chain,
$$
                         U_j/U_i\asymp c_{ij}\,h/g
$$
throughout the retained working labels, with $c_{ij}>0$ independent of the label. The chains may depend on $g,h$. In particular for $k=3,\ d\ge10$ one can take any $P>d-3$ and there are at most two chains. For adjacent unread rows, if there are projection rows on both sides, each side is a single chain. With only one nonempty side the two chains may interlace. This leaves the absolute scale of the pair open.

**Comparison on groups.** For a fixed finite list of positive functions one may keep as many ordered groups as prescribed, with a fixed positive proportion of each, so that each ratio either increases by a factor $H$ between groups, decreases by that factor, or stays within a factor $H^2$ over all retained labels. To prove this for one ratio, seek $b$ groups, start with $B>2b^3$ groups, and put $\epsilon=1/(10B)$. Give each group mass one and use the integer bin $\lfloor\log_H(\cdot)\rfloor$. If one bin has mass at least $\epsilon$ in each of $b$ groups we are done. Otherwise take the shortest initial interval of available bins giving one remaining group mass at least $\epsilon$. Assign that interval to the group, skip the next bin and discard the selected group and all groups having mass at least $\epsilon$ in the last or skipped bin. Each step discards at most $2b-1$ groups. Remaining groups lose less than $3\epsilon$ of original mass per step, so the process continues while groups remain. The assigned intervals include at least $b^2$ intervals separated by a bin. Their order in the original groups contains a monotone subsequence of length $b$. Apply this argument successively to the finitely many ratios.

Apply the comparison to $1,A_i=U_i/g,D_i=U_i/h$. Start with the original separation much greater than $H^4$, accounting for the reset factors. Within each family the ordering is strong, as is separation from the constant. Cross-family ratios staying within a bounded factor give a matching, since one entry cannot match two separated entries. A match $A_i,D_j$ gives the displayed estimate and requires $i<j$ by monotonicity. The arcs $i\to j$ thus form increasing chains.

**Parameter count.** If there are $c$ chains, each family has $c$ unmatched entries. Interchange $g,h$ temporarily if needed for the dominant component of the physical $e_1$ in Note 1986. Keep the whole first family and the unmatched entries of the second. Together with one they form $m+c+1$ mutually separated entries. Their growth ordering is transitive. Put the working groups in the slot of one and an anchor group in each other slot. If $c\ge2k-3$, Note 1986 with $e=k-2,\ |I|=c$ uses only
$$
                           2(k-2)+m-c\le m-1=t
$$
parameters and reads one more row.

The same projection works for all these tests. The submatrix on the $m$ aligned original rows for the projected linear forms is invertible by the diagonal dominance in Section 5 of Note 1379. The other $k$ original forms are independent on the projection kernel. For each pair choose a nonsingular two-coordinate minor there, taking those two coordinates as $y$ and eliminating the remaining $z$ as in Note 1975. For the dominance condition on $e_1$, the ratio $h/g$ grows so rapidly between groups that at most one group can meet the interval where neither choice works. A zero component is harmless. The same reasoning fixes which of $\|p\|_\infty g,\|q\|_\infty h$ dominates by at least two throughout a long subsequence. Make these choices before the comparison and slot assignment.

**Simultaneous use.** First select branches and units as in Section 2 of Note 1978, keeping the antidiagonal property of Note 1986 in the direction branches. Apply the construction successively to the bounded number of pairs. Earlier comparisons persist. When a row is read, retain a most frequent unit per group and a common unit on a long subsequence. Every pair remaining after discarding the read rows has the claimed chains. If no adjacent unread rows remain, Section 3 of Note 1978 already hits the target.

Fix the full partition base and degree, then separation, group counts and retained proportions using the bounds on units and the bounded number of selections. Set the full tree depth and then the projection threshold, allowing a particular test to be fixed in each anchor group. After choosing projection resolution enumerate representatives, equations and menu positions. Finally choose the additional parameter cones. Menu positions can be fixed within groups at the end. For each actual cone discard only its own small exceptional set. The extra subratios are at most $CR/s$ and the sublist count at most $C's^t\log^{O(1)}(2s)$. Since $P>t$ the sum of their $P$-th powers can be made arbitrarily small relative to $R^P$. Other costs are as in Note 1978. The anchors are representatives and add no labels to the local combination.

For $k=3$ there are at most two chains. With adjacent $g,h$ a match from the left to the right is impossible, since $(U_j/U_i)/(h/g)=(g/U_i)(U_j/h)$ then grows too fast. If both sides are nonempty each must be a single chain. $\square$
