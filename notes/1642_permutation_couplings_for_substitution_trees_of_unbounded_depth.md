# 1642　任意深度替换树上的排列耦合界

2026-12-25 UTC · 手册第 2 问 · [整段与有序块](1641_delayed_marks_for_complete_ordinate_intervals_and_ordered_blocks.md#main) · [由延迟到耦合](1639_closure_of_the_permutation_coupling_bound_under_mixed_radix_switches.md#main) · [假设 A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md) · [English proof](#english)

<a id="main"></a>
## 1　定理

排列用一棵树分解。根含全部标号，叶是单个标号，各内部结点分成至少两个儿子，每个结点在时间和高度两种次序中都是连续段。将各儿子按时间排序，再看它们的高度次序，得到该结点的商排列。

**定理。** 若每个商排列都能分成至多 $d$ 条单调子列，方向可以各自选择，则整张排列满足 [耦合假设 A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md)，常数只依赖 $d$。树高、分支数、各块的大小比都不限。

这包括全部可分排列和所有有界分支的替换树。例如可分排列可用二叉树表示，任意长的直和与斜和交替链都允许。它也允许无界多个儿子在几条方向不同的单调子列间穿插。尚不能把任意商排列当成固定 $d$ 的情形。

## 2　为什么不会逐层损失

固定 $k$，每次沿最大儿子向下走。把一条重路径上从旁边分出的所有轻儿子，按它们在重儿子的左或右、下或上分到四类。同一类在每层合成一组，跨层各组在两个坐标中都有序。组内只用一次商排列的分解。组间再用一次有序块的计数。各组本身可能有空隙，但同类不同组的投影区间不交。

全体轻儿子中的大块嵌套一次就缩小至少一半。同类分组构成的集合跨两次嵌套也缩小至少一半。因此从每列十份预算就能同时完成所有层的标记。查询时只有两个边界能进入部分合格的轻儿子。每个边界沿轻边走 $O(\log(2n/k))$ 次。合起来得到阈值 $k/10$ 下 $O(dk\log(2n/k))$ 个例外。再应用一次反射逆排列的转换即可。

<a id="english"></a>
# Permutation couplings on substitution trees

**Abstract.** The permutation coupling estimate holds on substitution trees of arbitrary depth when each quotient is a union of at most $d$ monotone subsequences. The bound depends only on $d$. We use heavy paths twice locally, first ordering the light children within each quadrant, then ordering the groups in that quadrant across levels. The schedule uses ten copies of each label before normalization.

## 1. Statement

A substitution tree of a permutation $i\mapsto y_i$ has the full set of $n$ labels at the root and singletons at the leaves. Each internal node is partitioned into at least two children. Every node is an interval in both orders. The quotient at a node records the order of the children's ordinate intervals when read by increasing time. We allow unbounded arity and arbitrary relative sizes.

**Theorem 1.** Suppose each quotient can be partitioned into at most $d$ monotone subsequences, each with its own choice of direction. Then the full permutation has [property $\mathcal C(c_d)$](1639_closure_of_the_permutation_coupling_bound_under_mixed_radix_switches.md) for some $c_d>0$ depending only on $d$.

Explicitly, for every $1\le h\le n$ there is a doubly stochastic matrix on the labels, placing entry $(i,j)$ at $(\max(i,j),\min(y_i,y_j))$, such that in every query $T,a$ fewer than $h$ indices satisfy
$$
             i\le T,\quad y_i\ge a,\quad
             \text{mass on }[i,T]\times[a,y_i]
                       <c_d h/\log_2(4n/h).
$$
In particular all separable permutations, obtained by direct and skew sums, qualify with $d=1$. Trees of bounded arity also qualify.

## 2. Two orders of blocks on a heavy path

Fix an integer $1\le k\le n$. Stop at nodes of size less than $k$ and at leaves. At each remaining internal node choose a child of maximum size as heavy and call the others light. Each light child has at most half the parent's size. Follow heavy edges to form paths, each beginning at the root or a light child. A path ends in a node of size at most $k$.

At every internal node of a path, split the light children into four quadrants according to their position before or after the heavy child in time and below or above it in ordinate. A **group** is the union of the light children in one nonempty quadrant at one node. Use two levels of lists.

1. Within a group partition the light children into at most $d$ lists ordered monotonically in both coordinates, using the quotient.
2. For each path and each fixed quadrant, the groups at different nodes of the path form one list with disjoint bounding intervals ordered monotonically in both coordinates. Indeed all later nodes are contained in the current heavy child. Sort this list by increasing time.

We use the [three lemmas on intervals and ordered blocks](1641_delayed_marks_for_complete_ordinate_intervals_and_ordered_blocks.md). Give each label one interval mark and one original mark. Apply the bundle schedule of Lemma 2 to each first-level list. In each group the total number of exceptions among wholly eligible light children is at most $17dk$, even if some other children are only partly eligible. The threshold for now is $k$.

Apply the same bundle rule to the second-level lists, using the sizes of the groups. A group may have gaps. Its bounding intervals are disjoint from those of every other group in the list in both coordinates. Thus wholly eligible groups still form a consecutive sublist. A wholly eligible group has at most $17dk$ exceptions by the first level. In the proof of Lemma 2 each of the at most four boundary bundles now costs at most $(17d+1)k$ and a final short bundle costs at most $k$. Interior bundles are covered in exactly the same way by their neighbors. Hence the wholly eligible groups in a list cost at most $(68d+5)k$.

At most two groups of that list are partly eligible. Indeed a group with both an eligible and an ineligible label must straddle one of the two query cuts. Their wholly eligible children contribute at most $34dk$ more. Summing over quadrants, the wholly eligible light children along one heavy path cost at most $(408d+20)k$.

## 3. A single schedule for all the paths

A large set has at least $k$ labels. At the first level the large light children form a laminar family. Under proper inclusion their sizes drop by at least a factor of two, since the smaller is light at its parent inside the larger. Small light children are disjoint, since we stop below $k$. By Lemma 3 another three copies per label pay for all first-level lists.

All groups together are laminar. A later group meeting an earlier one at a proper ancestor node must lie inside one of its light children. Moreover, if
$$
                           G_2\subsetneq G_1\subsetneq G_0
$$
are groups, then $G_2$ lies in a light child of the node forming $G_1$, and that node lies inside $G_0$. Hence $|G_2|\le|G_0|/2$. The large groups can therefore be split by parity of the number of strict containing large groups into two laminar families to which Lemma 3 applies. Small groups are disjoint, since no light child in such a group can be subdivided. These schedules require another five copies per label. In total the cost is at most $2+3+5=10$.

## 4. Query and conversion

Visit the root path and descend into the paths of partly eligible light children of size at least $k$. Charge the terminal node of each visited path at most $k$. At each path there are at most two partly eligible light children of size less than $k$, costing at most $2k$ altogether, since the light children along a path are pairwise disjoint in both coordinates. The remaining eligible labels are covered by the preceding counts or by descent.

Every descent straddles one of the two fixed query cuts. For either cut the light children straddling it form a chain of sets whose sizes at least halve. Thus the number of visited paths is at most $1+2\lfloor\log_2(n/k)\rfloor$. Divide all weights by ten and fill any remaining budget at the original label. We have a single delay table with at most
$$
                   (408d+23)k(1+2\lfloor\log_2(n/k)\rfloor)
$$
exceptions at threshold $k/10$.

For completeness, put $L=\log_2(4n/h)$ and $k=\lfloor\eta h/L\rfloor$ with $\eta>0$ sufficiently small in terms of $d$. For positive $k$ the bound is less than $h$, since $k\ge\eta h/(2L)$ and $\eta(1+\log_2(L/\eta)/L)$ tends uniformly to zero for $L\ge2$. The threshold is at least $\eta h/(20L)$. For zero $k$ the identity suffices. The reflected inverse $y^\star(t)=n-1-y^{-1}(n-1-t)$ has the same tree property by exchanging and reversing the two orders. [Lemma 1 on the reflected inverse](1639_closure_of_the_permutation_coupling_bound_under_mixed_radix_switches.md) now gives the claimed coupling. $\square$

The conclusion concerns [Hypothesis A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md) on this class. A one-node quotient can be any permutation, and no absolute bound on the number of monotone subsequences exists for all such quotients.
