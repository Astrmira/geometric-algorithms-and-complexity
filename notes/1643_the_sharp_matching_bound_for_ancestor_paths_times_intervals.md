# 1643　祖先路径与区间直积的匹配数极值

2026-12-26 UTC · 手册第 2 问 · [参数树](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#english) · [两次相邻排序](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#main) · [English proof](#english)

<a id="main"></a>
[笔记 1503](1503_a_sharp_local_matching_bound_for_upward_paths_times_intervals.md#main)已给出固定总标号数时的紧阶。第 1 至 4 节在单向高度模型重述该结果，补明二叉化。第 5 节分别固定两侧标号数，并给出 $k=1$ 的精确值。

## 1　树上的局部匹配

在有限有根树的叶上放 $n$ 个标号 $x$，在任意结点放 $m$ 个标号 $z$，允许共址。每个标号另有实数高度 $y$。二分简单图中的边 $xz$ 要求 $z$ 是 $x$ 的祖先（可相等），且 $y_x\le y_z$。它代表集合
$$
                    [z,x]_{\rm tree}\times [y_x,y_z].
$$
固定一个结点和一个实数高度，考虑经过此处的边的最大匹配。所有位置的最大值称为 $k(G)$。令 $N=n+m$，对数以二为底。计数只用标号数，空结点任意多。

**定理 1。** 对 $N\ge2$，$1\le k\le N$，在 $k(G)\le k$ 下，边数的最大值满足
$$
 \begin{cases}
 \Theta(N), & k=1,\\[2mm]
 \displaystyle\Theta\!\left(kN\left(1+
    {\log(N/k)\over\log(2+\log(N/k))}\right)\right),&2\le k\le N .
 \end{cases}                                                    \tag{1}
$$
常数绝对。只允许二叉树时也一样。即使局部匹配数始终不超过二，也不能把链上的 $O(kN)$ 原样推广到树上。

若 $k=1$，每个叶标号保留一条通向最高祖先的边，平局任取。对固定的 $z$，其余边至多一条。否则有两条这样的边 $xz,x'z$，设 $y_x\le y_{x'}$。从 $x'$ 保留的边终点异于 $z$，其路径经过 $z$。它和 $xz$ 在 $(z,y_{x'})$ 构成匹配，矛盾。总共至多 $n+m$ 条。星形图给出线性下界。

## 2　按叶数分层，在每层只复制祖先标号

**引理 2。** 若 $n\ge k$ 且整数 $b\ge2$，则
$$
        |E|\le km+2k\big((1+\lfloor\log_b(n/k)\rfloor)n+bm\big).
                                                                    \tag{2}
$$

记 $s(v)$ 为 $v$ 下的叶标号数。位于 $s(v)<k$ 的祖先标号每个只收至多 $k$ 条边。在其余结点按
$$
                   kb^j\le s(v)<kb^{j+1}
$$
分层。每层诱导一个森林，其每个分支连通块 $C$ 中无同层儿子的结点数小于 $b$，因为它们的子树互不相交且各有至少 $kb^j$ 个叶标号。

取 $C$ 的根到这些末端结点的全部路径。对每个在 $C$ 根之下的叶标号，把从根到该叶在 $C$ 内的前缀延伸成其中一条路径，任意选择一次。把叶标号放在该前缀的末端。把 $C$ 内的祖先标号各复制到经过它的每一条路径上。每条原边中祖先在 $C$ 的，恰好分给其叶标号选择的那一条路径。路径上的边段是原路径的子段，所以局部匹配不会增大。

