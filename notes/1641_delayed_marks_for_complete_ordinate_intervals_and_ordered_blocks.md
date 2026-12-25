# 1641　连续高度段与单调排列的整块如何共用延迟标记

2026-12-25 UTC · 手册第 2 问 · [延迟表](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md) · [耦合目标](1639_closure_of_the_permutation_coupling_bound_under_mixed_radix_switches.md#main) · [English proof](#english)

<a id="main"></a>
## 1　任意排列上的整段

排列 $i\mapsto y_i$ 从零编号。一列 $j$ 的标记可放在任意 $(t,y_j)$，其中 $t\ge j$。固定正整数 $k\le n$。给定 $T,a$，满足 $i\le T,\ y_i\ge a$ 的标号称为合格。标号 $i$ 所得的质量在 $[i,T]\times[a,y_i]$ 上计。计数前先使用常数份单位预算，最后统一缩放。

**整段引理。** 每列一份预算即可让每个查询中任意一段全体合格的连续高度，至多有 $3k$ 个标号所得不足 $k$。标记对所有查询和所有高度段同时有效。

将全局高度顺次分成每组 $k$ 个的段。每段的标号全部延迟到本段及下一段里最晚的时刻。只要当前标号所在段和前一段都完整落在所给高度段内，前一段就贡献 $k$。只需排除前 $2k$ 与末 $k$ 个位置。这个结论不要求一段内部按时间单调，也不要求各次查询所用的段属于同一棵树。

## 2　许多段的合并

一列互不相交的块各自在时间和高度上都连续。按时间从早到晚，若高度区间也按单调顺序排列，则同一查询下，整块合格的块连续。在全局整段标记和原位标记之外，将连续小块攒到 $k$，遇到大小至少 $k$ 的块则立即收束一组，选该大块内 $k$ 份预算。高度递增时将所选标记延迟到下一组末尾。高度递减时用下一组的原位标记。这样整条序列上所有整块合格的标号合计至多有 $17k$ 个例外。这里允许大块内部完全乱序。

若许多序列中被选的大块构成无重复的层状族，且嵌套时较小者至多为较大者的一半，则全部大块合计每列只需两份预算。证明见下。下一篇把这一估计用于无深度限制的替换分解。

<a id="english"></a>
# Delayed marks for intervals and ordered blocks

**Abstract.** A single schedule serves every complete interval of ordinates in a permutation. A second schedule handles whole runs of blocks ordered monotonically in both coordinates. Its cost over a laminar family is bounded by a packing argument, even if the depth is unbounded.

## 1. Complete intervals

Let $y$ permute $\{0,\ldots,n-1\}$. One copy of label $j$ may place a unit mark at $(t,y_j)$ for $t\ge j$. Fix an integer $1\le k\le n$. In a query $T,a$ call $i$ eligible if $i\le T$ and $y_i\ge a$. Call it exceptional if it receives fewer than $k$ marks in
$$
                            [i,T]\times[a,y_i].                         \tag{1}
$$
We count copies before rescaling to a [unit delay table](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md).

**Lemma 1.** With one copy per label, for every query each interval of consecutive ordinates all of whose labels are eligible contains at most $3k$ exceptions.

*Proof.* Partition the ordinates from the bottom into groups of $k$, possibly with a smaller last group. Release each group's marks at the latest arrival in that group and the next group combined, ignoring a missing next group. In an eligible interval omit the bottom $2k$ and top $k$ positions, or the whole interval if shorter. For any remaining $i$, its group and the preceding group are contained in the interval, and the preceding group has size $k$. The release time of the latter lies between $i$ and $T$. All its ordinates lie between $a$ and $y_i$. $\square$

This one schedule is shared even by intervals that cross. No hypothesis on the order of arrivals is needed.

## 2. Ordered blocks

A block is a nonempty set of labels consecutive in both time and ordinate. Consider a list of pairwise disjoint blocks ordered by increasing time, whose ordinate intervals are either increasing or decreasing. Gaps are permitted. A block is large if its size is at least $k$.

Form bundles by scanning the list. Close each bundle when its total size first reaches $k$. A final bundle of size less than $k$ may remain. Each closed bundle either has size less than $2k$ with no large block, or ends in one large block preceded by fewer than $k$ labels.

**Lemma 2.** Use the marks of Lemma 1, an original mark at each label, and the following additional marks for the list. For each closed bundle select $k$ copies of labels from its large block if it has one, and from the bundle otherwise. If the list is increasing and a next bundle exists, release these copies at the last arrival of that next bundle. In all queries the number of exceptional labels in wholly eligible blocks of the list is at most $17k$.

*Proof.* The wholly eligible blocks form a consecutive sublist, by intersecting a prefix condition in time with a prefix or suffix condition in ordinate. At either end it may cut a bundle. Each cut bundle contributes at most $4k$ exceptions since it has fewer than $2k$ labels or consists of fewer than $k$ labels followed by a single large block. If that large block is included, Lemma 1 applies. The same bound holds for the first and last closed bundles wholly in the sublist. A short final bundle costs less than $k$.

Every other wholly included closed bundle has both its neighbors closed and wholly included. For an increasing list, the preceding bundle supplies $k$ marks within (1) for each label in the current one. For a decreasing list, use $k$ original marks from the following bundle. This proves the bound $4\cdot4k+k$. $\square$

## 3. Sharing copies between lists

**Lemma 3.** Suppose the large blocks used in the lists are distinct and form a laminar family, with $|B|\le |A|/2$ whenever $B\subsetneq A$. Then the $k$ copies for every large block can be reserved simultaneously out of two copies per label. The two copies of a single label may both be used. If the small blocks of all the lists are pairwise disjoint, a further one copy per label pays for all bundles without a large block.

*Proof.* For each large block $A$ let $m(A)$ count all family members contained in it, including itself. We claim
$$
                            k m(A)\le 2|A|-k.
$$
It holds at a minimal member. With $r\ge2$ maximal proper members $B$ inside $A$, induction and disjointness give $k m(A)\le k+2|A|-rk$. With a single maximal proper member $B$ the bound is $2|B|\le |A|\le 2|A|-k$. Assign copies from the bottom up. After serving all proper members, at least $k$ copies are available inside $A$. The assertion for small blocks follows from disjointness. $\square$

Thus the schedules of all the lists, including the interval and original marks, use at most five copies per label. The per-list exception bound holds simultaneously. The argument only concerns wholly eligible blocks. Partly eligible blocks require a separate count.
