# 1881　仅凭逐行的相对次序就能比较两份实画法

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [原始坐标](1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md#support) · [角度熵](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) · [早段](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#actual) · [小图应用](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) · [有限核验](../experiments/handbook_20261223/grid_products_orders_and_local_generation.py) · [English proof](#english)

<a id="main"></a>

## 1　用行内名次替代实际坐标

取 [1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 的临界图及固定数目 $k$ 的两两不相容实画法。允许 [1863 第 2 节](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#actual) 中的真实早段和低次数精确画法组合。每份在行上按横坐标排序，允许每行单独选正反方向和射影圆上的起点。相同横坐标之间任意破同。可对偶改用每个点束的斜率。

给任意 $m^{4-o(1)}$ 面指定旗组成的 $S$，**只在各行被选中的标号中**排序。给 $\alpha_j\ge0,\ A=\sum_j\alpha_j\le1$，在第 $j$ 份切成连续名次段，每段至多 $m^{1-\alpha_j+o(1)}$ 项，每行至多 $m^{\alpha_j+o(1)}$ 段。设 $C_j$ 是段号。对 $S$ 上均匀抽的 $(p,i)$ 有
$$
                     \boxed{\quad H(C_1,\ldots,C_k\mid i)
                                           =A\log m+o(\log m).\quad} \tag{1}
$$
可以等人数切段，结论对所有符合大小限制的切法成立。

**证明。** 先说明各行合计能否用很少的段号元组覆盖大量旗。若每行有一张至多 $m^{A-\beta}$ 个元组的名单，$\beta>0$ 固定，而命中 $m^{4-o(1)}$ 面旗，则在命中部分重选 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的 $E_*,\pi$，理由同 [1880 第 2 节](1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md#support)。在 $E_*$ 上均匀抽旗。按行给定后，邻点的熵为 $\log m+o(\log m)$，由边数、行数和最大度即知。因此
$$
                   H(C_j\mid i)=\alpha_j\log m+o(\log m) .
$$
将点放在同行同横坐标的精确位置，再按 $\pi$ 平衡，按射影角度等分为 $\lceil m^{\alpha_j}\rceil$ 段，所得号为 $D_j$。由 [1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 及正交修正的误差界，
$$
        H(D_1,\ldots,D_k\mid i)=A\log m+o(\log m).
$$
角度切分与名次切分在同一圆序上。两种切分的公共细分至多有段数之和再加常数个连续段，因为只需合并断点。若同横坐标跨越选定起点，整个同值组仍在一个角度段内。故 $H(D_j\mid i,C_j)=o(\log m)$。这与名单界矛盾。

于是对每个固定 $\beta>0$，这样的名单至多命中 $m^{4-c_\beta}$ 面旗。若 (1) 不成立，则在原 $S$ 上对某个固定 $\beta>0$，条件自信息 $-\log\Pr(C_1,\ldots,C_k\mid i)$ 低于 $(A-\beta)\log m$ 的事件有正比例，逐行列出这些元组即矛盾。$A=0$ 由段数直接得到。$\square$

<a id="orders"></a>

## 2　两份次序能有多少共同结构

以下固定 $0<\epsilon<1/2$，比较两份不相容实画法。各行任取子序列，允许只选一部分行。按第一份的次序，考察第二份的名次排列。若每行满足下列**任一项**，则所选旗总数至多 $m^{4-c}$，其中 $c>0$。

1. 可以切成至多 $m^{1-\epsilon}$ 个连续的单调段。每段可独立递增或递减。
2. 可以分为至多 $m^{1/2-\epsilon}$ 个单调子序列，允许交错。
3. 经过每行独立选起点、正反方向后，所有行的逆序对数**合计**至多 $m^{5-\epsilon}$。此项对整批所选旗使用。

**证明。** 若仍有 $m^{4-o(1)}$ 面旗，用这些旗本身作 $S$。每份按段长 $\lceil m^{1-\alpha_j}\rceil$ 切，末段可短。第一项取 $\alpha_1=1-\epsilon/2,\ \alpha_2=\epsilon/2$。若有 $q$ 个连续单调段，沿第一份次序，第一段号变化至多 $m^{\alpha_1+o(1)}$ 次，第二段号在每个单调段内只会单方向变化。故元组数至多
$$
                 O(m^{\alpha_1+o(1)}+q m^{\alpha_2+o(1)})
                                \le m^{1-\epsilon/2+o(1)} .
$$
第二项取 $\alpha_1=\alpha_2=1/2$，每条子序列访问的元组数至多两边段数之和，两者均与 (1) 矛盾。

第三项两份都用 $\alpha=\epsilon/2$。名次差绝对值之和至多两倍逆序对数，可按相邻交换排序验证。因此名次差超过段长的旗至多 $2m^{4-\epsilon/2}$ 面。余旗段号相差至多一。给定行，除去可忽略比例，只需 $3m^{\alpha+o(1)}$ 个元组，条件熵至多 $\alpha\log m+o(\log m)$，与 $2\alpha$ 矛盾。$\square$

因而对任何 $m^{4-o(1)}$ 面旗，逐行分成交错单调子序列所需数量的最大值为 $m^{1/2+o(1)}$。上界对任意排列成立。长度 $n$ 的排列有长度至少 $\sqrt n$ 的单调子序列，因为每项结尾的最长升、降子序列长度构成的有序对互异。逐次取走即可在 $O(\sqrt n)$ 次内完成。连续段数的最大值为 $m^{1+o(1)}$，即使各行单独选择正反方向和起点，逆序对总数也有 $m^{5+o(1)}$。

## 3　对第二问的直接约束

若一般平面弱网主幂达到 $3/2$，取 [1863](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#actual) 的实际早段临界图。任取固定 $\sigma>0$，任何能在次数至多 $m^{1-\sigma}$ 的数域上定义的精确单射实画法都服从第 2 节中相对于实际画法的三条排除结论。即使只要求逐行顺序相同，并允许在每行反转和循环移动，也无法匹配 $m^{4-o(1)}$ 面旗。这里完全没有给精确点与实际点指定距离。下一篇进一步把该结论缩到远小于母图的一个子图。

---

<a id="english"></a>

# Comparing real drawings from the relative orders along individual lines

## 1. Replacing positions by ranks

Take the critical graph and a fixed number $k$ of pairwise incompatible real drawings of [Note 1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english). The actual early drawing together with low-degree exact drawings in [Note 1863, Section 2](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#english) is allowed. Order each line by abscissas, choosing either orientation and any starting point on the projective circle per line. Break ties arbitrarily. Dually use the slopes in each pencil.

Given any set $S$ of $m^{4-o(1)}$ prescribed flags, rank **only the selected labels within each line**. For $\alpha_j\ge0,\ A=\sum_j\alpha_j\le1$, split the ranks in drawing $j$ into consecutive blocks of at most $m^{1-\alpha_j+o(1)}$ items, at most $m^{\alpha_j+o(1)}$ blocks per line. Write $C_j$ for the block index. Under a uniform flag $(p,i)$ in $S$,
$$
                  \boxed{\quad H(C_1,\ldots,C_k\mid i)
                                         =A\log m+o(\log m).\quad}   \tag{1}
$$
Equal counts up to rounding suffice. All partitions with these bounds work.

**Proof.** First consider covering many flags with few tuples of indices per line. Suppose each line lists at most $m^{A-\beta}$ tuples for fixed $\beta>0$, hitting $m^{4-o(1)}$ flags. Reselect $E_*,\pi$ of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english) on the hits as justified in [Note 1880, Section 2](1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md#english). Take uniform flags on $E_*$. The conditional entropy of the neighbor given the line is $\log m+o(\log m)$ by edge count, line count and maximum degree. Thus
$$
                    H(C_j\mid i)=\alpha_j\log m+o(\log m).
$$
Use exact positions on the lines at the indicated abscissas. After balancing by $\pi$, divide projective angles equally into $\lceil m^{\alpha_j}\rceil$ intervals with indices $D_j$. By Note 1862 and the orthogonal correction estimate,
$$
           H(D_1,\ldots,D_k\mid i)=A\log m+o(\log m).
$$
The angle and rank partitions use the same circular order. Their common refinement has at most the sum of their block counts plus a constant number of runs, by merging the cuts. Even if a tie is split at the chosen starting point, the tied items have a single angle index. Thus $H(D_j\mid i,C_j)=o(\log m)$, contradicting the lists.

Consequently for each fixed $\beta>0$ such lists hit at most $m^{4-c_\beta}$ flags. If (1) failed, for some fixed $\beta>0$ on a positive fraction of the original $S$ the conditional information $-\log\Pr(C_1,\ldots,C_k\mid i)$ would be less than $(A-\beta)\log m$. List these tuples per line for a contradiction. The block counts give the assertion directly at $A=0$. $\square$

## 2. How much structure can the two orders share?

Fix $0<\epsilon<1/2$ and compare two incompatible real drawings. Take arbitrary subsequences on arbitrary lines. In the order of the first drawing read the permutation of ranks in the second. Each of the following conditions implies that at most $m^{4-c}$ flags were selected for some $c>0$.

1. Each row splits into at most $m^{1-\epsilon}$ consecutive monotone runs, with either sign chosen independently in each run.
2. Each row splits into at most $m^{1/2-\epsilon}$ monotone subsequences, with arbitrary interleaving.
3. After choosing orientations and starts on individual lines the **total** number of inversions over the selected rows is at most $m^{5-\epsilon}$.

**Proof.** If $m^{4-o(1)}$ flags remain, take them as $S$. Use block lengths $\lceil m^{1-\alpha_j}\rceil$ with possibly shorter last blocks. For the first case take $\alpha_1=1-\epsilon/2,\ \alpha_2=\epsilon/2$. For $q$ runs, along the first order its block changes at most $m^{\alpha_1+o(1)}$ times and the second index changes monotonically in each run. Thus at most
$$
              O(m^{\alpha_1+o(1)}+q m^{\alpha_2+o(1)})
                             \le m^{1-\epsilon/2+o(1)}
$$
tuples occur. In the second case use $\alpha_1=\alpha_2=1/2$. Each subsequence visits at most the sum of the two block counts in tuples. Both contradict (1).

In the third case take $\alpha=\epsilon/2$ on both sides. Total absolute displacement of ranks is at most twice the inversion count by sorting with adjacent exchanges. Thus at most $2m^{4-\epsilon/2}$ flags have displacement above the block length. On all other flags the two block indices differ by at most one. Except for a vanishing fraction there are at most $3m^{\alpha+o(1)}$ possible tuples per line. Conditional entropy is at most $\alpha\log m+o(\log m)$, contradicting $2\alpha$. $\square$

Thus for any $m^{4-o(1)}$ selected flags the maximum over rows of the minimum number of interleaved monotone subsequences is $m^{1/2+o(1)}$. The upper bound holds for every permutation of length $n$. There is a monotone subsequence of length at least $\sqrt n$, since the lengths of the longest increasing and decreasing subsequences ending at each position form distinct pairs. Repeatedly removing such subsequences takes $O(\sqrt n)$ steps. The maximum required number of consecutive runs is $m^{1+o(1)}$. Even after choosing orientations and starts per line the total inversion count is $m^{5+o(1)}$.

## 3. Direct restriction for Question 2

If the planar weak-net exponent reaches $3/2$, take the actual early critical graph of Note 1863. For any fixed $\sigma>0$, every exact injective real drawing definable in a number field of degree at most $m^{1-\sigma}$ obeys the three exclusions in Section 2 relative to the actual drawing. Even agreeing only in order with reversals and cyclic shifts allowed per line is impossible on $m^{4-o(1)}$ flags. No distance between exact and actual points is prescribed. The next note applies this to a subgraph much smaller than the parent graph.
