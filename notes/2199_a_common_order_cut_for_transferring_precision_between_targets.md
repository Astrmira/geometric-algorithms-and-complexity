# 2199　按任意次序把同一批中心的读数从前半送到后半

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1893](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md) · [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) · [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md) · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [有限核验](../experiments/handbook_20261223/an_order_cut_and_two_records_with_the_same_terminal_line.py)

<a id="main"></a>

<a id="s1"></a>

## 1　用一个共同切口

取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的早图，任取 $m^{4-o(1)}$ 面旗。任意指定哪侧为中心，另一侧称目标。给全部目标一个全序，允许先按任意实数排再破平局。

**切口引理。** 能在全序中切一次，使 $m^{3-o(1)}$ 个中心各在切口的两侧都有 $m^{1-o(1)}$ 个所选邻居。这里没有要求切口平分目标数。

**证明。** 每个中心的邻居对从小到大排列，总数为 $m^{5+o(1)}$，由 Cauchy 和最大度即可。把全序按中点递归二分，直至单点。对每对邻居只计将它们首次分开的那一次。层数为 $O(\log m)$，故有一层计入 $m^{5-o(1)}$ 对。

给中心 $c$ 和本层父区间 $I$ 记左右人数为 $l_{cI},r_{cI}$。有
$$
            \sum_{c,I} l_{cI}r_{cI}=m^{5+o(1)} .
$$
保留两数都至少 $m^{1-o(1)}$ 的项，例如可把门槛取成该层邻居对总数除以四倍旗数，就能保住一半以上。因为一边人数小于 $b$ 的项共至多 $b\sum(l_{cI}+r_{cI})\le b m^{4+o(1)}$。保留对 $(c,I)$ 至少 $m^{3-o(1)}$ 个，每个 $c$ 至多参加 $m^{o(1)}$ 次。

记本层区间大小为 $n_I$，分给它的保留中心数为 $u_I$。于是 $\sum n_I,\sum u_I\le m^{3+o(1)}$。令 $U=\max u_I$，按遗传关联界 [1893 式 (1)](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main)，
$$
 \begin{aligned}
      m^{4-o(1)}
      &\le m^{o(1)}\sum_I\big((u_In_I)^{2/3}+u_I+n_I\big)\\
      &\le m^{o(1)} (U\textstyle\sum_I u_I)^{1/3}
                      (\textstyle\sum_I n_I)^{2/3}+m^{3+o(1)} .
 \end{aligned}
$$
故 $U\ge m^{3-o(1)}$。取达到它的区间的中分点。这个步骤排除了每个中心只能用自己的局部切口的情形。

<a id="s2"></a>

## 2　把精度也送过切口

仍在所选旗上，给每个中心至多 $m^{1/3-\kappa}$ 组私有实数，固定 $0<\kappa<1/3$。每组遵守 [2194 式 (1)](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1)，可附上中心坐标。切口按第 1 节选择。假设只在切口前的旗上能用各自中心的一组和短式读出目标第一坐标，误差 $\eta=m^{-\omega(1)}$。这里固定切口以后才给各组的内容和读法也可以。

**传递引理。** 至多固定个组连同各自中心的坐标，足以将切口后 $m^{3-o(1)}$ 个不同目标的两个坐标都读到
$$
                              m^{O(1)}(\eta+\tau).                  \tag{1}
$$
每份读数都只用合并后的这一张表，仍是短式。证明本身不要求 $\eta$ 小到能分辨后段。

**证明。** 保留第 1 节选出的中心，只取切口前的所选旗。先对所得图用 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 取通用子图，六步条件由 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) 保证。保留中心在原所选图中仍各有 $m^{1-o(1)}$ 个切口后的邻居。

在通用子图中用 [2194 第三节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s3) 的逐中心选组步骤。回顾其计数，令 $\beta=\kappa/8$，以整行切分得 $P=m^{2+\beta}$ 量级的目标和 $m^{1+2\beta+o(1)}$ 个中心。给每个块内目标任选一个可用的中心和组，该组给出第一坐标，另一坐标由中心的真实位置补出。组数至多
$$
              m^{1+2\beta+1/3-\kappa+o(1)}
                         \le P^{2/3}m^{-\kappa/2}.
$$
由 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md)，固定个组用固定轮连线求交得到至少 $m^{2+2\beta/3}$ 个目标。接着在通用子图内作三轮，得 $m^{3-o(1)}$ 个中心。

每个这样的中心有 $m^{1-o(1)}$ 面旗通往切口后。合计 $m^{4-o(1)}$ 面，删去其中目标只出现一次的至多 $m^{3+o(1)}$ 面。由最大度，有 $m^{3-o(1)}$ 个不同的后部目标能由两个已知中心给出。全部步骤用原坐标，分母真值模至少 $1/m$，固定轮数给出 (1)。

**次序的用途。** 若先按容许误差非降排目标，切口前的每个输入只需达到切口处的精度。末尾得到的目标都可容忍这个误差再乘传递中的多项式。无需把误差按数值大小分档。
