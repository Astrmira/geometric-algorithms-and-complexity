# 632　在整个余域中计，三角形截片与相交对的断段已经是目标阶

2026-12-18 · [English proof](#english) · [标记三角形全避让](631_the_middle_cutting_can_avoid_all_marked_triangles.md#main) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main) · [凸格的局部费用](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local)

<a id="main"></a>

## 1　把临时红墙全部拿走再计数

大四面体框为 $B_0$。对每份 $R\subseteq H\subseteq L$，写
$$
         \Omega_H=B_0^\circ\setminus
                 \left(\bigcup_Q P_Q\ \cup\ \bigcup_{j\in H}T_j\right).
$$
不保留相邻列之间的竖直墙。任一 $\Omega_H$ 都开，未必凸，也不用连通。它的闭包不碰标记原边。确实 629 的有限个闭层连同中间部分给出全部覆盖，在这些闭层外不能有余域开点，闭层都避开这些边。

用 631 的 $\mu_i=p+{\bf1}_{i\in L}$，$W=\sum_i\mu_i$ 和实际三重交的权积和 $M$。给 $i\notin H$ 记以下记账单位。

* $a_i(H)$ 计 $T_i\cap\Omega_H$ 平面分割的规模。具体在 $T_i$ 上画边界，逐只 $Q$ 画 $T_i\cap P_Q$ 的多边形边界，退成段或点也画，再画 $T_i\cap T_j$，$j\in H$。用所得直线图的顶点、边、面及边界出现数总和，孤立点保留，重合的共线段合并。空区可以照计。此数界住实际截片的分支、孔、边及端点数之和至多差常数倍。
* $a_{ij}(H)$ 计 $T_i\cap T_j\cap\Omega_H$ 的连通段数，$j\notin H$；$a_e(H)$ 计 $T_i$ 的一条原边 $e$ 在 $\Omega_H$ 中的连通段数。

含 $H$ 标签的被计对象记为零。记 $\mathcal T$ 为 631 的中间四面体。

**定理 1。** 逐份样本，下式对一切上述 $H$ 同时成立，
$$
 \boxed{\displaystyle
    \sum_i\mu_i\left(a_i(H)+\sum_{e\subset T_i}a_e(H)\right)
       +\sum_{i<j}\mu_i\mu_j a_{ij}(H)
                   \ \le C\big(1+W^2+M+|\mathcal T|\big).}       \tag{1}
$$
特别地，左侧上确界的期望为 $O(r^2+mp^3)$。$H=R$ 时，$G$ 的每张面和每个纯标记对都按至少一份计，$\Omega_R$ 中这些面上没有自己的原边。$H=L$ 时，可以只看完全未入样的三角形。

<a id="flat"></a>

## 2　先合回凸体，避免同面两侧的三角剖分相交

写 $c_{iQ}$ 为 $T_i\cap P_Q$ 的顶点数，点和段分别按一、二计，空集按零计。每个交集凸，由 $P_Q$ 所用四面体与 $T_i$ 的交集覆盖。一个极点必为其中一只非空交集的极点，故由 631 的闭接触界，
$$
      \sum_{i,Q}\mu_i c_{iQ}
        \le C\sum_{\Delta\in\mathcal T}\sum_{i:T_i\cap\Delta\ne\varnothing}
                                             \mu_i=O(|\mathcal T|). \tag{2}
$$
这里用的是小交集的顶点数之和。若一个三角面恰把一批四面体隔在它的两侧，在该平面把两岸的剖分一齐叠上去，未必有此上界。

对 $i\notin H$，支撑面 $\Pi_i$ 不含任何空间格 $Q$ 的棱。理由是 $\Pi_i$ 非竖直且不在真面表中。非竖直棱或者由两张真面相交，或者是真面与一个竖直支撑的交线。后一种若在 $\Pi_i$ 中，就要求 $\Pi_i$ 与该真面的交线投影平行于某条原边或平行切片。一般投影排除这种等式，包括原边属于 $i$ 或那张真面时的等式。框面取一般位置。于是 $\Pi_i\cap Q$ 是空、单点或内点落在 $Q^\circ$ 的凸多边形，各多边形内部不交。

因此作出同一张 $T_i$ 上所有 $T_i\cap P_Q$ 的平面图只需
$$
                           O(1+\sum_Q c_{iQ})                    \tag{3}
$$
的规模。确实每个非点对象属于一只上述凸多边形，不同对象间的真横穿不可能在两条边的相对内部同时出现。有交点则是某条边的端点，或为共线重合。对进入其他线段的原端点一并分段，在每条直线上合并重合部，再用平面图边数界。孤立点及沿 $T_i$ 三边的接触也适用，所有对象本就限制在 $T_i$ 内。

<a id="pairs"></a>

## 3　每条原交线只因真正的障碍而断开

设
$$
  d_{ij}=\#\{Q:T_i\cap T_j\cap P_Q\ne\varnothing\},\qquad
  m_{ij}(H)=\#\{k\in H\setminus\{i,j\}:T_i\cap T_j\cap T_k\ne\varnothing\}.
$$
每次实际遇到一只凸体至多去掉一段。另一张 $H$ 面至多去掉一点。故
$$
                  a_{ij}(H)\le 1+d_{ij}+m_{ij}(H).
$$
又有
$$
 \begin{aligned}
       \sum_{i<j}\mu_i\mu_j d_{ij}
            &\le\sum_{\Delta\in\mathcal T}
               \left(\sum_{i:T_i\cap\Delta\ne\varnothing}\mu_i\right)^2
                  =O(|\mathcal T|),\\
       \sum_{i<j}\mu_i\mu_j m_{ij}(H)&\le3M.                    \tag{4}
 \end{aligned}
$$
首行对每只父体的公共点取一只含它的四面体即可。末行用了 $H$ 中每个标签的权至少一。原边同理，$a_e(H)\le 1+|H|+\#\{Q:e\cap P_Q\ne\varnothing\}$，按 (2) 计。

回到 (3)。加入 $|H|$ 条面间截段，彼此相交用一次 $i$ 和两个 $H$ 标签的真实三重交。在一只 $P_Q$ 中，截段给一段或点，与其凸多边形边界至多交两次，沿边时用重合段两端。沿多只小边重合时，已有分点保留一次，不必逐重合对重记。这些费用由 $\sum_{j\in H}d_{ij}$ 和原段端点数控制。乘 $\mu_i$ 后，(2)、(4)、$\sum_i\mu_i|H|\le W^2$ 及三重交项给出 (1)。$\square$

<a id="sample"></a>

## 4　可在余域内部另抽整批面

给定第一批全部资料及任一如上的 $H$。从 $[n]\setminus H$ 中独立另取一批 $Y$，每个概率至多 $C_0\mu_i$，允许将 $G\setminus H$ 全部放入。画出 $\Omega_H$ 内的实际面片、相交对与三重交，逐张面作平面图。保留被余域边界截出的各段和边界圈，不要求将不同面的外部剖分相互叠加。

**推论 2。** 总图规模的期望为 $O_{C_0}(r^2+mp^3)$。

由条件期望，未叠加时的面片图和各相交段数用 (1)。在余域内的相交段端点加入各面边界，之后任意两段在同一面内横穿都按实际三重交付费，条件期望至多 $3C_0^3 M$。截段止于已有顶点时只加常数条入射。用平面欧拉公式即可。亦可在整个 $T_i$ 上把 $H\cup Y$ 中其他标签的截段加到第 2 节的底图，(4) 对额外横穿取条件期望给同界。

这里允许一个面片连通但非凸，甚至有孔。若再把空间切成许多凸格，$a_{ij}$ 的同一段可能被多次截断。因而总图规模不直接给出手册所需的单形数。

<a id="english"></a>

## English proof

Inside the enclosing tetrahedron take
$$
             \Omega_H=B_0^\circ\setminus
                 \left(\bigcup_Q P_Q\ \cup\ \bigcup_{j\in H}T_j\right),
                            \qquad R\subseteq H\subseteq L .
$$
No temporary vertical walls are kept. Its closure misses the marked original edges by the finite closed-layer cover of 629. Use $\mu_i=p+{\bf1}_{i\in L}$, $W,M$ and the middle tetrahedra $\mathcal T$ of 631.

For $i\notin H$ form a planar graph on $T_i$ from its boundary, all boundaries of $T_i\cap P_Q$ including segments and points, and its actual intersections with the triangles of $H$. Merge collinear overlaps. Count vertices, edges, faces and boundary occurrences as $a_i(H)$. This controls components, holes and boundary complexity of the traces. Count components of $T_i\cap T_j\cap\Omega_H$ as $a_{ij}(H)$ and components of $e\cap\Omega_H$ for an original edge as $a_e(H)$. Set the counts to zero for objects of removed labels.

**Theorem.** Simultaneously for all such $H$,
$$
       \sum_i\mu_i\left(a_i(H)+\sum_{e\subset T_i}a_e(H)\right)
       +\sum_{i<j}\mu_i\mu_j a_{ij}(H)
           \le C(1+W^2+M+|\mathcal T|).
$$
In particular the supremum has expectation $O(N)$.

**Proof.** Write $c_{iQ}$ for the number of vertices of $T_i\cap P_Q$, counting points and segments with one and two vertices. Every extreme point of this convex intersection is an extreme point of some tetrahedron section covering it. The closed-contact bound of 631 gives
$$
               \sum_{i,Q}\mu_i c_{iQ}\le C|\mathcal T|.
$$
Take the convex intersections before forming a planar graph. Overlaying the two triangulations on opposite sides of a coincident plane could instead create many crossings.

The plane of $i\notin H$ contains no cell edge of $Q$. It is nonvertical and not a real support. A nonvertical cell edge lies on two real supports or on a real support and a vertical wall. In the latter case containment requires the intersection with the real support to project parallel to an original edge or to the parallel slices, excluded by genericity even for an edge of either label. Use a generic frame. Thus sections of $Q$ by this plane are empty, points or convex polygons with disjoint interiors, and each nonpoint section of $P_Q$ lies in its corresponding polygon. In the graph of all the convex intersections there are no proper crossings in the relative interiors of two edges of distinct polygons. Contacts are endpoints or collinear overlaps. Split at existing endpoints, merge overlaps and apply the planar edge bound. With the input triangle boundary the size is $O(1+\sum_Q c_{iQ})$.

Let $d_{ij}$ count middle bodies meeting the actual pair segment and $m_{ij}(H)$ count actual triples on that pair with third label in $H$. Each body removes at most one interval and each extra triangle at most a point, so $a_{ij}\le1+d_{ij}+m_{ij}(H)$. Moreover
$$
 \sum_{i<j}\mu_i\mu_j d_{ij}
       \le\sum_{\Delta\in\mathcal T}
          \left(\sum_{i:T_i\cap\Delta\ne\varnothing}\mu_i\right)^2
       =O(|\mathcal T|),\qquad
 \sum_{i<j}\mu_i\mu_j m_{ij}(H)\le3M .
$$
Use a covering tetrahedron at each actual contact and $\mu_j\ge1$ for $j\in H$. An edge of $i$ has at most $1+|H|+\sum_Q c_{iQ}$ components.

To finish the planar graph, add at most $|H|$ traces on $T_i$. Intersections with each other use actual triples with two removed labels. Each trace meets the boundary of any one convex intersection at most twice, using the endpoints of an overlap and keeping existing subdivisions only once. This costs $O(\sum_{j\in H}d_{ij})$ in addition to the endpoints and previous graph size. The displayed estimates and $W|H|\le W^2$ prove the bound. $\square$

**Corollary.** Given these data, independently take further labels outside $H$ with probabilities at most $C_0\mu_i$. All remaining ghosts may be included. In the open domain the expected total planar graph size on the sampled triangles, including clipped components, boundary cycles, pair intersections and their crossings, is $O_{C_0}(N)$. Indeed the theorem pays the initial traces and pair segments by conditional expectation. Crossings within a support use actual triples and cost at most $3C_0^3M$ in conditional expectation. Insert the clipped ends on the boundaries and use Euler's formula.

The traces may be nonconvex or have holes. A further convex subdivision can cut the same pair component many times. The graph size alone does not give the target simplicial cutting.
