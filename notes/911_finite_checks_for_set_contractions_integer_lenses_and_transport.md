# 911　标记集合的收缩、层流取整与重配流的有理核验

2026-12-19 · [English checks](#english) · [集合](902_a_two_per_point_bound_for_external_witnesses.md#main) · [取整](906_integer_rounding_for_laminar_lenses_by_the_two_sides_of_an_edge.md#main) · [流量](907_rerouting_the_exact_wall_load_through_paired_intervals.md#main) · [换路](908_two_ends_of_an_intersection_and_a_gap_for_laminar_lens_packings.md#main) · [共用竖条图](910_checking_two_path_deletions_against_exhaustive_search.md#check) · [程序](../experiments/verify_lens_rounding_and_transport.py)

<a id="check"></a>

## 1　检查对象

```text
python -B -X utf8 experiments/verify_lens_rounding_and_transport.py
```

对一至四元底集上的所有非空真子集配以各个外部指定点。由递归列出所有两两相容的子族，包括空族。对每只最小基数集合和其中每个点执行 902 的收缩，核对删除数、非空性、互异性、指定点与相容性。各底集的最大值均为 $2(n-1)$。

用 910 的竖条图生成器另取一批表。

* 对 908 的单端条件，先按竖条中有无开部交集计投影，再逐个分界取截段，检查开部是否真的连通。对不合条件的相交盘对，枚举另两只盘，要求没有增加任何边的重数，先降低总间隙数，或在相等时提高平方和。这里每个基本间隙用单位权，沿用 908 的按竖线排序证明。六点例另试分母 $1,2,6$ 的所有候选份数。
* 对另选的有理数层流装填及 904 的对偶表，试过 906 的全部公共偏移分界。收益对每盘另给正整数。核查逐边最多多出一份、存在收益不减的偏移，并在每个偏移下用兄弟共边图的六色选择核对原容量与收益。
* 对 904 的有理装填逐盘换成临时弧。按净额分路后，每条路等分为二，一份对所有临时弧都选上路，另一份都选下路。逐边、逐侧核对还原量，验路径连续、无重复且两端净额符号正确。
* 取非负整数边价，正净额总和不超过 13 时逐单位匹配端点。先按拓扑序对每一对点截在二计路，按连续两路的最大个数计算收益。用动态规划求可达端点表的最优值，再从使用弧加反向弧构造整数势。逐弧查势不等式和费用等号，有了可行势也就同时排除了更高的分数解。

| 核对项 | 数量 |
|---|---:|
| 标记集合族 | 4,074 |
| 收缩 | 9,490 |
| 单端相交 | 171 |
| 找到两只替代盘的相交 | 1,960 |
| 公共偏移分界 | 4,210 |
| 取整后共边超出原上整一份 | 677 |
| 逐边还原的实例 | 1,146 |
| 展开路径 | 10,610 |
| 端点配对值等于所构造势的费用 | 1,063 |
| 其中收益为正 | 835 |

上述图检验不假设所有图都能由三维抽样中的列产生，也不检验一般输入的期望界。

<a id="english"></a>

## English checks

Run the command in §1. Enumerate all compatible pointed families on one to four elements, including empty families. Contract each point of each minimum-cardinality member and test every condition of 902. The maximum is $2(n-1)$ throughout.

Use a separate batch of the slab graphs of 910. For 908 check intersection components including their sections on slab boundaries. For crossings outside the one-end case search all replacement pairs for a lexicographic improvement without increasing any edge multiplicity. Give each elementary gap unit mass. Also enumerate weights of denominators $1,2,6$ for the six-point example.

Check every common shift breakpoint of 906 on additional rational laminar packings and on the dual outputs of 904. Test the individual bounds, the best reward and the six-color reduction to exact integer capacities. For 907 collapse the chosen arms into temporary arcs and decompose by net balances. Two equal copies of each path, consistently choosing upper and lower arms respectively, suffice. Test all restored edge and marked-arm weights. With integer capacities and positive divergence at most 13 in total, solve the endpoint assignment by dynamic programming, then build integral potentials with the used arcs reversed at opposite rewards. Check every constraint and equality of objectives.

The table includes 9,490 contractions, 4,210 shift breakpoints, 1,146 edge-load reconstructions and 1,063 equalities between endpoint reward and potential cost. These finite checks make no realizability or expectation claim for three-dimensional sampling.
