# 386　曲面上只有少数点离边界远时，按短路切开

2026-12-17 · [English proof](#english) · [保留浅层](385_coarsening_the_interior_while_preserving_a_boundary_layer.md#main) · [分隔递归](336_separator_hierarchies_below_a_concave_roof.md#mesh) · [安排各批](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)

<a id="main"></a>

## 1　把所有长路的并集只算一次

有带边界的紧可定向三角剖分曲面 $S$，每个连通分支都有边界。记 $F$ 为三角形数，$\beta=\dim H_1(S;\mathbb F_2)$。指定 $s$ 个内部顶点。除至多 $D$ 个顶点外，其余顶点沿图边走至多 $d$ 步可到边界或指定点。

**引理 1。** 对整数 $q\ge1$，沿至多
$$
             O\left(D+(\beta+s)(1+d)+F/\sqrt q\right)           \tag{1}
$$
条内部边切开，可使每片最多有 $q$ 个原三角形。片按未切开的公共边连通，顶点在切口处分开扇区。不要求每片都是圆盘。

**证明。** 先使沿公共边定义的对偶图成为平面图。原来亏格为零的分支已经满足这个要求。对一个正亏格 $g$ 的分支，在每条边界圈上添一个锥点，用圆盘封口。边界圈数 $b$ 满足 $\beta_i=2g+b-1$，$\beta_i$ 为该分支的第一同调秩。把这 $b$ 个锥点和分支内的 $s_i$ 个指定点作为根，作多源广度优先森林。补上 $b+s_i-1$ 条跨树边，得到一棵生成树 $T$。

在封口后的闭曲面上用[树与对偶树分解](https://jeffe.cs.illinois.edu/teaching/comptop/2023/notes/20-surface-classification.html)。为说明切口数，删掉对偶图中与 $T$ 对应的边后仍连通，因为一棵嵌入树的细邻域是圆盘，从其外部可走遍各面。取该图的一棵生成树。两树都未用的原边集 $E_0$ 恰有 $2g$ 条，由欧拉公式可得。沿 $T\cup E_0$ 切开得到圆盘，因为各面只按对偶树粘合，是沿整条边依次粘上新三角形。可以递归修剪不接触 $E_0$ 的树叶，补回这样一条末梢裂缝保持开补集为圆盘。

在 $T$ 中保留跨树边，保留 $E_0$ 与跨树边各端点在原森林中回到根的路径。和 $E_0$ 一起，这个连通图包含修剪后所需的全部边。要计的根路只有 $O(\beta_i+s_i)$ 条。每条路深度不超过 $d+1$ 的部分长至多 $d+1$。其余每条树边的较深端都是例外顶点，因为非例外点到根集的距离至多 $d+1$。较深端唯一确定向根的边。因此所有长段的并至多用 $D_i$ 条边，$D_i$ 只数本分支的例外点。

仅切开上述图中属于原曲面的内部边。余下对偶图画在封口曲面的切图补集中，故平面。特别地，锥点引出的边不必在原图另设切口。合计花费 $O(D+(\beta+s)(1+d))$。在此最大度三的平面对偶图上，反复用 [Lipton–Tarjan 分隔定理](https://doi.org/10.1137/0136016)，只对规模 $v>q$ 的分支操作，孤立分隔集中的每只三角形。每步切 $O(\sqrt v)$ 条边，其余各分支至多 $2v/3$ 只。沿每只三角形的递归路径计 $O(1/\sqrt v)$，合计 $O(F/\sqrt q)$，得到 (1)。$\square$

[有限核验](../experiments/verify_shallow_surface_cuts.py)在 216 份带孔曲面和 2,563 个距离门槛上检查切开后的拓扑以及长路并集的计数。一般界使用上面的证明。

<a id="batch"></a>

## 2　一批删点的三项预算

采用 [385](385_coarsening_the_interior_while_preserving_a_boundary_layer.md#main) 的记号和条件。$k$ 为当前这张图的自由点数。仍取 $k>D\ge1+s+\beta$，令
$$
      d=\lceil\log_2(2+k/D)\rceil,\qquad
      v=\log_2(2+(P+k)/D).
$$

**定理 2。** 一次处理一张图，另一张保持不动。可以向另一张图收缩并填满取走的体积，保持 385 的全部条件，且同时满足
$$
 \begin{aligned}
      k_{\rm new}&=O\left(D+(\beta+s)d\right),\\
      \text{四面体数}&=O(P+k v),\\
      \text{开三角形相遇对数的放大倍数}&\le 2^{O(v^2)} .
 \end{aligned}                                                   \tag{2}
$$

**第一步。** 做 385。即使 $k$ 个自由点全靠近边界，这一步仍有距离保证。新图至多 $O(P+k)$ 只三角形，至多 $D$ 个点到边界或 $Z$ 的距离超过 $d$。在引理 1 中取 $q=\lceil((P+k)/D)^2\rceil$，切边数 $B=O(D+(\beta+s)d)=O(k)$。最后一个等号用 $Dd=O(k)$。

**第二步。** 在各片中只保留切口端点、原指定边界端点和 $Z$。若一个原边界直行点不是切口端点，可以略去。蓝图用 [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) 逐星证明新剖分存在。各片的上界降低，切口原为蓝边，整条边高度未动，故接回仍局部凹。由 [334](334_tilted_maxima_and_removing_interior_constraints.md#main) 在整张图上比较原下界。红图用 [381 定理 1](381_removing_lower_vertices_without_creating_tilted_maxima.md#main) 同时选择全部切口端点高度，接回后仍无 $Z$ 外的新峰。原边界等高始终保持。两种选择都只留至多 $2B$ 个自由点。此步不按证明存在性时删星的次数填充。

**第三步。** 每片的上层取旧、新两图中较高的一张，它在片内局部凹。较低的一张在自己的三角形上仿射。沿片的每条边界小边上层凹，必要时保留原分点作计数。用 [334 定理 3](334_tilted_maxima_and_removing_interior_constraints.md#cost) 的交叠证明，原有 $a$ 个三角形的片只须
$$
                   O\left(a+(b_1+j)\log(2+a)\right)
$$
只四面体，其中 $b_1$ 是片的第一同调秩，$j$ 是两图在片内的内部顶点数之和。确实，新剖分只用旧点，由欧拉公式至多 $O(a)$ 只三角形。两份剖分叠加后普通横穿 $O(a^2)$，内部特殊点至多 $j$，再用 332 和 330。沿切口上下层允许有高度差。切边至多每条使第一同调总秩增加一，可由沿弧开缝或欧拉公式验证。因此 $\sum b_1\le\beta+B$，$\sum j\le2(k+s)$。以 $a\le q$ 和 $\log(2+q)=O(v)$ 求和得 (2) 的第二式。

**相遇对。** 每片的新三角形至多 $O(q)$ 只。某只异色三角形若和其中一只在开集相遇，就也和本片至少一只旧三角形在开集相遇。每只旧三角形只属于一片。乘上 385 的放大倍数，$d=O(v)$ 给出末式。下一批时重新量距离，不再强制保留本批的切口端点。$\square$

<a id="english"></a>

## English proof

**Lemma.** Let $S$ be a triangulated orientable surface with $F$ triangles, with boundary in every component and total first Betti number $\beta$. Suppose that all but $D$ vertices are at edge distance at most $d$ from the boundary or from a set of $s$ marked interior vertices. Cutting along $O(D+(\beta+s)(1+d)+F/\sqrt q)$ interior edges suffices to obtain pieces of at most $q$ triangles for any integer $q\ge1$.

**Proof.** For each positive genus component cap each boundary circle by a cone. With genus $g$, $b$ boundary circles, first Betti number $\beta_i=2g+b-1$ and $s_i$ marks in this component, start a breadth first forest at the $b+s_i$ cone points and marks. Add $b+s_i-1$ edges between trees to get a spanning tree $T$. The dual edges avoiding $T$ form a connected graph since a tree has a disk neighborhood. Choose a dual spanning tree among them. Euler's formula leaves $2g$ primal edges $E_0$ unused by either tree. Cutting along $T\cup E_0$ leaves a disk, obtained by adding triangles in dual tree order. Pruning pendant branches away from $E_0$ preserves the open disk complement. This is the [tree-cotree construction](https://jeffe.cs.illinois.edu/teaching/comptop/2023/notes/20-surface-classification.html).

Keep the added edges, $E_0$, and the paths from their endpoints to the respective roots in the forest. They form a connected graph containing the required pruned graph. There are $O(\beta_i+s_i)$ paths. Up to depth $d+1$ each costs at most $d+1$ edges. Beyond that depth every edge is identified by its deeper endpoint, necessarily an exceptional vertex. Thus the union of all the deep portions costs at most $D$ over all components. Only original interior edges need be cut to make the remaining triangle dual planar. It embeds away from the cut graph on the capped surface. Components of genus zero already have a planar dual. Apply the [Lipton–Tarjan theorem](https://doi.org/10.1137/0136016) to the remaining planar graph of maximum degree three, isolating the separator vertices. On a piece of size $a>q$ charge $O(1/\sqrt a)$ per triangle. By geometric shrinkage the total is $O(F/\sqrt q)$. This proves the lemma.

**One batch.** In the setting of [385](385_coarsening_the_interior_while_preserving_a_boundary_layer.md#main), take
$$
   k>D\ge 1+s+\beta,\qquad
   d=\lceil\log_2(2+k/D)\rceil,\qquad v=\log_2(2+(P+k)/D).
$$
One can coarsen either triangulation toward the other at cost $O(P+kv)$, leaving $O(D+(\beta+s)d)$ free vertices, with the number of open triangle pairs meeting on the surface multiplied by at most $2^{O(v^2)}$.

First apply 385 and use the lemma with $q=\lceil((P+k)/D)^2\rceil$. There are $O(P+k)$ triangles and we cut $B=O(D+(\beta+s)d)=O(k)$ edges. In each piece keep only the cut endpoints, the $P$ prescribed original boundary endpoints present there and the marks $Z$. A redundant original boundary point away from cut endpoints may be omitted. For the upper triangulation use [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star). The upper function decreases with unchanged heights on the cut edges and is locally concave after regluing. Apply [334](334_tilted_maxima_and_removing_interior_constraints.md#main) globally. For the lower triangulation use [381](381_removing_lower_vertices_without_creating_tilted_maxima.md#main) on all the pieces together to prevent new peaks outside $Z$. In either case at most $2B$ free vertices remain. They need not be retained in later batches.

Within each piece the higher of the old and new functions is locally concave and concave along the boundary edges. The lower one is affine on each of its triangles. For a piece of $a$ old triangles the new triangulation has $O(a)$ triangles by Euler's formula. With first Betti number $b_1$ and $j$ interior vertices counted over the two triangulations, the overlay proof in 334 §3 costs $O(a+(b_1+j)\log(2+a))$. Indeed the number of ordinary crossings is $O(a^2)$ and there are at most $j$ interior special vertices. This argument allows different heights on the two graphs along a cut. Cutting an edge increases total first Betti number by at most one. Thus $\sum b_1\le\beta+B$, $\sum j\le 2(k+s)$ and $a\le q$. This gives the stated filling cost.

Each new open intersection with the fixed triangulation has an old witness in the same piece, which has $O(q)$ new triangles. Multiplying this factor by the bound of 385 proves the last claim. $\square$
