# 1501　二分区间计费的紧障碍，边界上的路径副本

2026-12-25 UTC · 手册第 2 问 · [树分割](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md) · [区间容量与路径](1421_interval_capacities_and_paths_of_alternative_labels.md#paths) · [有限复算](../experiments/handbook_20261223/interval_credits.py) · [English proof](#english)

<a id="main"></a>
## 1　一次分割的降幅

在 $[s]$ 上取有限带权非空子集族。把每个子集按序号递增读成一条路径，定义 $V(I)$ 为与区间 $I$ 相交的路径总权。对分界 $t$ 写
$$
   D_t(I)=V(I)-\max\{V(I\cap[1,t]),V(I\cap[t+1,s])\}.
$$
它等于只在左段出现的路径权与只在右段出现的路径权的较小者。这里的“只在”仅看 $I$ 内的出现。这个区别决定了下述例子。

设 $s=2^h$，$\mathcal T$ 为标准二分区间树。给各区间非负系数 $\lambda_B$，以
$$
                L=\max_i\sum_{B\ni i}\lambda_B
$$
计量一个序号的最大负担。若每次 $V([s])\ge q$、各单点值至多 $q/4$ 时总能找到一刀使 $\sum_B\lambda_BD_t(B)\ge dq$，则逐次用这一降幅计费可得系数 $L/d$。下文确定这类二分区间计费的最佳阶。全篇对数为二进。

**定理 1。** 单位系数时存在 $V([s])=h+3$、每个单点值为 $3$ 的路径族，使每刀的总降幅恰为 $1$。进一步，对任意非负系数和 $h\ge32$，存在 $V([s])=1$、各单点值 $8/h$ 的路径族，使
$$
                 \max_t\sum_{B\in\mathcal T}\lambda_B D_t(B)
                           \le 2L/h^2 .                              \tag{1}
$$
所以这类证明的最佳系数是 $\Theta(h^2)$。后一结论与[实际树分割的较小上界](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main)相容。定理限制的是固定势的逐次降幅。

## 2　保留边界颜色

每条路径视为一种颜色。给结点 $B$ 一组在它内部出现的颜色 $A_B$，并可指定两组颜色必须分别出现在最左与最右的序号上。根没有指定组。给定本层损失 $d_B$，挑两组不相交且避开指定组的颜色 $P,Q$，各重 $d_B$。左孩子继承 $A_B\setminus Q$，右孩子继承 $A_B\setminus P$。两个外端的指定组照传。在左孩子的最右序号指定 $P$，在右孩子的最左序号指定 $Q$。在叶上放下全部继承颜色。

两子集的并恰为 $A_B$，从叶向上归纳可知每组都实现。恰在 $B$ 的中分处切，$D_t(B)=d_B$。若切口严格在左半内，则右段既含右孩子，也含左孩子最后一个序号，所以仍有全部颜色。切在右半内同理。每道切口只是一处中分，故仅有一个区间贡献。

单位系数时从 $h+3$ 个单位颜色开始，每层 $d_B=1$。非叶至少有四种颜色，最多两种受指定，故能选出所需的两种。叶余三种。即便在某个后代中一种颜色只在切口左侧出现，它在祖先中仍可能有另一份副本出现在右侧，不能把后代的判断追记给祖先。

## 3　任意固定权重

可设 $L=1$，零负担情形直接用归一化的构造并取单位负担的任意系数来选路径。把根颜色作总重一的可分质量，记 $m_B$ 为 $A_B$ 的质量。取
$$
         d_B=\min\left\{m_B-8/h,\ \frac{2}{h(1+h\lambda_B)}\right\}.
$$
两端指定质量合计至多 $4/h$，另选两组所需的质量也至多 $4/h$。在每条从根到叶的路上，$h$ 个非叶的第二项之和至少为一，由柯西不等式及 $\sum\lambda_B\le1$ 即得。因此每叶质量恰为 $8/h$。只做有限次切分，取所有切分的共同细分即得有限路径族。每刀仅有中分的一项，且 $\lambda_B d_B\le2/h^2$，得到 (1)。

反过来，取单位系数，从根每步进入值大的孩子，直到叶。沿路各处中分的降幅之和为根叶之差，至少 $3q/4$。故有一刀降幅至少 $3q/(4h)$，而 $L=h+1$。这给出相反方向的阶。

这些容量也能在记录树上实现。为每条路径设置一个根的孩子，在该孩子内按路径的序号各放一条等于路径权重的记录，并放足够多的分界使不同序号两两分开。根尚未切分时，各孩子在任一区间内都能独立取一条可取的记录。单点总量未超过上限，正好实现 $V$。这只说明状态合法，先前的分界不要求由某一种指定的贪心规则产生。

<a id="english"></a>
# Boundary copies and the limit of binary interval potentials

**Abstract.** A family of weighted increasing paths on the labels defines the value of each interval by the weight of the paths it meets. We show that a fixed nonnegative weighting of a balanced binary interval tree cannot guarantee a large decrease at a single cut. The optimal ratio of maximum label load to guaranteed fractional decrease has order the square of the logarithm of the number of labels. This is a limitation on a proof of the tree marking bound.

## 1. A cut applied to an interval profile

Put $s=2^h$. A path is a nonempty subset of $[s]$ listed in increasing order. For a finite nonnegatively weighted family of paths write $V(I)$ for the weight of those meeting $I$. At a cut $1\le t<s$ put
$$
       D_t(I)=V(I)-\max\{V(I\cap[1,t]), V(I\cap[t+1,s])\}.
$$
This equals the smaller of the two weights belonging exclusively to the left and exclusively to the right, taking account only of occurrences inside $I$.

Let $\mathcal T$ be the complete binary tree of consecutive dyadic intervals on $[s]$, and assign nonnegative coefficients $\lambda_B$ of load
$$
                     L=\max_i\sum_{B\ni i}\lambda_B .
$$
The [interval charging argument](1421_interval_capacities_and_paths_of_alternative_labels.md#english) would give a marking coefficient $L/d$ from a guarantee of a cut decreasing the weighted sum by at least $dq$ whenever the full value reaches $q$ and every singleton has value at most $q/4$.

**Theorem 1.** For unit coefficients there are paths with full value $h+3$ and every singleton of value $3$ such that the sum of the decreases at every cut is exactly one. For arbitrary coefficients and $h\ge32$ there are paths with full value one and every singleton of value $8/h$ such that
$$
              \max_t \sum_{B\in\mathcal T}\lambda_B D_t(B)
                         \le 2L/h^2 .                                \tag{1}
$$
Consequently the best $L/d$ in this argument has order $h^2$. The [tree problem](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#english) itself admits a [smaller upper bound](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#english).

## 2. Prescribing colors at the two ends

Represent paths by colors. At a node $B$ prescribe its set of colors $A_B$, together with two subsets that must occur at its first and last labels respectively. Neither subset is prescribed at the root. For a number $d_B$ choose disjoint subsets $P,Q$ of color mass $d_B$ each avoiding both prescriptions. Give the left child $A_B\setminus Q$ and the right child $A_B\setminus P$. Pass down the two outer prescriptions. Prescribe $P$ at the last label of the left child and $Q$ at the first label of the right child. At each leaf include all its colors.

The two child sets have union $A_B$, so induction from the leaves realizes the prescribed sets. Cutting between the children gives $D_t(B)=d_B$. At a cut strictly inside the left child, the right part contains the entire right child and the last label of the left child. It therefore has all the colors of $B$. The other case is symmetric. Each cut is the dividing cut of exactly one node and thus receives a contribution from that node alone.

For the first assertion start with $h+3$ unit colors and use $d_B=1$ throughout. Each internal node has at least four colors, with at most two protected. Each leaf has three. In particular a color occurring on only one side of a cut in a descendant can have an occurrence on the other side in an ancestor.

## 3. Accounting for arbitrary coefficients

Normalize $L=1$. When $L=0$ use the paths for any coefficients of load one. Use divisible colors of total mass one at the root. For $m_B$ the mass of $A_B$, take
$$
          d_B=\min\left\{m_B-8/h,\ \frac{2}{h(1+h\lambda_B)}\right\}.
$$
The two prescriptions have total mass at most $4/h$ and the two new sets require at most $4/h$. On each root to leaf path the sum of the second terms over its $h$ internal nodes is at least one by Cauchy--Schwarz and $\sum\lambda_B\le1$. Thus the remaining mass at each leaf is exactly $8/h$. The common refinement of the finitely many divisions of the colors gives a finite family. At a cut the only contributing node satisfies $\lambda_B d_B\le2/h^2$, proving (1).

For the reverse bound use unit coefficients. Repeatedly take the child with the larger value. The decreases at the respective dividing cuts, evaluated on the nodes visited, sum to the difference between the root and leaf values. This is at least $3q/4$. Some cut therefore gives at least $3q/(4h)$ and the load is $h+1$.

For the profiles satisfying the singleton cap, a record tree can realize the state. For each path give the root a child with one record of the path weight at every label of the path. Insert cuts there separating every two different labels of that child. Before cutting at the root each child can contribute one record independently in every interval meeting its path. The singleton cap never interferes by construction. Thus these are legal states. The earlier cuts need not be the ones chosen by any particular greedy rule.
