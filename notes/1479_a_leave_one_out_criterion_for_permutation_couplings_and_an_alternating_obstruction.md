# 1479　把排列耦合归约到逐点删去后的单次命中，及交错序列的阻碍

2026-12-25 UTC · 手册第 2 问 · [排列耦合条件](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) · [包含森林](1478_a_strictly_later_hit_from_a_forest_of_unserved_intervals.md#main) · [English proof](#english)

<a id="main"></a>

## 1　删去被询问的点

沿用 [扫描记号](1478_a_strictly_later_hit_from_a_forest_of_unserved_intervals.md#main)。在任意非空子表上，标记规则可随机化，只用子表内的行列，且只依赖两个序。每个标记由一行和一列给出，落在对应两点的逐坐标最小值。行列的期望使用次数均不超过绝对常数 $B\ge1$。对空表不作标记。

给定查询 $(T,a)$，候选为 $i\le T,\ y_i\ge a$。在删去 $i$ 后运行规则。若没有任何标记落入时间与纵坐标的矩形 $[i,T]\times[a,y_i]$，称 $i$ 失败。比较使用原坐标，等价地在子表的对应间隙作比较。以下对数为二进。

**命题 1。** 假如在任意 $m$ 点表和任意固定查询上，逐点删去实验的失败概率之和至多 $A\log(2m)$，其中 $A\ge1$ 为绝对常数，则 [假设 A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) 成立。

**证明。** 设原排列有 $n$ 点，所求例外数严格小于 $h$，且 $L=\log(4n/h)$。取只依赖 $A$ 的大常数 $K$，使
$$
                     A(2+\log(4K))\le K/8 .
$$
若 $h\le4KL$，用单位矩阵，每个候选得到质量一。否则令 $m=\lceil KnL/h\rceil$，故 $m-1<n/4$，且 $\log(2m)\le (2+\log(4K))L$。

均匀抽取 $m-1$ 点成 $S$，运行规则，记所选矩阵为 $Q_S$。对于任一固定查询，先均匀抽取 $m$ 点，再从中均匀删去一点，等价于先取 $S$ 再从余集中均匀取一点。于是
$$
   \sum_{i\ {\rm 候选}}\Pr\{i\notin S,\ Q_S\text{ 未命中 }i\}
       \le {n-m+1\over m} A\log(2m)\le h/8 .                       \tag{1}
$$
每个命中概率小于 $1/2$ 的候选对左端贡献大于 $1/4$，所以这类候选少于 $h$ 个。

矩阵 $n\mathbb E Q_S/(Bm)$ 的每行每列之和至多一。补齐剩余行列质量后，其余候选矩形的质量至少 $n/(2Bm)\ge h/(4BKL)$。矩阵的选择与查询无关。这给出了适用于所有查询的同一个矩阵。

## 2　直接删去时的反例

**命题 2。** [每次删除一棵或两棵最高树的规则](1478_a_strictly_later_hit_from_a_forest_of_unserved_intervals.md#main) 不满足命题 1 的假设。对任意 $r\ge1$，排列
$$
                     1,\ 2r,\ 2,\ 2r-1,\ \ldots,\ r,\ r+1
$$
在查询 $(2r,1)$ 下有至少 $r$ 个逐点删去失败。

**证明。** 写第 $j$ 对为低点 $j$ 和高点 $2r+1-j$。在完整的每对结束时，已到达的低点列都已作为旧列删去。事实上，到达低点时所有旧高点均在其上。随后的高点比所有旧高点更低，它自己的标记截断旧区间后，其下只有刚到达的低点根，恰被删除。

现在删去任意低点 $j$。此前的所有低点已经用完。此后到达的所有列都高于 $j$，仍存的旧高点也高于 $j$。规则在删去位置之后不可能发出高度至多 $j$ 的标记。每个低点都失败。

这排除了对这条具体规则直接应用命题 1。完整表的严格晚到结论仍成立，其他规则以及直接的多次命中构造都未被排除。

<a id="english"></a>

# A leave-one-out criterion for permutation couplings and an alternating obstruction

**Abstract.** A rule on subpermutations suffices for the permutation coupling estimate if the sum of individual failure probabilities after leaving out the tested point is logarithmic. We prove the implication by sampling. The online forest that guarantees one strictly later hit on the full input can fail linearly many of the deletion tests.

## 1. Deleting the tested point

Use the [scanning convention](1478_a_strictly_later_hit_from_a_forest_of_unserved_intervals.md#english). On any subpermutation a rule, possibly randomized, marks coordinatewise minima of pairs of its points. It uses only the two orders. Each row and column has expected load at most an absolute $B\ge1$. An empty input produces no marks.

Fix $(T,a)$. For each eligible $i\le T$ with $y_i\ge a$, delete $i$ and run the rule. Count a failure if no mark lies in $[i,T]\times[a,y_i]$ in time and ordinate coordinates. Comparisons are made in the original coordinates, or equivalently using the induced gaps. All logarithms are binary.

**Proposition 1.** Suppose that on every input of size $m\ge1$ and for every fixed query the sum of the failure probabilities in these individual deletion tests is at most $A\log(2m)$, where $A\ge1$ is absolute. Then [Hypothesis A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english) holds.

*Proof.* For the original permutation of size $n$ and the prescribed parameter $h$, set $L=\log(4n/h)$. Choose a constant $K\ge1$ so large that
$$
                     A(2+\log(4K))\le K/8 .
$$
For $h\le4KL$ use the identity matrix, giving each eligible rectangle mass one. Otherwise take $m=\lceil KnL/h\rceil$. We have $m-1<n/4$ and $\log(2m)\le (2+\log(4K))L$.

Draw $m-1$ points uniformly without replacement to form $S$ and let $Q_S$ be the resulting matrix of marks, extended by zeros. Drawing $m$ points and then deleting one of them uniformly has the same joint law of the retained set and the deleted point as drawing $S$ and then selecting a uniform point outside it. For any fixed query this gives
$$
    \sum_{i\ {\rm eligible}}\Pr\{i\notin S,\ Q_S\text{ misses }i\}
       \le {n-m+1\over m} A\log(2m)\le h/8 .                       \tag{1}
$$
An eligible point with hit probability below $1/2$ contributes more than $1/4$ to the left side. Hence fewer than $h$ points have such low probability.

Every row and column of $n\mathbb E Q_S/(Bm)$ has mass at most one. Complete the residual margins to obtain a doubly stochastic matrix. All remaining eligible rectangles get mass at least $n/(2Bm)\ge h/(4BKL)$. The same matrix works for all queries since its construction is independent of the query. $\square$

## 2. An alternating obstruction

**Proposition 2.** The [rule deleting one or two tallest roots](1478_a_strictly_later_hit_from_a_forest_of_unserved_intervals.md#english) fails the assumption of Proposition 1. For each $r\ge1$ the permutation
$$
                     1,\ 2r,\ 2,\ 2r-1,\ \ldots,\ r,\ r+1
$$
has at least $r$ failures for the query $(2r,1)$.

*Proof.* Call $j$ the low entry and $2r+1-j$ the high entry of pair $j$. After each complete pair every low entry seen so far has already been used as an older column and removed. Indeed all previous high entries are above the current low entry. The following high entry is lower than all previous high entries. After applying its own mark, the only root below it is the new low entry, which gets deleted.

Delete a low entry $j$. All earlier low columns have already been used. All later entries and all remaining earlier high entries are above $j$. Thus no subsequent mark has ordinate at most $j$. This proves failure for every low entry. $\square$

The obstruction concerns this particular way of passing from one hit to many. It leaves both the full-input theorem and the possibility of other rules intact.
