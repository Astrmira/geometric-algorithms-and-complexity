# 2049　平方根分组的整数例子，固定轮内只能得到平方根量级的点

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [分组更新](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) · [整点窗口](1934_a_sharp_group_threshold_on_an_integer_incidence_graph.md#main) · [有限核验](../experiments/handbook_20261223/local_groups_transversals_and_two_sided_growth.py) · [English proof](#english)

<a id="main"></a>

## 1　每行独立分组

**定理。** 存在一列真实平面点线关联图，点数和行数各为 $\Theta(m^3)$，所有度都是 $\Theta(m)$。每行分成 $\lceil\sqrt m\rceil$ 组，组大小都是 $\Theta(\sqrt m)$。对任意固定 $C,h$，从任意至多 $C$ 个起始标号，用 [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) 的两种规则更新 $h$ 轮，至多知道
$$
                  m^{1/2+o(1)}\text{ 个点和 }m^{o(1)}\text{ 条行}.   \tag{1}
$$
甚至可以额外赠送 $C$ 个任意行内组及其所在行。这验证了单向分组规则的门槛。例子没有弱网所需的后段弯曲。

取整数点 $1\le x\le m,\ 1\le y\le 3m^2$，整数直线 $y=sx+b$，$1\le s\le m,\ 1\le b\le m^2$。取全关联，反复剥去度小于 $m/8$ 的顶点。初有 $m^4$ 条边，至多删去一半，最大度至多 $m$，规模合格。只在留下的图中分组。

## 2　一个外点只接少数割线

固定行 $i$ 和窗口内不在该行的点 $p$。若经过 $p$ 的另一条行 $j$ 经过 $i$ 的邻点 $q$，则
$$
         0\ne y_p-s_i x_p-b_i=(s_j-s_i)(x_p-x_q).
$$
左侧为模至多 $5m^2$ 的整数。每个有符号因子 $s_j-s_i$ 唯一确定 $j$ 和 $q$。因此这样的行及点至多有
$$
                    D_m=2\max_{1\le a\le5m^2} d(a)=m^{o(1)}
$$
个，$d$ 是正约数个数。最后估计可直接由素因子分解得出。固定 $\epsilon>0$，大素数 $p'$ 满足 $k+1\le 2^k\le(p')^{\epsilon k}$，其余有限个素数各多付一个常数，故 $d(a)\le C_\epsilon a^\epsilon$。

给定不同行 $i,j$，将两行邻点各作一侧，删去可能的公共点。在两侧之间，若两点同在第三条行上就连边，得二部图 $G_{ij}$。由外点估计，两侧最大度至多 $D_m$，边数至多 $mD_m$。每个跨行点对只给出一条第三行。若用到公共点，两个不同点只能给出原来两行之一。

<a id="matching"></a>

## 3　让每一对组间都只有少数边

各行独立均匀排列其邻点，再按大小相差至多一的预定份额分成 $\lceil\sqrt m\rceil$ 组。固定两行和各一个组号。在 $G_{ij}$ 中固定 $k$ 条匹配边。该匹配的两端全部落入指定组的概率至多 $(C_0/\sqrt m)^{2k}$，因为每侧是不放回取样，两行独立。匹配数至多 $(mD_m)^k/k!$。故这两个组之间有大小 $k$ 的匹配的概率至多
$$
                         (e C_0^2 D_m/k)^k .
$$
取 $k=\lceil D_m(\log(2m))^2\rceil$。该界小于任意固定负幂，行组对至多 $O(m^7)$ 个。可固定一份划分，使每对异行组间都没有这么大的匹配。由极大匹配的端点覆盖全部边，每对组给出的第三行至多 $2kD_m=m^{o(1)}$ 条。同行两组只能给出该行本身。

## 4　并行更新不会突破此数

开始时将已知点写作少数单点和行内整组的并，记住各整组的所在行。归纳设单点、整组、已知行及记住的行各至多 $m^{o(1)}$ 项。

