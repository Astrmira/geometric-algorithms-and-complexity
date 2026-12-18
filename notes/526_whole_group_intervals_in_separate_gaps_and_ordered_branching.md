# 526　一个间隙能收下后续整组，且各间隙互不相交

2026-12-18 · [English proof](#english) · [同弦、同组的两个后继](525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#fork) · [原分组](510_linear_lower_envelopes_of_parabola_chords.md#packing)

<a id="main"></a>

## 1　把每个组压到一个结点

取 525 第 2 节删减并分色后任意一份余表，只看一个方向。把中心和颜色合称一个列标 $j$，它的原弦仍记 $[a_j,b_j]$。每个非空组 $H$ 有一列接触
$$
                  t_1<t_2<\cdots<t_m,\qquad
                  U_H=I_{t_m},\qquad c_H=A_{t_m}.
$$
用 $j_i$ 表示该组第 $i$ 次的列标，$d_i$ 是该记录的进入距离。组和列标各有 $O(n)$ 个，组与列标各给一个时至多一条记录。不同组可以有相同的 $U$。

**定理 1。** 设 $i<m$。对于列标 $j_i$ 在 $t_i$ 之后用过的任意组 $H'$，有
$$
             \overline{U_{H'}}\ \subset\ (t_i,t_{i+1})\ \subset\ U_H.          \tag{1}
$$
$U_{H'}$ 的左端严格大于 $t_i$，右端严格小于 $t_{i+1}$。即使在 $H'$ 内排在 $j_i$ 前面和后面的其他列标，它们**在该组的所有接触**也都落入这同一个开间隙。不同 $i$ 的后续组在时间上完全分离。

**证明。** 对同组的任意成员 $x$ 和另一成员 $z$，记 $d(x)$ 为 $x$ 的进入距离。由 517 式 (2) 与 518 式 (4)，
$$
              a_{j(x)}+0.8d(x)< A_{t(z)}<a_{j(x)}+1.2d(x).
                                                                    \tag{2}
$$
$x=z$ 时同样成立。所有成员的 $I$ 嵌套于 $U_H$。在 $H'$ 中取列标 $j_i$ 所在记录 $x$。按 525 引理 2 的四步估计，$d(x)>129(t_i-a_{j_i})$。故 $c_{H'}>t_i$。又
$$
 c_H\le A_{t_{i+1}}\le A_{t_i}<t_i<c_{H'}<t(x)<b_{j_i}<t_{i+1}.
$$
于是 $U_{H'}$ 与 $I_{t_{i+1}}$ 相交且左端严格在其内。由层流性前者包含在后者内。实际上，若右端相等，它们是同一接触给的同一区间，与左端不同矛盾，故右端也严格小于 $t_{i+1}$。$\square$

<a id="order"></a>

## 2　一个带次序的矩阵条件

按 $c_H$ 递增排组，平局按 $U_H$ 右端递减再任意打破。按 $b_j$ 递增排列标，同坐标打破平局。组为行，列标为列，有记录置一。每行的非零元正按接触次序排列，因为
$$
                           t_i<b_{j_i}<t_{i+1}<b_{j_{i+1}}.
$$
每列也按接触次序排列。事实上由 (2) 和四步估计，后面的组左端严格超过该列先前的接触。故矩阵不含
$$
                       \begin{pmatrix}
                         1&1\\
                         *&1\\
                         1&*
                       \end{pmatrix}                               \tag{3}
$$
作为序保持子模式，星号不限。若首行的两项在 $i<l$，则左列后面的组全在 $(t_i,t_{i+1})$，右列后面的组全从 $t_l$ 右边开始。即使 $l=m$ 也成立。

只用 (3) 不够。在 $1\le x,y\le N$ 的方阵的 $y-x=2^k$ 处置一，$k$ 为非负整数，其余为零。有 $\Theta(N\log N)$ 个一。若一行 $x$ 有 $y<z$ 两项，则 $y\le(x+z)/2$，以后同列 $z$ 的任何一项行号至少 $(x+z)/2$，以后同列 $y$ 的任何一项行号小于 $y$。故没有 (3)。实弦还带有 (1) 的整组嵌套以及行、列与原端点之间的约束。

<a id="tree"></a>

## 3　任意固定扇出和深度的必要条件

**定理 2。** 设余表有 $R$ 条记录、$p$ 个组、$q$ 个列标。给整数 $k\ge2,\ h\ge1$。若
$$
                            R>h(kp+q),                              \tag{4}
$$
则可选一棵高 $h$ 的有序满 $k$ 叉树，由不同的组作结点。每个内部结点有 $k$ 个不同列标通向其 $k$ 个孩子，每个列标在父组和相应子组中各出现一次。孩子的整个 $U$ 落在父组对应列标之后的间隙内。这些间隙从左到右排列，且父组中每个被用的列标之后仍有另一次接触。孩子与父亲用的共同列标可在下一层再次使用。

**证明。** 固定整张余表的组与区间，不再缩短。给每组置一个整数，等于可从它出发形成这种树的最大高度。高度有限，由 (1) 每层都严格下降到真子区间。设没有高 $h$ 的树，按高度 $0,\ldots,h-1$ 分组。在同一高度层内，给每列的最后一次出现收费一次，共至多 $q$。对每组，再收掉组内末项。其余每一项在同高度还有后继组。若同组剩下至少 $k$ 项，取这 $k$ 个后继组。由 (1) 它们连同能产生的下方子树均在互不相交的间隙中。父组可以把该层高度增加一，矛盾。故每层的项数至多 $kp+q$，与 (4) 矛盾。$\square$

还可以要求每个用到的连续串都足够长。若某方向的总记录数除以 $n$ 无界，可以先按任意固定常数 $B$ 反复删除当前只剩至多 $B$ 条记录的列、组和 517 的连续串。对象消失后不再出现，合计只删 $O_{M,B}(n)$ 条。应用定理 2 便能在每组、每列、每串都有多于 $B$ 条记录的余表中取出上述树。这个必要条件同时保留了真实接触次序和标签复用，不声称任一有限的这种树已经不可能实现。

<a id="english"></a>

## English proof

### 1. One node per group

Take any subtable after the deletions and colouring of 525 §2 in one orientation. A column label $j$ consists of a centre and a colour. Its chord is still $[a_j,b_j]$. A nonempty group $H$ has contacts $t_1<\cdots<t_m$ with column labels $j_1,\ldots,j_m$. Write $U_H=I_{t_m}$ and $c_H=A_{t_m}$. There are $O(n)$ groups and $O(n)$ columns. Each group-column pair occurs at most once, but different groups may have identical $U$.

**Theorem 1.** If $i<m$ and column $j_i$ uses any group $H'$ later than $t_i$, the closure of $U_{H'}$ is contained in $(t_i,t_{i+1})\subset U_H$. This includes every contact of $H'$, even the contacts of other columns before or after the use by $j_i$. Different $i$ give disjoint time windows.

**Proof.** For any two members $x,z$ of the same group, possibly equal, 517 (2) and 518 (4) give
$$
             a_{j(x)}+0.8d(x)<A_{t(z)}<a_{j(x)}+1.2d(x).
$$
Their $I$ intervals are nested in the interval of the last contact. For the member $x$ of $H'$ with label $j_i$, the four-step estimate in Lemma 2 of 525 gives $d(x)>129(t_i-a_{j_i})$. Thus
$$
 c_H\le A_{t_{i+1}}\le A_{t_i}<t_i<c_{H'}<t(x)<b_{j_i}<t_{i+1}.
$$
The intervals $U_{H'}$ and $I_{t_{i+1}}$ meet, and the first begins strictly later. By laminarity the first lies in the second. Equality of right endpoints would give the same contact with different left endpoints, which is impossible. $\square$

### 2. An ordered matrix condition

Order the rows by increasing $c_H$, breaking ties by decreasing right endpoint and then arbitrarily. Order columns by increasing $b_j$, breaking ties arbitrarily. Put a one at each record. In each row the ones follow contact order since $t_i<b_{j_i}<t_{i+1}<b_{j_{i+1}}$. In each column they also follow contact order by the four-step estimate, including the case when the earlier incidence is last in its row.

No order-preserving submatrix has ones at the four indicated entries of
$$
                       \begin{pmatrix}
                         1&1\\
                         *&1\\
                         1&*
                       \end{pmatrix}.
$$
Indeed for the two entries at $i<l$ in the first row, all later rows of the left column are confined to $(t_i,t_{i+1})$, whereas all later rows of the right column begin beyond $t_l$, even when $l=m$.

This exclusion alone does not imply linearity. In an $N$ by $N$ matrix place ones exactly at $y-x=2^k$ for nonnegative integers $k$. There are $\Theta(N\log N)$ ones. If $x$ has entries at $y<z$, then $y\le (x+z)/2$. Later entries in column $z$ have row at least $(x+z)/2$ and all entries in column $y$ have row less than $y$. Actual chords impose the much more specific group containment and endpoint constraints.

### 3. Prescribed branching and depth

**Theorem 2.** Let the subtable have $R$ records, $p$ groups and $q$ columns. For integers $k\ge2,\ h\ge1$, if $R>h(kp+q)$ then distinct groups form a full ordered $k$-ary tree of height $h$. Each parent uses $k$ distinct nonfinal columns, one shared with each child. The entire interval of each child lies in the gap after its shared entry in the parent. These gaps are ordered from left to right. A shared column may be used again further down.

**Proof.** Fix the groups and intervals of this table. Give each group the maximum height attainable with it as root. This is finite by strict containment. If no height $h$ occurs, partition by heights $0,\ldots,h-1$. In each layer charge the final incidence of every column in that layer, at cost at most $q$, and the last entry of each group. Each remaining incidence has a later group of the same height in its column. If a group has $k$ such entries, their later groups and their subtrees lie in disjoint gaps by Theorem 1. This increases the height at the parent by one, a contradiction. Hence at most $kp+q$ records occur per layer. $\square$

For an unbounded ratio of records to $n$, one may first repeatedly delete columns, groups and original runs of 517 with at most $B$ remaining records, for any fixed $B$. This costs only $O_{M,B}(n)$ since each object disappears once. The tree is then available in a table where every remaining group, column and run has more than $B$ entries. No impossibility of a particular finite tree is asserted.
