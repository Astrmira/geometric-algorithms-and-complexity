# 289　用交点密度给支配线段的费用定标

2026-12-17 · [English proof](#english) · [连通骨架与单端尾段](183_dominating_segments_and_single_face_complexity.md) · [多尺度单面估计](184_harmonic_single_faces_and_all_visible_edges.md) · [三维应用](290_degree_profiles_and_peeling_for_spatial_cuttings.md)

<a id="main"></a>

## 1　同一张面上的两个参数

令 $S$ 是平面中 $N\ge1$ 条一般位置直线段的集合，$J$ 是实际相交的无序对数。取 $D\subset S$，使每条不在 $D$ 中的段都碰到 $D$ 中某一段，记 $k=|D|$。对任意开面 $F$，$c(F)$ 计其全部边界游走的有向边数。记 $L_i$ 为 [183 §1](183_dominating_segments_and_single_face_complexity.md#result) 的慢增长函数。自变量非整数时先向上取整。

**定理 1。** 对每个固定整数 $i\ge1$，任意实参数 $T\ge2$，有
$$
 c(F)\le C_i\left(N+k L_i(T)+\frac JT\right).
 \tag{1}
$$
特别地，
$$
 \boxed{\displaystyle
 c(F)\le C'_i\left(N+k L_i(2+J/N)\right).}
 \tag{2}
$$
还可与 $O_i(N+k L_i(k))$ 取小。若 $k\le C N/L_i(2+J/N)$，任意单面都只有线性复杂度。

[Afshani 和 Chan，引理 4.3](https://doi.org/10.1007/s00454-009-9177-z)已给出外部面对交点密度的 $O(N(1+\alpha(\lceil J/N\rceil+2)))$ 型界。这里关心的是如何同时保留 $k$。例如所有段的度都在 $[b,2b]$ 时，可独立以 $\log(2+b)/b$ 的概率选段并补入漏掉的段，在 $b\ge2$ 时得到 $k=O(N\log(2+b)/b)$。由 (2) 取 $i=1$ 可得 $O(N)$，常数与 $b$ 无关。

<a id="fragment"></a>

## 2　只在平面图的分隔点断开线段

先考虑一批共 $s$ 条的直线段，部分端点可在与另一段的真实交点处截断，且该处另一段贯穿。允许支撑相同、互不接触的分段，除此以外沿用一般位置。记 $a$ 为自由端点数，$j$ 为内部横穿数。给定不在图上的参考点 $q$。下式可对每个连通分支单独保留时的 $q$ 所在面求和：
$$
 \sum_C c(F_C(q))=O_i\left(s+aL_i(T)+j/T\right).
 \tag{3}
$$

**证明。** 把真交点、截断点和端点当作顶点，得到图顶点数 $v=O(s+j)$、最大度至多四的平面图。在每个分支内递归使用 [Lipton–Tarjan 平面分隔定理](https://www.cs.princeton.edu/courses/archive/fall06/cos528/handouts/sepplanar.pdf#page=1)。大小为 $u>T^4$ 时删去 $O(\sqrt u)$ 个顶点，余下各块大小至多 $2u/3$，直到每块至多 $T^4$ 个顶点。所删顶点总数
$$
                        b=O(v/T^2).
$$
确实，在大小为 $u$ 的一次调用中向当前各顶点分摊 $O(1/\sqrt u)$。同一顶点自下往上的分摊按几何级数求和至多 $O(1/T^2)$。

在每个被删顶点处去掉一只极小开圆盘内的图。圆盘闭包互不相交，避开 $q$、其他顶点和所有不相接的边，并保留每条原小边的一段。得到至多 $s+O(b)$ 条直段，至多 $a+O(b)$ 个自由端点。每个新连通分支有至多 $T^4$ 个未删旧顶点，外加至多四倍这么多的新末端。无旧顶点的分支只是一条孤段。新分支总数 $O(s+b)$，其中**含原自由端点或新末端**的分支至多 $a+O(b)$ 个。原本就没有自由端点、也未遇到分隔点的分支，另用下面的常数项处理。

每个未删顶点处原来通往 $q$ 的角域仍可通往 $q$。去掉圆盘内的图和其他分支只扩大可达开集，且该顶点的小邻域未动。按局部角域计重，每个被删顶点原先只贡献常数。对每个新分支，令 $s_C,a_C$ 为直段数和自由端点数，使用 [183 引理 2](183_dominating_segments_and_single_face_complexity.md#blocks) 的
$$
                 O_i(s_C+(1+a_C)L_i(1+a_C)).
$$
如同一直线上有已隔开的几段，可在保持交点顺序的范围内分别微扰支撑，原来的截断端仍在对应的横穿点截断。有限正间隔和局部旋转次序保证面游走不变。$a_C=0$ 的分支只付 $O_i(s_C)$。其余分支有 $1+a_C=O(T^4)$，而 $L_i(cT^4)=O_{i,c}(L_i(T))$。对 $i=1$ 直接取对数，对 $i\ge2$ 用 $L_{i-1}(\lceil cT^4\rceil)\le T$ 在充分大的 $T$ 下成立即可。故总和至多
$$
 O_i\big(s+b+(a+b)L_i(T)\big)
   =O_i\big(s+aL_i(T)+j/T\big),
$$
用到了 $L_i(T)=O_i(T)$。这就证明了 (3)。

<a id="proof"></a>

## 3　把自由端点限制在骨架上

对原交图的每个连通分支，按 [183 §5](183_dominating_segments_and_single_face_complexity.md#proof) 先把每条段指派给一条碰到它的支配段，支配段指派给自己。在缩点图的一棵生成树上，每边补入一对相交代表。得到连通骨架 $K$，各分支合计至多 $3k$ 条完整段。余段均碰到本分支的骨架。

只取 $K$ 和各余段第一次、最后一次碰到 $K$ 之间的非空中段。它们有至多 $6k$ 个自由端点，横穿数至多 $J$。故 (3) 给出 (1) 的费用。对 $K$ 自身也有这个界。从骨架发出的两组尾段，按从根到自由端的纵向正负分开，各用 [183 引理 3](183_dominating_segments_and_single_face_complexity.md#tails) 即可，额外只付 $O(N)$。对每个分支用 [183 §4 的固定次数合并](183_dominating_segments_and_single_face_complexity.md#overlay)，最后对不同分支相加。取 $q\in F$，即得 (1)。取 $T=2+J/N$ 得 (2)。$\square$

保留 (1) 的自由参数有实际用途。抽样前即可选 $T$，即使抽样后的 $k$ 与 $J$ 高度相关，也只需各自的一阶估计。

<a id="english"></a>

## 4　The size of a dominating family and the density of crossings

**Theorem.** Let $N$ segments in general position in the plane determine $J$ crossing pairs. Suppose $k$ of the segments meet every segment outside this subfamily. The boundary complexity of every single face, counting edge occurrences, is
$$
 O_i(N+k L_i(T)+J/T)\qquad(T\ge2)
$$
for each fixed $i\ge1$. Here $L_i$ is as in [Note 183](183_dominating_segments_and_single_face_complexity.md#result), rounded up in its argument. In particular one may take $T=2+J/N$. [Afshani and Chan, Lemma 4.3](https://doi.org/10.1007/s00454-009-9177-z) bound the outer face in terms of crossing density alone. The estimate here retains the size of the dominating family. For instance, if all degrees lie between $b$ and $2b$, $b\ge2$, sample with probability $\log(2+b)/b$ and add all undominated segments. The expected resulting size is $O(N\log(2+b)/b)$, so $i=1$ gives a linear bound uniform in $b$.

**Fragmentation.** First allow $s$ segments with $a$ free ends, the other ends truncated at intersections where another segment continues through. Write $j$ for the number of interior crossings. Keep each connected component separately and consider its face containing a fixed off-graph point $q$. We bound the sum of these complexities by $O_i(s+a L_i(T)+j/T)$.

The planarized graph has $v=O(s+j)$ vertices of degree at most four. In each component use the [Lipton–Tarjan separator theorem](https://www.cs.princeton.edu/courses/archive/fall06/cos528/handouts/sepplanar.pdf#page=1) recursively. On $u>T^4$ vertices remove $O(\sqrt u)$ and recurse on pieces of size at most $2u/3$. Charging $O(1/\sqrt u)$ per vertex at that call and summing geometrically up any path gives $b=O(v/T^2)$ deleted vertices.

Open tiny disjoint disks at those vertices, missing $q$, all other vertices and all nonincident edges. Keep part of every old edge. This creates $O(b)$ extra segments and free ends. A remaining connected component has at most $T^4$ surviving old vertices and at most four times as many new ends, or is an isolated segment. Every sector at an undeleted vertex previously accessible from $q$ stays accessible after opening the disks and discarding other components. Each removed vertex costs only a constant. Apply [Note 183, Lemma 2](183_dominating_segments_and_single_face_complexity.md#blocks) to each resulting component with $s_C$ segments and $a_C$ free ends. Disjoint pieces of one support can be perturbed separately, keeping the order of intersections and truncating again at the designated contacts. Components without free ends cost $O_i(s_C)$. Otherwise $1+a_C\le 2a_C$ and $L_i(1+a_C)=O_i(L_i(T))$ since the argument is $O(T^4)$. This follows directly for $i=1$, and for $i>1$ from $L_{i-1}(\lceil cT^4\rceil)\le T$ for large $T$. The total cost is $O_i(s+b+(a+b)L_i(T))$, as claimed since $L_i(T)=O_i(T)$.

**Application.** Build a connected skeleton in each original component by assigning segments to dominators and adding both witnesses of each edge of a spanning tree after contraction, as in [Note 183, §5](183_dominating_segments_and_single_face_complexity.md#proof). The skeletons use at most $3k$ segments altogether. Keep the skeletons and the nonempty middle portions of all other segments between their first and last contacts with their skeleton. There are at most $6k$ free ends and at most $J$ interior crossings. Fragmentation gives the stated bound, also for the skeletons alone. Apply [the one-ended estimate](183_dominating_segments_and_single_face_complexity.md#tails) separately to the upward and downward tails rooted at the skeleton, adding $O(N)$, and use [the constant-size overlay argument](183_dominating_segments_and_single_face_complexity.md#overlay) in each component. Sum over components for $q$ in the requested face. $\square$
