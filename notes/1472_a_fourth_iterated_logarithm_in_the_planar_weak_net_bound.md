# 1472　一般平面凸集弱网的上界中，将三重对数换成四重对数

2026-12-25 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [单端熵界](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main) · [上一次平面上界](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#main) · [平面下界](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md#main) · [English proof](#english)

<a id="main"></a>

## 1　任意点集上的上界

设 $\log^{(i)}$ 为第 $i$ 次迭代对数，$R=1/\varepsilon$。任意平面有限支撑概率关于全体凸集的弱网，在 $R$ 充分大时均可取为
$$
         \boxed{\displaystyle O\left(R^{3/2}\log R\,
                         \sqrt{\log^{(2)}R\,\log^{(4)}R}\right)} .
$$
相较[此前上界](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#main)，节省的因子是 $\sqrt{\log^{(3)}R/\log^{(4)}R}$，趋于无穷。下界的主幂仍为一。没有限制点的位数、方向分布或一般位置。

## 2　为何对数少一层

给每批到达的记录一个时间。若按权重抽记录，时间熵为 $H_t$，总权为 $U$。对任意截止时间及任意锚序号，用门槛 $w$ 阻断前缀中异于锚的记录，所需记号数为
$$
                   O\big((U/w)(1+H_t)\,(1+\log^{(3)}(16U/w))\big)
$$
其中 $U\ge w$。这是[新的矩形估计](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main)经极小极大与[线性弱矩形网](../paper/geometric-transversals/chapters/06-rectangles.tex)得到的。在[参数树分链](1432_summing_the_prefix_bounds_by_the_logarithmic_mass_drop_of_side_subtrees.md#main)中，大批次可以整条链一起处理，逐单位权只需支付其批次相对质量的负对数。小批次另用总重量的对数界。

序号数为 $s$ 的参数树因而只需 $O((U/q)\log(2s)(1+\log^{(3)}(16s)))$ 个记号。平面递推取 $s$ 为 $\log R$ 的三次量级，树上的三重对数到平面成为四重对数。下文列出所用几何引理与全部参数替换。

<a id="english"></a>

# A fourth iterated logarithm in the planar weak net bound

**Abstract.** For convex sets under an arbitrary finitely supported planar probability we obtain weak nets of size
$$
              O\left(R^{3/2}\log R\,
                      \sqrt{\log^{(2)}R\,\log^{(4)}R}\right)
$$
at mass threshold $1/R$, for sufficiently large $R$. The superscript in parentheses denotes iteration. We use a one-sided entropy inequality for rectangle selection and sum the resulting costs along paths in a tree. This replaces the third iterated logarithm in the earlier bound by the fourth.

## 1. Marking prefixes

All logarithms are binary. Use
$$
                     g(t)=1+\log^{(3)}(16t)\qquad(t\ge1).
$$
A weighted record has an arrival time $i$ and an integer label $a$ in $[s]$. Total weight is $U$. A mark $(j,t)$ blocks it for a cutoff $T'$ and an anchor label $x$ if
$$
                         i\le j\le T',\qquad
                         \min(a,x)\le t<\max(a,x).
$$
Consider the weight in the prefix $i\le T'$ on labels different from $x$ that is not blocked. Write $H_t$ for the entropy of the arrival time of a record sampled in proportion to weight.

**Lemma 1.** For $U\ge w>0$, using
$$
                      O((U/w)(1+H_t)g(U/w))                          \tag{1}
$$
marks makes this weight less than $w$ for every query. For $U<w$ no marks are needed.

*Proof.* For $a>x$ use the site $(i,a-1)$ with its probability under normalized record weights, and corner $(T',x)$. The allowed marks form their closed rectangle. Put $\alpha=w/(2U)$. As in the [common-corner argument](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#english), take a test consisting of a query and subweights on its eligible records, bounded by their probabilities and of total $\alpha$. The payoff at a point is the sum of subweights whose rectangles contain it.

For any law on tests the expected payoff is the depth function for weighted pairs of total $\alpha$, bounded in weight by products of the record law and the query marginal. The [one-sided entropy theorem](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#english) gives some point with expected payoff at least
$$
                          c\alpha^2/((1+H_t)g(U/w)).
$$
The source law includes all records, including those ineligible for a particular query. Finite minimax gives a single probability on points with this guarantee for every test. Only grid points and vertices of the subweight polytopes are needed. If there are no tests, no marks are required in this direction.

For each query the total probability of eligible records whose rectangles have point probability below $c\alpha/((1+H_t)g(U/w))$ is less than $\alpha$, or a test on them contradicts the guarantee. The [linear weak rectangle net of Chapter 6](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/paper/geometric-transversals/chapters/06-rectangles.tex) hits all rectangles above or at this threshold for the common probability at the cost in (1). Round down both coordinates, preserving membership in rectangles with integer endpoints, and omit unused marks. Reverse the label order for $a<x$ and add the two bounds. $\square$

## 2. The parameter tree

Use weighted records at the leaves of a rooted forest. A mark at a node cuts between two consecutive labels and separates two records in its subtree on opposite sides. We require that in every subtree, every selection of total weight at least $q$ with weights bounded by the original ones and at most $q/4$ per label has two positively selected records separated by a mark within that subtree.

**Lemma 2.** This is possible with
$$
                  O((U/q)\log(2s)g(s))                              \tag{2}
$$
marks. There is no restriction on record order.

*Proof.* We give the modification of the [path decomposition](1432_summing_the_prefix_bounds_by_the_logarithmic_mass_drop_of_side_subtrees.md#english). Use binary refinement, moving marks at inserted nodes to the original merging node at the end. Mass means original subtree weight. The cases $s=1$ and $U<q$ are immediate.

For nodes of mass at least $sq$ start upward paths at minimal such nodes and at mergers of two such children. There are $O(U/(sq))$ paths. Put every cut at each path start, limiting its entire contribution to any unseparated selection to a single label. Use the successive side subtrees along each path as batches. Apply the [label-count version of the prefix bound](1431_prefix_cuts_with_cost_logarithmic_in_the_number_of_arrival_times.md#english) at threshold $q/2$. This costs $O((U/q)\log(2s))$ in all since the side subtrees are disjoint across these paths. An anchor from the first selected side batch leaves less than $q/2$ at other labels, because the anchor has already arrived at any blocking mark. Including the anchor label and the starting subtree adds at most $q/2$. If no side batch contributes then the starting subtree alone is insufficient.

For nodes of mass in $[q,sq)$ take connected components at each fixed value of the floor of the logarithm of mass divided by $q$. Each is a path. Take the entire starting subtree as the initial batch and the successive side additions as further batches. Let $M<sq$ be the top mass and $u_i$ the positive batch masses.

For the batches of mass below $q$ together, the [total-weight prefix bound](1431_prefix_cuts_with_cost_logarithmic_in_the_number_of_arrival_times.md#english) at threshold $q/4$ costs
$$
                    O\left(\sum_{u_i<q}(u_i/q)\log(4M/q)\right).
$$
For the remaining batches use Lemma 1 at threshold $q/4$ on their single ordered list. With $V=\sum_{u_i\ge q}u_i$ their time entropy multiplied by $V$ equals $\sum_{u_i\ge q}u_i\log(V/u_i)$. Thus the cost is at most
$$
                  C g(s)\sum_{u_i\ge q}(u_i/q)(1+\log(M/u_i)).
$$
We used $g(4s)=O(g(s))$. Place marks at the corresponding nodes. In both lists use the same anchor from the first selected batch in the complete prefix and the cutoff induced on that list. Any blocked selected record at another label would be separated from the anchor. Hence an unseparated selection has less than $q/2$ away from that label and at most $q/4$ on it.

Each record is charged on at most one path per mass level. Its batch on the next path contains the preceding top subtree. Therefore its sum of $\log(M/\max(q,u_i))$ over all these paths is at most $\log s$. There are $O(\log(2s))$ paths on its route. This proves (2). $\square$

## 3. The planar bound

Let $f_2(R)$ denote the worst minimum size of a weak $1/R$-net for all convex sets on a finitely supported planar probability.

**Theorem 3.** For sufficiently large $R$,
$$
                f_2(R)=O\left(R^{3/2}\log R
                        \sqrt{\log^{(2)}R\,\log^{(4)}R}\right).     \tag{3}
$$

*Proof.* We use the [planar reduction, Lemmas 2b through 6 and Section 7](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english). We specify the substitution and recurrence. In Lemma 2b the only use of its parameter $D(s)^2$ is the coefficient of $U/q$ in the forest estimate. Taking (2) gives
$$
                       D(s)^2=\log(2s)g(s).
$$
The conversion at each mark uses two points just as before. Lemmas 3 through 5 have no dependence on this coefficient. In Lemma 6 it multiplies the term $U r T/k^2$, where $k$ is the input selection threshold, $r$ the arrangement sample size and $T=\lceil\log(2R)\rceil$. In particular the per-strip cap there uses the fixed geometric constant $7000^2$ and does not change.

Choose constants $B,C,M$ in the order of Section 7 of that reduction, with $B$ large, $C$ large in terms of $B$ and $M$ large in terms of both. Put
$$
     E=\sqrt{\log(2T)g(T)},\qquad
     s=2^{\lceil\log(MT^3)\rceil},\qquad
     r=\lceil\sqrt R\,E\rceil .
$$
Eventually $s\le r$ and $D(s)^2=O_M(E^2)$. The group pair weights in each of the fixed number of slabs total at most $n^2/r^2$ on an equal-weight input of $n$ points with $k=\lceil n/R\rceil$. The nonrecursive cost is therefore
$$
     O\left(RrT+r^2+R^{5/4}+\frac{R^2 T E^2}{r}\right)
                                =O(R^{3/2}TE).
$$
The recursive costs consist of $B$ calls at parameter $200R/B$ and $Bs$ calls at $2CTR/(Bs)$, allowing for rounding. By monotonicity of $TE$ their coefficients relative to $R^{3/2}TE$ are at most $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$, respectively. Each can be made less than $1/4$, with both parameters at most $R/2$ for large $R$. The quadratic estimate at bounded $R$ initializes induction. Replication, small perturbations and rational approximation of input probabilities are as in the cited reduction, costing only a constant factor. Since $g(T)=O(\log^{(4)}R)$ for sufficiently large $R$, (3) follows. $\square$

The [planar lower bound](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md#english) still has leading power one. The sharp order in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remains open.
