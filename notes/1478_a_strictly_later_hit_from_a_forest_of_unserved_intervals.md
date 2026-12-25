# 1478　用未命中区间的包含森林保证严格晚于到达时刻的一次命中

2026-12-25 UTC · 手册第 2 问 · [排列耦合条件](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) · [双终点检验](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　排除本行的命中

将排列点按横坐标从大到小编号，记 $z_i=(n+1-i,y_i)$，纵坐标为 $1,\ldots,n$ 的一个排列。行 $t$ 到达时可以取 $c\le t$ 且 $y_c\le y_t$，在 $(t,y_c)$ 做一个标记。时间坐标换回原横坐标后，标记就是 $z_t\wedge z_c$。对任意 $T,a$，称 $i\le T$ 且 $y_i\ge a$ 的点为候选。

**定理 1。** 有一个在线规则，每行做本行标记 $(t,y_t)$，再至多使用两个旧列，每个列作为旧列至多用一次。对每个前缀 $T\ge1$ 和每个 $a$，除至多 $\log_2(2T)$ 个候选外，每个候选 $i$ 都有标记满足
$$
                            i<t\le T,\qquad a\le y_c\le y_i .       \tag{1}
$$
这里允许 $c=i$。规则只看已经到达的点。

若允许 $t=i$，本行标记已经命中每个候选。严格晚到要求使结论有内容。[假设 A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) 要求的质量随参数增长，单次命中本身尚不足以证明它。

## 2　一个区间只删除一次

在时刻 $T$ 令
$$
      L_i=\max\bigl(\{0\}\cup\{y_c:(t,y_c)\text{ 已标记},\
                                             i<t\le T,\ y_c\le y_i\}\bigr).
$$
对 $1\le a\le n$，候选 $i$ 违反 (1) 当且仅当 $a$ 落在 $I_i=(L_i,y_i]$ 中。删去空区间。小于一的门限可以改成一，大于 $n$ 时没有候选。

处理新行 $t$ 时，先在旧区间上作用本行标记。一般地，在 $u$ 标记会把所有含 $u$ 的旧区间截成 $(u,y_i]$。归纳假设旧区间两两包含或不交。这一性质在截断后保持。作用 $u=y_t$ 后，每个区间都在 $(0,y_t]$ 内或与其不交。

以包含关系为森林，每个结点的父亲是严格包含它的最小区间。高度为从该结点往下最长链的结点数，叶子的高度为一。在 $(0,y_t]$ 内的树中，若最高的根唯一，取它。若最高的根并列，任选其中两个。若没有树则不取。对每个所取的根 $I_c$ 在 $y_c$ 标记。该标记正好删去这个根，其他区间不受影响，因为各根不交，且每个严格后代的右端点更小。被删的结点不再出现，故每个列只作为旧列使用一次。最后插入新根 $(0,y_t]$，把其中剩余的树都挂在其下。这一步也保持包含或不交的性质。

## 3　高度的指数和

令 $\Phi=\sum_i2^{h_i}$，求和遍历当前非空结点，高度记为 $h_i$。本行标记只会删去结点或降低高度。若删去一个唯一最高的根，设其高度为 $b$，新根高度至多 $b$。若删去两个同高的最高根，新根高度至多 $b+1$。两种情形下删去的势均足以支付新根。只有空森林上插入需要另付二。因此 $\Phi\le2T$。同一门限处的未命中区间构成一条链，定理得证。

把每个标记的矩阵权重取成 $1/3$，行和列的负载分别至多为一和 $2/3$。剩余的行质量与列质量总量相同，可以取归一化乘积补成双随机矩阵。补入的项不需要遵循在线次序，原来严格晚到的见证仍然保留。

<a id="english"></a>

# A strictly later hit from a forest of unserved intervals

**Abstract.** In a permutation read in decreasing first coordinate, a row can mark its own ordinate and at most two older ordinates. Each ordinate is used as an older one at most once. For every prefix and lower ordinate threshold, all but logarithmically many eligible points receive a hit on a strictly later row. The rule is online.

## 1. A hit after arrival

Write $z_i=(n+1-i,y_i)$ with $y_i$ a permutation of $1,\ldots,n$. In row $t$ we may choose a column $c\le t$ with $y_c\le y_t$ and mark $(t,y_c)$. In the original coordinates the mark is the coordinatewise minimum $z_t\wedge z_c$.

**Theorem 1.** An online rule marks $(t,y_t)$ in each row, uses at most two older columns in that row and uses each column as an older one at most once. For every prefix $T\ge1$ and every $a$, all but at most $\log_2(2T)$ of the indices $i\le T$ with $y_i\ge a$ admit a mark satisfying
$$
                            i<t\le T,\qquad a\le y_c\le y_i .       \tag{1}
$$
We allow $c=i$.

The strict inequality in time rules out the trivial solution using the mark at arrival. The mass requested in [Hypothesis A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english) can grow without bound, so one later hit by itself does not give that assertion.

## 2. Deleting a root

After row $T$ put
$$
      L_i=\max\bigl(\{0\}\cup\{y_c:(t,y_c)\text{ marked},\
                                             i<t\le T,\ y_c\le y_i\}\bigr).
$$
It suffices to consider $1\le a\le n$. The failures in (1) correspond precisely to the intervals $I_i=(L_i,y_i]$ containing $a$. Discard empty intervals.

When processing row $t$, first apply its own mark to the old intervals. In general a mark at $u$ truncates all old intervals containing $u$ to $(u,y_i]$. This operation preserves laminarity. After the mark at $u=y_t$, each remaining interval lies in $(0,y_t]$ or is disjoint from it.

Order the laminar family by inclusion, the parent of a node being its smallest strict container. Heights count vertices on a longest path downwards, starting at one for leaves. Among the trees in $(0,y_t]$, choose the tallest root if unique, or any two tallest roots if tied. Choose none if there is no tree there. For each chosen root $I_c$ mark $y_c$. This deletes precisely that root. The roots are disjoint and the right endpoint of every proper descendant is strictly smaller. Deleted nodes never reappear, so each column is used as an older one at most once. Finally insert the new root $(0,y_t]$ above all the trees remaining inside it. This proves laminarity inductively.

## 3. The sum of exponential heights

Let $\Phi=\sum_i 2^{h_i}$ over the current nodes of heights $h_i$. The first mark of a row can only delete nodes or decrease heights. If the unique tallest root was removed at height $b$, the new root has height at most $b$. If two tallest roots at height $b$ were removed, the new root has height at most $b+1$. In either case their contributions pay for the new root. Insertion above an empty forest costs two. Hence $\Phi\le2T$. Intervals through the same threshold form a chain, proving the theorem. $\square$

Assign weight $1/3$ to each selected matrix entry. The row loads are at most one and column loads at most $2/3$. Complete to a doubly stochastic matrix by the normalized product of the residual margins when their total is positive. The added entries need not obey the online order. All original witnesses remain available.
