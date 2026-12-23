# 1027　长列两底不等时，仍能沿实际交段同时固定四侧邻居

2026-12-23 UTC · [平面收缩](533_contracting_the_quadrilateral_faces_between_marked_seams.md#count) · [整份余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#sample) · [严格墙](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#exit) · [两端底弦](913_two_end_columns_and_one_fixed_table_for_each_wall_overlap.md#main) · [同步四侧](1026_simultaneous_runs_along_the_four_sides_of_an_actual_intersection_segment.md#main) · [English proof](#english)

<a id="main"></a>

## 1　把竖墙限制到严格共同部分

现改用 782 的原长列、原红接触和 632 的开集
$$
               \Omega_R=B_0^\circ\setminus
               \left(\bigcup_Q P_Q\ \cup\ \bigcup_{j\in R}T_j\right).
$$
$R$ 为真标签，$P_Q$ 为原中间凸体。每端分别处理。对接触 $c$，取 824 的严格墙
$$
      \Sigma_c=\{(x,z):x\in c^\circ,\
                  \max(b_D(x),b_{D'}(x))<z<U(x)\}.
$$
两根底弦一般不同。按 913，严格墙在自己的竖平面内是开凸多边形，在 $c$ 的两头厚度为零。它在 $\Omega_R$ 内，整个相对边界在 $\Omega_R$ 外。确实顶在真面上，底为至少一只中间凸体的弦，端点也在真面上。各严格墙开部互不交。在墙内点，当前两根长列在相反两侧各充满一个小半球，不容第三个墙格进入。重合墙按原接触只取一次。

固定一批非真探测面 $B$。令 $G_i$ 为 632 在 $T_i,\ i\in B$ 上的平面直线图，另画其余 $B$ 的实际交段，计入端点，保留三角形边界。记
$$
        S(B)=1+\sum_{i\in B}(|V(G_i)|+|E(G_i)|).
$$
对 $T_i\cap T_j\cap\Omega_R$ 的每个开段，按顺序列出它穿过的严格墙。在每次横穿处，取 $T_i$、$T_j$ 在墙平面内的截线，沿四条射线走，分别记录在本张实际面上遇到的第一件事。可为另一张探测面、自己的原边或退出严格墙。退出时记录所遇边在相应 $G_i$ 或 $G_j$ 上的身份。按实际开段读表，绝不沿一条已用尽的截段继续走。

**定理 1。** 这些表可以分成合计 $O(S(B))$ 个连续子表，使每张子表的四项记录分别固定。交段自身的开分段数也在此界内。这里按一般位置计，顶点事件按下节单列。对给定布局后以至多 $C\mu_i$ 的条件独立概率选取的探测面，
$$
              \mathbb E S(B)=O_C(N),\qquad
                  N=r^2+mp^3,\quad\mu_i=p+{\bf1}_{i\in G}.        \tag{1}
$$
其中 $G$ 表示纯标记标签。允许全部纯标记都在 $B$。每次只对一端的严格墙读表。

<a id="planar"></a>

## 2　平面图上的邻边变化

设有含外三角形的有限平面直线图 $G_*$。加入内部两两不交、开部不碰图、两端接在图上的直弦。先假定各端横接在一条开边上，各接点在该边的同一侧互异。沿任一图边的一侧依次记每根弦的另一端所接的**边及侧**。

**引理 2。** 相邻相同项合并后，所有有向侧的总表长为 $O(|E|+|V|)$。

取图的每条开边截去很短的两头，保留全部接点。可分别在两侧作窄带，把各侧接点略微移到该侧的一条平行短线段上，延用已有直弦的局部截短。窄带不碰其他线段，在里面将各侧短线段分别收成一个点，接点顺序给出旋转次序。得到球面多重图，点数至多 $2|E|$。没有环边，因为一根横接直弦的两端不能在同一支撑直线上。每个点原线性表与旋转次序至多差一次首尾切开。

每张长度二的面在角上只给相同邻点。对含边的各连通分支分别用球面欧拉公式。面长二按两次走同一边也成立，面长至少三者的总长度至多
$$
   3\sum_f(|f|-2)=6|V_{\rm comp}|-12 .
$$
因此每点绕一周时邻点变化的总次数合计仅 $O(|E|)$，再加每点至多一项即证。若有位于原图顶点的入射或共用端点，可先舍掉涉及的弦，最后每条加回只增加常数个变化；此时另收被舍弦数。共端若仅在同侧排序中并列，也可按局部扇区次序在一个小半盘内分开。

<a id="apply"></a>

## 3　为什么两底差不会多收费

在每个 $G_i$ 上画 $T_i$ 遇严格墙的全部直段。每根有至多两个端点，除遇到本身原边外，端点一定在真面或中间凸体的边界截痕上。墙开部避开 $\Omega_R$ 的所有边界，故这些直段内部只须在实际探测交段上截断。截断后对引理 2 正是一批直弦。在 $T_i\cap T_j$ 的同一侧，下一根遇到的图边由该侧的另一端表给出。它是第三探测面时，整段在 $\Omega_R$ 内，只可能在开墙中横穿。退出事件在图上不会误读成第三探测面。两侧的顺序由同一条交段决定。

为说明顶点重数，沿用 624 第 3 节的局部扇区数。任一空间点仅有常数个格和竖支撑的局部副本。每格侧面上固定一个投影位置和端向，至多两只原列在该点闭接。因而一个图点只需报常数个墙端。即使不先用这个估计，同一图边侧上的并列末端可按扇区打开；真正要保留次序的是位于 $\Omega_R$ 开部的两探测面交点，在那里各严格墙互不交。实际共线和非横截可取一般位置，闭合原体的接触仍计入平面图。

据此，沿每个开交段按两张面各自两侧的次序取并，分段数至多四份变化数加原图分点数。空表只收端点，交段在余域内的各段也都由 $G_i$ 的边分段。这里在**整片** $\Omega_R$ 中作图，故本证明不需要两根底弦在任意一道人工分点相等。由 632 推论 2 的逐面平面图估计即得 (1)。

若纯标记位置参与作图，可在固定原布局后将全部探测面作充分小的独立一般扰动。固定有限份开墙中严格内部的横穿和它们严格的相对先后，必能保持这些关系。632 的计数对这样的探测面仍成立。其用到的每个闭中间四面体接触、实际双片交中间体及三重交都不会新增，因旧的不交组紧且有限。对需要在原表上使用的严格子序列，删去插入的其他位置不会增加变化数。若两项发生在同一点，须明确选择极限次序或另按真实三重交处理，不给重合的项假定独立先后。$\square$

<a id="english"></a>

## English proof

Use the original columns of Note 782 and the open region of Note 632. The strict common wall of Notes 824 and 913 is convex, lies in the open region and has its whole relative boundary outside. Its upper boundary is real, its lower boundary lies on at least one middle body and its end thicknesses vanish. The interiors of the strict walls are disjoint by their two local incident half-balls.

On a probe plate draw the planar graph of Note 632, including all other probe traces. Each strict wall gives at most one straight segment. Cut these segments at the graph. Their remaining pieces are pairwise interior-disjoint chords. For any finite plane straight-line graph the sequence of opposite edge-sides along all its edge-sides has only linearly many runs. Indeed shorten and separate the two sides of each edge, then contract each side independently to a point, respecting its cyclic order of contacts. The chord graph is a planar multigraph with no loops. In each connected component the sum of lengths of faces of length at least three is at most three times the sum of face lengths minus twice the number of faces, hence linear by Euler. A digon cannot change the opposite neighbour. Linearizing the cyclic orders costs at most one extra run per vertex. Vertex contacts cost boundedly many occurrences each by local incidence in the layout.

Apply this on both probe planes and take the common refinement of the two lists on each side of the shared segment. The recorded neighbours are the first actual events on the four rays. Thus the total number of runs is $O(S(B))$, with expectation bounded by Note 632. Generic perturbations of probes after fixing the layout preserve strict comparisons and cannot create any previously absent closed middle-body or triple incidence. The result uses strict common walls throughout, allowing different lower chords on the two sides.
