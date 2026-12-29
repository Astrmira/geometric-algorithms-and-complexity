# 1978　任意固定维数的局部二分，余下未读行共用一个未知比例

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [任意多个孤立缺口](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#main) · [两个函数](1976_reading_one_of_two_affine_forms_or_their_quotient.md#main) · [两个纯方向](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#cost) · [有限核验](../experiments/handbook_20261223/endpoint_steps_and_pure_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　对每个未命中的目标保留什么

固定 $d=t+k,\ t\ge1,\ k\ge2$。令
$$
   p_*=\max\{d/2,\ t,\ 2k-3,\ k+\lfloor(t+2)/2\rfloor\}.
$$
取 $p>p_*$。有如下局部构造。给一般位置工作表的 $n$ 个标号、门槛 $K$、$R=n/K\ge2$。可在任何目标给出以前选定以下资料。

* 固定数目的子表和整数门槛，若以 $R_j$ 记子比值，则 $R_j\le R/2$ 且 $\sum_j R_j^p\le R^p/2$。只列入大小不小于门槛的表。
* $O(R^{p_*}\log(2R))$ 个候选刺点。
* 固定有限份标号读数表。每份给每个原标号一个定长正数表，允许空位。

固定数目及所有常数可依赖 $d,p$ 和下文预定的组数、分离倍率。$R$ 有界或 $n$ 太小时，可用经典网或全部输入处理。其余情况，若一份 $K$ 项的目标在每个子表中都未达门槛，且其凸包未被候选刺点命中，则有下列结构。

1. 在目标中有任意预定固定个有序组，每组至少 $cK$ 项。存在 $d+1$ 个可逆齐次线性坐标 $F_i$，各组上为正，任意相邻比在组间按预定倍率分离。
2. 可指定一组下标 $U$，$2\le |U|\le k$，含有两个相邻下标。$U$ 外每行有一份预选读数，至一份正单位及固定比较因子。
3. $U$ 内任意两行的比值有**两份**读数。其一只来自 [1975](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) 的零端表，另一份只来自标号端的两条坐标线。具体地，每个标号可在该对中的某一个消元测试、某一阶 $n_0\ge1$ 上取 [1977 式 (1)](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#main) 的两份比值。测试在两个平移端的符号不同。

这里的读数允许在本标号的表中各取一个数，选项可以逐标号变化，单位对各组共同。对每一对还可固定取比的坐标排列。尤其固定 $i_0\in U$ 后，所有 $i\in U$ 的值可写到固定倍数为
$$
                       F_i(x)\asymp c_i\, Z(x)\,V_i(x),\qquad
                   Z(x)=F_{i_0}(x),\quad V_{i_0}=1 .                \tag{1}
$$
$V_i$ 来自所选读数，$c_i$ 逐行固定。$Z$ 仍可逐标号变化。没有声称选中的 $U$ 中任何一行对所有其他读法也不可读。

例如 $k=3,\ d\ge10$ 时 $p_*=d-3$。在 $d=12,15,18$ 取 $k=4,5,6$，对应 $p_*=9,11,13$。这些是**二分的费用指数**。只有再解决 (1) 留下的情形，才能据此给出一般弱网的相应上界。

<a id="select"></a>

## 2　从两行到全部行时，先固定单位再固定表内选项

选 $(d-2)/d<\beta<1-1/p$，全维树按 [1976](1976_reading_one_of_two_affine_forms_or_their_quotient.md#avoid) 取固定大基数 $b$。把投影到前 $t$ 个坐标的工作表也作为一份投影分割。按 [1379 引理 4 及第 5 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 同时在全维和这个投影中抽取，按投影代表重置正坐标系，留长段使其 $t+1$ 行依次对准原来不同的 $t+1$ 行。重置只用有限个射影图表及比值区间，投影分割参数增大时为多项式数目。对有限个严格比较可稍扰全维坐标，令任两行的线性部分独立。初始分离与对准估计预留固定倍数余量。

对每一对原行同时使用 1976、1977。先看 1977 第 2 节的证明给出的分支。若某个长度读法成功，记下选中的行号和单位的编号。若走最后的比值分支，记下两份单位的编号。各标号选择一次即可。由该证明的有理指数界、1976 的两次共同选锥，每对所需的单位数与比较因子上限只依赖 $d,b$。它们不依赖全维树深度、测试数或组的保留比例。

用全部这些下标和分支同时着色。每组先取最多的一色，再留颜色相同的长组序列。略去对准的行和至少被一个长度分支读出的行，剩余集合为 $U$，故 $|U|\le k$。其中任一对必走比值分支。这就给出了两端的共同单位及 (1)。一个标号具体选择的测试、锥内生成元所给的数等均可收在本标号的读数表内。**无需再让不同组使用相同测试。** 表内下标可以在每一组、每一行单独取最大类，各组会再损失一个固定因子。这发生在全部测试表长度确定以后，不再损失组数。

选择常数的次序如下。先取 $b$，得到配色数和比较因子的上限。再选分离倍率、足够的组数，完成对准、配色、下节的 Ramsey 选择和全部槽位所需的预留，得到初始保留比例。按此定 1976 的 $\eta$，同时除去各函数对的例外也只损失每组不到一半。然后取全维深度、投影与锥的参数。最后按各表内下标的最大类确定每组仍有的比例。单个表内项数可依赖深度，但对任一已选图表、锥和生成元组合，所需的每标号项数可独立于投影与锥的分辨率取定。

<a id="isolated"></a>

## 3　把所有孤立的情形就地刺中

反设 $U$ 没有相邻下标。按 [1972](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#sum) 用原行，不插入额外行。记 $h=|U|$，则标记数至多
$$
      h+\lfloor(d+2-h)/2\rfloor
         \le k+\lfloor(t+2)/2\rfloor\le p_* .
$$
每一已读行的标号表若有多个可用位置，在各个工作组分别保留同一表内位置的最大类。为每一对可能的已读行及其选项，按同一标号上两份正读数的比值排序，预列其中等分为 $w$ 份后的所有端值。空项跳过，排序不重复标号。若该次排序的可用标号数不足 $w$，直接列出全部端值。

每个排序部也作递归子表，门槛 $\lceil c_1 K\rceil$，$2c_1$ 不超过最终各组保留比例。若皆未达门槛，则切口的中间组有记录端值介于读数比的极值之间。单位只依赖行，故可把它吸收进 $F_i$，即使中间组与标记组使用不同的表内位置也能这样做。同块只在标记本身取读数比。各槽位的选项可逐个枚举，数目固定。

按 1972，对某一份公式和固定的 $a\le p_*$ 个标记组，至少 $(c_2K)^a$ 个有序标号元组的输出在同一个至多 $2(d+1)$ 个顶点的凸包内。遍历全部元组，对保留重数的输出表按此门槛取强网，所用范围是固定维中顶点数有定界的凸包，VC 维有界。费用 $O(R^a\log(2R))$。只需把固定多份公式所得的网合并。于是没有相邻下标的情形不可能漏掉。

<a id="cost"></a>

## 4　各级的子表费用

全维项有严格余量 $d-dp(1-\beta)<0$，投影项有 $t-p<0$，标号端锥表有 $2k-3-p<0$。按顺序取 $b,J,r,s$ 足够大，使三类各占 $R^p/10$ 以内，比例均不超过 $1/2$。投影重置要求的额外符号测试为有界复杂度，按同样次数界加大投影分割的常数即可。最后的排序部至多 $C w$ 个，子比值至多 $2R/(c_1w)$，取 $w$ 足够大再占 $R^p/10$ 以内。取 $n$ 大于这些固定分割规模，$K$ 足够大，避免小规模取整。小 $K$ 时 $n=KR=O(R)$ 可直接取全表。

若每个节点都能排除或以 $O(R^{p_*}\log(2R))$ 的局部代价处理第 1 节所留目标，则归纳给出 $O(R^p)$。一般位置的结论可以按 [1379 第 12 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 把最终网转回任意输入。本篇没有排除相邻两行只有方向信息的情形。

---

<a id="english"></a>

# A local alternative in fixed dimension with one unknown scale per label

## 1. What can remain

Fix $d=t+k$, $t\ge1$, $k\ge2$, and
$$
     p_*=\max\{d/2,t,2k-3,k+\lfloor(t+2)/2\rfloor\},\qquad p>p_*.
$$
On a working list in general position of size $n$, threshold $K$ and ratio $R=n/K\ge2$, preselect the following data.

* A bounded number of sublists with integer thresholds and ratios $R_j\le R/2$ satisfying $\sum_j R_j^p\le R^p/2$. Omit lists smaller than their threshold.
* $O(R^{p_*}\log(2R))$ candidate hitting points.
* A bounded menu of tables, each listing boundedly many positive numbers per label.

Constants may depend on $d,p$ and any prescribed fixed number and separation of groups. Use a classical net for bounded ratios and the whole input for small sizes. Otherwise every $K$-label target below all sublist thresholds whose hull is missed has the following properties.

1. There are the prescribed number of ordered groups of at least $cK$ labels each and $d+1$ invertible homogeneous coordinates $F_i$ positive there with adjacent ratios separated as prescribed.
2. A set $U$ of between two and $k$ indices contains an adjacent pair. Every row outside $U$ has a preselected reading up to a common positive unit for that row and bounded factors.
3. For every pair in $U$, the ratio has two readings, one from the zero end of [Note 1975](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate), the other from the two coordinate lines at the label end. At each label the two readings come from the same order of a sign-changing test as in [Note 1977](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#main).

Choices within a table may vary with the label. Units work on all retained groups. In particular for $i_0\in U$ the rows in $U$ have the form, to bounded factors,
$$
          F_i(x)\asymp c_i Z(x)V_i(x),\qquad
                  Z(x)=F_{i_0}(x),\qquad V_{i_0}=1.
$$
Only $Z$ is an unspecified scale at each label. We do not claim that other readings of a row in $U$ are impossible. For $k=3,d\ge10$, $p_*=d-3$. For $d=12,15,18$ and $k=4,5,6$ the respective costs have exponents $9,11,13$. They concern this alternative and do not give general weak-net exponents.

## 2. Fix the units before the individual entries

Choose $(d-2)/d<\beta<1-1/p$ and a sufficiently large fixed partition base $b$. Include the projection to the first $t$ coordinates. Use [Note 1379, Lemma 4 and Section 5](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) on the full list and this projection, resetting the projected chart by representatives. On a long segment the $t+1$ reset readings align with different full rows in order. We only use the projection part of that argument. Allow slack in separation and alignment to perturb the full forms to have pairwise independent linear parts.

Apply Notes 1976 and 1977 to every pair. At each label record one length branch and its unit index if obtained, or record the two unit indices for the final quotient branch. The possible numbers of units and comparison factors depend only on $d,b$ by the bounded rational powers and the common cone coefficients. They are independent of tree depth, the number of tests and retained mass.

Color simultaneously by these branches and unit indices. Keep a largest class per group and many groups of the same color. Remove from consideration the aligned rows and all rows with a length reading from any pair. The remaining set $U$ has size at most $k$. Every pair in it used the quotient branch, proving the readings and the common-scale representation. The specific tests at labels can be placed in their local lists. They need not agree across groups. For each row one may keep a most frequent list position separately within each group. This costs only a fixed mass factor after all test counts have been determined.

Take $b$ first to bound colors and comparison factors. Next choose separation and enough groups for alignment, coloring, Ramsey selection and all slots. This yields an initial mass fraction. Take the loss parameter of Note 1976 small enough to lose less than half of any group over all pairs. Then choose tree depth and partition and cone parameters. Finally account for popular list positions. Given the chosen charts, cones and generator sets, the per-label list size may depend on depth but can be bounded independently of both partition resolutions.

## 3. Piercing the isolated cases

If $U$ contains no adjacent pair, use [Note 1972](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#sum) with no insertions. The number of marks is at most
$$
      |U|+\lfloor(d+2-|U|)/2\rfloor
                   \le k+\lfloor(t+2)/2\rfloor .
$$
For every possible pair of read rows and entry positions, sort labels with both entries positive by the ratio and record all endpoints of $w$ equal parts up to rounding. Use each label only once per sort. Record all values if there are fewer than $w$ entries.

Recurse on each part at threshold $\lceil c_1 K\rceil$ with $2c_1$ below the final group mass fraction. If no part qualifies, every intermediate group supplies a recorded ratio between its extreme readings. Units depend only on the row, so they can be absorbed in the actual rows even when the group and markers use different entry positions. Inside a block use the ratio at its mark. Enumerate the bounded choices for all slots.

By Note 1972 some formula with $a\le p_*$ marks sends at least $(c_2K)^a$ ordered tuples into a common hull of at most $2(d+1)$ target vertices. Take a strong net at this threshold on the output list with multiplicity. Hulls with boundedly many vertices in fixed dimension have bounded VC dimension, so this costs $O(R^a\log(2R))$. Merge the bounded number of nets. This rules out the isolated case for a missed target.

## 4. Sublist charges

The three strict margins are $d-dp(1-\beta)<0$, $t-p<0$, and $2k-3-p<0$. Take $b,J,r,s$ sufficiently large in order, so each family costs at most $R^p/10$ in the sum of powers and has ratio at most $R/2$. Include the bounded-degree chart tests in the projection partition. The last sorts have at most $Cw$ parts of ratio at most $2R/(c_1w)$, so choosing $w$ large gives the same margin. For small $K$ take the $O(R)$ input labels. Bounded sizes can absorb the fixed rounding cutoffs.

If the remaining case could be excluded or handled at local cost $O(R^{p_*}\log(2R))$ at every node, induction would give $O(R^p)$. One could then pass from general position to arbitrary inputs by Note 1379, Section 12. The case of adjacent rows with direction information alone remains.
