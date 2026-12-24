# 1422　单条主链已经迫使对数费用，均衡树上的上界只用一次对数

2026-12-24 UTC · 手册第 2 问 · [分割问题](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#main) · [通用上界](1421_interval_capacities_and_paths_of_alternative_labels.md#main) · [English proof](#english)

<a id="main"></a>

## 1　逐批到达的等权记录

考虑 1420 的树分割问题。令 $s$ 充分大，$m=s^2$。依次到达 $m$ 批，每批的 $s$ 个序号各一条权重 $1/s$ 的记录。树中有一条主链 $A_1\subset\cdots\subset A_m$，$A_i$ 恰有前 $i$ 批。其余结点都在单批以内。取自然对数，令 $q=(\ln s)/100$。总权 $U=m$。

**命题。** 任何可行方案至少需要 $m/4$ 个记号，因而 $B(s)=\Omega(\log s)$。甚至把每个序号的上限从 $q/4$ 降到 $q/\sqrt s$ 也成立。

假设记号总数小于 $m/4$。把主链记号记在相应的批次，把其余记号记在所在批次。令 $M_i$ 为前 $i$ 批记号数，$M_0=0$。取 $T$ 使 $M_T-T$ 在 $0,\ldots,m$ 中最小，则 $T>3m/4$，且以 $T$ 结尾的任意连续 $h$ 批至多有 $h$ 个记号。

令 $H=\lfloor\sqrt s\rfloor$，任选一个锚序号 $x$。在第 $T-h+1$ 批，$1\le h\le H$，用最后 $h$ 批上的全部分界划分序号，选取含 $x$ 的那块上全部记录。对主链上的任一记号，能受它作用的所有已选记录都在它包含 $x$ 的一侧。批内记号也如此，故这份选择在 $A_T$ 内未被分开。

均匀随机取 $x$。任一批对应的划分至多有 $h+1$ 块，设块长为 $s_i$。该批所取权的期望为 $\sum_i(s_i/s)^2\ge1/(h+1)$。故存在 $x$ 使总权至少 $\sum_{h=1}^H1/(h+1)>q$。同一序号至多供给 $H/s\le1/\sqrt s$，也满足更小的上限，矛盾。

这批选择不要求沿主链按序号递增。这个下界只针对 1420 的抽象任务，不能用来限制所有几何证明。

<a id="balanced"></a>

## 2　按质量均衡的树

设 $0<\theta<1$ 固定。若每次从质量至少 $q$ 的结点下行到质量至少 $q$ 的孩子，质量都降到至多原来的 $\theta$ 倍，则可用
$$
              O_\theta\big((U/q)\log(2s)\big)
$$
个记号。这里质量为子树记录的原始权和。

在每个质量 $M\ge q$ 的结点，把每个序号的权截为至多 $q/4$。按序号贪心分块，每轮刚到 $q/2$ 就封块，余段单列。各块权小于 $q$，记下块间分界即可。花费至多 $\min(s,2M/q)$。按记录原始权平摊，结点上每单位权的费用至多 $\min(s/M,2/q)$。沿一条路径，$q\le M\le sq$ 仅有 $O_\theta(\log(2s))$ 项，$M>sq$ 部分的费用由几何级数给出 $O_\theta(1/q)$。加总即得。

同样的估计适用于每个质量倍增区间在任一路径上至多出现固定次的情形。第 1 节的主链显然超出了这一范围。

<a id="english"></a>

## English proof

For the unrestricted marking problem of Note 1420 take $m=s^2$ batches, each having one record of weight $1/s$ at each label. Let a spine node $A_i$ contain the first $i$ batches, and all off-spine nodes be within a single batch. Put $q=(\ln s)/100$ for sufficiently large $s$. At least $m/4$ marks are needed even with label cap $q/\sqrt s$.

Otherwise charge each spine mark to its index and all other marks to their batch. Let $M_i$ count charges through batch $i$, including $M_0=0$. At a minimum of $M_T-T$ we have $T>3m/4$ and the last $h$ batches ending at $T$ have at most $h$ charges for each $1\le h\le T$.

Fix an anchor label $x$. In batch $T-h+1$, for $1\le h\le H=\lfloor\sqrt{s}\rfloor$, take all records in the block containing $x$ after all cuts charged to those last $h$ batches. This choice is unseparated in $A_T$, since all selected records affected by a mark lie on the side of the anchor. For uniform $x$ each batch contributes in expectation the sum of squares of the block fractions, at least $1/(h+1)$. Some anchor gives more than $q$ in total, with at most $H/s\le1/\sqrt s$ per label. This proves the logarithmic lower bound for the abstract problem. The selections need not be increasing along the spine.

For comparison suppose every child of mass at least $q$ has at most a fixed fraction $\theta<1$ of the parent's mass. At each node of mass $M\ge q$ cap the original total per label at $q/4$ and end successive blocks as soon as their capped weight reaches $q/2$. Mark the boundaries. Each block has weight below $q$ and the cost is at most $\min(s,2M/q)$. Charge this proportionally to the original mass. Per unit mass there are $O_\theta(\log(2s))$ ancestors of mass between $q$ and $sq$, each costing at most $2/q$. Above that range the charges $s/M$ sum geometrically to $O_\theta(1/q)$. The same estimate holds under bounded multiplicity of each dyadic mass range on every path.
