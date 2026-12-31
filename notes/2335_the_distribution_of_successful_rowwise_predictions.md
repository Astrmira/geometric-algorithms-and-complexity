# 2335　逐行有理位置的命中数分布与 $7/2$ 次幂总量

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2332](2332_rowwise_positions_in_a_common_growing_number_field.md) · [2333](2333_partial_covers_of_one_side_of_the_early_graph.md) · [2334](2334_partial_activation_with_a_position_degree_guarantee.md) · [有限核验](../experiments/handbook_20261223/number_field_ratios_partial_covers_and_rowwise_moments.py)

<a id="main"></a>

<a id="s1"></a>

## 1　每行有多少位置可以读出

采用 [2331 第 1 节](2331_the_square_threshold_for_rowwise_rational_positions.md#s1) 的一般临界早图、位置与行的两种选法。取 $H=m^{o(1)}$、$B\ge m^{1-o(1)}$。每条行任选原点和单位，每面旗各选有理数，按该文式 (2) 数成功旗。允许用 [2332](2332_rowwise_positions_in_a_common_growing_number_field.md#s1) 同一数域内的读数，也可使用 [2331 第 2 节](2331_the_square_threshold_for_rowwise_rational_positions.md#s2) 的齐次版本。每个位置的齐次权在其成功旗上保持相同。

**定理。** 设有 $m^{j+o(1)}$ 条行各有至少 $m^{b-o(1)}$ 面成功旗，$0\le b\le1$。不要求成功位置相邻，也不要求它们在别的行上成功。则
$$
                 j\le\min\big(3,\max(3-b,5-4b)\big).              \tag{1}
$$
记各行命中数为 $l_i$，于是
$$
                \sum_i l_i\le m^{7/2+o(1)},\qquad
                \sum_i l_i^2\le m^{4+o(1)}.                        \tag{2}
$$
确实，在 $[0,1/2]$、$[1/2,2/3]$、$[2/3,1]$ 三段上，(1) 分别为 $3,5-4b,3-b$。取 $j+b,j+2b$ 的最大值并按二进档求和。两个方向可各给一套数据，逐旗选择任一端，总旗数上界不变。若给每行至多 $m^\beta$ 套不同原点和单位，按套号取并直接有 $m^{7/2+\beta+o(1)}$ 面旗。全局坐标已有单一预报时 [2331](2331_the_square_threshold_for_rowwise_rational_positions.md#s1) 的 $m^{3+o(1)}$ 更好。

<a id="s2"></a>

## 2　只求一次超过覆盖门槛的读取

若违反 (1)，则同时有
$$
               j+b>3,\qquad j+4b>5,\qquad b>1/2 .
$$
每行取足 $m^{b+o(1)}$ 面成功旗。按位置度分档取承载总数主幂的一档，两侧在子表内的平均度都达到相应上限的主幂。剥去低度，得到位置数、行数主幂 $a,j$，逐个位置的度和行长主幂 $u,b$，有 $a+u=j+b$，$u>0$，$a\le3$。以下两种情况的余量都只依赖这些指数。在原子图中再任取至少半数位置时，旗数仍有原主幂，再剥去低度即可保持所有这些指数。

先设 $a>7/3$。取充分小的固定 $\nu>0$，令 $\kappa=1-\nu$。由 [2334](2334_partial_activation_with_a_position_degree_guarantee.md#s1)，$m^{1-\nu+o(1)}$ 条种子行在 $o(\ln m)$ 轮内可激活一张行长主幂仍为 $b$ 的子图，其中位置度主幂至少为
$$
                 d=\min(u,u+b-(j-1+\nu)/2)>0 .
$$
第二个数等于 $(j+4b+1-\nu)/2-a>0$。并且可取固定 $\delta>0$ 使
$$
                         d+2b>2-a/3+2\delta .                       \tag{3}
$$
为此用 $d\ge u+b-1-\nu/2$，差值至少为
$j+4b-3-2a/3-\nu/2\ge j+4b-5-\nu/2>0$。

若 $a\le7/3$，可直接用 [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1)。确实
$$
                2u+2b-j=j+4b-2a>5-14/3>0 .
$$
故只用固定多条种子行便可把激活行数取到所选子图的行数主幂，准确地可让目标亏损充分慢地趋零、使总轮数为 $o(\ln m)$，种子数 $m^{o(1)}$。激活行保有行长主幂 $b$，取其全部邻位置后按初始平均度剥去低度，位置度主幂仍为 $u$。此时取 $d=u$，有
$$
                   d+2b=j+3b-a>13/3-7/3=2 .
$$
其中 $j+3b$ 是 $j+b$ 和 $j+4b$ 分别取权 $1/3,2/3$ 的平均。

<a id="s3"></a>

## 3　每次从余下位置中取一大组

在第 2 节激活的子图上用 [2331 第 3 至 4 节](2331_the_square_threshold_for_rowwise_rational_positions.md#s3) 的线性读法和主元修正。数域情形用 [2332 第 3 节](2332_rowwise_positions_in_a_common_growing_number_field.md#s3)。此处用到的高度上限为 $m^{1-\nu+o(1)}$，相对于 $T=\min(B,L)\ge m^{1-o(1)}$ 有固定余量。修正后每个位置的三行系数拼成一个向量，同一行上张成至多二维。用 [2326 第 4 节](2326_propagating_bounded_spans_along_incidence_walks.md#s4)，这次取其**位置数**结论。若 $a\le7/3$，由于 $d+2b>2$，已经得到超过平方主幂的同一组位置可按 [2331 第 5 节](2331_the_square_threshold_for_rowwise_rational_positions.md#s5) 的读法读出，违反 [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s1)。余下设 $a>7/3$。由 (3) 得到至少
$$
                              m^{\,2-a/3+\delta}                   \tag{4}
$$
个不同位置，共同落在固定维的系数空间中。选基后，按 [2331 第 5 节](2331_the_square_threshold_for_rowwise_rational_positions.md#s5) 直接读出这些位置的两项真坐标到误差 $e^{-T/8}$。这里不需要再由两个位置求行。所用实参数数目为常数，次数为 $m^{o(1)}$，对数一范数为 $m^{1-\nu+o(1)}$。

把这个结论用于覆盖时须统一预算。取 $D$ 为 [2332](2332_rowwise_positions_in_a_common_growing_number_field.md#s1) 的次数上界，有理情形取二。容许每组的对数一范数至多 $m^{1-\nu/2}$，误差至多 $\exp(-m^{1-\nu/4})$。具体选 $D_1\ge (2D)^{100}$ 及 $r_1\to\infty$ 充分慢，使 $r_1\ln D_1=o(\ln m)$，表长预算用 $r_1$。上面读数只把数域系数降到 $D$ 以下后再取两仿射式之商，可用 $D_1$。以上预算满足 [2333 式 (2)](2333_partial_covers_of_one_side_of_the_early_graph.md#s1)。对充分大的 $m$，每个剩余半数集合中必有符合此预算的一组达到 (4)。否则沿反例子列作刚才的提取，实际表长有固定界，终将低于 $r_1$，矛盾。

每次拿走这样一组，直至已覆盖至少原位置数的一半。共用至多
$$
                  m^{a-(2-a/3+\delta)+o(1)}
                           =m^{(4a-6)/3-\delta+o(1)}
$$
组。它们覆盖的原图同侧标号数仍有主幂 $a$。这违反 [2333](2333_partial_covers_of_one_side_of_the_early_graph.md#s1) 的子集覆盖引理，故 (1) 成立。
