# 332　哪些连线能省下一个回路，给出一个精确的秩公式

2026-12-17 · [English proof](#english) · [剥离后的费用](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) · [三维切割](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main)

<a id="main"></a>

## 1　两种算法得到同一个数

取 [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 的两色交叠。按相邻扇区分开顶点，只按指定边配对，视作带边界的紧曲面 $S$，允许不连通。角点处可以有多圈投影，曲面本身每个顶点的链环为一圈或一个区间。每个分支都有边界。否则取一般线性函数最大的顶点，绕它的角依次向同一方向延续，绕完至少一周，不可能都在支撑线同侧。

令 $M$ 包含全部边界顶点和全部特殊点，允许再含指定的普通横穿。记 $k$ 为其中的内部点数，$G_0$ 为全部边界加上这 $k$ 个孤立点。以下均在 $\mathbb F_2$ 上计数。置
$$
             W=H_1(S,G_0),\qquad b=\dim W=\beta_1(S)+k .        \tag{1}
$$
相对一维闭链是端点全在 $G_0$ 的边链，允许没有端点。差一批面的边界和 $G_0$ 上的边算同一个类。故 (1) 只用有限矩阵。确实，每个分支都碰 $G_0$，相对零维同调为零。相对二维闭链在每个分支内必须全选或全不选，而绝对二维闭链只有零。用 $\chi(G_0)=k$ 代入欧拉公式即得 (1)。

**免费连线。** 若两个标记在同一原面上，在面内连一条弦，按相对同调取其类。边界上连接亦准许。所有这样的类张成 $W_0\subseteq W$。令 $K(M)$ 为删除 $M$ 及其所有入射边、面后的诱导复形，即 330 使用的 $K_1$。

**定理 1。**
$$
                 \boxed{\beta_1(K(M))=\dim(W/W_0)} .           \tag{2}
$$
因此同一面有很多标记时，不必逐对保留。只须从其中一个标记连向其余标记即可。同一投影位置的不同曲面点绝不额外相连。

<a id="count"></a>

## 2　证明

先把每个有标记的面从一个标记向其余顶点作组合扇形三角化。允许直行角，使用拓扑三角形即可。没有标记的面任意三角化。于是普通点诱导子复形恰为 $K(M)$ 的一次细分。取 $G$ 为标记及端点都是标记的边。$G$ 的边在 $W$ 中张成 $W_0$，因同一面内经扇心走两段与直接弦相差一块面链的边界。相对 $G$ 和相对 $G_0$ 对闭链端点的要求相同，只多模掉这些边，故
$$
                          H_1(S,G)=W/W_0 .
$$

记未标记顶点数为 $a$，两端都未标记的边数为 $e$，一端标记的边数为 $g$。令 $f_i$ 为恰有 $i$ 个标记顶点的三角形数。每条混合边都在内部，每个混合三角形有两条混合边，故 $g=f_1+f_2$，从而
$$
       \chi(S,G)=a-e-g+\sum_{i=0}^3 f_i=\chi(K(M))+f_3.          \tag{3}
$$

求相对二维闭链时，只要在每条不属于 $G$ 的边两侧取值相同。每只三标记三角形可独立选择。其余三角形的等值类与 $K(M)$ 的连通分支一一对应。围绕每个未标记顶点的三角形必须取同一个值，两个未标记顶点同在一个三角形上时在 $K(M)$ 内有边相连。反向看，每条用来传递等值的边都有一个未标记端点。因此
$$
                  \dim H_2(S,G)=c(K(M))+f_3 .
$$
相对零维同调为零，$K(M)$ 中无绝对二维闭链，把 (3) 减去就得到 (2)。$\square$

<a id="paths"></a>

## 3　许多条路径可以共用一次付过的顶点

固定原始 $M$。一步允许走到同一原面中的任一顶点。取任意一批起终点在 $M$ 中的路径，允许起终点相同。把它们经过的所有额外普通点组成集合 $Z$，只按并集收费。令 $d$ 是这些路径的类在 $W/W_0$ 中张成的维数。则
$$
              \beta_1(K(M\cup Z))\le\beta_1(K(M))-d .           \tag{4}
$$

确实，加标记使相对闭链的端点范围扩大。原来 $W$ 中的类仍单射进入新相对空间，因为只添顶点，没有多模掉一条边。$W_0$ 和所选路径都落在新的免费连线空间中。另一方面每个新增点都能沿新免费连线回到原标记，故任一新相对闭链可模掉这些连线，把端点全部移回 $M$。原 $W$ 因而满射到新商空间。这就证明 (4)。若枚举全部只走 $M\cup Z$ 的路径，(4) 取等号。因为在原 $W$ 中变为免费的类，都能表示成这张连线图上的链，内点度偶，分解成路径和圈。圈可从旧标记出发走到圈上，绕圈后原路返回。

只给孤立普通点加标记则可能增大回路数。这里要求每个新增点经连线与原标记相通。特别在圆盘上，$W/W_0$ 的维数是未连到外边界的标记分支数，两个标记同面就算相连。任意两组间一次连接可令此数少一。曲面有把手时用 (2) 还能计入首尾相同的路。

<a id="short"></a>

## 4　按短路径尚未张成的维数计费

令 $h=\dim(W/W_0)$。路径的长度按经过的未标记点次数计，遇到旧标记时可以截断。对整数 $j\ge0$，记 $h_j$ 为再模掉所有长度至多 $j$ 的路径后所剩的维数。$h_0=h$。足够长时 $h_j=0$，因为边链可分解成路径及由旧标记往返接入的圈。若 $h=0$，直接用 330。否则置
$$
               L=\lceil\log_2(2+X/h)\rceil .
$$
在长度递增的次序中贪心扩充一组独立路径，到长度 $L$ 停止。长度 $j$ 取 $h_{j-1}-h_j$ 条。用 (4) 与 330 得到总费用
$$
 \begin{aligned}
      O\left(A+\sum_{j=1}^L j(h_{j-1}-h_j)
                         +h_L\log(2+X/h_L)\right)
      &=\boxed{O\left(A+\sum_{j=0}^{L-1}h_j\right)} .             \tag{5}
 \end{aligned}
$$
这里 $A$ 已包括原标记，$X$ 按原来的普通点计。用到 $h_L\log(h/h_L)=O(h)$，以及 $h=O(A)$。后者也可直接由 330 的 $P_1+S_1=O(A)$ 得到。每个非空分支至少有一个外露点，外露点数不超过 $P_1$ 加孤点数，孤点数由邻接已删面的角数支付。由度亏等式，$h=c_1-\chi_1\le c_1+(P_1+S_1)/4$。式 (5) 中对数的底取二或自然底只差绝对常数。

<a id="layers"></a>

## 5　不用枚举路径

**定理 2。** 令 $K_1,K_2,\ldots$ 就是 [330 §2](330_opening_exceptional_faces_without_paying_for_every_hole.md#peel) 从原始 $M$ 开始的删除序列。对每个 $t\ge0$，
$$
                      \boxed{h_{2t}=\beta_1(K_{t+1})}.            \tag{6}
$$
所以 (5) 的和与 $\sum_{0\le t<L/2}\beta_1(K_{t+1})$ 相差至多两倍。只要逐轮数点、边、面和分支即可。

**证明。** 用同面一步的图距离。$K_{t+1}$ 恰好删去到 $M$ 距离至多 $t$ 的全部顶点，因为外露正是某一原面已经有其他顶点被删。这批点组成 $M_t$。按 (4) 的等号情形，只须确定完全走在 $M_t$ 上的路径所张空间。至多经过 $2t$ 个未标记点的路径先在中途旧标记处分段，每段至多 $2t+1$ 步，故段上每点到至少一个端点的距离至多 $t$。反过来，为 $M_t$ 中每点固定一条到 $M$ 的最短路，对旧标记取空路。在任一完全走在 $M_t$ 上的路径中，把每一步的两端分别接上各自的最短路。每条这样得到的路至多 $2t+1$ 步，内部至多 $2t$ 个未标记点。相加时中途每条接线刚好出现两次，在模二下消掉，留下原路径。这证明 (6)。$\square$

这是充分上界。最小独立路径总长不直接给任意四面体覆盖的下界。若许多路径共用长的一段，优先用 (4) 按顶点并集计算。

[模二核验](../experiments/verify_roof_path_ranks.py)在平面交叠、柱面和穿孔环面上各取 90 份标记。逐步传播每个终点的路径仿射包，独立按顶点、边、面数和分支数核对式 (6) 共 854 次，其中 312 次剩余秩为正。柱面和环面只检验拓扑等式。

<a id="english"></a>

## English proof

**Relative rank.** Interpret the overlay in [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) as a compact surface $S$ with boundary, after separating sectors according to the specified gluings. An interior link is a circle, possibly projecting through several turns. Each component has boundary, since a vertex maximizing a generic linear functional cannot be surrounded by a full turn. Mark a set $M$ containing all special and boundary vertices. Let $G_0$ consist of the boundary and the $k$ interior marked vertices as isolated points. Work over $\mathbb F_2$. Put
$$
           W=H_1(S,G_0),\qquad \dim W=\beta_1(S)+k .
$$
These are edge chains with endpoints in $G_0$, modulo face boundaries and edges in $G_0$. Every component meets $G_0$. Relative 2-cycles are precisely unions of whole components, while there are no absolute 2-cycles. The dimension follows by Euler characteristic since $\chi(G_0)=k$.

Allow a free chord between any two marked vertices on one original face and take $W_0$ to be their span in $W$. Write $K(M)$ for the induced complex after deleting marked vertices. Then
$$
                         \beta_1(K(M))=\dim(W/W_0).
$$
Coincident projections create no identifications.

**Count.** Triangulate each face containing a mark by a combinatorial fan from a mark, allowing topological triangles at straight angles. Triangulate the other faces arbitrarily. The induced complex on unmarked vertices is a subdivision of $K(M)$. Let $G$ consist of marked vertices and edges with both ends marked. These edges span $W_0$ since a chord can be routed through the fan center modulo the face. Passing to $H_1(S,G)$ just quotients $W$ by $W_0$.

Let $a$ count unmarked vertices, $e$ edges with neither end marked, $g$ mixed edges, and $f_i$ triangles with $i$ marked vertices. Every mixed edge is interior and every mixed triangle has two mixed edges, so $g=f_1+f_2$. Thus
$$
              \chi(S,G)=a-e-g+\sum_i f_i=\chi(K(M))+f_3.
$$
A relative 2-cycle has matching values on the two sides of each edge outside $G$. The $f_3$ triangles are free individually. The remaining equivalence classes correspond exactly to components of $K(M)$. All triangles at one unmarked vertex agree, any two unmarked vertices in one triangle are joined by an edge, and each edge propagating equality has an unmarked endpoint. Hence $\dim H_2(S,G)=c(K(M))+f_3$. Subtract the Euler formula and use vanishing of relative zeroth homology to obtain the asserted equality.

**Paths.** A step can join any two vertices on the same original face. Take paths between original marks, allowing equal endpoints. Let $Z$ be the union of unmarked vertices visited. If the path classes span dimension $d$ in $W/W_0$, then
$$
                  \beta_1(K(M\cup Z))\le\beta_1(K(M))-d .
$$
Adding vertices to $G_0$ without adding edges injects $W$ into the enlarged relative space. The old free chords and selected paths become free. Every added vertex can be connected to an original mark by new free chords, so every relative chain can be represented with endpoints in the old marked set modulo these chords. The old $W$ therefore surjects onto the new quotient. Equality holds when taking the span of **all** paths staying in $M\cup Z$ between original marks. Indeed a newly free chain with original endpoints splits into paths and cycles in the chord graph. Reach each cycle from an old mark and retrace the access path after going around it. The condition that all added vertices are connected to old marks matters. An isolated additional mark can increase the first Betti number. In a disk the quotient simply counts marked groups disconnected from the boundary under cofacial adjacency.

**Short paths.** Count length by visits to unmarked vertices. Set $h=\dim(W/W_0)$ and let $h_j$ be the remaining quotient dimension after using all paths of length at most $j$. Then $h_0=h$ and eventually $h_j=0$. For $h>0$ put $L=\lceil\log_2(2+X/h)\rceil$. Greedily extend an independent family by increasing length up to $L$, taking $h_{j-1}-h_j$ paths of length $j$. Mark their vertices. Applying 330 costs
$$
 O\left(A+\sum_{j=1}^L j(h_{j-1}-h_j)+h_L\log(2+X/h_L)\right)
                 =O\left(A+\sum_{j=0}^{L-1}h_j\right).
$$
Use $h_L\log(h/h_L)=O(h)$, with the zero case by convention. Also $h=O(A)$ by the first-layer estimates of 330. Each component has an exposed vertex, their number is at most $P_1$ plus the isolated vertices charged to deleted faces, and $h\le c_1+(P_1+S_1)/4$. Use 330 directly for $h=0$.

**Exact layer identity.** For the successive deletions $K_1,K_2,\ldots$ of 330,
$$
                        \boxed{h_{2t}=\beta_1(K_{t+1})}
                        \qquad(t\ge0).
$$
Thus the sum in the bound is within a factor two of $\sum_{0\le t<L/2}\beta_1(K_{t+1})$. Only vertex, edge, face and component counts are needed.

In the graph allowing one step across a face, $K_{t+1}$ deletes exactly the vertices $M_t$ at distance at most $t$ from $M$. This follows from the definition of exposure. By the equality case for paths it suffices to identify the span of paths staying in $M_t$. A path visiting at most $2t$ unmarked vertices splits at intermediate old marks into portions of at most $2t+1$ steps. Each vertex is within distance $t$ of one endpoint of its portion. Conversely fix a shortest path from each vertex of $M_t$ to $M$, empty at old marks. Extend each step of a path in $M_t$ by these fixed paths at both ends. Each extended path has at most $2t+1$ steps. Adding them cancels every intermediate access path twice, leaving the original class. This proves the identity. The cost bound is sufficient only. A minimum total basis length does not give a lower bound on arbitrary tetrahedral covers, and shared vertices can be paid for just once. $\square$
