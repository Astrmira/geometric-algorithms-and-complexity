# 2224　三步路两端各存八项时，预测至多成功四分之一

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md) · [2176](2176_eight_reals_at_each_end_miss_a_third_of_stationary_three_step_walks.md) · [2220](2220_forking_the_last_line_in_three_step_predictions.md) · [2221](2221_two_sharp_boundary_dimensions_for_ordered_subspace_families.md) · [2222](2222_a_quarter_bound_from_two_directed_triangle_tests.md) · [2223](2223_stability_of_the_quarter_bound_for_two_conditional_tests.md) · [有限核验](../experiments/handbook_20261223/terminal_forks_two_triangles_and_weighted_quarter_bound.py)

<a id="main"></a>

<a id="s1"></a>

## 1　原早图上的同时检验

假设平面弱网的上极限主幂达到 $3/2$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图和 [2176](2176_eight_reals_at_each_end_miss_a_third_of_stationary_three_step_walks.md#s1) 的三步预测规则。起点 $p$ 和末行 $j$ 除自身两坐标外各自存 $a,b$ 个任意实数，$a,b$ 固定。在
$$
                              p,i,q,j
$$
上可逐路改选短式及公共参数组，预测 $s_i$ 至合格误差。也允许读 $x_q$ 或使用代参后非零的一元式归一化小值检验。保持同一套逐标号存储。精度及预算含义见 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1)。

设 $d_1=d_*(\lfloor a/2\rfloor,\lfloor b/4\rfloor)$，
$d_2=d_*(\lfloor b/2\rfloor,\lfloor a/4\rfloor)$，函数见 [2221](2221_two_sharp_boundary_dimensions_for_ordered_subspace_families.md#s1)。按平稳分布抽三步路，即从均匀一面旗开始，每步均匀选邻居。记成功概率为 $P$。

**定理。** 有固定 $\sigma>0$，使
$$
 \begin{aligned}
   P&\le 1-1/\min(d_1,d_2)+O(m^{-\sigma}),\\
   P&\le 1/4+O(m^{-\sigma})\qquad (d_1,d_2\le2).                    \tag{1}
 \end{aligned}
$$

例如，记 $a_*=\min(a,b), b_*=\max(a,b)$。

| 存储项数 | 成功概率上界 |
| --- | ---: |
| $a_*\le7$ | $O(m^{-\sigma})$ |
| $8\le a_*\le11,\ b_*\le11$ 或 $8\le a_*\le9,\ 12\le b_*\le15$ | $1/4+O(m^{-\sigma})$ |
| $10\le a_*\le11,\ 12\le b_*\le15$ | $1/2+O(m^{-\sigma})$ |
| $8\le a_*\le11,\ b_*\ge16$ | $1-1/(1+\lfloor b_*/8\rfloor)+O(m^{-\sigma})$ |

后两行只需从存储多的一端出发，令到达空间维数至多二。第三行的反向有 $u=5,\ v=3$，不能由 [2221](2221_two_sharp_boundary_dimensions_for_ordered_subspace_families.md#s1) 直接得到两个方向的三角形检验。

<a id="s2"></a>

## 2　从许多角的检验到概率

在中心行 $i$ 上依次独立抽 $t$ 个角 $(p_h,j_h)$，要求每个 $h<k$ 都能预测 $p_h,i,p_k,j_k$。若 $t=d_1+1$，这些预测同时成功的概率至多 $m^{-\eta}$，$\eta>0$ 固定。否则每条具体记录质量至多 $m^{-3-2t+o(1)}$，会在子列上有满幂记录。固定有限多箭头所用公共组只损失次幂因子。[2220](2220_forking_the_last_line_in_three_step_predictions.md)、[2221](2221_two_sharp_boundary_dimensions_for_ordered_subspace_families.md) 给出矛盾。若检验目标是 $x_q$，两个方向上的转换均可用割线公式，分母有 $1/m$ 间距。立即回退只有固定幂比例，先删去即可。

于是 [2176 第二节](2176_eight_reals_at_each_end_miss_a_third_of_stationary_three_step_walks.md#s2) 的独立抽角和有序连边证明原样适用。抽 $K=\lceil m^\kappa\rceil$ 个角，$\kappa>0$ 充分小，以固定幂节省的例外概率，所得无向图没有 $t$ 团。这里按下标小的起点到下标大的末行检验，成功即连边。由团数界，边比例至多 $1-1/d_1+O(1/K)$。取期望，反向也作一次，就得第一式。

若两个方向都满足 $d\le2$，在同一成功指示函数上，正反两种有序三角形的概率都有固定幂节省。这里可以保留原成功子集，反向检验只需覆盖这个子集。把中心边 $(i,q)$ 均匀抽取后，$p,j$ 分别为两头条件独立的均匀邻居。用 [2222 式 (1)](2222_a_quarter_bound_from_two_directed_triangle_tests.md#s1) 就得 (1) 的第二式。

<a id="s3"></a>

## 3　接近四分之一时

在满足两向三角形限制的范围内，若 $P\ge1/4-o(1)$，则每个中心行可把邻点分成两类，每个中心点可把邻行分成两类。按平稳抽样，两侧分割偏离一半的绝对值均值均为 $o(1)$，而且除 $o(1)$ 的概率外，成功恰等价于 $p,q$ 在 $i$ 上异类、$i,j$ 在 $q$ 上异类。若下偏差也有固定幂节省，三个例外量都有固定幂节省。这是 [2223](2223_stability_of_the_quarter_bound_for_two_conditional_tests.md) 对原成功事件的应用。没有证明几何表可以达到四分之一。

路的概率为 $1/(|E|\deg i\deg q)$，图不正则时各条路径的权重可以不同。任意固定存储维数下，失败路都有 $m^{6-o(1)}$ 条。这里的预测障碍还没有排除上极限主幂 $3/2$。
