# 1132　沿同一载片去真上沿，整条路径的不同读法只随步数一次增长

2026-12-23 UTC · [两张有序表](1079_many_long_contacts_on_the_same_two_active_quadrilaterals.md#proof) · [非真片上的组](1131_the_observed_paths_to_the_roof_have_disjoint_links_on_each_nonreal_triangle.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许两份记录之间有许多空位

用 1131 的资料。行走从两张非真片的交点出发，在一张载片上沿该竖平面截线直走，碰到第一张真面即止。途中每过一个 $H$ 截段就换一次岸。一条路径按经过的**有向组**依次记录，方向指明使用哪条岸作为入口。长度计 1131 的小段数，区别于 1128 的可跳过中间点的步数。记 $g$ 为 1131 的组数并加上所用的岸数。

**定理 1。** 对任意 $l\ge1$，所有长度不超过 $l$ 且到达真面的不同记录总数为 $O(lg)$。在给定的载片、出发岸和局部侧别上，各不同完整记录在出发岸上所占点集的闭区间包两两不交。每一记录的出发点在它经过的每条岸上都保持次序或全部反序。

若从同一处 $T_i\cap T_j$ 的观察点分别沿 $T_i,T_j$ 各走一条到真面的路径，二者长度均不超过 $l$，则**成对**记录也总共只有 $O(lg)$ 种。允许同一个观察点在不同使用中取不同的出发方向。按出发方向分别计。

<a id="map"></a>

## 2　把路径写成有序表上的局部单射

令状态为带有载片、所遇另一张片及**将要进入的那一侧**的岸。每个状态有本岸的一维次序。给每组两个方向。沿一条有向连线走到另一岸时，若是非真交线，就把到达的点送到该岸的对面副本，即接着直走时的状态。若是真交线则停止。整个过程只在有限个实际接点上有定义，不在空位上插值。

每个有向组的映射在其定义域上严格单调，允许反向。不同组在同一出发状态的定义域区间包不交。对不停止的组，在同一到达状态的像的区间包也不交。后一条用 1131 在到达岸的**来侧**，过岸只替换侧别。一个到达点至多有一个紧邻前驱。少掉了一条连线时不必另设通路。

记 $P_l$ 为所有实际可组成、长度至多 $l$、末步停在真交线的组序列数。允许按上述映射自行拼接，故只可能放大。$P_1\le 2g$。归纳假设长度至多 $l$ 时，在每只状态上的不同序列的出发点集有互不相交的区间包。先看有后续的第一步。在每只到达状态上合并两张表，一张是到达这里的各有向组的像，另一张是可继续的各序列的出发点集。各表内部区间包不交，按位置合并时，非空匹配对数不超过两表的总项数，单点相遇也一样。将每对实际匹配点按第一步逆推，因为第一步在自己的点集上严格单调，不同后缀的逆像仍是区间包不交的点集。第一步即停的各组另计。于是归纳继续，并有
$$
                         P_{l+1}\le P_l+2g .
$$
因此 $P_l\le 2lg$。相同序列的每一个前缀都是单调对应的复合，得到全部岸上的次序结论。

对两张载片同时要求指定路径时，在公共实交间隔上按两边的出发方向另分至多四种。每种再合并两张完整记录表，仍以两张表的长度之和为界。两张载片沿活跃第三片及室边界断开的位置一致，每个出发状态只在有界种合并中使用。得成对结论。$\square$

<a id="scope"></a>

## 3　结论没有包括哪些额外信息

记录给出遇到哪些实际片、经过每条岸的哪个有序组，尤其给出两张非真片分别到达的真支撑。它不包含具体观察墙的标号，不要求两记录间隙里的每条墙也能走完。不同的操作可以复用同一个出发点，统计路径种类时不按这种重数计。只有最后一步**确实走到真面**才适用不同长度的合并；若可以随意截短，某条记录还可以是另一条记录的真前缀。

<a id="english"></a>

## English proof

A state is a bank on a specified carrier with its outgoing side. A directed group gives a strictly monotone partial map to the opposite copy of its arrival bank, unless it stops at a real face. The interval hulls of its possible domains are disjoint within each state. The same holds for the images of continuing groups by looking at the incoming side. The maps may have holes.

Merge in order the image lists for the first step and the lists of complete suffixes of length at most $l$. The number of nonempty matches is bounded by the combined list lengths. Taking preimages preserves disjoint interval hulls. Counting the groups stopping immediately gives $P_{l+1}\le P_l+2g$. A final ordered merge on the common starting interval handles the two carriers simultaneously. The records keep the ordered groups and the true terminal supports but omit the observer identity and all multiplicities.
