# 2052　按序分段后再读邻居，允许每一小段更换参数表

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [共同切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [逐级放大](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [任意固定组长](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) · [单参数组](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#main) · [有限核验](../experiments/handbook_20261223/ordered_piece_cuts_and_rational_resets.py) · [English proof](#english)

<a id="main"></a>

## 1　按全部分段数计费

沿用 [2051](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#main) 的早段、读取公式及 $D,H,B,L$。每行按横坐标排序，每点按斜率排序。取任意旗集 $F$。在每个要求的方向，将 $F$ 在每个中心处的出现按序分成非空连续段。允许先略去所有未选旗，所以同一段中的项在原表中可以隔得很远。

固定 $0<\lambda\le1$。在每个要求方向，跨全图的段数至多 $m^{4-\lambda}$。每段给一张新表。读取一个邻居参数时，可用中心的两个坐标、公共表至多 $p$ 项和本段的一个地址。公共表长至多 $m^\sigma$。允许每面旗使用独立的公式和地址。以下任一种情况都可用。

1. **单向，任意固定组长。** 每个地址至多 $k$ 个任意实数，$k$ 固定，每段至多 $m^{\lambda(1/3-\delta)}$ 个地址，$0<\delta<1/3$ 固定。
2. **单向或双向，每地址一个实数。** 取 $0\le a,b\le1$ 满足 $\max(2b+a,2a+b)>1$。点上每段至多 $m^{\lambda(1-a)}$ 个地址，行内每段至多 $m^{\lambda(1-b)}$ 个地址。零指数方向如 [2051](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#main) 免检，这里指 $a=0$ 或 $b=0$。

**定理。** 固定所有上述常数和局部量词上界。存在 $C,\sigma>0$，使在 $B=D^C(H+\log(2m))\le L$ 下，若 $F$ 的每面旗在各要求方向都能读至误差 $e^{-B}$，则
$$
                                |F|\le m^{4-\sigma}.                 \tag{1}
$$

特别地，只用一个任意固定组长的地址时，若要读出 $m^{4-o(1)}$ 面旗，则沿各行合计至少要 $m^{4-o(1)}$ 个连续段。允许任意交错使用同一地址时，结论只限制换段数，不能由此推断这些地址必须彼此不同。

<a id="piece"></a>

## 2　使每个底块副本只落在原来的一段

沿反例取 $C\to\infty,\ \sigma\downarrow0,\ |F|=m^{4+o(1)}$。用 [2051 第 2 节](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#relation) 的预算和合格门槛。单参数时，从全图去掉该节 (4) 失败的旗，覆盖 [2051 第 3 节](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#private) 各所需的放宽预算，仍保留 $m^{4+o(1)}$ 面。分段向子集限制，段数不会增大。同段同地址的任意两余项可按该文从一个的参数和中心坐标读出另一个，只需固定步数，不再使用私有实数。

取 $\lambda'<\lambda$ 充分接近 $\lambda$，置 $T=m^{\lambda'}$。第一种情形使 $m^{\lambda(1/3-\delta)}\le T^{1/3-\delta/2}$。第二种情形对每个正指数 $c=a,b$ 都有
$$
                 m^{\lambda(1-c)}=T^{1-c'},\qquad
                  c'=1-(\lambda/\lambda')(1-c)>0 .
$$
零指数保持零。可使 $\max(2a'+b',2b'+a')>1$。

对余图作 [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 的双向切分。由 [1854 第 1 节](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main)，两套割线区间可分别取在 $s$ 和 $-x$ 的 $O(m\tau)$ 邻域。因此局部顺序与上述顺序一致或反向。两侧补至 $M_0^3$，$M_0=m^{1+o(1)}$。由底向上取尺度 $T,T^{5/4},\ldots$ 中小于 $M_0$ 的项，再添根 $M_0$。层数有固定界。每层在两侧用相同参数即本层尺度，截尾取 $10\log(2m)$。按本层及以上的名字作公共细分。损失 $o(|F|)$ 面旗。在尺度 $t$ 的单块每侧至多有 $t^{3+o(1)}$ 个顶点，各块两侧顶点副本合计至多 $m^{4+o(1)}/t$。同一顶点上每个副本的邻居在保留序列中连续，因为每层的名字都在区间上恒定且不回访，取交后仍然如此。

计划在所有底块中删去度数大于 $T^{1+\epsilon}$ 的副本所接的边，固定 $0<\epsilon<(\lambda-\lambda')/(2\lambda')$。若一个底块有 $E$ 条边，同侧这些副本数 $u\le E/T^{1+\epsilon}$。用 [2048 式 (1)](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) 及对侧大小上界，两侧所删合计至多
$$
              m^{o(1)}\left(E^{2/3}T^{4/3-2\epsilon/3}
                         +E/T^{1+\epsilon}+T^3\right).              \tag{2}
$$
对最后项需注意非空公共细分块数。可先在全部底块和每个上层块同时反复删去度低于 $t^{1-\gamma_m}$ 的副本所接的边。由各层副本总数，取 $\gamma_m\downarrow0$ 充分缓慢，损失 $o(|F|)$。于是每个非空底块有 $T^{4+o(1)}$ 条边。下界由最小度和 2048 式 (1) 的关联界，上界由块大小和同一关联界。现在对这些块用 (2)，每块损失比例有固定幂节省。

在剩余底块中，某个副本若还见到原分段中至少两段，就删去其全部边。一处原分界至多落入一个这样的副本内部。即使两向都检验，至多删掉
$$
                     2m^{4-\lambda}T^{1+\epsilon}=o(|F|)            \tag{3}
$$
面旗。最后按相同的副本总量界再同时剥一次各层的低度，允许将 $\gamma_m$ 增大到另一个趋零的数。删除不使一段变多段。任取一面余旗所在的块链。底块两侧各有 $T^{3+o(1)}$ 个标号，所有度 $T^{1+o(1)}$。每个要求读取的中心在此块内只使用一张原表。

<a id="propagate"></a>

## 3　从一小段内的读数回到全图

单参数情形将每个中心按选中的地址分组。因为同组可用 [2051](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#relation) 的关系读根，适用 [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) 或 [2050](2050_a_joint_threshold_for_local_recovery_at_points_and_lines.md#main) 的更新。以 $T$ 作尺度，从固定个真实起点和固定轮数，可知底块一侧至少 $T^{2.7}$ 个标号。

任意固定组长时，不需要读根。下称被读一侧为点，中心为行。取 $0<\beta<\delta/10$，按 [1897 第 4 节](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#cut) 再将底块整行切分，取一块并剥度，得到
$$
         T^{2+\beta+o(1)}\text{ 个点},\quad T^{1+2\beta+o(1)}\text{ 行},
               \qquad\text{点度 }T^{\beta+o(1)},\
                         \text{行长 }T^{1+o(1)} .
$$
给每个点选一条邻行，按邻行和所用地址覆盖，每组附上邻行的两个真实坐标。组数至多
$$
          T^{1+2\beta+1/3-\delta/2+o(1)}
                \le (T^{2+\beta})^{2/3}T^{-\delta/4}.
$$
用 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 取损失 $\beta/3$，仅需固定个组及固定轮便知道 $T^{2+2\beta/3}$ 个点。选中的组只需增加固定个公共实数。回到底块再作两次两邻居更新即可过 $T^{2.7}$。事实上由已知 $T^{x}$ 个点，$x>2$ 有固定余量，终止在只有一位已知邻居的标号上的边至多 $T^{3+o(1)}$ 条，故对侧至少得到 $T^{x/2+3/2-o(1)}$ 个标号，来自关联界。

由底块向上按 [1653 第 3 节](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 每层两轮。在尺度 $t$ 的父块中至少已有 $t^{2.16}$ 个同侧标号，其中用了 $2.7/(5/4)=2.16$。同一更新估计两轮给出超过 $t^{2.7}$ 个同侧标号。到根时至少已有 $m^{2.7-o(1)}$ 个。

总轮数有固定界，取足够多个合格门槛，误差传播同 [2051 第 2 节](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#relation)。任意固定组长的情形只在最初用真实参数读取，后面不再将扰动输入这些私有公式。每个最终标号只需公共实数表的有界项和固定个局部量词，合格精度下违反 [1901 第一项](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main)。定理得证。$\square$

<a id="windows"></a>

## 4　可变长度的局部版本

在一个方向上按中心分段，段长 $w$ 只数该段成功项。固定 $\rho>0$ 和 $0<\delta<1/3$。令 $\theta=1/3$（任意固定组长）或 $\theta=1/2$（单参数组）。所有 $w\ge m^\rho$ 且地址数至多 $w^{\theta-\delta}$ 的段，合计只能读出 $m^{4-\sigma}$ 面旗，常数按需要调整。

否则取反例列，按 $w$ 作二进分档，某档包含 $m^{4+o(1)}$ 面成功旗。过子列该档 $w=m^{\lambda_0+o(1)}$，$\rho\le\lambda_0\le1$。段数至多 $m^{4-\lambda_0+o(1)}$，地址数至多 $m^{\lambda_0(\theta-\delta)+o(1)}$。取稍小于 $\lambda_0$ 的固定 $\lambda$ 并将 $\delta$ 减半，满足第 1 节，矛盾。由此也允许每条行各取一个完全不同的尺度。

---

<a id="english"></a>

# Local readings with a fresh table on every ordered piece

## 1. Charging for the total number of pieces

Use the early table, formulas and $D,H,B,L$ of [2051](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#main). Order on each line by abscissa and at each point by slope. Take any set $F$ of flags. In each required direction split the occurrences of $F$ at each center into consecutive nonempty pieces. Unselected flags can be skipped first.

Fix $0<\lambda\le1$. In each required direction allow at most $m^{4-\lambda}$ pieces in total. Each piece gets a fresh table. A reading may use the two center coordinates, up to $p$ entries of the common table of size at most $m^\sigma$, and one address of the piece. The formula and address can change each time. Allow either case below.

1. **One side, any fixed group size.** Each address holds up to $k$ arbitrary reals for fixed $k$. Each piece has at most $m^{\lambda(1/3-\delta)}$ addresses, for fixed $0<\delta<1/3$.
2. **One or both sides, one real per address.** Take $0\le a,b\le1$ with $\max(2b+a,2a+b)>1$. Allow $m^{\lambda(1-a)}$ addresses per piece at points and $m^{\lambda(1-b)}$ on lines. Omit the direction with $a=0$ or $b=0$.

**Theorem.** With these constants and the local quantifier bound fixed, there are $C,\sigma>0$ such that if every flag of $F$ is readable in each required direction to error $e^{-B}$ with $B=D^C(H+\log(2m))\le L$, then
$$
                               |F|\le m^{4-\sigma}.                  \tag{1}
$$

In particular one address of any fixed size per piece requires at least $m^{4-o(1)}$ pieces to read $m^{4-o(1)}$ flags across all lines. The claim concerns changes of pieces. Reusing an address in separated pieces is allowed.

## 2. One original piece per bottom copy

Take counterexamples with $C\to\infty,\ \sigma\downarrow0,\ |F|=m^{4+o(1)}$ and the budgets and admissible thresholds of [2051](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#relation). For single-real addresses first discard the flags failing (4) there for the relaxed budgets needed in [2051](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#private). This leaves $m^{4+o(1)}$ flags. Restriction cannot increase the piece counts. Within one address of one piece the center and one remaining parameter now reveal any other in boundedly many steps without using the private real.

Take $\lambda'<\lambda$ sufficiently close and set $T=m^{\lambda'}$. In case 1 arrange $m^{\lambda(1/3-\delta)}\le T^{1/3-\delta/2}$. In case 2 for each positive $c=a,b$ write
$$
                  m^{\lambda(1-c)}=T^{1-c'},\qquad
                     c'=1-(\lambda/\lambda')(1-c)>0 .
$$
Keep zero exponents at zero. We can preserve $\max(2a'+b',2b'+a')>1$.

Use the two-sided cuts of [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main). By [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) the secant intervals are within $O(m\tau)$ of $s$ and $-x$ respectively. Thus the orders agree up to reversal. Pad both sides to $M_0^3$ with $M_0=m^{1+o(1)}$. Use the scales $T,T^{5/4},\ldots$ below $M_0$, then the root $M_0$. There are boundedly many levels. Use equal parameters on both sides at each level, cutoff $10\log(2m)$, and refine by the names at this and all higher levels. Only $o(|F|)$ flags are lost. At scale $t$ each block has at most $t^{3+o(1)}$ vertices per side, with at most $m^{4+o(1)}/t$ vertex copies in total. At any vertex each copy occupies an interval in the retained order, by intersecting the intervals from the individual cuts.

We will remove bottom copies of degree above $T^{1+\epsilon}$ for fixed $0<\epsilon<(\lambda-\lambda')/(2\lambda')$. For a bottom block of $E$ edges there are at most $E/T^{1+\epsilon}$ such vertices per side. By the incidence bound the loss on both sides is at most
$$
              m^{o(1)}\left(E^{2/3}T^{4/3-2\epsilon/3}
                          +E/T^{1+\epsilon}+T^3\right).             \tag{2}
$$
To control the last term, before that removal peel simultaneously at all levels, discarding the edges incident to any copy of degree below $t^{1-\gamma_m}$. By the total copy bounds, taking $\gamma_m\downarrow0$ sufficiently slowly costs $o(|F|)$. Now every nonempty bottom block has $T^{4+o(1)}$ edges by minimum degree, block size and the incidence bound. Thus (2) costs a power-saving fraction in each block.

Next remove the edges of any remaining bottom copy meeting two or more original pieces. A boundary can be internal to at most one copy. Even for both directions the cost is at most
$$
                      2m^{4-\lambda}T^{1+\epsilon}=o(|F|).          \tag{3}
$$
Peel low degrees simultaneously once more using the same total bounds and possibly a slower $\gamma_m\to0$. Deletion preserves the single-piece condition. Take the chain of any surviving flag. The bottom block has $T^{3+o(1)}$ vertices per side and all degrees $T^{1+o(1)}$. Each required center in it uses a single original table.

## 3. From a piece back to the whole table

In case 2 group by the chosen addresses at each center. The root readings of [2051](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#relation) implement [2048](2048_recovering_one_group_of_a_known_point_on_a_known_line.md#main) or [2050](2050_a_joint_threshold_for_local_recovery_at_points_and_lines.md#main). At scale $T$ boundedly many actual seeds and rounds reach at least $T^{2.7}$ labels on one side of the bottom block.

In case 1 call the side being read points and the centers lines. Take $0<\beta<\delta/10$. Apply the whole-line cut of [1897](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#cut) inside the bottom block and peel as there. This gives
$$
     T^{2+\beta+o(1)}\text{ points},\quad T^{1+2\beta+o(1)}\text{ lines},
           \qquad\text{degrees }T^{\beta+o(1)},\ T^{1+o(1)}
$$
respectively. Assign each point to a neighboring line and its chosen address. Append the two true line coordinates to the group. The number of groups is at most
$$
         T^{1+2\beta+1/3-\delta/2+o(1)}
                 \le (T^{2+\beta})^{2/3} T^{-\delta/4}.
$$
By [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) with loss $\beta/3$, boundedly many groups and rounds suffice to reach $T^{2+2\beta/3}$ points. The chosen groups add only a bounded number of common reals. Back in the bottom block two ordinary updates exceed $T^{2.7}$. Indeed from $T^x$ points with $x-2$ bounded below by a positive constant, at most $T^{3+o(1)}$ outgoing edges fail to hit a vertex at least twice, so the incidence bound gives at least $T^{x/2+3/2-o(1)}$ opposite vertices.

Move up using two rounds per level as in [1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main). At parent scale $t$ at least $t^{2.16}$ vertices on one side are known since $2.7/(5/4)=2.16$. The same estimate twice gives more than $t^{2.7}$ on that side. At the root at least $m^{2.7-o(1)}$ are known.

There are boundedly many rounds. Insert enough admissible thresholds as in [2051](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#relation). In case 1 the private formulas are evaluated only initially at the true inputs. Each final reading uses boundedly many common entries and boundedly many local quantifiers. Its admissible precision contradicts part 1 of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main). $\square$

## 4. Variable lengths

Use one direction and count only successful entries in the length $w$ of a piece. Fix $\rho>0$ and $0<\delta<1/3$. Put $\theta=1/3$ for fixed-size addresses or $\theta=1/2$ for single reals. All pieces with $w\ge m^\rho$ and at most $w^{\theta-\delta}$ addresses together can account for only $m^{4-\sigma}$ flags, adjusting the constants as needed.

Otherwise a dyadic length class accounts for $m^{4+o(1)}$ flags along counterexamples. On a subsequence $w=m^{\lambda_0+o(1)}$ there, with $\rho\le\lambda_0\le1$. There are at most $m^{4-\lambda_0+o(1)}$ pieces, each with at most $m^{\lambda_0(\theta-\delta)+o(1)}$ addresses. Take $\lambda$ slightly below $\lambda_0$ and halve $\delta$ to apply Section 1. This allows entirely different scales on different lines.
