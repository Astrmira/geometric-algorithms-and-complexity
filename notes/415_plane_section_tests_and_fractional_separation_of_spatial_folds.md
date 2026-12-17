# 415　在真实换面处比较平面符号，分开直接和侧向的共同费用

2026-12-17 · [English proof](#english) · [单面探测](414_a_sharp_bound_on_changes_detected_by_tests_on_a_face.md#main) · [三维切割](268_cuttings_from_the_channels_met_by_input_edges.md#result) · [原面上的删序](412_support_of_actual_switches_after_degree_and_clique_pruning.md#main)

<a id="main"></a>

## 1　每条原边可以另选测试

固定三维一般位置及公共竖直方向。$n$ 张三角形，$m$ 个有公共点的三元组，$p=r/n$，$1\le r\le n$。对于原边 $e$，在竖直平面 $P_e$ 中取坐标 $(x,z)$，横轴沿其投影方向。每张别的真实面有仿射支撑 $z=a_j x+c_j$。定义
$$
         h_{ej}(q)=\operatorname{sgn}(Z-a_j U-c_j V),
                      \qquad q=(U,Z,V)\ne0 .
$$
$V=1$ 时比较真实高度的仿射延拓，$V=0$ 时比较斜率。测试只用于分类，切割仍用实际截段。

用 [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) 的全样本通道，记 $X_{e,jk}(R)$ 为被 $j,k$ 确定的真实换线次数，包含直接和侧向换线。置
$$
        w_{e,jk}=p\,\mathbb E X_{e,jk}(R),\qquad
        w_{jk}=\sum_e w_{e,jk}\quad(j<k).
$$
对每个 $e$ 各选一份向量的概率分布 $\mu_e$。令
$$
             d_{e,jk}=\Pr_{q\sim\mu_e}[h_{ej}(q)\ne h_{ek}(q)].
$$

**定理 1。** 对任意整数 $D\ge1$ 和实数 $\gamma>0$，
$$
 \boxed{\begin{aligned}
     \sum_{e,j<k}w_{e,jk}\min\{1,D d_{e,jk}\}
          &=O\left(r^2\mathcal A(\min\{D,r\})\right),\\
     \sum_{e,j<k}w_{e,jk}d_{e,jk}^{\gamma}&=O_\gamma(r^2).
 \end{aligned}}                                                        \tag{1}
$$
若每条原边只给定至多 $D$ 个测试，则只要至少有一个测试区分两张面就把该次换线的权重全数计入，仍满足第一行上界。在静态情形，把权重换成 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 里由 $e$ 引起的实际普通横穿次数，以 $r=n$ 代入也成立。

**证明。** 固定样本和原边。由 [408](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main)，所用交点在同一份开缝排列的同一张面上，指定的扇区在面上按相邻有向边出现，重数有界。两支撑在这里按同一侧定向，或者直接用 [414](414_a_sharp_bound_on_changes_detected_by_tests_on_a_face.md#main) 的统一正上方版本。样本段数 $s_e$ 至多两倍样本标签数。固定表的被检出换线数为 $O(s_e\mathcal A(\min\{D,s_e\}))$。允许在这里看过样本再给出有限测试表。用 414 式 (2) 对固定分布估计两笔分数费用。

若 $D\le r$，段数直接取期望。否则对每段保留条件下的总数用 $2+2\operatorname{Bin}(n-1,p)$ 支配，在 $2^j r$ 分段并用倍增性质，得期望为 $O(r\mathcal A(r))$。再乘 $3np=3r$ 即得 (1)。静态普通横穿由 [412 §3](412_support_of_actual_switches_after_degree_and_clique_pruning.md#cuts) 同一个角域论证可达。$\square$

<a id="price"></a>

## 2　只把测试未分开的标签对留下

令 $P$ 是任意一份共同的无序标签对名单。假设对每条原边可以取不超过 $D$ 的有限正测度 $\nu_e$，对所有 $w_{e,jk}>0$ 且 $\{j,k\}\notin P$ 均有
$$
                \nu_e\{q:h_{ej}(q)\ne h_{ek}(q)\}\ge1.                    \tag{2}
$$
此处限制的是测度的**总质量**。归一化应用 (1)，即得
$$
   \tau(S,r)=O\left(mp^3+r^2\mathcal A(\min\{D,r\})
                           +\sum_{\{j,k\}\in P} w_{jk}\right).            \tag{3}
$$
无约束的原边可取零测度。若 (2) 只对 [412](412_support_of_actual_switches_after_degree_and_clique_pruning.md#main) 中两端均通过的那部分换线成立，同一式子只须留下名单内这部分的权重，常数还依赖筛选参数。

**有限判据。** 在每个 $P_e$ 的 $(a,c)$ 参数平面，把应分开的对画为两点间的直段。一般测试对应一条横切直线 $aU+cV=Z$，还允许经过端点。所有测试的符号向量取值有限，可按齐次 $q$ 空间中各平面 $Z-a_jU-c_jV=0$ 的分面枚举，含低维面。常值测试可略去。把这些向量分别赋非负质量，最小化 (2) 中所需的总质量。线性规划对偶是给这些对非负权，使每个测试所能分开的对的权重和至多一，最大化总权重。只穿过开段并非唯一的分开方式，测试线恰过一个端点也会区分。

**零冲突的切口。** 在 $m=0$ 且使用静态普通横穿的情形，于两份图册切开所有名单外折棱，代价 $C_D=O(n^2\mathcal A(\min\{D,n\}))$，可代回 [391](391_cutting_selected_folds_and_charging_each_component_separately.md#main)。若有常数质量的测试，只需平方代价。这里没有假定一般输入总能用小质量的测试分开大部分标签对。

<a id="english"></a>

## English proof

Fix a generic vertical direction for $n$ triangles with $m$ intersecting triples and put $p=r/n$. In the vertical plane of each original edge $e$ write the other supports as $z=a_j x+c_j$. At a nonzero homogeneous vector $q=(U,Z,V)$ record $h_{ej}(q)=\operatorname{sgn}(Z-a_j U-c_j V)$. Affine extension is used only in testing. Define $w_{e,jk}$ to be $p$ times the expected number of switches defined by $j,k$ among the full sampled channels of [268](268_cuttings_from_the_channels_met_by_input_edges.md#result), including lateral switches. Let $w_{jk}=\sum_e w_{e,jk}$. With an arbitrary test distribution in each section, let $d_{e,jk}$ be the probability of different signs.

For $D\ge1$ an integer and $\gamma>0$ we have
$$
     \sum_{e,j<k}w_{e,jk}\min\{1,Dd_{e,jk}\}
              =O(r^2\mathcal A(\min\{D,r\})),\qquad
     \sum_{e,j<k}w_{e,jk}d_{e,jk}^\gamma=O_\gamma(r^2).
$$
The first bound also counts full weights detected by at least one of at most $D$ fixed tests per edge. At $r=n$ these conclusions hold for the actual ordinary crossings of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result).

Indeed, in each realized section the selected sectors are adjacent uses on one slit face by [408](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main). Apply [414](414_a_sharp_bound_on_changes_detected_by_tests_on_a_face.md#main) with bounded multiplicity and signs normalized to the upper side. The finite tests can even be chosen after sampling for the realized count. The number of pieces $s_e$ is at most twice the sample size. For $D\le r$ use its first moment. Otherwise, given the retention of one piece, bound the total by $2+2\operatorname{Bin}(n-1,p)$ and use dyadic thresholds $2^j r$ with bounded increases of $\mathcal A$. The expected cost per section is $O(r\mathcal A(\min\{D,r\}))$. Multiply by $3np=3r$. For the static version, accessibility follows from [412, §3](412_support_of_actual_switches_after_degree_and_clique_pruning.md#cuts).

Now let $P$ be a common list of unordered pairs. Suppose that in each plane there is a nonnegative measure of total mass at most $D$ giving mass at least one to tests separating each positive-weight pair outside the list. Normalize and apply the first estimate, ignoring sections with no constraints. Then
$$
       \tau(S,r)=O\left(mp^3+r^2\mathcal A(\min\{D,r\})
                                    +\sum_{\{j,k\}\in P}w_{jk}\right).
$$
It suffices to impose the requirement only on the core switches of [412](412_support_of_actual_switches_after_degree_and_clique_pruning.md#main), and then to keep only their weights on the list, with constants depending on the core parameters.

This is a finite test. A nonconstant query corresponds to a line $aU+cV=Z$ on the point set of support parameters $(a,c)$. It separates two points if it strictly separates them or passes through just one. Enumerate sign vectors on all faces of the central plane arrangement in $q$-space, including lower-dimensional faces. Minimize total nonnegative mass on these vectors subject to the pair constraints. The dual maximizes nonnegative weights on pairs under the restriction that each test separates weight at most one.

For static crossings with $m=0$, cutting all unlisted folds on both endpoint surfaces costs $O(n^2\mathcal A(\min\{D,n\}))$ in [391](391_cutting_selected_folds_and_charging_each_component_separately.md#main). Existence of small test mass is an extra hypothesis.
