# 706　新行图的平方和不再需要逐行重复项

2026-12-19 · [English proof](#english) · [真交段](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#edge) · [单行图](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [新行读法](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#axes) · [父体](694_one_nested_list_for_each_new_row_of_a_moving_base.md#cost) · [截线](705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#budget)

<a id="main"></a>

## 1　所有原列侧上都只有一笔可求和的余款

取 705 的未截短列 $D$。在它的一条红侧，令 $c_y$ 计实际碰到第 $y$ 个闭红单位上**真高度**的纯标记，$w_D$ 计实际碰到整道闭侧层 $W=[b_D,U]$ 的不同纯标记。$h_D$ 为高度。两侧分别计。

**定理 1。** 存在 $A_D\ge1$ 使
$$
       \sum_{y=1}^{h_D} c_y^2+w_D\le C h_D+A_D,\qquad
                         \mathbb E\sum_D A_D=O(N).              \tag{1}
$$
这允许 $\sum_D h_D$ 远大于总预算 $N$。

**证明。** 在 $D$ 和 705 两次起步所需的对岸四边形 $D'$ 上，逐条蓝小边 $e$ 记实际纯标记接触数 $b_e$。在此对岸四边形中仍用未经选线分列前的蓝小边。按 615 式 (3)，
$$
                           \mathbb E\sum_e b_e^2=O(N).          \tag{2}
$$
确实各边在相应真交段上内部没有第三张真面，沿真交段逐点只有有界重数。对岸用法中，每只格仅有常数个原外缘，各自只在端点给有界次起步，故也有此重数。可在每个真交间隔上先合并接触数再平方，零接触边无需付费。

看一张纯标记与真行图所在平面的交线。若接点在红单位端点，已遇蓝小边。否则在行序的一个方向上，它从高于真高度穿到低于真高度。选从这一方向扫来的 705 横截线。在同一面板上追踪这条交线至横截线。途中若先遇蓝小边就交给该边。否则到达横截线，且仍从同一方向向下穿入。具体地说，从起始红侧到横截线之间的对应面板由两条蓝边和两条横截边围成。若要先过另一红侧，两片常规面板在此直通。每一片内的实际交线都只有遇蓝边或到达另一横截边两种去向。它不能被纯标记原边截停，原列闭层用 629，对岸开投影用 628 第 2 节，接缝仍为原列闭侧。没有蓝边接触时，两条蓝边上平面差的符号保持，穿入方向不变。起始红侧与交线不重合，由一般投影保证。

故 $c_y$ 至多为两次扫描该行轮数出的新失败之和，加上有界条相邻蓝小边的 $b_e$ 之和。在每次扫描里该行对应一轮，按 704 引理 1 是第一次查到这些失败。每条蓝小边只邻接有界个所计单位。用 702 式 (2) 的 $s=2$，再用 705 式 (1) 和 (2) 得到所需的平方和界。

由 698 的走墙论证，遇 $W$ 又未遇 $V_D$ 的纯标记在整侧两头严格偏高，必在这条侧上遇到真高度。故
$$
                      w_D\le \omega(V_D)+\sum_y c_y .
$$
由 $c_y$ 为非负整数及 630，得到 (1)。$\square$

<a id="groups"></a>

## 2　每个组界只取一份整墙估计

在 673 的路径上允许初次有界截短。记 $J$ 为所选内部间隙。对每个间隙的两岸各取紧邻的极端原列，按该侧计。给定大样本，由 $\nu_j h_i\le2 L_j$ 及有界截短，
$$
                  \mathbb E\left[\sum_{j\in J}
                   (h_{D_{\rm left}}+h_{D_{\rm right}})
                      \,\middle|\,\text{大样本}\right]=O(P).   \tag{3}
$$
这里用截短前的高度，截短后的侧层包含在原侧层中。每个所用原列侧只会被取一次。故 (1) 在全部所选墙上求和后期望为 $O(N)$。

**推论 2。** 对 693 所有新行段的闭真高度图 $V$，无论一行经过多少组，
$$
                            \mathbb E\sum_V\omega(V)^2=O(N).    \tag{4}
$$

**证明。** 先数纯标记。交线不能被原边截停，必遇四条边之一。沿两条蓝边用 (2) 的真交间隔估计，同一位置只在有界个行段中。沿两条红边，若在真实行端用 630 的极大行，重数至多两头。其余在所选组界，用 (1)、(3)。故纯标记数的平方和期望为 $O(N)$。

对非真面用 675 第 3 节的添行读法。它由行的两道红侧和真支撑读出同一张真行图，可只取遇此图的名单，质量、成功率、查找区间及条件重数不变。由 674，超额的指数矩可求和。结合纯标记估计得 (4)。$\square$

在 694 推论 2 中，$\mathcal R$ 只用于支付 (4) 的左侧。因此该推论可以完全去掉 $\mathcal R$。这里没有用任何退回量或每行的归一变差界。

<a id="english"></a>

## English proof

On each red side of each untrimmed column $D$ let $c_y$ count actual ghost hits on the true roof along its $y$-th closed unit, and let $w_D$ count distinct ghosts meeting the whole closed wall layer $W=[b_D,U]$. There are remainders $A_D\ge1$, counting both sides separately, with
$$
             \sum_{y=1}^{h_D} c_y^2+w_D\le C h_D+A_D,\qquad
                              \mathbb E\sum_D A_D=O(N).
$$
The total of all column heights need not be in this budget.

On $D$ and the opposite quadrilaterals used by Note 705 charge each true blue unit $e$ its actual ghost hits $b_e$. By (3) of Note 615, $\mathbb E\sum_e b_e^2=O(N)$. The units have no third real face in their interiors and have bounded pointwise multiplicity on each ordinary intersection segment. Opposite quadrilaterals also have bounded multiplicity since each cell has boundedly many original outer folds and each can supply a start only at its ends. Aggregate hits before squaring on each ordinary segment. Empty units cost zero.

An endpoint hit on a red unit is already a blue hit. Otherwise the intersection line with the true panel enters from above in one row direction. Follow the intersection across the panel to the transversal of Note 705 scanning in this direction. It either meets a blue edge or reaches the transversal with the same direction of entry. Indeed each portion between consecutive transverse sides has two blue sides. It can continue across the original red seam to the opposite regular panel if needed. No marked edge can truncate the line, by Note 629 on the closed original layer and Section 2 of Note 628 on the open opposite projection. Without a blue hit the signs along the two blue edges persist. General projection excludes coincidence with the red side. Thus each $c_y$ is bounded by the two corresponding fresh failure counts of Note 704 plus the charges on boundedly many adjacent blue units. Apply (2) of Note 702 with $s=2$ and (1) of Note 705. A ghost meeting $W$ and missing $V_D$ is strictly high at both extremes and must meet the true roof on the side, as in Note 698. Hence $w_D\le\omega(V_D)+\sum_y c_y$. Use integrality and Note 630.

In the paths of Note 673, allow a bounded preliminary trim. Sum the original heights on both sides of all selected internal gaps. Their conditional expectation given the large sample is $O(P)$ since $\nu_j h_i\le2L_j$ on either side and the trim is bounded. Each original side is used at most once, and the trimmed wall layer lies in the original. Consequently the displayed bound summed over selected gaps has expectation $O(N)$.

For all true new row graphs $V$ in Note 693 one now has $\mathbb E\sum_V\omega(V)^2=O(N)$. Each ghost hit reaches a boundary of the row graph since marked edges are excluded. On the blue sides use the ordinary-segment estimate above. At the real ends of maximal rows use Note 630 at most twice per row. All other red ends are on selected boundaries and have the bound just proved. To transfer to nonreal labels, use the row-addition records of Section 3 of Note 675. They recover the true row graph, so one can take just its contact list with the same masses, success and multiplicity estimates. Apply Note 674 to the excess. This removes the entire term $\mathcal R$ of Corollary 2 of Note 694, without any restriction on normalized variation or losses.
