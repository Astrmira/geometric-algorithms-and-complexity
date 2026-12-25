# 1488　嵌套区间里，只向可用标记收取选值费用

2026-12-25 UTC · 手册第 2 问 · [区间选择引理](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md) · [七组取值](1487_seven_witness_groups_for_one_undetermined_cut_in_dimension_five.md) · [English proof](#english)

<a id="main"></a>
## 1　一个标记和一个值一起计数

沿用 [1486](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md) 的有序取值、子集上线性多的值、$s$ 和 $r=n/s$。固定 $h\ge2$ 及正整数 $D$。可以预选至多
$$
                     C_{h,C,D}\,n r^{1-1/h+1/(hD)}                 \tag{1}
$$
对 $(a,b)$，其中 $a$ 是一个标号，$b$ 是一个出现过的值。它们对所有下列情形同时适用。

给定 $D+1$ 个非严格嵌套的区间
$$
               I_1\supseteq I_2\supseteq\cdots\supseteq I_{D+1}.
$$
对每个 $I_i$ 给出一个积 $P_i$，由 $h$ 个两两不交的 $2s$ 项集组成，全部元组取值都在 $I_i$ 内。不同积的支持无须不交。则某个 $i\le D$ 和某个 $b\in I_{i+1}$，在 $P_i$ 的某一组内有至少 $s$ 个不同标号 $a$ 使 $(a,b)$ 已选。

注意 $b$ 在后一段，标号来自前一段。只对每个区间各自选值，无法直接得到这一关联保证。

<a id="proof"></a>
## 2　首个相同的命中层

取 $d_j=r^{1-j/D}$，$0\le j\le D$。第零层不选值，唯一空档用全体标号。第 $j\ge1$ 层按 1486 用门槛 $d_j$ 选值并保留前面的值。累计至多 $O_D(r d_j^{-1/h})$ 个值。每个新空档的见证数小于 $d_j$，因为它是当层未合并旧值时某空档的子区间。照 1486 在这个新空档上另取最大不交见证族的支持并。

对第 $j$ 层首次选入的每个 $b$，找到它在前一层所属的空档 $J$，配上其标号集 $U_J$ 中的全部标号。每层费用至多
$$
 \begin{aligned}
     O_D(r d_j^{-1/h}\,s d_{j-1})
       &= O_D(n r^{\,1-1/h+1/(hD)-(j-1)(1-1/h)/D}) .
 \end{aligned}                                                     \tag{2}
$$
系数可依赖 $h,C$。对固定层数求和得 (1)。

记 $l_i$ 为 $I_i$ 首次被命中的层。末层门槛为一，每个积至少含一个小见证，故 $1\le l_i\le D$。嵌套给出非降序，必有 $l_i=l_{i+1}=j$。取第 $j$ 层命中 $I_{i+1}$ 的 $b$。整个 $I_i$ 避开了前一层，故 $P_i$ 的全部值和 $b$ 都在同一个旧空档内。由 1486 至少一组有 $s$ 个标号进入该空档的标号集，都已与 $b$ 配对。证毕。

<a id="english"></a>
# Nested intervals charge a selected value only to available marks

**Abstract.** We give a joint selection of labels and values for an ordered tuple function. An earlier product supplies many available labels, all paired to the same value in a later interval. The cost is lower than taking all labels with every value selected at the finest resolution.

## 1. Statement

Use the [interval selection lemma](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md#english). There are $n$ labels, a partial ordered $h$-tuple function with at most $C|E|$ distinct values on each subset $E$, and integers $1\le s\le n$, $h\ge2$. Put $r=n/s$. Fix a positive integer $D$.

**Lemma.** One can select at most
$$
                         C_{h,C,D}\,n r^{1-1/h+1/(hD)}              \tag{1}
$$
pairs $(a,b)$ of a label and an observed value, with the following simultaneous guarantee.

Consider any $D+1$ nested intervals
$$
                   I_1\supseteq I_2\supseteq\cdots\supseteq I_{D+1}.
$$
For each $I_i$ give a product $P_i$ of $h$ disjoint sets of $2s$ labels each, with all tuple values in $I_i$. Different products need not have disjoint supports. Then for some $i\le D$ and some $b\in I_{i+1}$, at least $s$ labels $a$ in one of the sets of $P_i$ have $(a,b)$ selected.

## 2. Two consecutive intervals first hit at the same level

Put $d_j=r^{1-j/D}$ for $0\le j\le D$. At level zero select no values and give the only gap the whole set of labels. At level $j\ge1$ make the selection of the interval lemma at threshold $d_j$, retaining all earlier selections. This yields at most $O_{h,C,D}(r d_j^{-1/h})$ values so far. Each new gap has witness number less than $d_j$, by containment in a gap before retaining earlier selections. Take a fresh maximum family of disjoint witnesses on each resulting gap and let its support union be the label set there.

When a value $b$ is first selected at level $j$, pair it with all labels in the set $U_J$ of the preceding gap containing $b$. The cost at this level is at most
$$
 \begin{aligned}
   O_{h,C,D}(r d_j^{-1/h}\,s d_{j-1})
      &=O_{h,C,D}(n r^{\,1-1/h+1/(hD)-(j-1)(1-1/h)/D}).
 \end{aligned}                                                     \tag{2}
$$
Summation gives (1).

Let $l_i$ be the first level hitting $I_i$. The final threshold is one, and each given product contains a witness, so $1\le l_i\le D$. By nesting the sequence is nondecreasing. Thus $l_i=l_{i+1}=j$ for some $i$. Choose a value $b$ selected at level $j$ in $I_{i+1}$. The whole of $I_i$ avoided the preceding selection. Thus the values on $P_i$ and $b$ lie in the same old gap. By the interval lemma at least one set of $P_i$ contains at least $s$ labels from the label set of that gap. All were paired with $b$. $\square$