在每条路径上用深度和高度为两坐标，必要时反射高度，使边从祖先标号到叶标号在两序上都递增。由[笔记 1473](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#english)，边数至多是路径上标号数的 $2k$ 倍。任意路径间隙都可折回原树结点，同深度的标号按起点在先拆平局。同层各连通块的根互不为祖先，故每个叶标号每层只计一次，每个祖先标号总共计不到 $b$ 次。这证明 (2)。

当 $n<k$ 时直接用 $nm$。否则令 $L=\log(N/k)$，取 $b=\max(2,\lceil\sqrt{1+L}\rceil)$，得到 (1) 的上界。

## 3　两个星形覆盖每个位置

取 $d,b\ge2$，用 $b$ 进制的全体长度 $d$ 的词为叶，树按前缀分支。每叶一个标号，按从末位到首位读出的字典序给它高度 $0,\ldots,b^d-1$。在深度 $r$ 的结点（$0\le r<d$），首 $r$ 位已定。对每个固定的末 $d-r-1$ 位放一个祖先标号，连向中间第 $r+1$ 位任取的 $b$ 个叶子。高度取这些叶的最高值加 $1/2$。于是
$$
                    n=b^d,\qquad m=db^{d-1},\qquad |E|=db^d.
$$

固定深度 $t$ 的结点 $v$ 和高度 $y$。对任何 $r$，固定的末 $d-r-1$ 位规定一个连续的整数高度块。把块的上端延长 $1/2$ 后，各块仍互不交。这些块去掉右端延长部分时就是反向读词的前缀块。

* 若祖先标号就在 $v$，它的块由 $y$ 唯一确定，故这部分边共用一个祖先标号。
* 对所有真祖先 $r<t$，把 $y$ 所在的块细看至固定末 $d-t$ 位。准确说，所有在 $y$ 处有贡献的 $r<t$ 都固定了至少末 $d-t$ 位。这些后缀相容，因为包含同一高度的延长块必嵌套。路径又要求首 $t$ 位与 $v$ 一致。因此所有这些边共用同一个叶标号。

这给出一个大小至多二的顶点覆盖。把各多叉分支换成二叉树，将原结点留在分支顶端，新增结点没有标号。在新增结点经过的边都经过相应的原分支顶端，所以最大匹配仍至多二。

## 4　所有参数与适用范围

把每个标号换成 $h=\lfloor k/2\rfloor$ 份，并把边换成对应的完全二分图。原来的两个星心至多变成 $2h$ 个标号。取 $b=d$，每份构造有 $2h d^d$ 个标号和 $h^2 d^{d+1}$ 条边。选满足 $2h d^d\le N$ 的最大 $d\ge2$，则当 $N/k$ 充分大时
$$
                  d=\Theta(\log(N/k)/\log(2+\log(N/k))).
$$
在互不相交的子树上重复整份构造，覆盖至少一半标号，其余用孤立标号补足。小比值时用两侧大小为 $\min(k,\lfloor N/2\rfloor)$ 和余数的完全二分图，所有叶标号可在同一叶。这证明下界。

此处的反例只针对用局部匹配控制边数的第一步。一个星形可以有很大总权重。特别是取 $b=d$ 且不复制时，若两列分别均匀、各边取端点概率的乘积，密度为 $d/n$，最大深度在 $d/n^2$ 与 $2d/n^2$ 之间。下界来自一个祖先标号的全部边，上界来自两个星心。它没有推翻带权深度界，也没有增加[参数树实际标记数](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#english)的已知下界。

<a id="unbalanced"></a>
## 5　两侧标号数分别固定时的紧阶

**定理 3。** 设 $n,m\ge1$，$F(n,m,k)$ 是上述单向高度模型中固定两侧大小时的最大边数。允许任意树或只允许二叉树，两者都满足

* $F(n,m,1)=n+m-1$。
* $k\ge\min(n,m)$ 时 $F(n,m,k)=nm$。
* 对 $2\le k<\min(n,m)$，令 $L=\log(n/k)$，$Z=nL/m$，则
$$
          F(n,m,k)\asymp k\left(n+m+
                     \frac{nL}{\log(2+Z)}\right).
$$

**证明。** 局部匹配数为一时，图无环。若有环，在环上取所在结点最深的祖先标号 $z$。它在环上的两个叶邻居记为 $x,x'$，设 $y_x\le y_{x'}$。从 $x'$ 到环上另一个祖先标号的路径必经 $z$ 所在结点。该边与 $xz$ 在该结点的高度 $y_{x'}$ 处构成二匹配。故边数至多 $n+m-1$。把一个祖先标号放在根并连到所有叶，其余祖先标号放在一个指定叶并只连到该叶标号。取每叶一个标号并让所有祖先标号高度较高。在指定叶所有经过的边共用一个叶标号，别处共用根标号，达到等号。第二种情形用完全二分图即可。

