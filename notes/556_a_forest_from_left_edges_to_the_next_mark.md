# 556　把分叉处的左边连到下一标记，所得二分图是森林

2026-12-18 · [English proof](#english) · [整树的左右排斥](554_the_accepted_edges_put_all_sources_in_ordered_separated_subtrees.md#right) · [一次使用的精确位置](555_the_exact_split_at_the_window_opening_and_the_last_source_path.md#main) · [前一子树分离](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#lock)

<a id="main"></a>

## 1　只移动二分图的一侧

用 548、554、555 的合并森林 $T$。标记点插在原父子之间。写 $x<_{T}y$ 表示 $x$ 是 $y$ 的严格后代，$\le_T$ 允许相等。一条分叉处的左边 $P$ 的上端记成 $z_P$，这是原接触顶点。标记点 $X$ 的合并写成 $m_X\to s_X$，其中 $m_X<_{T}X<_{T}s_X$。

建另一张二分图 $B$。左顶点为所有分叉处的左边 $P$，右顶点为所有非空标记点 $Z$。取 $X$ 处非末项 $e$，依 555 把它对应到 $P$。若这条删边还有**下一次**标记 $Z$，便添一条
$$
                            P\ \text{---}\ Z .
$$
随边记下 $X$ 和 $e$，称 $X$ 为这条边的起始标记。此处 $X$ 在 $T$ 上，$B$ 中作为右端的却是 $Z$。不能直接把 $P$ 连到 $X$。暂且保留所有重数。

**定理 1。** $B$ 是森林，包含无重边的结论。若有 $a$ 条接纳边、$b$ 个非空标记点、$p$ 条分叉处的左边、$F$ 条删边，每条删边有 $k\ge2$ 个标记，则
$$
                   (k-1)F-b\le |E(B)|\le p+b,\qquad
                           (k-1)F\le 3a.                            \tag{1}
$$

<a id="rules"></a>

## 2　只用四条性质

1. 每条二分图边有
$$
                   z_P<_{T}X<_{T}Z.
$$
这是 555 的位置与同一删边的上行次序。

2. 同一 $Z$ 收到的各条边，其 $X$ 在 $T$ 中两两不可比。[548 定理 2](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#lock) 给出各自前一次合并上端的子树两两不交。这里 $X$ 是紧前一次标记。

3. 同一 $P$ 发出的边按 $X$ 从下往上排，前一条的 $Z$ 严格低于后一条的 $X'$。这是 [555 式 (3)](555_the_exact_split_at_the_window_opening_and_the_last_source_path.md#repeat) 的直接推论，因为 $s_Z<v_e<G_{X'}$，且两点都在 $z_P$ 以上的同一路上。删去没有下一标记的使用不影响此结论。

4. 设 $z_P,z_Q$ 互不可比，最低公共祖先是 $w$，前者位于较左的孩子下。给两条边写 $(P,X,Z)$ 和 $(Q,X',Z')$。若 $w<_{T}X$ 且 $w<_{T}Z'$，则
$$
                              Z'<_{T}X .                            \tag{2}
$$
事实上，$X$ 至少从 $W_{z_P}$ 取了两条删边，因为 555 选 $z_P$ 时同时用了 $e$ 和这一批的末项。$Z'$ 从 $W_{z_Q}$ 至少取了一条，就是 $X'$ 传来的那一条。在 $w$ 上应用 [554 定理 2](554_the_accepted_edges_put_all_sources_in_ordered_separated_subtrees.md#right)。若 $X\le_T Z'$，右边这条弦在 $G_X$ 仍在场，矛盾。这也排除 $X=Z'$。

特别注意，(2) 约束的是左边的**起始标记**和右边的**接收标记**。若只说左边下一次接收要晚于右边，下面的归纳不成立。

<a id="forest"></a>

## 3　每个连通分支保留一个树上位置

按 $T$ 的任一后序加入右顶点 $Z$ 和它收到的全部边。开始只有所有左顶点。对已处理二分图中每个含左顶点的连通分支 $C$，保持一个 $T$ 中的位置 $H_C$，满足

* $C$ 的各个 $z_P$ 两两不可比，且都 $\le_T H_C$。
* $C$ 的任一左顶点只要还有未加入的边，其起始标记都严格在 $H_C$ 以上。

初始取 $H_{\{P\}}=z_P$，由性质 1 成立。加入 $Z$。若两条新边来自同一个旧分支，它们的起始标记都在这个分支的 $H_C$ 以上，必可比，与性质 2 矛盾。这也排除了重边。故每个旧分支至多接入一次，无圈性保持。

若有入边，把新分支的位置取成 $Z$。对每个接入的旧分支，有
$$
                 z_Q\le_T H_C<_{T}X<_{T}Z\quad(Q\in C),
$$
其中 $X$ 是该分支接入所用的起始标记。由性质 2，不同旧分支的全部 $z_Q$ 仍互不可比。若无入边，略去孤立右顶点即可。

最后核对第二条不变量。固定一个接入的旧分支 $C$，接入边为 $(P,X,Z)$，另有一条尚未加入的边 $(Q,U,V)$，其中 $Q\in C$。若 $P=Q$，由性质 3 和处理顺序直接有 $Z<_{T}U$。

若 $P\ne Q$，二者的最低公共祖先 $w$ 满足 $w\le_T H_C$。旧不变量给 $H_C<_{T}X,U$，于是 $X,Z,U,V$ 都在同一条祖先链上。$V$ 尚未加入，故 $Z<_{T}V$。若 $P$ 在左，性质 4 给 $V<_{T}X<_{T}Z$，矛盾。于是 $Q$ 在左，再用性质 4，正好得到
$$
                               Z<_{T}U .
$$
这就保持了第二条不变量。归纳证毕。$\square$

<a id="cost"></a>

## 4　计数

一共 $kF$ 个标记。去掉每个批次的末项至多损失 $b$，再去掉每条删边的最后一次标记至多损失 $F$。余项一对一成为建图时带重数的边。森林有 $p+b$ 个点，且 $p,b\le a$，所以得到 (1)。证明不需要对窗口树的深度、分叉或合并树中每个点的孩子数作任何假设。

该森林论证只用第 2 节的四条性质，因而也适用于任意具有这些性质的有序森林及带起始标记的边表。

<a id="english"></a>

## English proof

**The incidence graph.** In the merge forest $T$ of 548 insert the marked nodes as before. Write $x<_{T}y$ for strict descent of $x$ from $y$. Each left edge $P$ of 555 has an upper endpoint $z_P$, an original vertex. A marked node $X$ lies on $m_X\to s_X$.

Make a bipartite multigraph $B$ on left edges $P$ and nonempty marked nodes $Z$. For each nonfinal member $e$ in the start order at $X$, take the left edge $P$ assigned by 555. If $e$ has an immediately following mark $Z$, add the edge $PZ$ with starting mark $X$. The shift from $X$ to $Z$ on the right side is essential.

**Four properties.**

1. Each triple $(P,X,Z)$ satisfies $z_P<_{T}X<_{T}Z$, by 555 and the order along $e$.
2. At a common destination $Z$ the starting marks are pairwise incomparable. Indeed 548, Theorem 2, separates the subtrees of the upper endpoints of the preceding merges.
3. At a common $P$ all triples are on the ancestor chain of $z_P$. In order of increasing starting marks, the preceding destination is strictly below the next starting mark. This follows from $s_Z<v_e<G_{X'}$ by 555, equation (3), even when some uses of $P$ are omitted.
4. Suppose $z_P,z_Q$ are incomparable, with lowest common ancestor $w$, and $z_P$ is in the child farther left. Given $(P,X,Z)$ and $(Q,X',Z')$, if $w<_{T}X,Z'$, then $Z'<_{T}X$. Indeed $X$ takes at least two sources from $W_{z_P}$, the one assigned to $P$ and the last member of that batch. The destination $Z'$ takes at least one from $W_{z_Q}$, the member passed on by $X'$. If $X\le_T Z'$, this right member is still active at $G_X$, contradicting 554, Theorem 2, at $w$. This includes equality.

The last condition compares the starting mark on the left to the destination on the right.

**Induction.** Begin with isolated left vertices and insert right vertices with all their incidences in any postorder of $T$. In each current component $C$ with left vertices maintain a node $H_C$ of $T$ such that

* the $z_P$ in $C$ are pairwise incomparable and satisfy $z_P\le_T H_C$,
* every unprocessed incidence from $C$ has its starting mark strictly above $H_C$.

Initially put $H_{\{P\}}=z_P$. At a destination $Z$, two incidences from the same component would have comparable starting marks since both are ancestors of $H_C$, contrary to property 2. In particular parallel edges are excluded. Connecting distinct components to a new vertex preserves acyclicity.

Ignore isolated right vertices. For a nontrivial insertion take the new position to be $Z$. For each participating old component, using its unique edge $(P,X,Z)$, all $Q$ in that component satisfy $z_Q\le_T H_C<_{T}X<_{T}Z$. Property 2 preserves incomparability across the components.

Consider a still unprocessed incidence $(Q,U,V)$ from this same old component. For $Q=P$, property 3 gives $Z<_{T}U$. Otherwise $z_P,z_Q$ have a lowest common ancestor $w\le_T H_C$. By the old invariant $X$ and $U$ are both strictly above $H_C$. Therefore $X,Z,U,V$ all lie on one ancestor chain. Since $V$ is still unprocessed, $Z<_{T}V$. If $P$ is on the left, property 4 would give $V<_{T}X<_{T}Z$, impossible. Thus $Q$ is on the left, and property 4 gives $Z<_{T}U$ as needed. This proves the induction.

**Count.** Among $kF$ marks of $F$ discarded edges we lose at most $b$ last members of batches and $F$ last marks of edges. Every remaining incidence was inserted, counting multiplicities. The forest has $p+b$ vertices, where $p$ counts left edges and $b$ counts nonempty marked nodes. Both are at most the number $a$ of accepted edges. Consequently $(k-1)F-b\le |E(B)|\le p+b$ and $(k-1)F\le3a$. This argument applies to any ordered forest with a table of triples satisfying the four properties.
