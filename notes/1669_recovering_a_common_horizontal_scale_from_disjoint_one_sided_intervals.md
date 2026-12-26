# 1669　只给单侧割线区间，仍能恢复共同横距

2026-12-26 UTC · 手册第 2 问 · [双侧区间](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) · [有序行段](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time) · [跨段传递](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main) · [English proof](#english)

<a id="main"></a>
## 1　五个区间

在半轴 $x>0$ 上，行 $i$ 的基线为 $s_i x+b_i$。指定点 $p=(x,y)$ 在其上方，高度 $h_i(p)=y-s_i x-b_i>0$。设在每个 $p$，所有指定出现的闭区间
$$
             [s_i,s_i+h_i(p)/x]=[s_i,(y-b_i)/x]                     \tag{1}
$$
两两不交。相交于一点的两行，斜率和截距的次序相反。只由 (1) 不能把 $|b_i-b_j|/|s_i-s_j|$ 和 $x$ 作常倍比较。

将全部 $J$ 行按斜率与截距分别等分成 $r\le J$ 个连续秩块，平局固定。每两相邻块之间各取一个分界值。每行 $i$ 记以下正的有限数，$s_*,b_*$ 遍历相应分界值，
$$
       \frac{|b_i-b_*|}{|s_i-s_*|},\qquad |b_i-b_*|,\qquad |s_i-s_*|.
$$
三份表分别估计 $x,h_i(p),h_i(p)/x$。把与每个数相差不超过因子 $16$ 的所有二进档列入表。

**引理 1。** 在同一点上任取五行，它们在斜率次序分属五个块，在截距次序也分属五个块。至少有一行的某一份表命中。

**证明。** 记按序排列的五个区间为 $[u_j,v_j]$，$u_j=s_j,\ v_j=(y-b_j)/x$。写 $D=v_5-u_1$。若某段长度至少 $D/10$，在其序号不超过三时，取第四、第五行之间的斜率分界值，到该行斜率的距离在 $[D/10,D]$ 内，命中第三表。序号大于三时，取第一、第二行之间的截距分界值，距离在 $[x D/10,xD]$ 内，命中第二表。

否则所有段长小于 $D/10$。若 $u_3\ge u_1+0.45D$，取第三、第四行之间的两个分界值。它们到第一行的差分别在 $[0.45D,D]$ 和 $[0.35xD,xD]$ 内，命中第一表。否则 $v_3<u_1+0.55D$，用第二、第三行之间的两个分界值与第五行比较，结论相同。$\square$

若任意 $a$ 个点与 $b$ 行间的出现次数至多 $C((ab)^{2/3}+a+b)$，则总共至多
$$
             O((NJ)^{2/3}r^{-1/3}+N+J)                               \tag{2}
$$
次出现三表全失，其中 $N$ 为点数。确实，对每个点把漏项画作两种秩块间的边，极大匹配的端点至多八个。每次漏项指派给其中一块。块的点数之和至多 $8N$，行数之和至多 $2J$ 且各块至多 $2J/r$ 行，按 [1662 的求和](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 即得。

## 2　早期行若读不出横距，截距必须聚集

以下只用第一表。设 $0<h_i(p)\le\tau$。每个点只看未命中 $x$ 的行。若两种秩块间的匹配数小于四，仍按 (2) 计费。其余点上，所有漏项的截距直径至多 $30\tau$。

事实上，取三条漏项，其斜率和截距的块分别互异。若它们斜率的跨度 $S>8\tau/x$，挑斜率距中行较远的一端，再取另两行间的分界值。斜率差在 $[S/2,S]$ 中。由 $b_i=y-s_ix-h_i(p)$，截距差在 $[xS/2-\tau,xS+\tau]$ 中。这必然命中第一表。故跨度至多 $8\tau/x$，三截距的跨度至多 $9\tau$。固定四条匹配边，任一额外边至多和其中两条共端点，因此它与至少两条匹配边同在合格三元组中。四条匹配边的截距直径至多 $9\tau$。任两条漏项各与其中一条比较，截距差至多 $27\tau$。

**引理 2。** 设 $L=\log(2m)$，点数和行数至多 $m^3L^{o(1)}$，任意限制满足上述关联界。在一个早期行集 $E$ 的每条旗上 $0<h_i(p)\le\tau$，旗数至少 $m^4 L^{-o(1)}$。设这些点中每个大小为 $m^{3-o(1)}$ 的子集都不能放进半宽 $m^6\tau$ 的单个仿射带。则有一个共同横坐标二进档保留至少 $m^4 L^{-o(1)}$ 条旗。

**证明。** 取 $r=L^{o(1)}$ 充分大使小匹配情形的代价小于总旗数四分之一。若余下的漏项仍有总旗数四分之一，保留它们。于是每点所见的截距直径至多 $30\tau$。

把点按 $x$ 排序，对转置表用 [749 的共同段选择](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time)，只取两段。该步只用关联界。简述如下。取 $h=L^{o(1)}\to\infty$ 控制规模因子和旗数下界 $m^4/h$。把点分成 $q=\lceil h^{12}\rceil$ 个平衡连续块，每行指派给自己出现最多的一块。按关联界求和，指派块内的旗数共至多
$$
        O((NJ)^{2/3}q^{-1/3}+N+J)=o(m^4/h).
$$
舍去次数小于 $m/(4h^2)$ 的行和有一半出现落在单块中的行。每个其余行都有两个各占至少 $1/(2q)$ 次数的块。付 $q^2$ 选共同的两块，得 $m^{3-o(1)}$ 行，各在 $x\le X$ 和 $x\ge X$ 两侧的指定块中各有 $m^{1-o(1)}$ 个点，此处 $X>0$ 在两块之间。

在右块中把共点的行连边。某个连通分量有 $m^{3-o(1)}$ 行。确实，若分量行数 $j_d$、点数 $n_d$，则 $\sum n_d\le N$，且
$$
 m^{4-o(1)}\le C\sum_d(n_dj_d)^{2/3}+O(N+J)
       \le C N^{2/3}(J\max_d j_d)^{1/3}+O(N+J).
$$
相邻两行的截距差至多 $30\tau$，在共点处由右块的 $x\ge X$ 可知斜率差至多 $32\tau/X$。固定该分量中的一行，沿长度不超过 $J$ 的路径比较。分量各行在左块的点全部距该固定基线至多 $(62J+1)\tau$，小于 $m^6\tau$。左块中这些行有 $m^{4-o(1)}$ 条旗，由关联界至少有 $m^{3-o(1)}$ 个点，矛盾。

所以至少一半旗命中第一表。每行保留出现最多的一档，代价 $O(r^2)$。各档的点集与行集均不交，去掉关联界中由线性项控制的档，其余旗数 $A_d$ 满足 $\sum_d A_d^{3/4}=O(\sqrt{NJ})$，故最大档符合结论。$\square$

这里不需要 $X$ 有正的统一下界。斜率差付出的 $1/X$ 在回到左块时消掉。这也解释了为什么只用截距聚集就足够。

## 3　把三种命中化为一种

考虑严格凹行表，每行至多 $mL^{o(1)}$ 项，两侧至多 $m^3L^{o(1)}$ 个顶点，至少 $m^4 L^{-o(1)}$ 条旗。每条割线斜率属于两端各自的 (1)，故 [1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 的关联界成立。允许使用原坐标和
$$
              (X,Y)=(1/x,y/x),\qquad (s_i',b_i')=(b_i,s_i).
$$
换图后高度为 $h_i(p)/x$，闭区间为 $[b_i,b_i+h_i(p)]$，在同一点仍两两不交。割线的两个参数互换，凹性也保持，因为图变换在 $x>0$ 上保持线段和上下顺序。

在任一图中允许逐行留下一组高度属于 $[H_i,1.005H_i]$ 的项，按 $H_i$ 递增排列。假设对每个这样的限制都有下述历史界。给定半宽 $v\ge0$ 的任意仿射带和整数 $a\ge1$，其中本行的点有至少 $a$ 次高度参数 $H_j\ge16v$ 的先前使用者，数目为 $O(uL/a+L)$，其中 $u=mL^{o(1)}$。

**定理 3。** 满足这些条件的表不存在趋于无穷的序列。

**证明。** 取 $r=L^{o(1)}$ 足够大，用引理 1 及 (2)。某一类表命中 $m^4L^{-o(1)}$ 条旗。每行取其最常见的一档，仍有这个量级。第一类直接得到一个共同横档，如引理 2 末段。其余两类在相应图中给出逐行的高度档。每行再取最大的一组倍率 $1.005$ 的高度。按 $H_i$ 排序。

如引理 2 的分块论证，改为对行取三个连续段 $E,Z,F$ 与 $m^3L^{o(1)}$ 个共同高次数点。每点每段出现至少 $m L^{-o(1)}$ 次。具体地，去掉有三分之一出现落在单块中的点，其余高次数点均有三块各占至少 $1/(3q)$，并为三块付 $q^3$。写 $\tau=1.005\max_E H_i$。在 $Z$ 中按二倍高度分档。用整行的半宽 $H_i/100$ 带及历史界，取 $a=m^{o(1)}$ 足够大，超出每点每档前 $a$ 次的出现总量不到一半。故 $Z$ 占至少 $m^{1-o(1)}$ 档，从而 $\min_F H_i>16m^6\tau$。

任取 $m^{3-o(1)}$ 个共同点，每个在 $F$ 的最早一半出现只计作历史。某一行余下 $m^{1-o(1)}$ 项，各有 $m^{1-o(1)}$ 次该段历史。因此任意半宽 $m^6\tau$ 的带只含其中 $m^{o(1)}$ 项。对 $E$ 的共同点应用引理 2，即得所需横档。

在共同横档 $[X,2X)$ 中，每行的高度比不超过二，因为高度不减而高度与横坐标的比不增。保留倍率 $1.005$ 的一组，改横坐标为 $(x-X)/X$。割线离基线斜率至多 $1.005H_i$，行落在基线向上平移 $H_i$ 后的半宽 $H_i/100$ 带内。删去短于平均值一半的行并等长截断其余行。由关联界与行长上限，两侧各有 $m^3L^{o(1)}$ 个顶点，行长 $mL^{o(1)}$。

至此可用 [1666](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main)。明确说明其中的分离假设。那里的对称方向区间互不交只用于给任意子表以关联界、给同侧点对及行对以共同邻点数至多一。这里两者直接来自 (1)。[1665](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main) 辅助坐标中的小组带只用割线离行方向至多 $10H_i$。归一化后按方向分量计费使用的仍是子表关联界，最终进入代数模型的两个割线表示均由聚类后的真间距得到。因此该证明逐步适用，得出矛盾。$\square$

<a id="english"></a>
# Recovering a common horizontal scale from disjoint one-sided intervals

## 1. Five intervals

At $p=(x,y)$ with $x>0$ each incident row $i$ has height $h_i(p)=y-s_ix-b_i>0$. Require the closed intervals
$$
                 [s_i,s_i+h_i(p)/x]=[s_i,(y-b_i)/x]
$$
to be disjoint there. Slope and intercept orders are opposite. The ratio of differences of intercepts and slopes need not be comparable with $x$.

Partition each order of the $J$ rows into $r\le J$ balanced rank blocks with fixed tie breaking. Take a boundary value between every two consecutive blocks. At row $i$ use all positive finite values of
$$
        |b_i-b_*|/|s_i-s_*|,\qquad |b_i-b_*|,\qquad |s_i-s_*|
$$
for the corresponding boundary lists. These three lists estimate $x,h_i(p),h_i(p)/x$, respectively. Include all dyadic bins meeting the factor-sixteen range about each value.

**Lemma 1.** Of any five rows at $p$ in different blocks in each order, at least one row succeeds on one list.

**Proof.** Order the five intervals $[u_j,v_j]$ and put $D=v_5-u_1$. If one has length at least $D/10$ and its index is at most three, use a slope boundary between the last two. Its distance from that row's slope is in $[D/10,D]$. For index greater than three use an intercept boundary between the first two at distance in $[xD/10,xD]$ from that row's intercept. These give the third and second lists respectively.

Otherwise all intervals are shorter than $D/10$. If $u_3\ge u_1+0.45D$, compare the first row to boundaries between the third and fourth. The distances are in $[0.45D,D]$ and $[0.35xD,xD]$. Otherwise $v_3<u_1+0.55D$, and we use the last row and boundaries between the second and third. The ratio works in either case. $\square$

Assume every restriction to $a$ sites and $b$ rows has flag count $O((ab)^{2/3}+a+b)$. For $N$ sites in total there are at most
$$
                      O((NJ)^{2/3}r^{-1/3}+N+J)                      \tag{E1}
$$
flags missing all three lists. At a site make these flags edges between their two rank blocks. The endpoints of a maximal matching cover all misses with at most eight blocks. Assign each miss to one such block. The sum of assigned site counts is at most $8N$, and each block has at most $2J/r$ rows. Sum the incidence bound as in [Note 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english).

## 2. Recovering the abscissa under a uniform vertical bound

Use only the first list and suppose all heights are at most $\tau$. At each site look at the misses. Where the block matching number is below four, charge by (E1). At each remaining site the intercept diameter of all misses is at most $30\tau$.

Indeed three misses in different blocks in both orders must have slope span $S\le8\tau/x$. Otherwise use the end row farther in slope from the middle one and take boundaries between the other two. The slope distance lies in $[S/2,S]$ and the intercept distance in $[xS/2-\tau,xS+\tau]$, giving a hit. Thus the intercept span of the triple is at most $9\tau$. Fix four matched edges. Each extra edge avoids both endpoints of at least two of these, so belongs to such a triple. The four matched intercepts have diameter at most $9\tau$, and comparing through them gives the claim.

**Lemma 2.** Write $L=\log(2m)$. Suppose both side sizes are at most $m^3L^{o(1)}$ and at least $m^4L^{-o(1)}$ flags have heights in $(0,\tau]$. Use this restriction with the preceding incidence bound. Assume no subset of $m^{3-o(1)}$ of its sites lies in a vertical band of half-width $m^6\tau$ about one affine graph. Then one dyadic abscissa bin retains $m^4 L^{-o(1)}$ flags.

**Proof.** Take $r=L^{o(1)}$ large enough that the small matching case costs less than a quarter. If the other misses still account for a quarter, keep them alone. All intercepts at each site now have diameter at most $30\tau$.

Order the sites by $x$. For clarity we apply the common interval selection of [Note 749](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time) in the transposed order. Choose $h=L^{o(1)}\to\infty$ bounding the size factors and giving the lower bound $m^4/h$ for the count. Split into $q=\lceil h^{12}\rceil$ balanced consecutive blocks. Assign each row to a block with its greatest number of flags. By the incidence bound the sum of these maxima is at most
$$
          O((NJ)^{2/3}q^{-1/3}+N+J)=o(m^4/h).
$$
Omit rows of degree below $m/(4h^2)$ and rows with half their flags in one block. Every remaining row has two blocks with at least $1/(2q)$ of its flags each. Pay $q^2$ for a common choice, giving $m^{3-o(1)}$ rows each with $m^{1-o(1)}$ flags in each of a left and a right block separated by some $X>0$.

Link rows sharing a site in the right block. With $n_d,j_d$ the site and row counts of these components we have $\sum n_d\le N$ and
$$
 m^{4-o(1)}\le C\sum_d(n_dj_d)^{2/3}+O(N+J)
       \le C N^{2/3}(J\max_d j_d)^{1/3}+O(N+J).
$$
Some component has $m^{3-o(1)}$ rows. Adjacent rows have intercept gap at most $30\tau$ and, since $x\ge X$ at the shared site, slope gap at most $32\tau/X$. Compare to one fixed row along paths of length at most $J$. All sites of the component's rows in the left block are within $(62J+1)\tau$ vertically of the fixed baseline because there $x\le X$. They support $m^{4-o(1)}$ flags and so number at least $m^{3-o(1)}$, a contradiction. No bound on $1/X$ was needed.

At least half the flags therefore hit their first list. Keep a most frequent listed bin per row from $O(r^2)$ choices. Both sides are disjoint across bins. Omit bins accounted for by twice the linear terms. For the remaining counts $\sum A_d^{3/4}\ll\sqrt{NJ}$ by the incidence bound and Cauchy–Schwarz. This gives the required maximum. $\square$

## 3. Reducing three types of hits to one

Consider strictly concave rows of at most $m L^{o(1)}$ entries, at most $m^3 L^{o(1)}$ vertices per side and at least $m^4 L^{-o(1)}$ flags. Assume each secant slope lies in both endpoint intervals, with disjointness as above. The incidence bound holds by Note 1662. Use also the chart $(X,Y)=(1/x,y/x)$ interchanging slope and intercept. Heights become $h_i(p)/x$, and the new intervals $[b_i,b_i+h_i(p)]$ remain disjoint at each site. The chart preserves segments and vertical order on $x>0$, hence strict concavity.

In either chart allow arbitrary row restrictions to heights in $[H_i,1.005H_i]$ followed by ordering on $H_i$. Require for each such restriction the history estimate of [Note 1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#english). In any vertical band of half-width $v\ge0$ about an affine graph, the number of entries of a row with at least $a\ge1$ previous uses with $H_j\ge16v$ is $O(uL/a+L)$ for $u=mL^{o(1)}$.

**Theorem 3.** No such sequence exists.

**Proof.** For $r=L^{o(1)}$ sufficiently large, one type of hit retains $m^4 L^{-o(1)}$ flags by (E1). Choose a most frequent bin per row for that type. The first type gives one common horizontal bin as at the end of Lemma 2. For either other type we have one height bin per row in the appropriate chart. Keep a largest group in intervals of ratio $1.005$ per row and sort by the group minima $H_i$.

As in Lemma 2 split the rows and take three successive intervals $E,Z,F$ with $m^3L^{o(1)}$ common sites each used at least $mL^{-o(1)}$ times in each. Omit sites with a third of their uses in one block and sites of low degree. Each remaining site has three blocks with at least a $1/(3q)$ fraction each. Pay $q^3$ for their positions. Put $\tau=1.005\max_E H_i$. Bin the heights in $Z$ by factors of two. The whole row is in a band of half-width $H_i/100$. Choose $a=m^{o(1)}$ sufficiently large that the history bound costs less than half the flags beyond the first $a$ uses at each site in each bin. This forces at least $m^{1-o(1)}$ bins, giving $\min_F H_i>16m^6\tau$.

On any subset of $m^{3-o(1)}$ common sites omit their first halves of uses in $F$, counting those for history. Some row has $m^{1-o(1)}$ remaining entries with $m^{1-o(1)}$ earlier uses in the interval. A band of half-width $m^6\tau$ contains at most $m^{o(1)}$ of them. Thus Lemma 2 applies to $E$ on the common sites. This supplies the common horizontal bin.

On this bin $[X,2X)$ the height ratio in a row is at most two since heights are nondecreasing and heights divided by abscissae nonincreasing. Keep a largest factor-$1.005$ group and use abscissae $(x-X)/X$. The secant slope differs from the transformed baseline slope by at most $1.005H_i$. A band of half-width $H_i/100$ about the baseline shifted up by $H_i$ suffices. Truncate to half the average row length, dropping shorter rows. The incidence bound and row cap give $m^3L^{o(1)}$ vertices per side and row length $mL^{o(1)}$.

Now use the argument of [Note 1666](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#english). Its symmetric interval disjointness was used to give the hereditary incidence bound and codegrees at most one, already provided here by the flag intervals. The auxiliary group band in [Note 1665](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#english) only needs the secant bound $10H_i$. Direction components use the same hereditary incidence bound, and the final two secant representations come from genuine gaps after clustering. This gives the same contradiction. $\square$
