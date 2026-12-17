# 194　只有接触输入边界的腔室才需要重排墙面

2026-12-16 · [好腔室](177_partial_cuttings_from_chamber_derivatives.md) · [停止域的递推](186_covering_almost_all_true_vertices_by_stopping_chambers.md) · [交叉块的填充](193_filling_rectangular_patches_and_exact_cuttings.md)

精确端可以利用停止域递推的一项额外信息。它估计的是还未处理的开集**闭包**中所有真交点的权重。一个点即使已被某个闭单形覆盖，若还从另一侧接触未处理部分，仍包括在这个估计中。这样可以只对接触原边界的部分部署交叉块，其余腔室直接取锥。

<a id="boundary"></a>

## 1　各固定维数的边界腔室

取一般位置。$\mathbb R^d$ 中 $n$ 张闭 $(d-1)$ 维单形，$m$ 个真 $d$ 重交点。称全体输入的一个开腔室为边界腔室，若无界，或其闭包触及任一原单形的相对边界。记 $m_\partial$ 为至少在一个边界腔室闭包中的真交点数，按几何位置计一次。若 $m>0$，令 $a=m/n^{d-1}$。

**定理 1。** 固定 $d\ge2$。存在 $0<\eta_d<1$，使
$$
 m_\partial\le C_d m\min\{1,a^{-\eta_d}\}.                   \tag{1}
$$

**证明。** $a<4$ 时放大常数。否则在[186 §4–5](186_covering_almost_all_true_vertices_by_stopping_chambers.md)中取 $K=1$。每轮拿走的好腔室 $C$ 有界，且 $|B(C)|\le1/4$。名单用全部标签定义，所以它是空集，$\overline C$ 不碰任何原单形的相对边界。

全体输入下的每个开腔室 $D$ 在每轮都落在唯一的样本开腔室内，因为删去部分障碍不使连通集断开。若它有一轮落进被拿走的 $C$，则 $\overline D\subseteq\overline C$，故它有界且避开全部相对边界。因此每个边界腔室完整地留在最后的 $U_J$ 中。对每一种随机选择都有
$$
 m_\partial
 \le \#\{\text{真交点在 }\overline{U_J}\}
 \le C_d Z_J .
$$
第二个不等式因为在最后的势函数中每点的权至少为 $\min(1,(2\theta)^d)$。由 186 式 (8)，$\mathbb E Z_J\le C_d m\lambda^J$，而 $J>\log_B(\sqrt a/2)$。取 $\eta_d=\min(1/2,-\log\lambda/(2\log B))$，即得 (1)。若 $m=0$，直接取 $m_\partial=0$。证毕。

这一步不能只用 186 定理 1 中没有被任何闭单形覆盖的交点数。腔室两侧是否仍有未处理部分要由 (8) 分别保证。

<a id="exact"></a>

**后续。** [338](338_stopping_chambers_by_actual_lower_multiplicities.md#main) 将 (1) 的低重相交预算换为全部实际相交的 $1$ 至 $d-1$ 元组数之和。三维只需输入数加相交对数。

## 2　三维一般精确端

**定理 2。** 有绝对常数 $\xi<1$，对任意三维三角形输入，精确四面体分割的大小至多
$$
 \boxed{\displaystyle O\big(n^2(1+\alpha(n+2))^\xi+m\big).}   \tag{2}
$$
可取 $\xi=1/(1+\eta_3)$。$m=O(n^2)$ 的情形改用[193 定理 1](193_filling_rectangular_patches_and_exact_cuttings.md)，指数可取 $1/2$。

**证明。** 先按一般位置工作。没有列为边界腔室的各格，其闭包由完整的实际单形面局部围成，故为简单凸多胞体，见[177 §2](177_partial_cuttings_from_chamber_derivatives.md)。每个顶点都是真三重交，重数至多八。把这些格分别取锥只需 $O(m)$ 个四面体。

余下的部分使用[190](190_extrema_and_the_projected_size_of_sliced_cells.md)–[193](193_filling_rectangular_patches_and_exact_cuttings.md)的精确构造。也可先对整个输入作逐边切片，再只保留来自边界腔室的凸格。每个开凸格在唯一的真腔室内，每个使用三真面的顶点都在该腔室的闭包内。外框及涉及至多两个输入标签的顶点仍为 $O(n^2)$，夹在中间的墙、两竖直墙接触的界都可直接沿用。所有同侧换面点的总数仍至多 $X=O(n^2\mathcal A(n))$，其中 $\mathcal A(n)=1+\alpha(n+2)$。

必须核对保留的格在配对时是否缺少另一面。每个穿过竖直墙内部的开放小邻域，避开真面时始终在同一个真腔室内。特别地，在共用上界的两格之间，紧邻该界下方的正长开间隙没有真面，故两格同去同留。下界完全类似。于是配对、分块以及上下两次填充仍在选定的部分内完成。按 193 式 (2)，这里至多用
$$
 O\left(n^2+m_\partial+n\sqrt{(n^2+m_\partial)\mathcal A(n)}\right)
$$
个四面体。真三重交只按 $m_\partial$ 计数。不同腔室的结果允许在公共面上不匹配。

$a\le1$ 时上式至多 $O(n^2\sqrt{\mathcal A(n)})$。$a>1$ 时，用 (1) 并加回其余腔室，除以 $n^2$ 后至多
$$
 C\left(1+a+\mathcal A(n)^{1/2}a^{(1-\eta_3)/2}\right).
$$
末项是 $\mathcal A(n)^{1/(1+\eta_3)}$ 和 $a$ 的加权几何平均，权重分别为 $(1+\eta_3)/2$ 和 $(1-\eta_3)/2$。用加权算术平均即得 (2)。最后按[151 §3](151_handbook47_cuttings_and_exact_subdivisions.md)取极限。退化时只对精确分割本身和原始三元组数下结论，不把 (1) 中的几何位置与重复标签混用。证毕。

## 3　与原题的距离

这是手册第 7 问三维的**精确端**，包括通过复制标签强制内部完全避开输入的版本。若 $n/r$ 至多为预先固定的常数，(2) 也给出相应的参数上界。若 $n/r$ 无界，先抽样再套 (2) 只控制样本分割大小。分块时一张四面体可以横跨很多原来的墙。它在样本减半时是否稳定，或其重冲突费用可否用另一种方法收住，均需独立论证。

[185 的尺度和](185_sharp_average_cuttings_and_intermediate_degrees.md)适用于所有 $r$，但允许个别例外。两个结论没有排除某个指定的 $r$ 或精确端仍需要非常慢的发散因子。

**后续。** [先封边再放面](198_preparing_the_grid_before_inserting_the_last_triangles.md)，用[成对跨越](195_pairs_across_an_accessible_planar_gap.md)、[竖列的尾部](199_weighted_columns_and_boundary_chords.md)及[插入计数](200_size_after_reinserting_the_last_triangles.md)控制实际大小。[候选表](201_survival_of_a_shortened_roof_under_thinning.md)把删样估计接到[每个指定尺度上严格小于一次的反 Ackermann 幂](202_sublinear_power_of_inverse_ackermann_at_every_scale.md)。这个因子仍非绝对常数。
