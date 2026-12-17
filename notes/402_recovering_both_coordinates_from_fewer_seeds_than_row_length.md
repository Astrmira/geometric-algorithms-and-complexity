# 402　用少于行长的真实点恢复两个坐标

2026-12-17 · [English proof](#english) · [行表条件](400_recovery_inside_cells_near_the_incidence_exponent.md#main) · [抽块](401_sampling_blocks_for_two_evaluation_points_on_earlier_rows.md#main) · [已知真实横坐标的高度恢复](372_affine_height_recovery_on_arbitrary_planar_inputs.md#main)

<a id="main"></a>

## 1　每个标号可以共用很短的候选表

假设 [400](400_recovery_inside_cells_near_the_incidence_exponent.md#main) 的 (1)–(3)。横坐标在 $[0,1]$，行按 $H_i$ 非递减排列。记 $H_{-g}(i,u)$ 为 $(i,u)$ 之前该标号倒数第 $g$ 次出现的高度。取任意正整数 $g=m^{o(1)}$。

**定理 1。** 固定 $0<\sigma<1/24$。只需
$$
                         \boxed{m^{23/24+\sigma}}                 \tag{1}
$$
个以内的真实点作种子，就能为每个标号给出至多 $m^{o(1)}$ 个候选点。对全部 $I=Jm$ 次出现中的 $I-o(I)$ 次，$H_{-g}(i,u)$ 存在，并且该标号的某个候选 $\hat p$ 以 $p_u$ 为基准满足
$$
    |\delta y-s_i\delta x|\le m^C H_{-g}(i,u),\qquad
          |\delta x|\le\frac{m^C H_{-g}(i,u)}{F H_i}.               \tag{2}
$$
$C$ 只依赖 $\sigma$。每个候选都可由有界深度的连线、求交算出，坐标为固定个数种子坐标的整系数有理函数，次数和系数绝对值仅依赖 $\sigma$。选择种子和算式允许参考全表。这里不需要输入任何其他标号的横坐标。

点估计的第一个误差先从高度变化中扣除了目标方向所对应的横移项。每个标号的同一个候选会同时用于一批出现。下一步还要处理不同批次怎样共享坐标。

<a id="proof"></a>

## 2　让两条参考线适用于整批目标

取 $\xi=\sigma/4$，先用 400 和 401 得到标出目标的集合。将标号中整表度数超过
$$
                          U=\lceil\sqrt{J/m}\log^2(2m)\rceil
$$
的全部出现去掉。由 [397 式 (3)](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) 只损失 $O(J+J^2\log(2J)/U^2)=o(I)$ 次。仍保留原序号，包括删去出现所占的位置。

只在标出且未去掉的出现中，按原行序应用 [396](396_transverse_earlier_directions_from_nested_row_components.md#main)，用 400 第 3 节的 $T,h,P$。再除 $o(I)$ 次外，每次出现都有两组各 $h=m^{1-o(1)}$ 条先前行，跨组任意两条满足 396 式 (3)。从每组去掉在该标号原出现序列中距目标不足 $h/2$ 个位置的行。每组仍有至少 $h/2$ 条，组内都是 401 准许的求值目标。

把这两组分别作为 401 的清单，所有出现一起选块并为每份清单取到一条估计线。所需清单数至多 $2I$。设 $M$ 为 400 的多项式精度因子。由横坐标范围，取到的行 $j$ 上直线 $g_j$ 在 $x_u$ 处的误差至多 $300 M H_j$，斜率误差至多 $100 M H_j$。总种子数至多
$$
      m^{5/8+\xi}m^{1+o(1)}m^{-2/3+\xi}
                       =m^{23/24+2\xi+o(1)}\le m^{23/24+\sigma}.
$$

在每个所余标号上，把**原出现序列**每 $\lfloor h/4\rfloor$ 次分为一批，末批可短。含有保留目标的批数至多 $1+U/\lfloor h/4\rfloor=m^{o(1)}$。某批为所有保留目标选出的每条求值线，都早于本批任意目标至少 $h/4>g$ 个位置。故对本批任一目标 $(i,u)$，它们的高度全都不超过 $H_{-g}(i,u)$。

取本批已选参考行中**原方向**差最大的两条 $j,k$，记差为 $D$。对每个本批保留目标，原先为它选出的两方向差至多为 $D$，且其中每个方向与 $s_i$ 的距离至多 $P D$。于是 $s_j,s_k$ 到 $s_i$ 的距离都至多 $(P+1)D$。将 [398 引理 2](398_stable_join_and_intersection_at_local_horizontal_radii.md#meet) 用于这两条估计线，以 $P+1$ 代替 $P$，取 $Z=H_{-g}(i,u)$。它们交点对本批每个保留目标均有 (2) 的精度。这就是本批唯一的候选。

每个候选只在 400 的固定深度算式外加一次两点连线和一次两线求交。点和线的齐次坐标均可用叉积计算，最后除以非零齐次分量。故有理函数的复杂度上界与 $m$ 无关。$\square$

<a id="english"></a>

## English proof

Assume (1)–(3) of [400](400_recovery_inside_cells_near_the_incidence_exponent.md#main), abscissae in $[0,1]$, and rows ordered by nondecreasing height. For $g=m^{o(1)}$ a positive integer let $H_{-g}(i,u)$ be the height of the $g$-th preceding occurrence at label $u$.

**Theorem.** For fixed $0<\sigma<1/24$, at most $m^{23/24+\sigma}$ true seed points suffice for a list of $m^{o(1)}$ candidates per label, with (2) achieved by a candidate at all but $o(I)$ occurrences. Each candidate is obtained using bounded-depth joins and intersections. Its coordinates are rational functions of a bounded number of seed coordinates, of bounded degree and bounded integer coefficients. The bounds and $C$ depend only on $\sigma$. The choices of expressions may use the original table.

Apply 400 and [401](401_sampling_blocks_for_two_evaluation_points_on_earlier_rows.md#main) with $\xi=\sigma/4$. Drop labels of degree above $U=\lceil\sqrt{J/m}\log^2(2m)\rceil$ at cost $o(I)$ by 397, (3). On the remaining marked occurrences apply 396 in original order with the parameters of Section 3 of 400. Outside $o(I)$ more occurrences there are two groups of $h=m^{1-o(1)}$ predecessors with every cross pair satisfying (3) of 396. Remove from either group all rows less than $h/2$ positions earlier in the original occurrence sequence at the label. Each list still has at least $h/2$ entries.

Use all these lists in 401. For each list we have a selected line of slope error at most $100 M H_j$ and evaluation error at most $300 M H_j$ at the given label, where $M$ is the polynomial factor from 400. The selected blocks cost at most $m^{5/8+\xi}m^{1+o(1)}m^{-2/3+\xi}\le m^{23/24+\sigma}$ seeds.

Partition the original occurrences of each remaining label into consecutive batches of size $\lfloor h/4\rfloor$ and a possible remainder. There are at most $1+U/\lfloor h/4\rfloor=m^{o(1)}$ batches. Every line selected for a target in a batch precedes every retained target of that batch by at least $h/4>g$ positions. Choose two selected lines whose original directions have maximum gap $D$. For each retained target, the two directions originally chosen for it differ by at most $D$ and are both within $P D$ of its direction. The extreme directions are therefore within $(P+1)D$ of every retained target direction. Apply [398, Lemma 2](398_stable_join_and_intersection_at_local_horizontal_radii.md#meet) with $P+1$ and $Z=H_{-g}(i,u)$. Their intersection works for every retained target in the batch. It uses just one additional join level and one intersection after 400. Homogeneous coordinates use cross products followed by division by a nonzero coordinate, proving the bounded rational complexity. $\square$
