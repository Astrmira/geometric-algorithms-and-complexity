# 892　两点间至多一条有向路的平面无环图，每条路至多切五次

2026-12-19 · [English proof](#english) · [直通路径](865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#paths) · [矩形中的障碍](875_ordered_obstacles_and_the_path_cost_of_opening_a_rectangle.md#main) · [同岸折返](888_mapping_direct_contacts_of_the_actual_columns_to_true_banks.md#paths) · [一般平面图](893_serial_pairs_of_routes_control_the_cost_of_a_planar_feedback_set.md#main)

<a id="main"></a>

## 1　有向路唯一并不排除无向圈

图均为有限图。记 $D$ 为平面可嵌入的有向无环多重图。路均顺向，可长零。假设任意两点间至多有一条有向路，平行边也按不同路计。**反馈集**在本文专指删去后底层无向多重图为森林的边集。

**定理 1。** 可以确定性地取一份反馈集 $F$，使
$$
                        \max_{\pi}|E(\pi)\cap F|\le 5 .           \tag{1}
$$
若图可在保持平面的条件下加一个新点，令所有汇点各有一条弧通到它，则右端可用 $2$。全体源点的反向条件也足够。

这里的困难包括圈上方向交替的情形。证明在找出两种不同的层以后，分别处理层内的无向圈。

<a id="layers"></a>

## 2　交替取后继和前驱

先在任一弱连通的有向无环图中取一点 $v$。第零层 $X_0$ 是 $v$ 可达的全部点。已取到 $X_i$ 时，若 $i$ 偶，取其全部尚未取过的前驱作 $X_{i+1}$，若 $i$ 奇，取其全部尚未取过的后继。这里取传递可达，求路时可删去比 $X_i$ 更早的各层。记 $U_i=X_0\cup\cdots\cup X_i$。

以下性质由归纳给出。

* $U_i$ 连通。离开 $U_i$ 的无向边都接在 $X_i$，它们的另一端全在下一层。尚有点时下一层非空。
* 每条层间边都从奇数层指向相邻偶数层。偶数层的后继留在本层，奇数层的前驱留在本层。每个正偶数层的点可从前一层一步进入本层后顺路到达，奇数层有反向陈述。
* 每条路最多使用一道层间边。

确实，初层对后继封闭。若当前层对后继封闭，则余点与它相邻只能指入，故相邻点全收入下一层。沿路走到当前层以前的各点都收入同一新层，任何更早的层已经没有边接到这些新点。新层对前驱封闭。另一种方向相同。

<a id="faces"></a>

## 3　一个面上至多要两条链

先记一个平面嵌入事实。连通、无环定向、恰有一个源点和一个汇点的平面多重图中，每个面的边界游走由两条起讫相同的有向路组成，允许重复经过桥。只考虑至少一条边的图。

沿每条面界数两边均向外的角，桥的两侧分别按游走出现来数。每个面至少有一个这样的角，否则有一条有向闭游走。源点贡献出度，汇点贡献零，其他点至多贡献出度减一，因为还有入边。总和至多 $|E|-|V|+2$，恰为面数。因此每个面恰有一个这样的角，也恰有一个两边均向内的角。按这两角断开即得所述两路。有向无环保证每一路上没有重复点。

现在设原连通图 $D$ 有定理所说的外加汇点 $t$。用第 2 节的层，分层本身不含 $t$。对每个偶数 $i$ 构造平面图 $H_i$。

* $i=0$ 时取 $X_0$ 及从其中原汇点通到 $t$ 的边，源点为 $v$。
* $i>0$ 时把连通的 $U_{i-1}$ 缩为 $s$，丢掉自环。保留 $s,X_i,t$ 上的边。至少有一条 $s\to t$，因为 $X_0$ 含一只原汇点。此处先在含 $t$ 的全图中缩点，再只看指定的点边。

两种情形 $H_i$ 都有唯一源和唯一汇。每个 $X_i$ 的点都能从上述源到达，且能在本层走到原汇点后再到 $t$。正偶数层的外部边在缩点后只向本层指入，故图无有向圈。每个面的 $X_i$ 部分都可用至多两条本层有向路覆盖。确实，第 3 节开头的两路上若有外加源或汇，只能在端点。

**偶数层诱导森林。** $X_0$ 中每点都从 $v$ 唯一到达。对正偶数层，若本层有简单无向圈，两极 $s,t$ 由边相接，在圈的同侧。另一侧取一只沿圈边相邻的面，其边界全在 $X_i$。该圈边不是桥，在此面只出现一次，所以面界的两条有向路不同。这与原图的唯一性矛盾。

<a id="odd"></a>

## 4　每只余分支只看两个终点

仍取偶数 $i$。对 $D-U_i$ 的每只弱连通分支 $C$，它接到 $X_i$ 的所有邻点都在 $H_i$ 的同一面上。确实，缩旧层时 $C$ 未缩，$C$ 及接向 $X_i$ 的边去掉最后的端点后，是一只避开 $H_i$ 的连通集合。保留 $t$ 和所有指定外加边不妨碍这一点。

取上节覆盖该面本层边界的两条路在 $X_i$ 的末点 $a,b$，空路可略去，只有一个点时可重复。$C\cap X_{i+1}$ 的每点都能先到 $X_i$ 的上述邻点，再在 $X_i$ 内走到 $a$ 或 $b$。各段均为原图的路。

将 $C\cap X_{i+1}$ 分成能到 $a$ 的点和其余的点。每类都诱导森林，因为它包含在某一固定点的前驱集中，而该集中除终点外每点恰有一条向该终点前进的出边。两类间所有边只能从第一类指向第二类，否则第二类也能到 $a$。切去类间边即可，一条留在该奇数层的路至多被切一次。不同 $C$ 在本层间没有边。

切去全部层间边，再按上法切奇数层。一条路只可能经过一个奇数层和一个偶数层，合计至多两次。由此证明外加汇点情形。反向可处理外加源点。

<a id="general"></a>

## 5　再分一次层

对一般弱连通图先用第 2 节。$X_0$ 已是森林。对每个正层缩掉它以前的连通部分，只保留缩点和本层。奇数层每个本层汇点都有边通到缩点，否则不能通到前一层。偶数层每个本层源点有来自缩点的边。删去多余边即得所需的平面外加点条件。可逐个本层分支使用刚证的结论。

切层间边，每层内每路再至多切两次。一条原路至多经过两个层，故至多 $1+2+2=5$ 次。对各弱连通分支取并即得定理。$\square$

整个构造只用可达、连通和面界。外加点只用于证明与定位，绝不要求加入它以后仍满足原图的有向路唯一性。

<a id="english"></a>

## English proof

Let $D$ be a finite planar directed acyclic multigraph. Suppose there is at most one directed path between any ordered pair, with parallel arcs counted separately. A feedback set here always means a set of arcs whose deletion leaves an **undirected** forest. There is such a set meeting every directed path at most five times. Two hits suffice if one can adjoin a new sink $t$ with arcs from all sinks of $D$ while preserving planarity, or if the reversed hypothesis holds.

Work in a weak component. Start with $X_0$, all vertices reachable from a chosen vertex $v$, including $v$. From even $X_i$ take all still unused predecessors by reachability as $X_{i+1}$, and from odd $X_i$ take all still unused successors. Paths in this step can omit layers earlier than $X_i$. Put $U_i=\bigcup_{j\le i}X_j$. Inductively $U_i$ is connected, all edges to unused vertices start or end in $X_i$, and all such neighbours enter the next layer. Indeed $X_0$ is successor closed. From a successor closed layer all unused neighbours point into it. Every vertex on a path to it before the first entry belongs to the new predecessor closed layer. Earlier layers have no edges to those vertices. Reverse directions for the next step. Thus edges between layers go from odd layers to adjacent even layers, and a directed path crosses at most once.

In any connected acyclically oriented plane graph with a single source and a single sink and at least one edge, each facial walk consists of two directed paths with common ends. Count corners with two outgoing incidences along the walks, counting both sides of bridges. Each face needs at least one, as a directed closed walk is impossible. The source contributes its outdegree, the sink zero, and each other vertex at most its outdegree minus one. The total is at most $|E|-|V|+2$, the number of faces. Each face therefore has one such corner and one opposite turn. The walks between these turns are directed paths since there are no directed cycles.

Suppose $t$ can be adjoined. Compute the layers without it. For even $i>0$, contract the connected $U_{i-1}$ in the augmented embedding to $s$, discarding loops. Keep the graph $H_i$ on $s,X_i,t$. It contains an arc $s\to t$ since $X_0$ contains an original sink. All edges between $s$ and $X_i$ point into $X_i$. Every vertex of $X_i$ is reached from $s$ and reaches $t$ through an original sink in this layer. Thus $H_i$ is acyclic with these two poles. For $i=0$ simply use $X_0,t$ and source $v$. The $X_i$ vertices on each face are covered by two directed paths inside $X_i$ since external poles can occur only at path ends.

Each even layer induces a forest. This follows from unique reachability from $v$ for $X_0$. In a later even layer an undirected simple cycle would have $s,t$ on one side by their common edge. On its other side take a face incident to a cycle edge. Its boundary lies entirely in $X_i$. The chosen edge occurs only once since it lies on a cycle. Hence the facial paths are distinct, contradicting uniqueness in $D$.

For even $i$ and a weak component $C$ of $D-U_i$, all its neighbours in $X_i$ lie on one face of $H_i$. In the contracted embedding $C$ together with the incident arcs to $X_i$ minus their last endpoints is connected and disjoint from $H_i$. Let $a,b$ be the last vertices of the two covering layer paths on this face, repeating the sole endpoint if necessary. Every vertex of $C\cap X_{i+1}$ reaches $a$ or $b$ in $D$ through one of those neighbours. Separate the vertices reaching $a$ from the remainder. Each class induces a forest since it is contained in the predecessors of one vertex, among which every other vertex has exactly one outgoing arc leading to that vertex. All arcs between classes go from the first to the second. Cut them. A path within this layer uses at most one cut and cannot change $C$.

Cutting also all edges between layers costs at most two hits per directed path, since at most one odd layer is visited. This proves the assertion with an extra sink and by reversal with an extra source. For general $D$ first take the alternating layers once. The initial layer is a forest. In each positive layer contract the preceding connected union and keep the layer and the contracted point. Each sink in an odd layer has an edge to the point, and each source in an even layer has an edge from it, by the reachability defining the layer. Delete surplus edges and apply the preceding result componentwise inside the layer. A path visits at most two layers and uses at most one transition, for a total of $2+1+2=5$. The augmented graphs were never required to have unique directed paths. $\square$
