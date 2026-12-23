# 1000　只查一棵树上的闭路，偶数次边界穿过不收费

2026-12-23 UTC · [凸包计费](999_charging_full_sections_by_unpaired_point_records_and_boundary_cones.md#main) · [单名距离](998_one_price_per_prediction_instead_of_one_price_per_pair.md#main) · [重心](993_centers_cost_less_than_the_boundary_in_every_fixed_dimension.md#boundary) · [English proof](#english)

<a id="main"></a>

## 1　把实际边和代表点的路径分开

在 999 的条件下，给单形 $\sigma$ 的顶点任取一棵生成树 $E$。固定整数 $b\ge1$。每个顶点 $v$ 有一条从同一点 $s$ 到 $v$ 的折线 $P_v$，至多 $b$ 段。只把其中一些段放在小表名字里，其余称为补段，另按真实闭接触收费。允许没有补段。名字给出的函数为
$$
        f_v(i)=\bigoplus_{e\text{ 为 }P_v\text{ 的记名段}}
                          {\bf1}_{T_i\cap e\ne\varnothing}.
$$
异或按出现次数计。可用折线最后一段从 999 的代表点到实际顶点作补段。共同点、顶点与全部转折点所在的输入支撑组成例外表 $H_0$，大小 $O_{d,b}(1)$。其余标签的每个线段接触必有严格异号的两端。对 $uv\in E$ 定义
$$
        a_{uv}(i)={\bf1}_{[u,v]\cap\operatorname{relint}T_i\ne\varnothing}.
$$
在闭路上，树边用这个相对内点判据，路径各段仍用实际闭接触。记
$$
  \ell_{uv}=P_u+[u,v]-P_v,\quad
  B_{uv}=\left\{i\notin H_0:\
              a_{uv}(i)\oplus
              \bigoplus_{e\in P_u\sqcup P_v}{\bf1}_{T_i\cap e\ne\varnothing}=1
                                                        \right\}.
$$
令 $J$ 为接触至少一条补段的标签，$I$ 为进入 $\sigma^\circ$ 却在所有树边上都给出 $a_{uv}=0$ 的输入标签。以 $\mu_i=p+{\bf1}_{i\in L}$ 为权，$w$ 表示标签集总权。

**定理。** 同时对所有上述选择，有
$$
 \boxed{\displaystyle
     w(\sigma)\le C_{d,b}\left(1+w(I)+w(J)+
                       \sum_{uv\in E}w(B_{uv})+\sum_v D(f_v)\right).}        \tag{1}
$$
其中 $w(\sigma)$ 数开冲突，$D$ 有 998 的单名条件指数矩。可将 $I$ 换成相对边界进入开单形的标签。若改用全部单形边，按同一公式重算 $I$，还可换成重心在开部或相对边界遇到某个闭余维一面的标签，另加 $O_d(1)$。

<a id="proof"></a>

## 2　两类例外都只需单向放大

全部至多 $b$ 段的异或函数构成有界 VC 维的类。确实，在 $m$ 个标签上的不同取值表数由 999 第 2 节的界取 $b$ 次幂控制，可用恒零段补足。对 $H_0,J$ 外的标签有
$$
 a_{uv}(i)=
           f_u(i)\oplus f_v(i)\oplus{\bf1}_{i\in B_{uv}}.
$$
若 $a_{uv}(i)=1$，支撑在边的两端严格异号。将两端稍向单形内部移，仍在接点附近横穿输入相对内部，故输入进入开单形。因此所有真位差异都属于 $H_0\cup J\cup B_{uv}$，从而按 998 定理 1 同时控制各树边的差异权。其余开冲突除 $I$ 外至少打中一条树边。求和给 (1)。

若 $T_i$ 进入开部但相对边界不进入，则 $T_i\cap\sigma^\circ$ 在 $H_i\cap\sigma^\circ$ 内既开又闭，故为整个支撑截面。顶点有两个严格符号，树上必有异号边，其内点是实际命中。这证明第一种放大。若使用全部单形边，重心不在开部，按 993 必有面 $F$ 上的相对内部横穿，或支撑过顶点。若相对边界不遇 $F$，同一开闭性使整个 $H_i\cap F$ 落在片上。$F$ 有异号边，又得实际命中。$\square$

<a id="surface"></a>

## 3　每条闭路可以任挑一张跨面

将一条闭路按模二填成有限张三角形之和。最简单的是把所有段连到一个额外点。也可把一块三角形进一步细分或更换填法。若某标签的相对边界与整张跨面不交，则该标签不在 $B_{uv}$ 内。证明时只需令非边界顶点避开所有支撑。一般跨面可略扰动这些顶点，保持所有本来不交的紧集仍不交。每个三角形中实际截面或空，或为完整支撑截面，有零或两次边接触。求和时内部边各算偶数次。边界顶点取原折线的节点，不在边界上另加点。

更精确地，在所有相遇都横截、边界不碰输入相对边界时，$B_{uv}$ 正是跨面按重数与 $\partial_{\rm rel}T_i$ 相交奇数次的标签。逐个小三角形在它的平面内看截线段，截线段的两端或在小三角形边上，或在输入相对边界上。内部边相消给出断言。无横截条件时直接使用闭路定义。

<a id="inward"></a>

## 4　为何只有树边用相对内点

真输入的相对边界可能触碰树边，却不进入单形开部。若在树边上也用闭接触，需将这些真标签另计入 $J$，此时 $I$ 中也可改用闭接触。横截情形两者相同。对每个候选可独立选树及跨面，小表只须按 998 第 4 节恢复所用记名段的单名。若有 $O(1)$ 条路径可选，仍可按其中最便宜的有效路径计费。

<a id="english"></a>

## English proof

Choose a spanning tree of simplex edges. Route a bounded-length polygonal path from a common source to each vertex. The bit of its name is the parity of hits on its named segments. Pay the actual contacts of the omitted segments. For a tree edge close the two paths by that edge. Its odd labels are $B_{uv}$. On the tree edges only, test hits in the relative interior of the input and use those bits in both $B_{uv}$ and $I$. Using closed hits also on the tree edges would require adding to $J$ the real labels with boundary contacts on those edges. Discard supports through a path node, a bounded set.

The edge bit is the exclusive or of the two named bits and the loop bit outside the omitted contacts. A relative interior hit with strictly opposite vertex signs perturbs into the open simplex, so no real disagreements remain outside the exceptions. Boundedly many segment tests still have polynomially many patterns. Apply Note 998 to this one class and sum over the tree. Every open conflict missed by the tree has a relative boundary in the open simplex, since otherwise the input supplies a complete section and a tree edge has opposite signs. Using all edges instead, Note 993 gives either the centroid or a transverse facet hit, up to the discarded supports. A facet hit with no input boundary on that facet supplies a complete section there and hence an edge hit. This proves (1) and the two enlargements of $I$.

A polygonal filling of a loop missing a label's relative boundary has even parity for that label. Perturb internal nodes off the supports, keeping disjoint compact sets disjoint. Each triangle has zero or two boundary crossings of the support section, and interior edges cancel. In transverse position counting the endpoints of each clipped segment also gives the parity of the actual intersections with the relative boundary, with multiplicity. No enlarged convex hull needs to be charged.
