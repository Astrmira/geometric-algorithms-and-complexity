# 925　最小混合费用恰为一棵缺口生成树加一项带图环积分

2026-12-19 · [English proof](#english) · [红阈值](919_the_red_feedback_budget_equals_a_sum_of_unweighted_cycle_ranks_up_to_constants.md#main) · [分支](920_component_lifetimes_and_the_exact_red_feedback_cost.md#main) · [接触坐标](923_two_coordinate_systems_for_the_cycles_of_the_cell_table.md#main) · [缺口图](924_a_gap_graph_for_ordered_strips_even_when_the_strip_graph_has_cycles.md#main)

<a id="main"></a>

## 1　两个非负数逐个门槛相加

取 924 的带图 $H$、缺口图 $D$ 及 $o$。给红、蓝接触坐标非负价格 $p_e$，可以取无穷表示禁用，假定有限价坐标张成 $Z^*$。行断口的边永远为零价，但它们是约束，不是额外可选坐标。$B$ 为最小坐标基价格。对 $t\ge0$，取 $D_t$ 的点为 $D$ 全部点，边为全部行断口及 $p_e\le t$ 的坐标边，分支数为 $k_t$。记
$$
 Y_t=\left\{y\in Z_1(H):
      \sum_{e\in C}\ell_e(y)=0\quad\text{对 }D_t\text{ 的每个环 } C\right\}.
$$
包括环边给出的单项条件。只需验 $D_t$ 的一份环基。$D$ 上一个环的标号和给的是 $H$ 环空间上的一个线性式。

**定理 1。** 在 $Z$ 中将价格至多 $t$ 的坐标全部置零，剩余维数恰为
$$
                          k_t-1+\dim Y_t.                        \tag{1}
$$
设 $P_D$ 是 $D$ 上只用有限价边的最小生成树费用，行断口计零。则该树存在，且
$$
               \boxed{\displaystyle B=P_D+\int_0^\infty
                                        \dim Y_t\,dt.}           \tag{2}
$$
第二项在带图为森林时为零。两项都只需在不同的有限价格之间求和。

**证明。** 按 924，固定 $y$ 后要使
$$
             f_u+f_v=\ell_e(y)\quad(e=uv\in D_t),\qquad f_o=0.
$$
环上相加给出必要条件。沿每分支一棵生成树，从任一点传递势，再用基本环检验其余边，给出充分性。可行的 $y$ 正好是 $Y_t$；每份可行解的自由势数为 $k_t-1$。得 (1)。

$t$ 大到包含全部有限价格时，左边为零。故 $k_t=1$ 且 $Y_t=0$。按价格从小到大贪心取独立坐标。每个门槛内所取数正好为已到达坐标的秩，因而有 (1) 那么多个基元素在门槛外，别的基不会更少。积分就是 $B$。同样对普通图取生成树，每个门槛外的所需边数正好为 $k_t-1$。分开积分即证。$\square$

<a id="red"></a>

## 2　不作蓝操作的精确式

红边价为正整数 $h_c$，蓝边全禁。对整数 $j\ge1$，以 920 的 $G[j]$ 计列图层次。923 的红坐标同构给
$$
       \beta(G[j])=k_{j-1}-1+\dim Y_{j-1},\qquad
       \sum_{j\ge1}C_j= R_0+P_D+\sum_{j\ge1}\dim Y_{j-1}.        \tag{3}
$$
第一式只需 $G[j]$ 的环空间，第二式还用了行总数 $R_0$。这里按组收缩后若直接把每组计成一列，各量均按收缩后的表定义。

<a id="tree"></a>

## 3　可同时包含一棵最小生成树

选定全部行断口的一份生成森林。继续按费用升序加入可用边，取出一棵含此森林的最小生成树 $T_D$。可在一组最小价坐标基中包含 $T_D$ 的全部非断口边。

**证明。** 固定每档内的次序，断口最先，生成树和坐标贪心均用同一次序。每当一条边连接不同的当前分支时，取 $y=0$，将不含 $o$ 的一边分支的势全置一，其他置零。这满足已经过的全体方程，且当前坐标为一。故每次图上合并也是一次新独立坐标。其余入基边数恰为全部断口方程成立后可出现的 $y$ 的维数。这可从 (1) 只取断口时看出。$\square$

特别地，若在某个正门槛仍有 $Y_t\ne0$，只计缺口最小生成树会严格低估预算。

<a id="english"></a>

## English proof

Use the graphs $H,D$ of 924, with a nonnegative price per contact coordinate, allowing infinity to forbid an operation. Assume the finite coordinates span $Z^*$. Row breaks are free equations. For $t\ge0$ let $D_t$ retain all vertices, all breaks and all coordinates of price at most $t$. Write $k_t$ for its component count. Let $Y_t$ consist of the $y\in Z_1(H)$ on which the sum of labels $\ell_e$ along each cycle in $D_t$ vanishes. Include loops, and one cycle basis suffices.

Zeroing all coordinates of price at most $t$ leaves dimension $k_t-1+\dim Y_t$. Indeed for fixed $y$ the equations are $f_u+f_v=\ell_e(y)$ on all retained edges, with $f_o=0$. Necessity follows by summing on cycles, and sufficiency by propagating on a spanning forest and testing fundamental cycles. Each component away from the root supplies one free bit. For large $t$ the remaining dimension is zero, so the finite graph is connected and $Y_t=0$.

Greedily take independent coordinates in increasing price order. At each threshold the number still needed equals the remaining dimension, a lower bound for any basis. Integrating gives the minimum basis price $B$. The same argument for a spanning tree of $D$ integrates $k_t-1$. Thus $B=P_D+\int_0^\infty\dim Y_t\,dt$ with $P_D$ the minimum spanning tree cost including breaks for free. The integral term vanishes for a strip forest. With integer red heights and blue coordinates forbidden, the remaining dimension at $j-1$ equals $\beta(G[j])$ by 923. Apply 920 to obtain (3).

Use a common tie order for the tree and basis algorithms with all breaks first. Whenever an available edge joins two current components, put $y=0$ and give potential one to the component on one side not containing $o$, zero elsewhere. This satisfies all earlier equations and gives value one on that edge. Thus every selected nonbreak tree edge is selected by the coordinate algorithm. The number of additional basis elements equals the dimension of the attainable strip vectors after imposing only the break equations, by the dimension formula applied to the break graph.
