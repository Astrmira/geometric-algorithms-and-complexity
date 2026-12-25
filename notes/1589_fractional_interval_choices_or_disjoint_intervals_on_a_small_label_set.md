# 1589　带标号的区间选择，或在少量标号上留下逐点不交的区间

2026-12-25 UTC · 手册第 2 问 · [名次跳步](1526_jumping_in_sorted_order_at_a_cut_with_lists_depending_on_the_other_marks.md#main) · [四列读数](1585_a_single_normalized_four_column_determinant_at_a_five_dimensional_cut.md#main) · [English proof](#english)

<a id="main"></a>
## 1　问题和结论

$n$ 个标号上有有限多行。每行给出 $q$ 个互不相交的组，每组至少 $s$ 个标号。每次标号 $x$ 在一行出现时，带有 $b$ 个闭区间，各在一条独立的数轴上。记录由标号、数轴编号和该轴上的位置组成，可以带非负权。

要求每行在自己的组内从相应的区间总共收到至少 $s$ 的记录权。设最小总权为 $W$。

**压缩定理。** 可以留下 $O_q(n/s)$ 个标号、至少 $c_{q,b}W/s$ 行，每行每组各留其中一个标号。此后在任何一个标号、同一条轴上，不同行留下的区间两两不交。各轴、各组和行的选取是同时的。

同一条轴上还可以同时允许固定多个区间的并。若保留原点表，则在同阶行数上每组都可以留下至少一半标号，见第 4 节。

这是关于分数选取的定理。单个标号可以收到多份权。同一行不保证每个组都收到权。应用中会同时对长序列的每个短子序列作要求，使许多组都有可用读数。

<a id="english"></a>
# Fractional interval choices and disjoint intervals on a small label set

**Abstract.** A row specifies several large groups of labels, and each label in a group carries one interval on each of a fixed number of lines. If selecting weighted positions to supply a given total to every row is costly, one can compress to one label per group in many rows on a small common ground set. At each surviving label the intervals on each line are disjoint across the rows. The compression loses only a constant depending on the number of groups and lines.

## 1. The covering problem

Take $n$ labels and a finite set of rows. For each row $i$ take disjoint groups $G_{i1},\ldots,G_{iq}$, each of size at least $s\ge1$. Set $E_i=\bigcup_{l=1}^qG_{il}$. For each $x\in E_i$ give $b\ge1$ nonempty bounded closed intervals $I_{ixj}$, one on each of $b$ separate real lines. A record is a triple $(x,j,t)$ with nonnegative weight. Let $W$ be the minimum total weight on records satisfying
$$
           \sum_{x\in E_i}\sum_{j=1}^b\sum_{t\in I_{ixj}} w(x,j,t)
                           \ge s\qquad\text{for every }i.           \tag{1}
$$
Contributions at the same label are added, without truncation. There is no lower bound on each group separately.

**Theorem 1.** Put $\alpha=(1-e^{-1})^q$. There is a subset of at most $2n/(\alpha s)$ labels and a selection of at least
$$
                              \frac{\alpha W}{16qb s}               \tag{2}
$$
rows, retaining one label of each group of each selected row within that subset, such that for any retained label $x$ on any line $j$ the intervals $I_{ixj}$ arising at $x$ are pairwise disjoint. Labels of one row are distinct. No global disjointness between label sets of different rows is required.

**Proof.** Use the endpoints of the finitely many intervals at each label and line as the possible record positions. Indeed any position used can move to the largest left endpoint of the intervals containing it, preserving every contribution. Remove positions in no interval. Finite linear programming duality gives
$$
 \frac Ws=\max\left\{\sum_i y_i:\ y_i\ge0,\quad
               \sum_{i:x\in E_i,\ t\in I_{ixj}}y_i\le1
               \quad\text{for all }x,j,t\right\}.                  \tag{3}
$$
Checking the endpoints suffices for these constraints too. Every $y_i\le1$. Fix an optimum.

Sample labels independently with probability $1/s$. Each row has a sample in every group with probability at least $\alpha$. By Markov's inequality the probability of exceeding the size bound in the theorem is at most $\alpha/2$. Thus some sample of the required size hits all groups of rows of total weight at least $\alpha W/(2s)$. In every such row retain any one sampled label of each group.

For every pair of intervals at the same retained label on the same line that meet, direct a conflict from the shorter interval's row to the longer one's row, breaking ties by any fixed row order. Multiple conflicts may be recorded. A closed interval of at least the given length that meets a given interval contains one of its two endpoints. By (3), for each of the $qb$ intervals of row $i$ the total weight of the rows it points to is at most two. The outgoing neighbors of $i$ thus have total weight at most $2qb$.

Select rows independently with probability $y_i/(4qb)$. Delete a selected row if any of its outgoing neighbors was selected. Conditional on its selection, a row survives with probability at least $1/2$. The survivors have no conflicts and their expected number is at least (2). This proves the theorem. $\square$

## 2. Using the estimate in the reverse direction

Suppose the row data are subject to additional conditions inherited when labels are restricted to a subset and one label per group is retained. If at most $P(m)$ rows can satisfy them with the stated disjointness on at most $m$ labels, then (1) is feasible with cost
$$
                      O_{q,b}\big(s P(\lceil 2n/(\alpha s)\rceil)\big).
$$
In particular $P(m)=O(m^{2-\delta})$ gives $W=O(n(n/s)^{1-\delta})$ for $0<\delta\le1$. In applying this observation one may restrict attention to exactly $s$ labels in each original group.

The directions of conflicts in the proof can differ from label to label. Selecting a single ordering of the rows by interval length would need an additional hypothesis. No such ordering is used.

## 3. Why the groups and weights matter

For a packing on $m$ labels with singleton groups, replace each label by $s$ copies and use the same interval on every copy. Then every record helps at most one row. The exact cost is $s$ times the number of rows, by disjointness and by placing weight $s$ at any one eligible position for each row. Thus the factor $s$ in the reverse estimate cannot be removed for abstract data.

For a row with many ordered groups we may instead make one row of (1) for each $q$-subset of the groups, with the same interval at a label whenever it appears. If a feasible solution is given, fewer than $q$ of the original groups have total weight below $s/q$. Otherwise those groups would violate (1). Consequently one of the $b$ lines supplies weight at least $s/(qb)$ in each of all but $q-1$ groups, with the line allowed to depend on the group. Theorem 1 still applies to the enlarged family, with a selected row retaining just the $q$ groups it used.

## 4. Unions of intervals and large surviving groups

Allow each $I_{ixj}$ to be a union of at most $J$ closed bounded intervals, with at least one component across all lines at each occurrence. On one line, a record at a point of a union contributes once. Theorem 1 holds with the lower bound in (2) divided by $J$. Indeed (3) is still the dual, using the union membership indicator. Direct conflicts for each intersecting pair of components. Each interval points only to rows containing one of its endpoints at this label and line, so the total outgoing weight is at most $2qbJ$. Use selection probability $y_i/(4qbJ)$.

One may also keep the original ground set. Then at least $W/(16qbJs)$ rows can be retained with at least $s/2$ labels in every group, with disjoint unions at each retained label and line. First restrict each group to any $s$ labels, keeping the original dual weights, which remain feasible. Select each row independently with probability $y_i/(8qbJ)$. At each selected row erase a label if any conflict directed out of the row at that label points to another selected row. Conditionally the probability of erasure is at most $1/(4q)$. The expected total number of erased labels of the row is at most $s/4$. With conditional probability at least half no group loses more than $s/2$ labels. Keep only such rows. Every original intersection of two retained occurrences would have directed a conflict from at least one of them, so none remain. The asserted count follows in expectation.