第三种情形在 (2) 中取 $b=\lceil\sqrt{2+Z}\rceil$。有 $\log b\gtrsim\log(2+Z)$，且 $bm\lesssim m+nL/\log(2+Z)$，得到上界。下界的 $k\max(n,m)$ 项用一侧的 $k$ 个标号连到另一整侧即可。再取
$$
             b=\lceil4+8Z\rceil,\qquad
             d=\left\lfloor\frac{L}{2\log b}\right\rfloor .
$$
若 $d<2$，最后一项已被 $kn$ 控制。否则按第 3 节构造，复制 $h=\lfloor k/2\rfloor$ 份后每份构造用 $n_0=h b^d\le h\sqrt{n/k}\le n/2$ 个叶标号，祖先标号与叶标号之比为 $d/b\le L/b\le m/(8n)$。取 $\lfloor n/n_0\rfloor$ 份互不相交的构造，使用至少 $n/2$ 个叶标号和至多 $m$ 个祖先标号。每个已用叶标号有 $hd$ 条边。补孤立标号并作二叉化，下界成立。$\square$

因此非平凡区内，第二侧比第一侧多到 $m\ge n\log(n/k)$ 时，$O(km)$ 已足够。反方向 $m\le n(k/n)^\delta$ 时，每个固定 $\delta>0$ 有 $O_\delta(kn)$。只有中间范围需要保留对数项。允许两种高度方向时，对 $k\ge2$ 分方向求和即可，同阶下界仍由单向构造给出。

<a id="english"></a>
# The sharp matching bound for ancestor paths times intervals

**Abstract.** The bound in terms of the total number of labels is due to [Note 1503](1503_a_sharp_local_matching_bound_for_upward_paths_times_intervals.md#english). We recall it for increasing heights, with the binary refinement, then give the sharp bound for prescribed sizes of the two sides and the exact answer at local matching number one.

## 1. Model and upper bound

Put $n$ labels $x$ at leaves of a finite rooted tree and $m$ labels $z$ at arbitrary nodes. Several labels may share a location. Each label has a real height. A simple bipartite graph uses pairs with $z$ an ancestor of $x$, possibly at the same node, and $y_x\le y_z$. Its edge sets are
$$
                        [z,x]_{\rm tree}\times [y_x,y_z].
$$
Suppose the edges covering any one point have matching number at most $k$. Write $N=n+m$ and use binary logarithms.

**Theorem 1.** For $N\ge2$ the maximum edge count is $\Theta(N)$ for $k=1$, and for $2\le k\le N$ it is
$$
             \Theta\!\left(kN\left(1+
             {\log(N/k)\over\log(2+\log(N/k))}\right)\right).
$$
The constants are absolute, also for binary trees.

For $k=1$ set aside one edge from each nonisolated leaf label to a highest ancestor among its neighbors. At most one other edge can end at any given $z$. Indeed if two do, say $xz,x'z$ with $y_x\le y_{x'}$, the edge set aside at $x'$ and the edge $xz$ form a matching at $(z,y_{x'})$. This gives $n+m$ as an upper bound, and a star gives the lower bound.

For any integer $b\ge2$ and $n\ge k$, we claim
$$
              |E|\le km+2k\big((1+\lfloor\log_b(n/k)\rfloor)n+bm\big).
$$
Let $s(v)$ count the leaf labels below $v$. Each ancestor label where $s(v)<k$ has degree at most $k$. Group the remaining nodes by $kb^j\le s(v)<kb^{j+1}$. In a connected component of one group, fewer than $b$ nodes have no child in the component, by disjointness and the common lower bound on their subtree sizes.

Use all paths in the component from its root to these terminal nodes. Each leaf below the root chooses a single path extending the part of its ancestral line in this component, and projects to the last node of that part. Copy every ancestor label onto all paths containing it. Assign every edge ending in the component to its leaf's chosen path. The projected paths only shorten, so the local matching bound persists. With depth and reflected height as the coordinates, [the two-sort bound](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#english) gives at most $2k$ times the number of labels on each path. A gap between depths can be represented by a tree node, and ties are split with sources first. Component roots within one group are incomparable. Each leaf label is charged once per group and each ancestor label fewer than $b$ times in total. This proves the claim. Use the trivial $nm$ for $n<k$ and otherwise take $b=\max(2,\lceil\sqrt{1+\log(N/k)}\rceil)$.

## 2. Two stars at each point

