# 2321　在临界早段只读一个坐标，短有理式至多读出 $m^{7/3+o(1)}$ 个标号

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md) · [2320](2320_late_scales_on_sparse_subsets_and_linear_parameter_costs.md) · [有限核验](../experiments/handbook_20261223/activation_colors_late_exponents_and_directional_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　主结论

假设一般平面主幂为 $3/2$，使用 [2320 第 1 节](2320_late_scales_on_sparse_subsets_and_linear_parameter_costs.md#s1) 的固定早段。给任意一张符合 [2320 式 (1)](2320_late_scales_on_sparse_subsets_and_linear_parameter_costs.md#s2) 的实参数表 $\Theta$，所有短有理式均可用整张表。每个标号可单独选式，禁止分母在实际参数处为零。给 $0\le\theta<1$，记
$$
                  r=h\exp(m^\theta).
$$
只读点的横坐标 $x_p$，或只读行的斜率 $s_i$，不要求知道另一坐标。以下各自计标号，成功指绝对误差至多 $r$。

**定理。** 成功数分别至多
$$
 \begin{aligned}
  \#\{p\}&\le
    m^{\,2+\min\{1/2,\,(1+\max(\rho,\theta))/3\}+o(1)},\\
  \#\{i\}&\le
    m^{\,2+\max\{1/3,\,(1+\rho)/4,\,\theta/2\}+o(1)}.              \tag{1}
 \end{aligned}
$$
特别地，位长为亚幂、误差为 $h\exp(m^{o(1)})$ 时，两端均至多 $m^{7/3+o(1)}$ 个。按每面旗任选一点横坐标或一行斜率，成功旗至多 $m^{10/3+o(1)}$ 面，因为每个标号的度为 $m^{1+o(1)}$。后一说法允许同一标号在不同旗上选用不同的短式，参数表必须相同。

<a id="s2"></a>

## 2　把预报的一侧当作插值位置

沿反例子列，设预报成功的标号有 $m^{2+\alpha+o(1)}$ 个，$\alpha$ 严格超过 (1) 中加在二上的指数。称这些标号为位置，另一侧叫作行。若位置为原点，用
$$
   (t_v,z_v)=(x_p,y_p),\qquad (c_i,d_i)=(s_i,b_i).
$$
若位置为原行，用
$$
   (t_v,z_v)=(s_i,b_i),\qquad (c_p,d_p)=(-x_p,y_p).
$$
两种记法下
$$
                     z_v=c_i t_v+d_i+O(\tau).
$$
每个位置 $t_v$ 有短有理式预报，同一行内真值相距大于 $1/m$。

总旗数为 $m^{3+\alpha+o(1)}$。将行按与成功位置的交数分档，取承载这一主幂的档。设行数与长度主幂分别为 $j,b$，沿子列固定之。因 $j\le3$，有
$$
                     j+b=3+\alpha,\qquad b\ge\alpha .
$$
反复剥去任一侧度数低于初始平均度四分之一的标号，余图仍有至少半数旗，位置度为 $m^{1+o(1)}$，行长 $m^{b+o(1)}$。[1893 式 (1)](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) 的遗传关联界仍成立。因 $\alpha>1/3$，有 $j\le3<2+3b$。在 [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1) 中取 $u=1$，转入所选子图，行数主幂记为 $J$，其中
$$
                            2+b\le J\le j\le3 .
$$

每条种子行用两个实数 $c_i,d_i$。行已知，就用预报的 $t_v$ 读出相邻位置的 $z_v$。再由同一新行的两个已知位置插值得到该行的两个系数。每一步的分母不含任何种子实数，实际的横距至少 $1/(2m)$。固定轮后误差至多 $m^{O(1)}(r+\tau)$，可用任意固定 $\theta<\theta'<1$ 换成 $h\exp(m^{\theta'})$。每个输出展开时只用固定多个叶子。关于种子表 $Z$，每个输出仍是 [2320 式 (2)](2320_late_scales_on_sparse_subsets_and_linear_parameter_costs.md#s2) 的仿射读数。分母只涉及 $\Theta$，即使预报的真分母很小也一样，因为误差估计在输出的实值间进行。

若 $J<2+2b$，固定多条种子行在有界轮内能激活 $m^{J-\eta}$ 条行，任取固定 $0<\eta<b$。这样在原图一侧已有超过平方主幂的标号，两坐标都从 $\Theta$ 与固定多个实数读出，违反 [2194 第 2 节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s2)。这也同时解决了一切 $\alpha>1/2$ 的情形。

<a id="s3"></a>

## 3　剩下的种子费用

故 $J\ge2+2b$。取充分小的固定 $\xi,\eta>0$。由 [2319 式 (3)](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1)，用至多 $m^{\kappa+o(1)}$ 个种子实数，在固定轮内激活至少 $m^{J-\eta}$ 条行，其中
$$
                       \kappa=J-2-2b+\xi .
$$
只需保留所需数量的行。

**预报横坐标。** 已激活行给出至少 $m^{J+b-1-\eta-o(1)}$ 个位置，这是用行长下界和每个位置度数上界。它们是原点，横坐标不含 $Z$，纵坐标关于 $Z$ 仿射。可在 [2320 式 (4)](2320_late_scales_on_sparse_subsets_and_linear_parameter_costs.md#s3) 中取 $d=1$，点数超出平方的指数至少为
$$
                \lambda\ge J+b-3-\eta\ge3b-1-\eta .
$$
若有 $o(1)$ 的取整误差，取对数极限即可。反例满足 $3b-1>\max(\rho,\theta)$。所以能取 $\theta<\theta'<\lambda$，且
$$
             \lambda-\kappa-\rho\ge3b-1-\eta-\xi-\rho>0 ,
$$
与 (4) 矛盾。

**预报斜率。** 已激活的行本身就是原点，两个坐标均为关于 $Z$ 的仿射式。现在 $d=2$，$\lambda=J-2-\eta\ge 2b-\eta$。反例满足 $2b>\theta$、$4b>1+\rho$，可取 $\theta<\theta'<\lambda$，而
$$
             \lambda-2\kappa-\rho
             =2+4b-J-\eta-2\xi-\rho
             \ge4b-1-\eta-2\xi-\rho>0 .
$$
再次与 (4) 矛盾。

上述两个估计都没有把插值子图当作完整的早段。使用后段弓高时只调用子图中确实已算出两个坐标的原点。结论是一般平面临界图对短有理式的必要限制，尚无法给任意实坐标提供这样的预报。
