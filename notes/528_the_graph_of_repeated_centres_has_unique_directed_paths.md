# 528　把同串的记录放在一起后，两点间至多有一条有向路

2026-12-18 · [English proof](#english) · [连续串](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#record) · [四步间隔](525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#fork) · [可以实现的组树](527_every_ordered_group_tree_has_a_parabolic_realization.md#main)

<a id="main"></a>

## 1　只用线性多个顶点

取 525 第 2 节删减后的任意子表。一个方向单独做。每个有记录的 517 连续串给一个顶点 $v$，保留原来的接触 $t_v$，置
$$
            A_v=A(t_v),\qquad I_v=(A_v,t_v),\qquad l_v=t_v-A_v.
$$
同一接触可给多个顶点。顶点数为 $O_M(n)$。把同中心同色的记录依接触次序连成有向路，得到图 $D$。每条路保留它的列标。入边、出边都按相应记录在串中的左端点 $a_j$ 递增排列，即从较短弦读到较长弦。一个顶点上，两边都有的列标依原序配对。

**定理 1。** $D$ 是简单有向无环图，任意两点间至多一条有向路，允许途中任意换列标。把每个顶点分为发边和收边两个副本，所得无向二分图没有四圈或六圈。若有 $R$ 条记录、$q$ 个出现过的列标，则恰有 $R-q$ 条边。

因此若内区非线性，在某一方向上必须有这种图的边数除以原弦数无界。图上的记录还必须满足 526 的整组入隙条件。只给一个高分叉秩的例子不保证边数大。

<a id="spacing"></a>

## 2　入边和出边的两个距离次序

给一条边 $u\to v$ 写 $\delta_{uv}=A_v-t_u$。若终点处记录的进入距离为 $d$，则
$$
            0.98d<\delta_{uv}\le d,\qquad
              100 l_u<\delta_{uv}<l_v/90.                         \tag{1}
$$
事实上 $A_v\in[a_j+127d/128,a_j+d)$，且 $t_v-a_j>100d$。由 525 的四步比较 $d>129(t_u-a_j)$，代入即得 (1)。

在同一串中，按 $a_j$ 递增读，邻接内部标号的 $d$ 每步至少缩小 $128$ 倍。确实，较短弦的进入是较长弦的退出，直接用 517 式 (2) 第一条不等式。跳过未选记录保持这个结论。因此入边的 $\delta$ 每步缩小超过 $100$ 倍，来源接触严格递增。一个串不能向另一串发出两条边，即使有相同接触的不同顶点。

对同源出边 $u\to v,u\to w$，若中心按 $a_i<a_j$ 排列，则
$$
                       t_v<b_i<A_w,\qquad
                       \delta_{uw}>90\delta_{uv}.                 \tag{2}
$$
确实，在 $u$ 处 $j$ 退出到的弦右端至少为 $b_i$。依 518 式 (3)，原表往后两次的进入位置已超过该右端。再往后两次，距离再扩大超过 $129$ 倍，故 $A_w>b_i$。另一方面 $i$ 在 $t_v$ 仍在场。用 (1) 即得 (2)。特别地，一个顶点所有直接后继的 $I$ 两两分离。这里出边的距离逐步增大，入边的距离逐步减小。

<a id="path"></a>

## 3　不同入边上游的全部接触都分离

对任一长为正的有向路 $z\leadsto v$，以 $u\to v$ 为末边，有
$$
 t_v-t_z<1.02 l_v,\qquad
         \delta_{uv}\le A_v-t_z<1.011\delta_{uv}.                  \tag{3}
$$
按路长归纳即可。$t_u-t_z$ 或为零，或小于 $1.02 l_u<0.0102\delta_{uv}$，给出第二式。加上 $l_v$，用 (1) 即给出第一式。

不同入边的第二式给出互不相交的区间。因此给定 $t_z$ 和 $v$，末边唯一。逐次回退证明整条路唯一。实际上，从不同直接前驱往上追到的两个顶点，接触坐标都不可能相同。接触沿边严格递增，故无环。

<a id="cycle"></a>

## 4　二分图的短圈

若接触为 $x<y$ 的两个顶点都向 $v$ 发边，则由 (1) 和入边距离比，
$$
                 0<A_v-y<(y-x)/99,\qquad l_v>90(y-x).             \tag{4}
$$
若有两个这样的收边点，两区间均从 $y$ 附近开始且长度大于 $90(y-x)$，故相交，与 (2) 矛盾。这排除四圈。

若有六圈，把三个发边点按接触排为 $x<y<z$。两两有共同收边点，故接触的确互异。记三个收边点为 $v_{xy},v_{xz},v_{yz}$。从 $x$ 出发的前两个距离分别在
$$
                  (y-x,100(y-x)/99),\quad
                  (z-x,100(z-x)/99).
$$
由 (2) 必有 $z-x>80(y-x)$。故 $z-y>79(z-x)/80$。由 (4)，$v_{xz}$ 和 $v_{yz}$ 的区间都从 $(z,z+(z-x)/99)$ 中开始，长度都大于 $80(z-x)$。这与从 $z$ 出发时这两个区间必须分离矛盾。最后计边时每列只少一次末项。$\square$

<a id="growth"></a>

## 5　两条可复核的总量约束

记 $P_v$ 为到达 $v$ 的所有顶点，含自身，$Q_v$ 为从 $v$ 能到达的所有顶点，含自身。记 $m$ 为顶点数。任取区间 $I_v$ 两两不交的一族顶点 $F$。则
$$
 \sum_{u\to v}|P_u|\,|Q_v|\ \le\
   \binom m2\ \max_{\text{有向路 }p}|p|,\qquad
 \sum_{v\in F}\ \sum_{\{a,b\}\subseteq N^-(v)}|P_a|\,|P_b|\ \le\ \binom m2.  \tag{5}
$$
路长按边数，空图取零。第一项逐对数唯一有向路经过的边。第二项中，不同前驱的祖先集互斥。若接触为 $x<y$ 的一对祖先被某个 $v$ 计入，由 (1)、(3) 有
$$
                 0<A_v-y<(y-x)/90,\qquad l_v>80(y-x).
$$
因此所有可能计入这一对的 $I_v$ 都相交，$F$ 中只容一个。这里不能仅由有向路唯一性就把第二个求和扩展到全部顶点。

这些结论限制的是同时复用的规模。还需要能把边数压到 $O(n)$ 的总量论证。

<a id="english"></a>

## English proof

### 1. A linear number of vertices

Use any subtable after the deletions in 525 §2 in one orientation. Make one vertex $v$ per represented run of 517, with $A_v=A(t_v)$, $I_v=(A_v,t_v)$ and $l_v=t_v-A_v$. Different runs may have equal contact coordinates. There are $O_M(n)$ vertices. Join consecutive records of each centre-colour column in increasing contact order, keeping the column on each edge. At a vertex, order incoming and outgoing edges by increasing left endpoint of their respective centres, from shorter to longer. Labels present on both sides match in order.

**Theorem 1.** The resulting graph $D$ is a simple directed acyclic graph with at most one directed path between any two vertices, even when paths may switch labels arbitrarily. Splitting each vertex into a sending and a receiving copy produces a bipartite graph with no cycle of length four or six. For $R$ records on $q$ represented columns there are exactly $R-q$ edges.

A superlinear inner zone would force an unbounded edge count divided by the original number of chords in some orientation. The records must simultaneously satisfy the group constraints of 526.

### 2. Two spacing orders

For an edge $u\to v$ put $\delta_{uv}=A_v-t_u$. With $d$ the entry distance at the receiving record,
$$
             0.98d<\delta_{uv}\le d,\qquad
             100l_u<\delta_{uv}<l_v/90.
$$
Indeed $A_v\in[a_j+127d/128,a_j+d)$, $t_v-a_j>100d$, and $d>129(t_u-a_j)$ by the four-step estimate of 525.

In increasing order of starts, the entry distances at consecutive internal labels of a run decrease by a factor of at least 128. The entry of the shorter is the exit of the longer, so use the first inequality of 517 (2). Skipping records preserves the estimate. Thus incoming $\delta$ decrease by factors greater than 100, with strictly increasing source contacts. In particular there are no parallel edges.

For two outgoing edges $u\to v,u\to w$ in the order of centres $a_i<a_j$,
$$
                   t_v<b_i<A_w,\qquad \delta_{uw}>90\delta_{uv}.
$$
The chord to which $j$ exits at $u$ has right endpoint at least $b_i$. Two steps later in the original column of the centre, the entry is beyond that endpoint by 518 (3). Two more steps increase the distance from $a_j$ by a factor greater than 129, giving $A_w>b_i$. Chord $i$ remains active at $t_v$. The distance estimate follows immediately. All direct successors thus have pairwise disjoint $I$ intervals.

### 3. Separation upstream

For a positive-length path $z\leadsto v$ ending in $u\to v$,
$$
        t_v-t_z<1.02l_v,\qquad
        \delta_{uv}\le A_v-t_z<1.011\delta_{uv}.
$$
Induct on path length. The difference $t_u-t_z$ is zero or less than $1.02l_u<0.0102\delta_{uv}$, giving the second estimate, then add $l_v$ for the first. Distinct incoming edges give disjoint intervals in the second estimate, so $t_z$ and $v$ determine the last edge. Repeating backwards proves uniqueness. Contacts increase strictly along edges.

### 4. Short cycles

If two vertices of contacts $x<y$ send to $v$ then
$$
                 0<A_v-y<(y-x)/99,\qquad l_v>90(y-x)
$$
by the ratio of incoming distances. Two such receiving intervals would overlap, impossible for direct successors of a common vertex. This excludes a four-cycle.

In a six-cycle the three senders have pairwise distinct contacts $x<y<z$ since each pair shares a receiver. Call the receivers $v_{xy},v_{xz},v_{yz}$. The first two distances from $x$ lie in
$$
           (y-x,100(y-x)/99),\quad(z-x,100(z-x)/99).
$$
The outgoing separation forces $z-x>80(y-x)$, so $z-y>79(z-x)/80$. Both $I_{v_{xz}}$ and $I_{v_{yz}}$ begin in $(z,z+(z-x)/99)$ and have length greater than $80(z-x)$, contradicting disjointness for the sender at $z$. Each column loses one final entry in counting edges. $\square$

### 5. Aggregate restrictions

Let $P_v,Q_v$ be the ancestor and descendant sets, respectively, including $v$. Let $m$ count vertices. For any family $F$ of vertices with pairwise disjoint $I_v$,
$$
 \sum_{u\to v}|P_u|\,|Q_v|\ \le\
   \binom m2\ \max_{\text{directed path }p}|p|,\qquad
 \sum_{v\in F}\ \sum_{\{a,b\}\subseteq N^-(v)}|P_a|\,|P_b|\ \le\ \binom m2.
$$
Path length counts edges, with maximum zero for the empty graph. The first sum counts edges along the unique paths for reachable pairs. In the second, distinct predecessors have disjoint ancestor sets. For ancestor contacts $x<y$ counted at $v$, §§2–3 give
$$
                 0<A_v-y<(y-x)/90,\qquad l_v>80(y-x).
$$
Hence all possible receiving intervals for this pair intersect, and only one can be in $F$. Unique directed paths alone would not justify extending the second sum to all vertices. A linear total edge bound remains to be shown.