Take all words of length $d\ge2$ in base $b\ge2$ as leaves of the prefix tree. Give the one label per leaf its rank from zero in lexicographic order read backwards. At depth $r<d$ the first $r$ digits are fixed. For each fixed suffix of length $d-r-1$, put one ancestor label there, adjacent to all $b$ leaves obtained by varying digit $r+1$. Its height is the largest of those leaf heights plus $1/2$. Then
$$
                      n=b^d,\qquad m=db^{d-1},\qquad |E|=db^d.
$$

At a point $(v,y)$ of tree depth $t$, the edges ending at $v$ share one ancestor label, if any. Indeed the suffix at a given depth determines an integer interval of reversed ranks, and extending each such interval by $1/2$ at its upper end leaves them disjoint. For all contributing strict ancestors at depths $r<t$, these extended intervals containing $y$ are nested. They specify compatible suffixes of at least $d-t$ digits. The path through $v$ fixes the first $t$ digits. Thus every edge to a strict ancestor uses the same leaf. The two star centers cover all the edges at the point. Replacing each branching by a binary tree with the original node at its top preserves the bound, since all edges through a new node also go through that top.

For $k\ge2$ replace each label by $h=\lfloor k/2\rfloor$ copies and each edge by all pairs of copies. At most $2h$ labels cover every point. Set $b=d$ and take the largest $d\ge2$ with $2hd^d\le N$. For large $N/k$ this gives $d=\Theta(\log(N/k)/\log(2+\log(N/k)))$. Repeat the construction in disjoint subtrees to use at least half the labels and pad with isolated labels. For bounded $N/k$ take a complete bipartite graph with smaller side $\min(k,\lfloor N/2\rfloor)$. This proves the theorem.

The obstruction concerns local matchings. For example with $b=d$ and no copies, put uniform probability on each list and take product weights on the edges. Density is $d/n$, and the maximum depth lies between $d/n^2$ and $2d/n^2$ by the degree and the two stars. This does not disprove a weighted depth estimate or improve the lower bound for [the number of marks](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#english).

## 3. Prescribed sizes of the two sides

**Theorem 2.** In the increasing height model take $n,m\ge1$ and let $F(n,m,k)$ be the maximum edge count for these two sizes. This function is $n+m-1$ at $k=1$ and $nm$ at $k\ge\min(n,m)$. In the remaining range $2\le k<\min(n,m)$ put $L=\log(n/k)$ and $Z=nL/m$. Then
$$
            F(n,m,k)\asymp k\left(n+m+
                      \frac{nL}{\log(2+Z)}\right).
$$
All statements hold on binary trees as well.

At $k=1$ a cycle is impossible. Choose on it an ancestor label $z$ at greatest depth. Order its two cycle neighbors $x,x'$ by $y_x\le y_{x'}$. The other cycle edge at $x'$ passes the node of $z$. It and $xz$ form a matching at height $y_{x'}$ there. Thus the graph is a forest. For equality take one label per leaf, one root label adjacent to every leaf and all other ancestor labels at one designated leaf, adjacent only to its own label. Give ancestor labels higher coordinates. At that leaf all edges share its label, and elsewhere they share the root label. For $k\ge\min(n,m)$ take the complete bipartite graph.

In the remaining range apply the bound of Section 1 with $b=\lceil\sqrt{2+Z}\rceil$. Then $\log b\gtrsim\log(2+Z)$ and $bm\lesssim m+nL/\log(2+Z)$. For the lower bound join $k$ labels on one side to every label on the larger side. To get the last term take
$$
        b=\lceil4+8Z\rceil,\qquad d=\left\lfloor\frac{L}{2\log b}\right\rfloor.
$$
For $d<2$ that term is already $O(kn)$. Otherwise the construction of Section 2 with $h=\lfloor k/2\rfloor$ copies per label uses $n_0=hb^d\le h\sqrt{n/k}\le n/2$ leaf labels. The ratio of ancestor to leaf labels is $d/b\le L/b\le m/(8n)$. Taking $\lfloor n/n_0\rfloor$ disjoint instances uses at least $n/2$ leaves and at most $m$ ancestor labels. Every used leaf label has degree $hd$, proving the remaining lower bound. Pad with isolated labels and refine the tree to be binary.

For $k\ge2$ allowing both height orientations costs at most a factor two by splitting the graph. The exact forest claim uses the prescribed orientation.
