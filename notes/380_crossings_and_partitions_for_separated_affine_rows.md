# 380　方向分离行的总交叉次数与小块分区

2026-12-17 · [English proof](#english) · [一般点表上的来源](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#balanced) · [多点匹配](379_reduction_to_linear_matchings_and_separated_directions.md#main)

<a id="main"></a>

## 1　曲线允许多次相交

在 $N$ 个平面标号上给 $J$ 行，每行有 $m\ge2$ 个横坐标互异的项。任意两行至多共有一个标号。对每行给一个闭区间 $I_i$，含有它所有点对的斜率，宽度为 $\Delta_i$。若两行共用标号，要求
$$
                   \operatorname{dist}(I_i,I_j)>
                                  \max(\Delta_i,\Delta_j).         \tag{1}
$$
[378 式 (3)](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) 可取 $I_i=[s_i-10H_i,s_i+10H_i]$。这些条件也适用于 [379](379_reduction_to_linear_matchings_and_separated_directions.md#main) 的元组。

**定理 1。** 沿横序连接每行相邻项，充分小的一般位置扰动后，总交叉次数为 $O(J^2+JN)$。因而
$$
             Jm=O\big(N+N^{2/3}(J^2+JN)^{1/3}\big).              \tag{2}
$$
若 $J\ge N$，则 $Jm=O(N^{2/3}J^{2/3})$。可对任何等长子表使用。

**证明。** 只为画图，将标号的平面坐标作充分小的一般位置扰动，各行的次序不变。原坐标即使重合，不同行也按标号身份连接。把原区间各向两端稍扩张，有限性及 (1) 的严格性保证可保留 (1)，各扰动后的新斜率仍在相应区间。所有点的横坐标可取互异，没有标号落在非关联边上。

若两个区间不相交，则在共同横向定义域内两条折线的函数差严格单调，只有至多一次相交。特别地，共用标号的两条折线没有其他交叉。

对区间相交的每一对，计给宽度较小的行，并列任选。固定被计费的行 $i$，所有对方的区间长度至少为 $\Delta_i$ 且与 $I_i$ 相交。任意两个对方区间的距离至多 $\Delta_i$，由 (1) 它们的行标号集必不交。故最多 $N/m$ 个对方。两行在共同定义域的合并折点至多 $2m$ 个，所以每对只贡献 $O(m)$ 次。求和得所称总交叉界。

连接图为简单图，因为两行不可能共用一对标号。相邻边没有真交叉。记边数 $e=J(m-1)$，交叉次数 $X$。独立以概率 $\rho$ 抽取顶点，取诱导子图。每个交叉删一条边即可得到平面图，故
$$
                     \rho^2 e\le 3\rho N+\rho^4 X.
$$
$e>6N$ 时取 $\rho=6N/e$，否则直接用线性项，得到 (2)。$\square$

<a id="cells"></a>

## 2　每行大约只需访问少量块

**定理 2。** 在同一条件下，假定 $J\ge N$。给定 $2\le s\le J$，可暂时除去至多 $O(sm)$ 个标号，并将其余标号分在 $O(s^2)$ 个块中，使

* 每块至多有 $\lceil N/s^2\rceil$ 个标号，每块中有项的行数至多 $O((J/s)\log(2Jm))$；
* 总的非空行块对数至多 $O(Js\log(2Jm))$。

这里的块是标号集。在画图时它们来自有折线边界的区域。定理不要求原实坐标上的精确共线。

**证明。** 用定理 1 的画法。把每条折线在左端沿首段、右端沿末段延长，得到整个实轴上的连续函数图。区间条件和段数界不变，故含延长部分的两两相交次数仍为 $O(J^2+JN)$，公共标号处按行对计。

从 $J$ 行中不放回均匀取 $s$ 行。内部每个真实交点按相交的样本行对计费，交点对数期望 $O(s^2)$。用这些样本图线作竖直分解。具体地，按横坐标扫描，把相邻两条样本曲线之间的开区域在上下边界身份固定且二者严格分开、其间没有别的样本曲线的极大开横区间上作为一个单元。最上和最下也取无界单元。折点本身不切断单元。在 $k$ 条曲线的相交处，至多 $O(k)$ 个相邻间隙终止或开始，由 $\binom k2$ 支付。不同相交点可按一般位置分开横坐标，故单元总数以正概率为 $O(s^2)$。删除属于样本行的全部标号，至多 $sm$ 项。其余标号都在单元内部，因为可预先令非关联标号不与任何交点同横坐标。

考虑所有可能的单元。上下边界从 $J$ 条曲线及无穷远中选，左右边界从全部相交横坐标及无穷远中选，故只有 $(Jm)^{O(1)}$ 种。固定一个候选若有 $b$ 条原曲线穿过其开内部，成为单元必须避开全部 $b$ 条，概率至多 $\exp(-sb/J)$。取并可保证在上述单元数事件同时，所有单元的冲突数至多 $O((J/s)\log(2Jm))$。每个在单元内有标号的未抽中行都计入冲突。

在每个单元内按横序每 $\lceil N/s^2\rceil$ 项分一块，末块可短。总块数仍为 $O(s^2)$，每块关联行数不增。两界相乘得总行块对数。$\square$

<a id="scale"></a>

## 3　接近平面一般上界时的规模

对 [378 推论 2](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#balanced) 的行表用 (2)，保留该篇的下标。于是
$$
             R^{\eta/2-o(1)} r^{1+a}\le J_*
                 =O(N_1^2/m_1^3)\le r^{2-a}R^{o(1)} .
$$
因此 $r^{1-2a}\ge R^{\eta/2-o(1)}$。仅用这个交叉数还达不到小于 $3/2$ 的一般指数。

为看清小块内的关系，取 $m=m_1$，$J=J_*$，$N=N_1$，$s=\lfloor m/L^3\rfloor$，其中 $L=\log(2R)$。删除标号引起的关联损失要单算。每个被抽中的行在自身损失 $m$ 项，在其他各行至多损失一项，故总计至多 $s(m+J)=o(Jm)$。大小不足 $L$ 的非空行块交合计只有
$$
                      O(L Js\log(2Jm))=o(Jm)
$$
次出现。因而除 $o(Jm)$ 次外，所有出现都在大小至少 $L$ 的行块交中，且每块标号数至多
$$
                 \lceil N/s^2\rceil\le r^{1-a}R^{o(1)} .
$$
当 $a$ 自下逼近 $1/2$ 时，这使局部标号数和平均每标号的行数在指数上接近。将精确关联的刚性定理用于这种有误差的行还需新的论证。

相关背景见 [Katz–Silier](https://arxiv.org/abs/2303.17186) 关于极值点线排列的单元分解和 [Currier–Solymosi–Yu](https://arxiv.org/abs/2409.06115) 关于精确关联的刚性。上面直接按折线和抽样证明所需的分区。

[有理数复算](../experiments/verify_interpolation_matchings_and_crossing_charges.py)核查 5,993 组公共距离和窗口、10,161 次先前使用时间差、58,080 组三点扰动、2,310 份平方级构造中的三元组和 54,782 对折线的交叉计数，其中 60 对多次相交。有限核验不替代一般证明。

<a id="english"></a>

## English proof

On $N$ planar labels let $J$ rows each contain $m\ge2$ entries with distinct abscissae within a row. Two rows share at most one label. Each row has a closed interval $I_i$ of length $\Delta_i$ containing all its pair slopes. When two rows share a label, the distance between their intervals is strictly greater than $\max(\Delta_i,\Delta_j)$. In [378](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) one can use $[s_i-10H_i,s_i+10H_i]$. The tuples of [379](379_reduction_to_linear_matchings_and_separated_directions.md#main) also qualify.

**Theorem 1.** Connect consecutive labels in horizontal order on each row. After a sufficiently small generic perturbation, the total crossing count is $O(J^2+JN)$. Consequently
$$
             Jm=O\big(N+N^{2/3}(J^2+JN)^{1/3}\big).
$$
In particular $Jm=O(N^{2/3}J^{2/3})$ for $J\ge N$.

**Proof.** Perturb the coordinates for the drawing only, preserving row orders. Even originally coincident labels are distinguished. Enlarge the intervals slightly, preserving the strict condition and covering the perturbed slopes. Abscissae can be taken distinct and no label lies on a nonincident edge.

For disjoint slope intervals the two piecewise linear graphs have strictly monotone difference on their common horizontal domain. They meet at most once, hence rows sharing a label have no other crossing. For intersecting intervals charge their pair to the row of smaller interval length, breaking ties arbitrarily. For a fixed charged row $i$, all partners have intervals of length at least $\Delta_i$ meeting $I_i$. Two partner intervals have distance at most $\Delta_i$, so their label sets are disjoint. There are at most $N/m$ partners. Each pair has at most $2m$ combined breakpoints and thus $O(m)$ crossings. Summing proves the crossing bound.

The graph is simple since two rows cannot share a pair. Adjacent edges have no proper crossings. With $e=J(m-1)$ edges and $X$ crossings, sample vertices independently with probability $\rho$ and take the induced graph. Removing one edge per crossing gives a planar graph, so $\rho^2 e\le3\rho N+\rho^4X$. For $e>6N$ take $\rho=6N/e$. Otherwise the linear term suffices. $\square$

**Theorem 2.** Suppose $J\ge N$. For $2\le s\le J$, omit at most $sm$ labels and partition the remainder into $O(s^2)$ blocks. Each block contains at most $\lceil N/s^2\rceil$ labels, meets at most $O((J/s)\log(2Jm))$ rows and the total number of nonempty row-block pairs is $O(Js\log(2Jm))$.

**Proof.** Extend the end segments of each graph indefinitely in both directions. The slope and segment bounds persist, so there are still $O(J^2+JN)$ pairwise intersections, counting pairs at common labels.

Take a uniform sample of $s$ rows without replacement. The expected number of pairwise intersections is $O(s^2)$. Vertically decompose the arrangement. During a horizontal sweep keep each open gap between adjacent sample graphs over the maximal open horizontal interval where its boundary identities stay fixed, strictly separated and with no other sample graph in between. Include the top and bottom unbounded gaps. Bends alone do not break cells. At a meeting of $k$ graphs at most $O(k)$ gaps end or start, charged to the $\binom k2$ pairs. Distinct intersection events can have distinct abscissae by genericity. With probability bounded away from zero the number of cells is $O(s^2)$. Omit all labels on sampled rows. Other labels are in cell interiors since a nonincident label can avoid the abscissae of all intersection events.

There are only $(Jm)^{O(1)}$ candidate cells. Choose upper and lower graphs from the full list or infinity and left and right boundaries from all intersection abscissae or infinity. A candidate with $b$ original graphs meeting its open interior can occur only if all $b$ are missed, of probability at most $\exp(-sb/J)$. A union bound gives, simultaneously with the cell count, at most $O((J/s)\log(2Jm))$ such conflicts per cell. A nonsampled row with a label in the cell is a conflict. Split labels within each cell in horizontal order into blocks of $\lceil N/s^2\rceil$ labels with a possibly shorter last block. The total number remains $O(s^2)$ and the row count per block cannot increase. Multiplying proves the last bound. $\square$

**Near the general exponent.** In [Corollary 2 of 378](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#balanced), the crossing bound yields $R^{\eta/2-o(1)}r^{1+a}\le J_*=O(N_1^2/m_1^3)\le r^{2-a}R^{o(1)}$. Thus $r^{1-2a}\ge R^{\eta/2-o(1)}$. This count alone does not improve the general exponent $3/2$.

Take $m=m_1$, $J=J_*$, $N=N_1$, $s=\lfloor m/L^3\rfloor$ and $L=\log(2R)$. Each sampled row costs its own $m$ entries and at most one from each other row. The loss is at most $s(m+J)=o(Jm)$. Row-block intersections of size less than $L$ cost $O(LJs\log(2Jm))=o(Jm)$ occurrences. Thus all but $o(Jm)$ occurrences lie in intersections of size at least $L$ inside blocks of at most $\lceil N/s^2\rceil\le r^{1-a}R^{o(1)}$ labels.

For context see [Katz–Silier](https://arxiv.org/abs/2303.17186) on cell decomposition of extremal point-line arrangements and [Currier–Solymosi–Yu](https://arxiv.org/abs/2409.06115) on rigidity under exact incidences. The partition here was proved directly for polygonal graphs. Transferring rigidity to approximate incidences is a separate issue.
