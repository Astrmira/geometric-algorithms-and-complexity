# 1489　五维切口的两种结果，带标记的低费用选值或连续急降

2026-12-25 UTC · 手册第 2 问 · [七组行列式](1487_seven_witness_groups_for_one_undetermined_cut_in_dimension_five.md) · [嵌套区间](1488_nested_intervals_charge_a_selected_value_only_to_available_marks.md) · [三标记法](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md) · [English proof](#english)

<a id="main"></a>
## 1　不需任何坐标条件的局部结论

沿用 [1487 的有序组和切口](1487_seven_witness_groups_for_one_undetermined_cut_in_dimension_five.md#main)。在原始 $n$ 个标号上，固定一份预选读数 $W$ 和正整数 $s$。设各保留组至少有 $2s$ 个标号。令 $D\ge1,m\ge3$ 为固定整数，$L\ge1$ 可任意大。有序组的所需数目只依赖 $D,m$ 和原来固定的槽位数，**不依赖 $L$**。两端预留另一切口和其余块所需的组。

**定理。** 设未读行在左侧，记 $t=\log_2(V/U)$。可在知道目标之前用 $W$ 预选至多
$$
                     C_{D,m}\, n^3 (n/s)^{6/7+1/(7D)} L          \tag{1}
$$
个三标记记录，每条带一个可算的相邻系数比。对每份成功的有序抽取，至少发生下列之一。

* 有至少 $s^3$ 个不同的三标记元组，各有一项预选比值成功，所有这些项共用原证明的固定参考单形。
* 存在 $m$ 个整组，在任意三个先后组上任取 $a<b<c$，都有
$$
                   t(b)-t(a)>L\,(t(c)-t(b)) .                      \tag{2}
$$

另一切口的选择已给定，且保留可安放其参考组的位置。只读左侧时同时反转两序，最终系数比取倒数。式 (2) 在反转后的方向理解。对根本没有未定切口的情形沿用原来的三标记公式。

<a id="ramsey"></a>
## 2　同一组可以给前后两个区间不同用途

按 [1487 式 (2)](1487_seven_witness_groups_for_one_undetermined_cut_in_dimension_five.md#main) 预先建立七元组取值函数，按 [1488](1488_nested_intervals_charge_a_selected_value_only_to_available_marks.md#main) 选出 $(A,b)$。在每个有序组固定一个代表，用式 (2) 的真假给所有递增三元组染两色。有限 Ramsey 给出任意所需定长的同色子列。若为真，隔开选 $m$ 组，每个入选组的两侧均留代表。任取 $a,b,c$ 如 (2)，对 $a$ 所在组后的代表、$b$ 所在组前的代表、$c$ 所在组后的代表应用 (2)，左差只会变小，右差只会变大。因此 (2) 对整组成立。

若为假，按序保留一个起点 $Z_0$、$D+1$ 段以及终点 $Z_e$，比较标号都用代表。第 $i$ 段从 $Z_i$ 开始。在该段内按序留 $u$ 个锚点组、$p$ 组、两个代表 $p'_i<q'_i$、$q$ 组及其余 $5-u$ 个锚点组。七个可变组各取 $2s$ 项形成 $P_i$。在**每个**可变组前后都留足无冲突的位置，使任一组均可作左标记组并把整个左块放在段内。右块位于 $Z_e$ 之后。全部留位数仅取决于固定数据。

令
$$
 \begin{aligned}
 X_i&=t(Z_i)-t(Z_0),\qquad Y_i=t(Z_e)-t(Z_i),\\
 I_i&=\{b\in\mathbb Z:X_i/(4L)\le 2^b\le 2Y_i\}.
 \end{aligned}                                                     \tag{3}
$$
这些区间依次嵌套。对积中任意选择，由 $Z_0,p'_i,q'_i$ 的颜色及位置，
$$
           X_i/L\le t(q'_i)-t(p'_i)\le t(q)-t(p)\le Y_i .
$$
实际增长至少为 $\log_2 H$。由 1487 的行列式估计，档号对应的 $\lambda$ 在该增长的一半与两倍之间，故 $P_i$ 的所有档号在 $I_i$ 内。

## 3　用前段选标记，用后段控制步长

1488 给出 $i\le D$ 和一个 $b\in I_{i+1}$，在 $P_i$ 的某一组有 $s$ 个标号 $A$ 与 $b$ 配对。取这些标号作左标记。令 $T=2^b$，对每个 $A$，
$$
    0<x_A=t(Z_{i+1})-t(A)\le X_{i+1}\le4LT,\qquad T/2\le Y_{i+1}.
$$
故某个 $z=jT/2$，$1\le j\le\lceil8L\rceil$，落在 $[x_A,x_A+Y_{i+1}]$。取 $(W(A)/W(B))2^z$，其中 $B$ 是右标记。门槛在 $Z_{i+1}$ 与 $Z_e$ 的两个固定比值之间，[1395 第 4 节](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) 的共同单形证明适用。右标记和第三标记各可独立取至少 $s$ 个标号。

所有配对各乘至多 $n^2$ 个其他标记选择和 $\lceil8L\rceil$ 个指数，代入 1488 式 (1) 得 (1)。元组按重数保留。证明中七元组的其他标号无需加入输出公式。若 (2) 出现，该证明不承诺第一种结果。

<a id="english"></a>
# A five-dimensional cut admits few marked choices or rapidly decreasing increments

**Abstract.** We remove any arithmetic assumption from a local alternative at the undetermined cut. Either a small set of records supplies many successful triples in a fixed simplex, or an arbitrarily long fixed sequence of entire groups has rapidly decreasing logarithmic increments. The length required for the extraction is independent of the factor defining rapid decrease.

## 1. Statement

Use the ordered groups and cut of the [seven-group lemma](1487_seven_witness_groups_for_one_undetermined_cut_in_dimension_five.md#english). On the original $n$ labels fix a preselected reading $W$ and an integer $s\ge1$. Each retained group has at least $2s$ labels. Fix integers $D\ge1,m\ge3$ and allow any real $L\ge1$. Reserve enough groups for the other cut and blocks at the ends. The required number of groups depends on $D,m$ and the original fixed numbers of slots, independently of $L$.

**Theorem.** Order the rows and groups so that the unread row $U$ is on the left and the read row $V$ is on the right. Write $t=\log_2(V/U)$. Before knowing the target, one can preselect at most
$$
                    C_{D,m}\,n^3(n/s)^{6/7+1/(7D)}L                \tag{1}
$$
records of three marks with computable adjacent coefficient ratios. For every successful extraction at least one of the following holds.

* At least $s^3$ distinct triples each have a successful ratio with one common reference simplex.
* There are $m$ entire groups such that for every three of them in order and every choice $a<b<c$ from them,
$$
                   t(b)-t(a)> L\,(t(c)-t(b)).                      \tag{2}
$$

The other cut has the ordinary prescribed choices, with slots available for their references. After reversing both orders, invert the coefficient ratio on returning to the original convention. Condition (2) is read in the oriented order. With no undetermined cut one uses the ordinary three-mark formula.

## 2. Constructing nested intervals

Preselect pairs $(A,b)$ by the [nested interval lemma](1488_nested_intervals_charge_a_selected_value_only_to_available_marks.md#english) for the seven-tuple function of the seven-group lemma, using $h=7$. Fix one representative in each ordered group. Color increasing triples of representatives by the truth of (2). Finite Ramsey gives a homogeneous subsequence of any required fixed length.

If (2) holds, take $m$ groups with room between them and a spare representative on each side of each group. For arbitrary $a,b,c$ as in (2) use the representative just after the group of $a$, just before the group of $b$ and just after the group of $c$. In passing to the representatives the left difference can only decrease and the right difference can only increase. This proves the assertion for entire groups.

Otherwise arrange a starting representative $Z_0$, then $D+1$ stretches and a final representative $Z_e$. Stretch $i$ starts with $Z_i$. Inside it, in order, place $u$ anchor groups, a group for $p$, two representatives $p'_i<q'_i$, a group for $q$, and $5-u$ anchor groups. Here $U$ has index $u$ starting at zero. Take $2s$ labels in each of the seven variable groups to form a product $P_i$. Reserve enough space on both sides of **each** variable group so that any one of them can supply the left mark, with the whole left block inside that stretch. Place the right block after $Z_e$. Only a fixed number of slots is required.

Put
$$
 \begin{aligned}
 X_i&=t(Z_i)-t(Z_0),\qquad Y_i=t(Z_e)-t(Z_i),\\
 I_i&=\{b\in\mathbb Z:X_i/(4L)\le 2^b\le 2Y_i\}.
 \end{aligned}                                                     \tag{3}
$$
These intervals are nested in order. For every choice in the product, the color of $Z_0,p'_i,q'_i$ and the ordering give
$$
           X_i/L\le t(q'_i)-t(p'_i)\le t(q)-t(p)\le Y_i .
$$
The actual increment is at least $\log_2 H$. By the determinant estimate in the seven-group lemma, the logarithm $\lambda$ used for the bin lies between half and twice this increment for sufficiently large fixed $H$. Hence all values of $P_i$ are in $I_i$.

## 3. Using an earlier mark and a later step size

The nested interval lemma gives $i\le D$ and a bin $b\in I_{i+1}$ paired to at least $s$ labels $A$ of one set of $P_i$. Use them as the left marks. With $T=2^b$,
$$
     0<x_A=t(Z_{i+1})-t(A)\le X_{i+1}\le4LT,\qquad T/2\le Y_{i+1}.
$$
Some $z=jT/2$, $1\le j\le\lceil8L\rceil$, lies in $[x_A,x_A+Y_{i+1}]$. Use $(W(A)/W(B))2^z$ for right mark $B$. The threshold is between the fixed ratios at $Z_{i+1}$ and $Z_e$. The common simplex proof in the [five-dimensional construction, Section 4](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) applies. The right mark and the third mark each have at least $s$ independent choices.

For each selected pair use at most $n^2$ choices for the other two marks and $\lceil8L\rceil$ exponents. Inserting the count from the nested interval lemma gives (1). Keep multiplicities. No other witness labels enter the output formula. This proves the alternative. $\square$
