# 906　按一条边的两侧将层流装填取整

2026-12-19 · [English proof](#english) · [层流装填](904_a_six_factor_packing_bound_for_deleting_arcs_to_unique_directed_paths.md#main) · [实价](905_fractional_lens_packing_at_the_actual_column_prices.md#main)

<a id="main"></a>

## 1　只允许同一只盘取整份

给 901 的单调平面画法和一族开部两两不交或包含的互异透镜，非负权为 $y_A$。$s_e$ 是边界使用 $e$ 的全部透镜的权重和。透镜的整数份数为 $m_A$ 时，写 $r_e$ 为相应边界份数。允许给每只透镜不同的非负收益 $v_A$。

**定理 1。** 可以同时取非负整数 $m_A$，满足
$$
 \begin{split}
     &m_A\in\{\lfloor y_A\rfloor,\lceil y_A\rceil\},\qquad
          \sum_A v_A m_A\ge\sum_A v_A y_A,\\
     &r_e\le\lceil s_e\rceil+1
                        \qquad\text{对每条边 }e .                 \tag{1}
 \end{split}
$$
若还有整数容量 $b_e\ge s_e$，则可再将若干透镜的份数改为零，使 $r_e\le b_e$ 且总收益至少为原分数收益的 $1/6$。

<a id="round"></a>

## 2　一条链上的和只取整一次

**证明。** 按包含关系建树，父为最小的严格包含者，最外诸盘都接到一只虚根。令虚根的数 $H$ 为零，普通结点有
$$
      H_A=H_{\operatorname{par}(A)}+y_A .
$$
取一个统一的 $\theta\in[0,1)$，用
$$
          m_A=\lfloor H_A+\theta\rfloor
                -\lfloor H_{\operatorname{par}(A)}+\theta\rfloor .
$$
均匀 $\theta$ 时 $\mathbb E m_A=y_A$，故可取总收益至少达到原值的 $\theta$。在树上任一连续的祖先至后代段，$m$ 的和都是该段 $y$ 之和的下整或上整。

固定一条开边，在其中一点取小邻域，两侧各选紧邻的一点。取到足够近，使所有不以该边为界的透镜在这两点处有相同的内外关系，而以它为界的每只透镜都只含其中一点。图和透镜族有限，且开边内部没有其他边界横穿，故可同时做到。包含任一点的透镜构成从根往下的一条链。恰含一点的透镜由两条链去掉共同前段得到，正是边界使用本边的透镜。

若两侧独有段的分数和为 $s_1,s_2$，则
$$
       r_e\le\lceil s_1\rceil+\lceil s_2\rceil
                   \le\lceil s_1+s_2\rceil+1 .
$$
故 (1) 成立。当一侧没有正份数时，直接有 $r_e\le\lceil s_e\rceil$。

<a id="exact"></a>

## 3　容量原样保留

在上述 $\theta$ 下，收缩零份数结点，即将每只正份数透镜直接接到最近的正份数祖先，若无则接虚根。对任何超出整数容量的边 $e$，两侧独有的链上都有正份数透镜。其中各自最靠近根的那只互为兄弟，且二者共用 $e$。只要其中至少一只清零，超出的那一份就消失。

在每个兄弟组内，两两按共边邻接，取简单图。这是平面图。事实上，兄弟盘的开部不交。每只盘内取一点，逐条共边选不同的开边点，从盘内点用仅在起点相遇的弧接过去即可。每对邻居只需一条共边，每条开边至多邻接两只兄弟盘。不同兄弟组分别处理。

简单平面图的每个非空子图有度数至多五的点，这是欧拉公式的直接结果。逐次删去这样的点，再逆序用六色着色。在每个兄弟组保留总收益最大的一色，将本组其他结点清零，后代独立处理。于是每对超额端点至少清去一个。原已满足的边不会超额，保留的收益至少是取整后总收益的六分之一。$\square$

有理数据时，枚举各 $H_A+\theta$ 越过整数的至多线性个分界就能取到所需 $\theta$。份数以二进制记录，无须逐份展开。对单位边价，(1) 给出每边至多两份、总收益无损的版本。第 3 节则给出每边至多一份、保住固定比例的版本。

<a id="english"></a>

## English proof

Let distinct lenses have laminar interiors and nonnegative weights $y_A$. Let $s_e$ be the load on an edge $e$ from boundaries using it. For arbitrary nonnegative gains $v_A$, there are nonnegative integer multiplicities $m_A$, each rounded up or down from $y_A$, with total gain at least $\sum v_A y_A$ and loads $r_e\le\lceil s_e\rceil+1$. With integer capacities $b_e\ge s_e$ one can instead retain at least a sixth of the fractional gain and meet all capacities exactly as upper bounds.

Form the inclusion tree with a dummy root above all maximal disks. Let $H_A$ be the sum along the root path including $A$, with dummy value zero. For one common $\theta\in[0,1)$ set
$$
            m_A=\lfloor H_A+\theta\rfloor
                         -\lfloor H_{\operatorname{par}(A)}+\theta\rfloor .
$$
Under the uniform choice the mean is $y_A$, so some choice retains the gain. On every consecutive ancestor segment the sum rounds the original segment sum once.

Fix a point in the open edge $e$ and take a point sufficiently close on each side. Every disk using $e$ contains just one of these points and every other disk treats them alike, by finiteness and planarity. Disks containing each point form root chains. Removing their common prefix leaves exactly the two chain segments contributing to the load. With fractional sums $s_1,s_2$, the rounded load is at most $\lceil s_1\rceil+\lceil s_2\rceil\le\lceil s_e\rceil+1$. If only one side has positive multiplicities the last extra unit is unnecessary.

For the capacity version suppress all zero multiplicities in the tree. An overloaded edge has a positive contribution on both sides. The highest contributing nodes on the two sides are siblings sharing that edge. Removing all copies of either suffices. Within each sibling group, join disks sharing an edge, keeping a simple graph. The graph is planar since interiors are disjoint. In each disk connect an interior point by internally disjoint arcs to chosen contact points on the shared edges. Each such edge has at most two incident sibling disks. Every nonempty subgraph of a simple planar graph has a vertex of degree at most five by Euler's formula. Remove such vertices successively and colour in reverse with six colours. Keep a maximum gain colour in each sibling group, treating descendants independently. This removes at least one endpoint for every excess load and retains at least one sixth of the rounded gain. For rational input a suitable offset can be found among the linearly many floor breakpoints. Multiplicities need only binary representation. $\square$
