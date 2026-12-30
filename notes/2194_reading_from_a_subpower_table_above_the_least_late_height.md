# 2194　读到后段最窄高度就够了，误差还可以再放大

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md) · [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) · [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md) · [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md) · [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md) · [2190](2190_sharp_layered_matchings_for_affine_and_projective_changes.md) · [有限核验](../experiments/handbook_20261223/sampling_paths_and_bracketing_crossings_on_contact_sheets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　对所有坐标一起数档

假设平面一般凸集弱网的上极限主幂为 $3/2$。取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图，记原点 $(x,y)$、母行割线 $(s,b)$。按 [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md)、[1895](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md) 取
$$
    \tau=\max_{\rm 早} H_i,\qquad h=\min_{\rm 后} H_i,\qquad
           \tau/h,\ \max_{\rm 后}H_i\le \exp(-m^{1-o(1)}) .
$$
固定 $0\le\rho,\theta<1$。公共表含 $b_0$ 个任意实数，每次都可用全表。短式同 [2184 第一节](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s1)，总次数 $D\ge 2$、对数系数和上界 $H\ge 1$ 满足
$$
  D=m^{o(1)},\quad H\le m^{\rho+o(1)},\quad
           \binom{b_0+\lceil D^c\rceil}{b_0}=m^{o(1)}
                           \quad\text{对每个固定 } c>0 .            \tag{1}
$$
局部实量词数有固定上界。若次数有固定上界，表长可以是任意 $m^{o(1)}$。给不同表时，(1) 对每份分别成立，预算一致。

**数档。** 固定一份表。从它能读出的非零实数的绝对值只占 $m^{\rho+o(1)}$ 个二进档。先如 [2184 第二节](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s2) 消元，所有输出方程的系数都是同一列 $q=m^{o(1)}$ 个单项式值的整数线性形式，每个整数模至多 $\exp(B)$，$B=m^{\rho+o(1)}$。

对非零系数模的对数，只须至多 $q$ 个长 $O(q(B+\ln(2q)))$ 的区间。将系数模从小到大扫描，保留比上次所留值大 $\exp(4q(B+\ln(2q)))$ 倍以上的项。如保留行第一次相关，由可逆子式将新行写成此前各行的组合，系数模至多 $q!\exp(qB)$，不可能达到所需倍率。此处在长区间上用秩，见 [2190 第二节](2190_sharp_layered_matchings_for_affine_and_projective_changes.md#s2)。

在输出方程中，模最大项和次大项之比至多为次数。故输出模的对数落在上述区间两两作差、加上长 $O(1+\ln D)$ 的区间、再除以非零次数差所得的并中。这只是 $m^{o(1)}$ 个长 $m^{\rho+o(1)}$ 的区间。先取区间差再数档，就只付一次 $m^\rho$。

<a id="s2"></a>

## 2　多丢一些最初的后段三元组

**命题。** 任意固定 $\alpha>0$，在任一侧能把两个仿射坐标都从这份表读到误差
$$
                                  h\exp(m^\theta)                    \tag{2}
$$
的标号少于 $m^{2+\alpha}$ 个。允许把任意固定个这样的表和任意固定个真值合并使用。

事实上，若有这么多标号，用 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 的三轮传播，再按需多作一轮，可以读到 $m^{3+o(1)}$ 个原点。两点连线或两线求交，每轮将误差加 $O(\tau)$ 后乘 $m^{O(1)}$，因分母的真值模至少 $1/m$，且 (2) 小于任意负幂。读数仍满足 (1)，取稍大的固定 $\theta'<1$ 即可吸收多项式因子。固定张表的并也满足 (1)，因为所有单项式数至多为逐表单项式数之积。

用 [1884 第三节](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md) 在这些原点上取后段三元组。其竖直弓高绝对值从大于 $h/16$ 开始，逐项至少变成三倍，共 $m^{1-o(1)}$ 项。按两个端点的横坐标作仿射插值，换成读数后弓高的绝对误差仍至多 $h\exp(m^{\theta''})$，只须 $\theta'<\theta''<1$。略去最初 $\lceil 4m^{\theta''}\rceil$ 项，余下每个读出值的相对误差都趋于零，故仍逐项至少翻倍。这个略去量不影响项数主幂。弓高都是同一份表上的短式，违反第 1 节。

<a id="s3"></a>

## 3　逐中心的表也可变长

固定 $0<\kappa<1/3$。下面的读取都用 (2)，不同次可以选不同组和不同短式。

* 若给全图至多 $m^{2-\kappa}$ 组，每组符合 (1)，两坐标可从同一组读出的标号在任一侧不能有 $m^{3-o(1)}$ 个。
* 选一侧作中心，每个中心有自己的若干组，组数合计至多 $m^{3+1/3-\kappa}$。各组符合 (1)，并允许附上中心的真实坐标。从一组读到邻居的第一坐标，成功旗不能有 $m^{4-o(1)}$ 面。这里第一坐标对点为 $x$，对行是 $s$。

证明沿用 [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#transfer) 的选组。第一项若失败，对成功标号及其邻居剥去低度，用 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md) 的 $\beta=1$。从固定个组作固定轮连线求交，能得到至少 $m^{2+2/3}$ 个标号，与第 2 节矛盾。

第二项先删组数超过 $m^{1/3-\kappa/2}$ 的中心，再在成功旗中按 [1897](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md) 作整行切分，取 $\beta=\kappa/8$。所得一块有 $P m^{o(1)}$ 个邻居标号、$m^{1+2\beta+o(1)}$ 个中心，$P=m^{2+\beta}$，度数和遗传关联界满足 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md)。每个邻居标号任选一个成功中心，用它的坐标和已读到的第一坐标，按 $y=sx+b+O(\tau)$ 补出另一坐标。共用组数至多
$$
            m^{1+2\beta+1/3-\kappa/2+o(1)}
                       \le P^{2/3}m^{-\kappa/4}.
$$
再用 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md)，固定个组给出至少 $m^{2+2\beta/3}$ 个标号，仍矛盾。所有这些运算都用原坐标，块只用于选组。
