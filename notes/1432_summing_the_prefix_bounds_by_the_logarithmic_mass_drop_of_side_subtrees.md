# 1432　按旁支的对数质量差相加，树分割费用降至一次对数乘二重对数

2026-12-24 UTC · 手册第 2 问 · [原问题](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#main) · [任意批次前缀](1431_prefix_cuts_with_cost_logarithmic_in_the_number_of_arrival_times.md#compress) · [English proof](#english)

<a id="main"></a>

## 1　结论和超重结点

对序号取自 $1,\ldots,s$ 的任意带权有根森林，记原始总权为 $U$。要求每个子树内，任何总权至少 $q$、各序号至多 $q/4$ 的选权都被本子树的某个分界分开。

**定理。** 所需记号数至多
$$
                O\left((U/q)\log(2s)\log\log(4s)\right).            \tag{1}
$$
不要求记录按序排列。下界为 $\Omega((U/q)\log s)$，见 1424。只用经典矩形强网时，上界再乘 $O(\log\log(4s))$。以下对数均取二进。

可二元化参数森林，最后把增设结点上的记号放到原合并结点。每个结点的质量为其全部记录原始权。$s=1$ 或 $U<q$ 均无需处理。暂时只看质量至少 $sq$ 的结点。从极小这样的结点以及两个孩子都达到 $sq$ 的合并处分别开始向上分链。链数 $O(U/(sq))$。每条链起点放齐所有分界，费用 $O(U/q)$。这样，链起点整棵子树在任何未分开的选择中只供给一个序号，权至多 $q/4$。

除了起点外，每次向上合并只添一个较小旁支。把它们按加入次序当成批次，用 1431，门槛 $w=q/2$，每个记号放在相应加入结点。若某个链上前缀有未分开的选择，从旁支中第一批被选的记录取锚序号。所有异于锚的所选旁支记录都不能被阻断，因为相应分界生效时锚记录已经加入。旁支贡献小于 $q/2+q/4$，再加起点的 $q/4$ 仍不足 $q$。没有旁支被选时结论直接成立。这些旁支在全部超重链之间彼此不交，故费用合计为 $O((U/q)\log(2s))$。

<a id="classes"></a>

## 2　中等质量的链

把质量在 $[q,sq)$ 的结点按 $\lfloor\log(M/q)\rfloor$ 分级。同一级的相连分量是链，因为同级结点的两个孩子不能同时在该级。对每条链，把最底下结点的整棵子树作为首批，之后每次向上合并添加的旁支作为下一批。略去空批。设链顶总质量为 $M$，各批质量为 $u_i$，则 $\sum_i u_i=M$。

取 $u_i<q$ 的批次组成一个子表，用 1431 第 2 节门槛 $q/4$。费用至多
$$
                 O\left(\sum_{u_i<q}{u_i\over q}
                                      \log(4M/q)\right).           \tag{2}
$$
对其余批次记
$$
             d_i=1+\log(M/u_i),\qquad
             2^j\le d_i<2^{j+1}.
$$
非空类别总数为 $g=O(\log\log(4s))$，至少有首批。第 $j$ 类批次数不超过 $2^{2^{j+1}}$，因为每批权超过 $M2^{-2^{j+1}}$。在每一类按原次序用 1431 的**批次数**版本，门槛 $q/(4g)$，总费用
$$
                        O\left({g\over q}\sum_{u_i\ge q}u_i d_i\right).
                                                                        \tag{3}
$$
这里没有对每类再次付一个 $\log g$。

对同一项漏掉的选择，**所有子表使用同一个锚序号**，取整条链当前前缀中第一批被选记录的一项。对每张子表用不晚于截止时间的最后一批作为其截止，没有则跳过。该锚不必出现在子表内。若一条被选的异序号记录被本子表的记号阻断，放置记号的原结点包含锚记录和该记录，矛盾。于是未分开选择的异序号权小于 $q/4+g\cdot q/(4g)=q/2$，锚序号合计至多 $q/4$。

<a id="sum"></a>

## 3　跨链合计

给原始记录逐项分摊 (2)、(3)。每单位权只需支付常数乘
$$
     {\log\log(4s)\over q}
             \sum_{\rm 链}\left(1+\log{M\over \max(q,u_i)}\right).
$$
对给定记录，涉及的链沿祖先路径排列，每级至多一条。后一链中包含它的批次至少有前一链顶的质量，因为前一整棵子树都在这一批。对数和望远镜消去后至多 $\log s$，链数也为 $O(\log(2s))$。加上超重部分即为 (1)。$\square$

<a id="english"></a>

## English proof

For the marking problem of Note 1420 the cost is $O((U/q)\log(2s)\log\log(4s))$, with no restriction on the leaf order. Use binary logarithms. Binary refinements can be removed by moving marks to the original merging node.

For subtree masses at least $sq$ start upward paths at minimal such nodes and mergers with two such children. There are $O(U/(sq))$ paths. Put all cuts at each path start, so that at most $q/4$ of any unseparated selection comes from its starting subtree. Use the side subtrees added along the path as batches in Note 1431 with threshold $q/2$. Put marks at the corresponding merging nodes. Taking an anchor label from the earliest selected side batch rules out weight $q/2$ or more at other labels in the side batches, since at each blocking mark the anchor record is already present. Including the anchor label and the starting subtree still gives less than $q$. These side subtrees are disjoint over all heavy paths, giving $O((U/q)\log(2s))$ marks in total for this part.

For subtree masses in $[q,sq)$ group nodes by the floor of the logarithm of their mass divided by $q$. Each connected component of a level is a path. Its initial batch is the entire bottom subtree, followed by successive side additions. Let $M$ be the top mass and $u_i$ the batch masses, ignoring zero masses. Group batches smaller than $q$ together. The prefix bound in terms of total weight at threshold $q/4$ costs $O(\sum_{u_i<q}(u_i/q)\log(4M/q))$.

For $u_i\ge q$ put $d_i=1+\log(M/u_i)$ and form classes $2^j\le d_i<2^{j+1}$. There are $g=O(\log\log(4s))$ nonempty classes. In class $j$ there are at most $2^{2^{j+1}}$ batches. Apply the batch-count version of Note 1431 within each class at threshold $q/(4g)$, for a total cost $O((g/q)\sum_{u_i\ge q}u_i d_i)$.

A single anchor from the first selected batch in the whole prefix works in every class, even in those not containing that record. Use each class up to the same original cutoff time. Every blocked selected record of different label would be separated from the anchor at the corresponding original node. The total at other labels is therefore less than $q/2$ and the anchor label contributes at most $q/4$.

For a fixed record there is at most one path per mass level. Its batch on the next path contains the entire preceding top subtree. Thus the sum of $\log(M/\max(q,u_i))$ over these paths is at most $\log s$. Charging the displayed costs per unit of original weight proves the bound.
