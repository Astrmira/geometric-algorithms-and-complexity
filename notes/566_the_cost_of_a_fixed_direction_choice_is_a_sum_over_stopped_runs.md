# 566　方向固定以后，直链覆盖的最优费用等价于一个分段和

2026-12-18 · [English proof](#english) · [原墙图的费用](565_a_spatial_cutting_criterion_from_chains_in_the_original_wall_diagram.md#main) · [对向点对](564_preserving_a_chosen_straight_direction_through_simultaneous_height_prescriptions.md#main)

<a id="main"></a>

## 1　唯一需要看的直段

在 565 中固定两端的方向和断桥集合 $F$。用 $f$ 记 $Q^\circ$ 内原本固定的红顶点数，其余内部原红顶点为自由点。此时还没有临时切口。只保留那些两头都是自由点且在两头都沿所选方向的原红边，保留全部孤立自由点。

剩下的每个分支 $R$ 是一列连续自由点。中间直行，不能成圈，沿投影直线的一个方向严格前进。取 $t_R$ 为其中自由点数，把单点也作为一列。从首尾沿所选方向各多走一条原红边，称到达的点为两端的止点。若在路上先碰到 $Q$ 边界，就以它为止点。由极大性，一个内部止点要么固定，要么在另一方向直通。称至少有一个内部止点的列为受阻列。

取任意实数 $0<\mu\le\lambda$，设
$$
               S=f\mu+\sum_{R\ \text{受阻}}\min\{\lambda,t_R\mu\}.
$$

**定理 1。** 在实际墙图中，按 565 的全部允许选择，
$$
            \boxed{\displaystyle
           S/5\ \le\ \min_\Gamma (a\lambda+h\mu)\ \le\ 2S.}      \tag{1}
$$
给定已分段的图和方向，线性时间就能算出 $S$ 并构造右端的选择。这里完全不要求受阻列的终止关系无圈。

<a id="proof"></a>

## 2　上界与下界

**上界。** 取所有两头都在边界的列。每条受阻列只在 $t_R\mu\ge\lambda$ 时取。取一列就画出整列及两头多走的边，所有内部止点都列为结点。即使一个止点在另一条已取列内部，它也只成为一个结点，分开相应的直链即可。原格图是嵌入图，所有非直通的相交或附着都属于这些止点。未被选中的自由点至多按所属未取列付 $\mu$，其余未经过点至多 $f$ 个。每条取出的受阻列最多付两个结点。故费用至多 $2S$。

**下界。** 任取允许的 $\Gamma$。对一条受阻列，若该列内有结点，就把该项记给其中一个。若该列无结点且没有任何点被经过，整列已付 $t_R\mu$。否则从一个被经过的点沿两头传播，因为列内都不是结点，选中的两条射线迫使整列连同两头多走的边全部被选。任取一个内部止点，这个点不能在被选边方向上直通，必已是结点。把该项记给此止点。

一个结点至多从自己所属的列或自己的固定身份收一项，再从每条入射边收至多一个止点项。不同列若给同一止点同一条边收费，紧邻止点的自由点就属于两列，矛盾。实际内点至多有两条竖直墙支撑线，度数至多四。固定点若没有作为结点出现，必已付自己的 $\mu$。故 $S\le 5a\lambda+h\mu$。逐边看一遍两端方向，再逐列遍历即可完成所述计算。$\square$

<a id="test"></a>

## 3　对空间问题的意义

在 (1) 中取 $\lambda=L$、$\mu=\log_2(2+L)$，满足 $0<\mu\le\lambda$，因为 $L\ge2$。有 $f=O(n+1)$。在 565 的平衡深度，额外费用可改成
$$
       \min_F\left(Z_F+
              \sum_{R\ \text{受阻}}\min\{L,t_R\log_2(2+L)\}\right) .  \tag{2}
$$
这里省略了已由 $O(N)$ 吸收的固定点项。长列只按两个止点计，短列按点计，两头到边界的列全部免费。式 (1) 同时给出限制，若 (2) 在给定方向下很大，只优化 565 中的一次性直链选择不会将其变成线性。它不限制多次切割重新选方向、利用原上界的额外高度差或别的四面体分割。

<a id="english"></a>

## English proof

Fix the directions and the removed bridges in 565. In the original red diagram restricted to $Q$, before temporary cuts, let $f$ count the originally fixed interior vertices. On all free interior vertices keep just edges chosen at both ends, including isolated free vertices as singleton components. Every component $R$ is a straight run since it has degree at most two and strictly advances in one projected direction. Let $t_R$ count its vertices. Extend by one edge at either end along the chosen direction, using both directions for a singleton and stopping on first meeting the boundary. An interior stop is fixed or chooses a different direction by maximality. Call a run stopped if at least one stop is interior.

**Theorem.** For $0<\mu\le\lambda$ put
$$
                S=f\mu+\sum_{R\ \mathrm{stopped}}\min\{\lambda,t_R\mu\}.
$$
With the choices of 565,
$$
                 S/5\le\min_\Gamma(a\lambda+h\mu)\le2S.
$$
One can compute $S$ and construct the upper-bound choice in linear time on the given subdivided diagram. Cycles in the termination relation are allowed.

Take every run with both stops on the boundary, and a stopped run if $t_R\mu\ge\lambda$. Take each such run with both extensions. Designate all interior stops as nodes, even if they lie on other selected runs. Since the original graph is embedded, every attachment or change from straight continuation occurs at such a stop. Each selected stopped run uses at most two nodes. Missed vertices are charged to the unselected runs or the original fixed vertices. This gives the upper bound.

Conversely take any admissible selection. Charge a stopped run containing a node to one of its nodes. A run with no node and no visited vertex has paid $t_R\mu$. Otherwise a visit propagates to both ends and forces both extension edges since no node intervenes. Charge any interior stop, necessarily a node because it cannot continue in the incoming direction. Each node receives at most one charge from its own run or its fixed status and at most one stop charge per incident edge. Two different runs cannot use the same last edge into the same stop because the preceding free vertex would belong to both. There are at most four incident edges by the two vertical wall lines. A fixed vertex that is not a node has paid $\mu$. Thus $S\le5a\lambda+h\mu$. The construction requires only testing each edge and walking each run. $\square$

Take $\lambda=L$ and $\mu=\log_2(2+L)$, valid for $L\ge2$. Since $f=O(n+1)$, at the balanced depth of 565 the additional cost can be replaced by
$$
         \min_F\left(Z_F+\sum_{R\ \mathrm{stopped}}
                       \min\{L,t_R\log_2(2+L)\}\right).
$$
For these fixed directions a large value rules out a linear estimate from optimizing the single selection in 565 alone. It does not obstruct several stages, using additional height slack, or a different filling.
