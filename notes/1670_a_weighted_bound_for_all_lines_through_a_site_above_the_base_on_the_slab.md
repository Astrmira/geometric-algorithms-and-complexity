# 1670　全条带上保持在线段上方的方向记录

2026-12-26 UTC · 手册第 2 问 · [免三角形抽样](1668_an_angular_packing_bound_without_a_preliminary_triangle_net.md#main) · [单侧区间](1669_recovering_a_common_horizontal_scale_from_disjoint_one_sided_intervals.md#main) · [配权](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) · [English proof](#english)

<a id="main"></a>
## 1　可以把方向区间收至两个精确端点

在 $0<x<1$ 的有限支撑概率 $\mu$ 上取有限多行。行 $i$ 有基线 $b_i(x)=s_i x+c_i$，可用标号集 $T_i$ 满足 $\mu(T_i)\ge1/D$，且其上 $h_i(p)=y_p-b_i(x_p)>0$。写
$$
 z_{ip}=(x_p,y_p-h_i(p)/2),\qquad
 C_{ip}=\left[s_i-\frac{h_i(p)}{1-x_p},\ s_i+\frac{h_i(p)}{x_p}\right]. \tag{1}
$$
过 $p$ 的直线在整个 $[0,1]$ 不低于基线，恰好等价于其斜率在此区间中。对行 $i$ 的两个标号取它们向下到基线的竖段的凸包，记为允许梯形。可用基线左右端点作标号，也可重复选取。

**定理 1。** 给非负行权 $\lambda_i$。假设在每个标号 $p$ 和斜率 $\theta$ 有
$$
             \sum_{i:\,p\in T_i,\,\theta\in C_{ip}}\lambda_i\le1 .
$$
在每个正权行的每个允许梯形 $A$ 上假设
$$
                   \sum_j\lambda_j\,\mu\{p\in T_j:z_{jp}\in A\}\le2/D.
$$
则对某个绝对常数 $\delta>0$，
$$
                \sum_i\lambda_i=O(D^{3/2}(\log(2D))^{-\delta}).          \tag{2}
$$
横坐标的精度、点数和行数均不进入估计。相同的结论允许各行使用不同子测度 $\mu_i\le\mu$，总质量至少 $1/D$，其中 $T_i$ 为子测度的支撑，梯形条件的第 $j$ 项用 $\mu_j$。

**证明。** 先用 $n$ 个横坐标互异的等权标号，每行恰好 $t$ 项，梯形上总加权计数至多 $K t$，$K\ge2$ 为任意固定常数。此时用 $D_0=n/t$。

在 [1668](1668_an_angular_packing_bound_without_a_preliminary_triangle_net.md#main) 的抽样中，用整条带的两个基线端点和 (1)。记 $W=\sum_i\lambda_i,\ d=W/D_0$。竖段检验给 $d\le Kt$。若 $d\ge4096K$，取 $u=d/(2048K)$。按同点高度前缀剔除至多八分之一的总旗权。用原样本凸包中至多 $|V_i|+1$ 个梯形和留一法，抽中一行时损失的保留项期望至多 $8Ku(u+1)/d<u/64$。冲突计数只用 (1) 的区间负载，保留的上链割线在基线两端均不低于基线，故恰好落在相应区间内。由割线关联界得 $W=O_K(D_0^{3/2})$。较小的 $d$ 直接足够。

若不能省去固定对数幂，沿一列令 $m=\sqrt{D_0}$，则有 $W=m^3L^{o(1)}$ 和 $u=mL^{o(1)}$，其中 $L=\log(2m)$。沿用 [1668](1668_an_angular_packing_bound_without_a_preliminary_triangle_net.md#main) 的好抽样。一次性对全部样本端点对、三元组及整数历史门槛核对平移计数。只需把平移权至少 $a/4$ 的点数上限改为 $4Kt/a$。在此之后才决定换图和行的顺序。

考虑两个坐标图
$$
        (X,Y)=(x/(1-x),y/(1-x)),\qquad (X',Y')=(1/X,Y/X).
$$
第一图把基线变成 $b_i(1)X+b_i(0)$，过点直线的斜率变成它在 $x=1$ 的值。在固定的 $p$ 处它是原斜率的严格递增仿射函数，故 (1) 变为从 $b_i(1)$ 到 $b_i(1)+h_i(p)/x_p$ 的单侧区间。第二图交换两个端点。两图均保持上下次序、竖段、上链与过指定点的割线。换图后的高度分别为 $h_i(p)/(1-x_p),h_i(p)/x_p$，平移仍是各自高度的一半。两个实际标号之间的梯形仍对应原来两个标号的梯形。含条带端点的梯形只用于此前的留一估计，无需把无穷远点当作样本点。

在任一图逐行留取倍率 $1.005$ 的高度组，按组内最小高度 $H_i$ 排序。半宽 $v$ 的仿射带中，取本行满足历史门槛的最左和最右标号作端点。在每个合格标号上，每次计入的较早高度至少 $16v$ 且不超过当前高度的 $1.005$ 倍。其平移在端点梯形内。因而同一事件同时给出 [1669 定理 3](1669_recovering_a_common_horizontal_scale_from_disjoint_one_sided_intervals.md#main) 所需的全部历史界，无需对排列数作并集估计。该定理排除所取序列。

最后对任意有限子测度，在每个标号上用 $n_p$ 份等权副本，$\sum_p n_p=n,\ n_p/n\to\mu_p$。每行可分别用至多 $n_p$ 份，所用份数除以 $n$ 趋于 $\mu_i(p)$。只用原来的正质量位置。对充分大的 $n$，每行至少有 $t=\lceil n/(2D)\rceil$ 项，每个允许梯形的加权计数至多 $3n/D$。逐行任意截到 $t$ 项，故可取 $K=6$。先让所有副本在原位置，后作充分小扰动使横坐标互异。任何原来不相交的一对闭区间仍不相交，故由区间的两两相交性质，点上负载不会增加。每个原来不在给定闭梯形内的平移点仍在外，退化梯形也一样。只需保持有限多条严格条件。用等权结论和 $D_0\asymp D$ 完成证明。$\square$

## 2　凸集刺穿的两个独立费用

取等权标号，给每个候选凸集一个横跨条带的基线和至少 $2t$ 个在其上方的指定标号，令 $D=n/t$。由 [1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) 的投影论证，预算 $W_0=C D^{3/2}(\log(2D))^{-\delta}$ 取足够大。用 (1) 及各测试自己的有限梯形，定理 1 排除大权对偶解。于是有总权至多 $tW_0$ 的记录和一个平移点概率，使每个候选集或含质量至少 $1/(2W_0)$ 的允许梯形，或在指定标号上总共取得至少 $t/2$ 的相容方向权，每个标号截到一。

第一批可由 $O(W_0\log(2W_0))$ 个刺点处理。第二批的每条相容记录都是位于基线上方的整段。更具体地，记其两端高度为 $A_p,B_p$。若两条被选记录分别始于 $p,q$，$x_p<x_q$，则对
$$
 b_i(0)\le A\le\min(A_p,A_q),\qquad
 b_i(1)\le B\le\min(B_p,B_q)
$$
和任意 $x_p\le x\le x_q$，点 $(x,(1-x)A+xB)$ 均在候选集内。在两标号处它不高于相应标号，中间不高于它们的弦，且始终不低于基线。这给出只依赖端点次序的充分条件，两个记录的原横距可以相差任意倍。

本结论把记录本身的可用范围扩至整段。如何用较少的实际刺点同时利用这两类费用仍需另证。

<a id="english"></a>
# A weighted bound for all lines through a site above the base on the slab

Take a finitely supported probability $\mu$ with $0<x<1$ and finitely many rows. Row $i$ has a baseline $b_i(x)=s_i x+c_i$ and a submeasure $\mu_i\le\mu$ of mass at least $1/D$. At each site $p$ of its support $T_i$ let $h_i(p)=y_p-b_i(x_p)>0$ and $z_{ip}=(x_p,y_p-h_i(p)/2)$. Set
$$
            C_{ip}=[s_i-h_i(p)/(1-x_p),\,s_i+h_i(p)/x_p].
$$
These are precisely the slopes of lines through $p$ dominating the baseline throughout $[0,1]$. The tested trapezoids are hulls of two vertical segments down to the baseline from entries of $T_i$, allowing either baseline endpoint and repetitions.

**Theorem.** Give the rows nonnegative weights $\lambda_i$. For each site and each slope suppose the sum of weights of the corresponding occurrences covering that slope is at most one. For every tested trapezoid $A$ of every positive-weight row suppose
$$
               \sum_j\lambda_j\mu_j\{p\in T_j:z_{jp}\in A\}\le2/D.
$$
Then $\sum_i\lambda_i=O(D^{3/2}(\log(2D))^{-\delta})$ for an absolute $\delta>0$.

**Proof.** Start with $n$ equal labels of distinct abscissae, exactly $t$ per row and trapezoid count at most $Kt$ with fixed $K\ge2$. Put $D_0=n/t$, $W=\sum\lambda_i$ and $d=W/D_0\le Kt$ by the vertical segment test. Assume $d\ge4096K$, since otherwise $W=O_K(D_0)$. In [Note 1668](1668_an_angular_packing_bound_without_a_preliminary_triangle_net.md#english) take $u=d/(2048K)$. The height prefixes discard at most one eighth of the flag weight. With at most $|V_i|+1$ trapezoids for the original sampled hull, the leave-one-out cost per selected row is at most $8Ku(u+1)/d<u/64$. The conflict estimate uses only the slope loads, and surviving upper secants are above the baseline at both ends. Thus they lie in the indicated intervals, giving $W=O_K(D_0^{3/2})$ by the secant bound.

If no logarithmic saving holds, along a sequence with $m=\sqrt{D_0}\to\infty$ and $L=\log(2m)$ we have $W=m^3 L^{o(1)}$ and $u=m L^{o(1)}$. Use the good sample of Note 1668, testing shifted counts on all sampled endpoint pairs and triples and all integral history thresholds. The number of sites with shift weight at least $a/4$ in one trapezoid is now at most $4Kt/a$. The charts and ordering are chosen after this event.

Use the two charts $(X,Y)=(x/(1-x),y/(1-x))$ and $(1/X,Y/X)$. The first takes the baseline to $b_i(1)X+b_i(0)$. Each line through $p$ has new slope equal to its value at one, a strictly increasing affine function of its old slope. The new interval runs from $b_i(1)$ to $b_i(1)+h_i(p)/x_p$. The other chart interchanges endpoints. Both preserve vertical order and segments within the open slab. Heights are $h_i(p)/(1-x_p)$ and $h_i(p)/x_p$ respectively, and shifts are still by half the height. A trapezoid from two actual sites corresponds to the original trapezoid. The baseline ends were only needed in the preceding sampling step.

In either chart restrict each row to any factor-$1.005$ group of heights and sort by its minimum height $H_i$. For a band of half-width $v$, use the extreme qualifying sites of the current row. At a qualifying site each counted earlier height is at least $16v$ and at most $1.005$ times the current height. Its shift is thus in the trapezoid of the extremes. The same sampling event gives the histories of [Note 1669, Theorem 3](1669_recovering_a_common_horizontal_scale_from_disjoint_one_sided_intervals.md#english) simultaneously, without a union over orders. This is impossible by that theorem.

Finally assign $n_p$ copies of weight $1/n$ to each site with $n_p/n\to\mu_p$ and $\sum n_p=n$. Use separate sublists per row with relative counts tending to $\mu_i(p)$, only on its positive support. For large $n$ each row has at least $t=\lceil n/(2D)\rceil$ entries and each tested trapezoid has weighted count at most $3n/D$. Truncate each row to $t$ entries, giving $K=6$. Perturb copies to distinct abscissae. Any originally disjoint pair of closed intervals at one copy stays disjoint, so the interval intersection property preserves the load bound. Every shift outside a closed trapezoid remains outside, even for degenerate trapezoids. Only finitely many strict conditions are involved. Now apply the first case with $D_0\asymp D$. $\square$

**Application.** For candidate hulls with baselines across the slab and at least $2t$ designated upper labels take all $t$-entry tests and $D=n/t$. In the projection argument of [Note 1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#english) use these intervals and each test's finite trapezoid list. The theorem excludes the second alternative at sufficiently large budget $W_0=C D^{3/2}(\log(2D))^{-\delta}$. Thus there is a probability on shifts and total record weight at most $tW_0$. Each hull either contains a tested trapezoid of probability at least $1/(2W_0)$ or receives at least $t/2$ compatible weight after capping at one per label. A bounded VC dimension net handles the first case at cost $O(W_0\log(2W_0))$.

For the second case write $A_p,B_p$ for the endpoint values of a selected record line through $p$. Given two such records with $x_p<x_q$, take $A$ between the baseline left value and $\min(A_p,A_q)$, and $B$ between the right value and $\min(B_p,B_q)$. For every $x\in[x_p,x_q]$ the point $(x,(1-x)A+xB)$ lies in the hull. The graph is at most the selected chord and above the baseline. This sufficient condition uses only the endpoint orders and permits arbitrary ratios of the two abscissae.
