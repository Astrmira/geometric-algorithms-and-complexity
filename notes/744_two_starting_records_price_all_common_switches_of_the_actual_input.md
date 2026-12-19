# 744　两份起步同时支付所有共同换面上的实际差集

2026-12-19 · [English proof](#english) · [反查](743_scanning_backwards_from_the_random_rightmost_basis.md#main) · [差集](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#main) · [起步表](742_reading_a_transversal_in_every_opposite_run_even_at_a_singleton.md#main) · [有序查找](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [抽样](612_exponential_wall_costs_for_the_entire_unsampled_population.md#main)

<a id="main"></a>

## 1　只约束起点对，没有终点对的重数条件

在 633 的分割上选任意一批 742 起步对 $(\alpha,\beta)$。每对给定同一条真交线轴，位置分别为 $P_\alpha,P_\beta$，取其间闭区间。只要求在每条轴上这些区间的覆盖重数至多固定的 $d$。两点可隔开任意多格。所用记录及配对全可由大样本决定。$N=r^2+mp^3$。

在每条截线上作 722 的图，读 $R$ 的全部实际截段、$L$ 的端点竖切和 742 第 4 节允许的固定停线。用支撑标签比较两条上沿字，按行进方向计。给共同换面 $l$，两边的换面后至少都还有一片。令 $k_l$ 为两边余长的较小者，$D_i(l)$ 为 739 的名单，现在计全部非真面，仍只计实际开弦横穿。以 $w$ 记 $p+{\bf1}_G$ 的权和。置
$$
 \begin{aligned}
   A_{\alpha\beta}
     &=\max_l\left[w(D_1\triangle D_2)+w(D_1^-)+w(D_2^-)\right],\\
   B_{\alpha\beta}
     &=\max_l\left(\max_{i=1,2}w(D_i)-C k_l\right)_+ .
 \end{aligned}
$$
空最大值为零。

**定理 1。** 可以取绝对常数 $C$ 和依赖 $d$ 的 $c>0$ 使
$$
       \boxed{\displaystyle
        \mathbb E\sum_{(\alpha,\beta)}
                   e^{c(A_{\alpha\beta}+B_{\alpha\beta})}=O_d(N).} \tag{1}
$$
同一对中各项可以采用不同的 $l$，$l$ 可以看完全部原输入再选。允许对每对取常数种 742 停法的最大值，由此来的常数可依赖选项数。

<a id="ghost"></a>

## 2　先只计纯标记

固定 $A,S$，把 $B$ 减半作 $B_0$。下标 $G$ 表示权重只取 $\mathbf1_G$。设 $Z_G=A_G+B_G$，$B_G$ 内减去 $C_0 k_l$，其中 $C_0$ 足够大。

在一对起步上保留 742 所需的真支撑。给定原样本，两份记录一起成功的概率有常数下界。给定小样本，任何两份固定表项只要给出实际起步，就在一对固定图内以独立恢复率 $1/3$ 补齐真段。确实此时所有 $L$ 端点竖切都在，开格内每个候选标签给完整弦或不给。图内的读字与大样本的真实读字完全相同，直到终止。起步下方有开格且定义对已在场，其余无关真段不能恰含起点。对不符合起步条件的表项可舍去。由 739、743，
$$
               \mathbb E(e^{c_0 Z_G}\mid\text{小表})\le C_1        \tag{2}
$$
对每对固定项成立。这里的 $Z_G$ 按固定图算到自己的尽头，不需判断真实空间次序是否合法。成功使用时就是实际值。

取 $z\ge1,\ k=\lceil e^{\gamma z}\rceil$。成功但任一起步所需长度超过 $k$ 的对数期望为 $O_d(N/k)$，由 742 式 (1) 和端点覆盖给出。固定点和入射只给有界次。

在长度参数 $k$ 的表上，按轴排序。设该表长 $M_k$，则 $\mathbb E M_k=O(kN)$。所查闭区间内的表项数超过 $k^2$ 的实际对至多 $dM_k/k^2$。其余从首项枚举后 $k^2$ 项即可，至多 $O(k^2 M_k)$ 个候选对。重合位置按全部重数算入闭区间。由 (2)，这部分 $Z_G>z$ 的成功对数期望至多 $C_d k^3 N e^{-c_0 z}$。取 $0<\gamma<c_0/6$，用成功率转回全样本，再积分，得到某个 $c_2>0$ 下
$$
                      \mathbb E\sum e^{c_2 Z_G}=O_d(N).        \tag{3}
$$
这一步中没有对 $Z_G$ 按成功或按所需长度作条件化。

<a id="all"></a>

## 3　第二次只恢复使实际计数最大的那份名单

固定 $A,B$，从 $G$ 得减半表。对以下有限种量各取其最大，名单 $J(l)$ 分别用两侧差集、负号集或单侧全名单。用同一次序打破并列。设
$$
       W=\max_l(p|J(l)|-8c_l)_+,\qquad
       H=\max_l(|J(l)\cap G|-c_l)_+ ,
$$
其中只有单侧全名单用 $c_l=C_0 k_l$，其余用零。名单先按非真面算，$H$ 在 (3) 内受控。

对 $W>z$ 而 $H<W/8$ 的对，取达到 $W$ 的 $l_*$。它满足
$$
                p|J(l_*)|>z,\qquad
                |J(l_*)\cap G|<p|J(l_*)|/8.                     \tag{4}
$$
根据 742 第二项，同时保持两份起步的**全部前向字**只用常数个额外标记。故以统一正概率小表能按实际次序恢复同一份 $J(l_*)$。因为 $W$ 的选择只看两字、真实区间位置与原输入，保留的最高点与换面坐标也完全一样。$J(l_*)$ 不需报告任何原来的组或树。需要保留终止位置的理由正是 $k_l$ 也在打分中。

现在按 634 做一次短表计数。令 $h=\lceil e^{z/100}\rceil$。区间内记录超过 $h$ 的对数期望为 $O_d(N/h)$，短区间共列 $O(hN)$ 个候选对（取期望）。对每一个先按小表字和原输入确定一份最大名单。给定小表，已在小表内的标签当然保留，其余可恢复者独立以不小于 $p/4$ 的概率入 $G$。二项下尾给 (4) 的条件概率至多 $e^{-z/32}$。对每个候选只作一次这个检验。用覆盖重数与保留概率转回，得到 $W$ 在 $H<W/8$ 时的可求和指数尾，其余由 (3) 支付。

两张单侧全名单合并时
$$
       w(J(l))\le W+H+9C_0 k_l .
$$
差集与负号名单的末项为零。取 $C=9C_0$，有限项用凸性合并便得 (1)。$\square$

这个转移无需在减半真面以后继续保留长距离查找沿途的每只小梯形。两次实验相互独立地从大样本出发。

<a id="english"></a>

## English proof

Take any collection of pairs of starting records of 742 on common true intersection axes. The interval of a pair joins the two probe points on the axis. Require only that the depth of the closed intervals on each axis be bounded by a fixed $d$. Selection can depend on the full sample. Read each true planar chart with the endpoint cuts of $L$ and optionally stops of Section 4 of 742. Compare the words through every common switch, requiring a positive-length succeeding piece on each side. At switch $l$ use the smaller suffix length $k_l$ and the two crossing lists of 739, now taken over all nonreal triangles with weights $p+{\bf1}_G$.

Then (1) holds for the two maxima in Section 1 with an absolute $C$ and some $c>0$ depending on $d$. Different maxima can use different switches. A bounded number of prescribed stopping rules can be used together.

**Proof.** First use only pure marks of weight one and subtract $C_0 k_l$ in the second maximum. Let $Z_G$ be the sum of these two maxima. Halve $B$ with $A,S$ fixed. Keeping the bounded witnesses of 742 ensures joint success with probability bounded below. On any fixed pair of small-table entries the remaining labels are independently restored with probability $1/3$. All endpoint cuts are already present. Each label in each open cell supplies a full chord or none. Keep only valid local starts with the defining pair retained. Read to the end of each planar chart without requiring that the associated spatial object will be selected. The bounds of 739 and 743 give (2) for every fixed pair, with absolute constants. On a successful reading the resulting words are exactly the desired words.

For $z\ge1$ use $k=\lceil e^{\gamma z}\rceil$. Successful pairs requiring length greater than $k$ on either side have expected count $O_d(N/k)$ by (1) of 742 and depth at the endpoint. Sort the length-$k$ table on each axis, counting multiplicity. Its expected size is $O(kN)$. Intervals containing more than $k^2$ entries have expected count $O_d(N/k)$. For all others use the next $k^2$ positions from each starting entry. Summing (2) over these candidates bounds the expected number of successful pairs with $Z_G>z$ in this last class by $C_d k^3 N e^{-c_0 z}$. Take $0<\gamma<c_0/6$, use the success probability and integrate. This gives (3) without conditioning (2) on the success or length events.

Now keep $A,B$ fixed and halve $G$ separately. Use one list type $J(l)$ at a time, namely the symmetric difference, either negative list, or either full single list. Define $W,H$ as in Section 3 with $c_l=C_0 k_l$ for a full single list and zero otherwise. If $W>z$ and $H<W/8$, the maximizing list for $W$ satisfies (4). With a fixed tie order, preserving the two entire forward words and starting records by 742 preserves this list. Indeed all true positions and the original inputs are fixed, including the suffix lengths used in this maximization.

As in 634, use $h=\lceil e^{z/100}\rceil$. Intervals with more than $h$ entries in this second table have expected count $O_d(N/h)$. The shorter intervals yield $O(hN)$ candidate pairs in expectation. For each pair compute one maximizing list from the reduced words and original inputs. Conditional on this table, the marks present remain present and every other eligible label is independently restored at rate at least $p/4$. A binomial lower tail bounds the probability of (4) by $e^{-z/32}$. Use bounded depth and the retention probability to transfer back. This proves an exponentially summable tail for $W$ in this case. Otherwise (3) pays for $W$. Since $w(J(l))\le W+H+9c_l$, convexity yields (1) with $C=9C_0$. $\square$

The two experiments start separately from the full sample. No long chain of small trapezoids has to be retained in the second one.