* 两个单点至多给一条行。单点和整组由第 2 节至多给 $1+D_m$ 条行。两个整组由第 3 节至多给 $2+2kD_m$ 条行。
* 已知行两两求交只增加 $m^{o(1)}$ 个单点。
* 在一条已知行上，一个单点至多触发一个组。一个整组若在另一条行上，至多以交点触发一个组。若在本行上，它只能触发自己。

每轮之后上述四项仍是 $m^{o(1)}$，常数轮后每组大小 $O(\sqrt m)$ 给出 (1)。选定划分的性质与 $C,h$ 无关。$\square$

---

<a id="english"></a>

# Sharpness at the square root using integer lines and random partitions

## 1. An integer example

**Theorem.** There are actual planar incidence graphs with $\Theta(m^3)$ vertices on each side and all degrees $\Theta(m)$, with $\lceil\sqrt m\rceil$ groups of size $\Theta(\sqrt m)$ on every line, with the following property. For all fixed $C,h$, any $C$ initial vertices under the two rules of [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) yield at most
$$
                 m^{1/2+o(1)}\text{ points and }m^{o(1)}\text{ lines} \tag{1}
$$
in $h$ rounds. One can even supply $C$ extra groups and their lines. This is a sharpness example for the one-sided rule. It does not provide the later bending required for weak nets.

Take integer points $1\le x\le m,\ 1\le y\le 3m^2$ and lines $y=sx+b$ for integers $1\le s\le m,\ 1\le b\le m^2$. Start with all incidences and peel vertices of degree below $m/8$. At most half the $m^4$ edges are lost and the maximum degree is at most $m$. Partition only the remaining lines.

## 2. Transversals from one exterior point

For a line $i$ and a point $p$ off it, if another line $j$ passes through $p$ and a neighbor $q$ of $i$, then
$$
         0\ne y_p-s_i x_p-b_i=(s_j-s_i)(x_p-x_q).
$$
The left side is an integer of modulus at most $5m^2$. A signed divisor $s_j-s_i$ determines both $j$ and $q$. Thus there are at most
$$
                   D_m=2\max_{1\le a\le5m^2}d(a)=m^{o(1)}
$$
choices, where $d$ counts positive divisors. Indeed for each $\epsilon>0$ and large primes $p'$, $k+1\le 2^k\le(p')^{\epsilon k}$, and each of the remaining finitely many primes costs a constant factor.

For distinct lines $i,j$ take the graph $G_{ij}$ between their neighbor sets after removing their possible common point. Join two points if a third line contains both. The exterior point bound gives maximum degree $D_m$ and at most $mD_m$ edges. Each pair gives a unique third line. Using the common point with another point could only give one of the two original lines.

## 3. Few edges between any two groups

Order the neighbors of each line independently and uniformly, then partition into $\lceil\sqrt m\rceil$ prescribed sizes differing by at most one. Fix two lines and one group index on each. For $k$ specified matching edges of $G_{ij}$, sampling without replacement and independence between lines give probability at most $(C_0/\sqrt m)^{2k}$ of placing all endpoints in the specified groups. There are at most $(mD_m)^k/k!$ such matchings. The probability of any such matching is at most
$$
                            (e C_0^2 D_m/k)^k .
$$
With $k=\lceil D_m(\log(2m))^2\rceil$ this beats every fixed inverse power. There are $O(m^7)$ pairs of groups. Fix a partition with no such matching between any groups on distinct lines. The endpoints of a maximal matching cover all edges, so each pair of groups gives at most $2kD_m=m^{o(1)}$ third lines. Groups on the same line give only that line.

## 4. Updating

Keep the known points as a union of singletons and entire groups. Record the supporting lines of the groups. Suppose there are $m^{o(1)}$ singletons, groups, known lines and supporting lines.

* Two singletons give at most one line, a singleton and a group at most $1+D_m$ lines, and two groups at most $2+2kD_m$ lines.
* Intersecting known lines adds at most $m^{o(1)}$ singletons.
* On a known line, a singleton triggers at most one group. An entire group on another line can trigger at most one through the intersection. An entire group on this line triggers only itself.

Thus the four counts remain $m^{o(1)}$ after each fixed number of rounds. Each group has $O(\sqrt m)$ points, proving (1) with one partition for all $C,h$. $\square$
