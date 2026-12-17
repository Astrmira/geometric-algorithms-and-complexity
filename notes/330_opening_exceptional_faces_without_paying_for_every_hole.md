# 330　从边界逐层剥离，避免为每个非四边形制造一个孔

2026-12-17 · [English proof](#english) · [两色图册](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) · [回路费用](329_reducing_the_logarithmic_charge_to_independent_cycles.md#main) · [内部顶点的紧界](331_sharp_filling_cost_in_terms_of_interior_vertices.md#main)

<a id="main"></a>

## 1　先删特殊顶点，再数回路

取 [308](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) 的平面图册，底格为凸多边形，有凸下界，原上界在各格上凹并跨配对红边局部凹。画出与上界相容的蓝色凸剖分，允许保留额外的平直分界。保留红边，沿重合边和各分点同步。只要四角在一张图上围成一周、两色各自直通、两侧相同的仿射式跨红边继续，就可算普通横穿。其余顶点，包括全部边界顶点及指定红角，均为特殊点。允许把额外的横穿也算作特殊点。

记特殊角总次数加一为 $A$，普通横穿数为 $X$。在整个交叠复形中删去特殊顶点和所有含特殊顶点的边、面，保留端点尚在的边，即使两边的面都已删去。记所得复形为 $K_1$，记
$$
                    h=\dim H_1(K_1;\mathbb F_2).
$$
特别要保留所有没有特殊角的非四边形面。若预先把它们挖空，可能会额外引入大量回路。

**定理 1。** 可做到 308 的降低及填充结论，四面体和各底格末态仿射片的总费用为
$$
                 \boxed{O\big(A+h\log(2+X/h)\big)} .             \tag{1}
$$
$h=0$ 时第二项为零。这里允许先用 $O(A)$ 条小边接通原来分散的特殊顶点，再把途经的普通点全改成特殊点，用新 $h$ 代入。各连通片也可各自计费。

<a id="peel"></a>

## 2　逐层删除的恒等式

按 [192 §2](192_rectangular_patches_in_two_overlaid_subdivisions.md#result)，有特殊角的各面及全部非四边形的边数之和为 $O(A)$。$K_1$ 的面只含普通角，两色交替，故至少四边。以下所有复形均由保留下来的顶点诱导，孤点、悬边也保留。

在 $K_t$ 中，原来四个面角没有全部保留的顶点叫作外露点，记其集合为 $B_t$。删去它们得到 $K_{t+1}$。在 $K_t$ 中记顶点、边、面和分支数为 $V_t,E_t,F_t,c_t$，面长为 $d_f$。写
$$
 P_t=2E_t-\sum_f d_f,\qquad S_t=\sum_f(d_f-4),\qquad
 \chi_t=V_t-E_t+F_t.
$$
每条悬边在 $P_t$ 中算两次。$P_1+S_1=O(A)$，因为外露的边侧邻接已删面。各层都没有非零二维闭链。若一张面入链，它在每条边的另一面也须入链，故在每个所遇顶点四角都齐。取链上使一般线性函数最大的顶点，周围一整圈中必有边走得更高，矛盾。相同理由表明只要顶点非空，就有外露点。

**回路数不会上升。** 若 $K_{t+1}$ 中一条一维闭链在 $K_t$ 中界出一批面，这批面中没有一张能接触 $B_t$。确实，在外露点的四个角位里至少缺一角。该点所有入射边都不在闭链上，相邻两角入选与否必须一致，缺角视为未入选。故该点没有入选面。于是边界也在 $K_{t+1}$ 中界出，说明包含诱导的同调映射单射。因此
$$
                        \chi_t\ge c_t-h .                       \tag{2}
$$

令 $b=|B_t|$，$e_{00}$ 和 $e_{01}$ 分别为两端外露和恰一端外露的边数。按度求和，
$$
 \begin{aligned}
    4b-2e_{00}-e_{01}&=P_t+S_t+4\chi_t,\\
    e_{01}&=P_{t+1}+S_{t+1}+4\chi_{t+1}.
 \end{aligned}                                                   \tag{3}
$$
第一式中未外露点度数都是四。第二式中下一层相对原度四失去的恰是本轮的 $e_{01}$ 个端点。

还有 $P_t\ge b-c_t$ 及 $e_{00}\ge b-c_t$。为此在外露点上取所有不足两面相邻的边。按缺面数计重时，除孤点外各顶点的度至少为二，给出前一式。若不计重，这张图中每个无圈分支必为原 $K_t$ 的整个分支。确实，只邻一面的边自身在每点形成偶数度，故不在树分支中。树分支上只有无面的边。若某顶点又接着保留面，绕其四角从无面走向有面，必经过只邻一面的边。故树分支无法接出任何别的边。按分支计数得到后一式。

把两式代入 $4b-2e_{00}\le2P_t+4c_t$，由 (2)、(3) 得
$$
           P_{t+1}+S_{t+1}\le P_t-S_t+8h .                      \tag{4}
$$

<a id="slit"></a>

## 3　只给深处的非四边形单独开孔

取最早的 $T$ 使 $S_T\le16h$，最晚在复形空时达到。由 (4)，
$$
                     \sum_{1\le t<T} S_t\le 2P_1.              \tag{5}
$$
称 $K_1$ 中长度大于四的面为长面。若长面第一次在第 $t<T$ 轮删除，它在左端贡献至少 $t$。剩在 $K_T$ 的长面至多 $16h$ 张。

先把 $K_1$ 中不附面的小边、孤点略去，在顶点把分开的面扇区分开。所得曲面第一同调维数至多 $h$。略去没有面的边不产生新回路，拆开一个顶点增加的分支数不超过增加的顶点数。新边界长至多 $P_1$。对 $K_T$ 的每张长面，先在这个曲面中沿其周界切开，单独保留该面。至多增加一个独立回路。可从任意一条面边开始切，第一条若两端均在内部可增加一个回路，此后所切边已有边界端点。

现在看第 $t<T$ 轮首次丢掉的任一长面。它有一个顶点在 $B_t$。当 $t>1$ 时该点与一个第 $t-1$ 轮删去的顶点同属一张在该轮丢掉的面，因为前一轮它还没有外露。重复得到一串到 $B_1$ 的面。沿每个四边形周界走至多两步。遇到长面可用其整个周界，这些周界取并集只花 $O(A)$。若途经不附面边或分开的扇区，在这里已碰到曲面边界，可以停止。按 (5)，把所有早期长面的周界逐一接到边界所用小边的并集仍只有 $O(A)$ 条。

**开缝的拓扑核对。** 沿上述路线从边界向内切，已切过的小边不用再切。任何原先外露或已经打开的顶点，其全部面扇区在各自的副本中都是边界扇区。从边界顶点起切一条内部小边，若另一端在内部，两侧还可绕该端连通，分支数及欧拉示性数不变。若两端均在边界，欧拉示性数增加一，分支数至多增加一。因此这类开缝不会增加独立回路。内部两端都未打开时沿第一条边切开，欧拉示性数减一，两侧仍连通，这正是上一段对每个深处长面预付的一次。开缝只复制边及必要的端点，面本身没有被截小。

<a id="fill"></a>

## 4　回到高度

全程真正使用的是开缝，逐层删除只用于找到它们。此时留下的四边形曲面总边界 $O(A)$，独立回路之和至多 $17h$，格数 $O(A+X)$。由 [329](329_reducing_the_logarithmic_charge_to_independent_cycles.md#main) 可在 (1) 的预算内填充，用到 $h\log(1+A/h)\le A$。单独保留的长面和最初含特殊点的面仍取原仿射式，费用 $O(A)$。

每个底格内，只沿原蓝边留下的接缝需要重新接合。两侧都不高于原上界并在缝上等于原上界，故接合后仍凹。一般线若恰经过分点可取极限。在红边处按各底格单侧计即可。由 328–329 的四角保护，每格原来的凸下界均未被越过。$\square$

[有限核验](../experiments/verify_topological_roofs.py)带 `--deep` 选项。70,031 个方格实例包括全部非空四乘四留格方式及全部三乘三留缝方式，计 4,946 个独立回路、2,788 条二核路径。另由抛物线上端点的有理弦交叠给出 219,598 个普通横穿，检查 835 份标记下的 5,454 层计数。没有用这些数字代替一般曲面的证明。

<a id="english"></a>

## English proof

**Statement.** Take the convex base cells, red identifications, convex floors and locally concave roof of [308](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main). Overlay a compatible blue convex subdivision, allowing flat dividers. Synchronize along overlaps. A crossing is ordinary if the four angles fill one turn, like colors continue straight, and the affine formulas continue across red. All other vertices, including the boundary and designated red corners, are special. Additional ordinary crossings may be declared special. Write $A$ for one plus the total number of special corners and $X$ for the number of ordinary crossings.

Delete all special vertices and all edges and faces incident to them. Keep edges with both endpoints remaining, even if incident to no remaining face. Put $h=\dim H_1(K_1;\mathbb F_2)$ for this induced complex. In particular we keep nonspecial faces with more than four sides. The conclusion of 308 holds with total cost
$$
                       O(A+h\log(2+X/h)),
$$
omitting the second term for $h=0$. One may connect special vertices beforehand by $O(A)$ unit edges and declare the visited vertices special, using the new value of $h$.

**Layer count.** The total degree of faces touching special vertices and of all nonquadrilateral faces is $O(A)$ by [192 §2](192_rectangular_patches_in_two_overlaid_subdivisions.md#result). The surviving faces have alternating colors and length at least four. At step $t$ let $B_t$ be the exposed vertices missing at least one of their four original face corners. Delete them to form the induced complex $K_{t+1}$. Keep isolated vertices and edges. With $V_t,E_t,F_t,c_t$ the vertex, edge, face and component counts, set
$$
 P_t=2E_t-\sum_f d_f,\qquad S_t=\sum_f(d_f-4),\qquad
 \chi_t=V_t-E_t+F_t,
$$
where $d_f$ is the length of a retained face. An edge with no incident faces contributes twice to $P_t$. We have $P_1+S_1=O(A)$. No nonempty 2-cycle exists. Around any incident vertex all four faces would be required. At a vertex maximizing a generic linear functional on the cycle this is impossible, since one of the four directions leads higher. Likewise every nonempty layer has an exposed vertex.

A cycle in $K_{t+1}$ bounding a collection of faces in $K_t$ already bounds in $K_{t+1}$. At each exposed vertex at least one corner is missing. No incident edge belongs to the cycle, so consecutive corner positions must agree on membership, treating absent corners as excluded. Thus the collection avoids every exposed vertex. This gives injectivity in first homology and $\chi_t\ge c_t-h$.

Write $b=|B_t|$ and $e_{00},e_{01}$ for the edge counts with two and one exposed endpoint respectively. By summing deficiencies from degree four,
$$
 \begin{aligned}
    4b-2e_{00}-e_{01}&=P_t+S_t+4\chi_t,\\
    e_{01}&=P_{t+1}+S_{t+1}+4\chi_{t+1}.
 \end{aligned}
$$
All unexposed vertices have degree four, and their loss in this step is exactly $e_{01}$.

We have $P_t\ge b-c_t$ and $e_{00}\ge b-c_t$. On exposed vertices take the graph of edges incident to fewer than two faces. With multiplicity equal to the number of missing sides every nonisolated vertex has degree at least two. For the second estimate, each acyclic component of the unweighted graph is an entire component of $K_t$. Indeed edges incident to exactly one face form an even subgraph and cannot occur in such a tree. At any tree vertex a transition from an edge with no incident faces to a retained face would require a one-face edge. Thus nothing else can attach to a tree. This proves both estimates. Consequently $4b-2e_{00}\le2P_t+4c_t$, giving
$$
                  P_{t+1}+S_{t+1}\le P_t-S_t+8h .
$$

**Slits.** Let $T$ be the first index with $S_T\le16h$. Summing the last inequality gives $\sum_{t<T} S_t\le2P_1$. A face longer than four first lost at step $t<T$ contributes at least $t$ to this sum. At most $16h$ long faces remain at time $T$.

In $K_1$ discard edges having no incident faces and isolated vertices, then separate sectors at vertices. This does not increase the first Betti number, since splitting a vertex increases the component count by at most the increase in vertex count. Total boundary length is at most $P_1$. Isolate the long faces of $K_T$ along their perimeters, increasing the first Betti number by at most one per face. Only the first cut edge could have two interior endpoints.

An earlier long face, first lost at step $t$, has a vertex in $B_t$. For $t>1$ this vertex shares a face lost at step $t-1$ with a vertex in $B_{t-1}$, since it was previously unexposed. Follow this chain back to $B_1$. Each quadrilateral costs at most two steps along its perimeter. Include the entire perimeter of every long face just once at total cost $O(A)$. Upon encountering an edge without faces or two separated sectors one has already reached boundary. Thus the union of routes connecting the earlier long faces to the boundary has length $O(A)$.

Cut from the boundary inward, skipping already open edges. Every sector at an opened vertex is a boundary sector in its own copy. For an internal edge cut from a boundary point to an interior vertex, its sides remain connected around the latter and Euler characteristic is unchanged. For two boundary endpoints Euler characteristic increases by one and components increase by at most one. Neither cut raises the first Betti number. With two interior endpoints the first cut decreases Euler characteristic by one and preserves connectivity, as charged for the late faces above.

**Filling.** The successive deletions were used only to locate cuts. The retained quadrilateral surfaces have total perimeter $O(A)$, total first Betti number at most $17h$ and $O(A+X)$ faces. Apply [329](329_reducing_the_logarithmic_charge_to_independent_cycles.md#main), using $h\log(1+A/h)\le A$. Keep the original affine formulas on long faces and faces touching special vertices at cost $O(A)$. Within a base cell only blue seams remain to be glued. Their original values are retained, and on either side the height has only decreased, giving concavity by transverse slopes and continuity. The four-corner inequalities in 328–329 protect the original convex floors. $\square$
