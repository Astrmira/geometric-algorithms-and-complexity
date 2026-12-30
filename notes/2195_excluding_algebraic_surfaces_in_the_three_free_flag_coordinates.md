# 2195　把根的两个坐标也放进方程，早段的旗仍须避开曲面

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) · [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) · [2192](2192_recovering_the_root_by_bracketing_two_crossings.md) · [2193](2193_an_algebraic_sheet_with_bounded_slope_extended_to_the_whole_plane.md) · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [有限核验](../experiments/handbook_20261223/sampling_paths_and_bracketing_crossings_on_contact_sheets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　三维旗坐标

在 [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1) 的早图取每面旗 $(p,i)$ 的三个自由坐标
$$
                         z=(x_p,y_p,s_i).
$$
第四个坐标 $b_i$ 与 $y_p-s_i x_p$ 相差 $O(\tau)$。取符合该篇 (1) 的一张公共表 $\Theta$ 和 $0\le\theta<1$。整系数多项式可逐旗另选，每次可用整个 $\Theta$，计入总次数。代参后只要求
$$
                    P(X,Y,S)=P(X,Y,S;\Theta)\not\equiv0 .
$$
不限制它的系数大小、条件数和各旗所选多项式的总数，原整式仍服从预算。

**定理。** 令 $r=h\exp(m^\theta)$。不能有 $m^{4-o(1)}$ 面旗各在距离 $r$ 内碰到所选 $P$ 的实零点。距离用最大范数。固定 $D,\rho,\theta$，$\rho,\theta<1$ 时，存在 $\sigma>0$，只要表长至多 $m^\sigma$、原整式的对数系数和至多 $m^\rho$，命中旗数就至多 $m^{4-\sigma}$。后一说法由前一说法取 $\sigma\downarrow0$ 的反例子列即得。

在 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) 中，固定根后要求检验式仍非零。这里允许代入实际的 $(x_p,y_p)$ 后整个一元式恒零，也允许对偶方向出现同样的退化。

<a id="s2"></a>

## 2　从一个端点直接读取另一个端点

对一面命中旗取邻近真零点 $(X_0,Y_0,S_0)$。取在该处非零的最低阶偏导，撤销一次求导，得到 $Q$，则 $Q=0$ 且梯度非零。记该点的单位法向为 $(A,B,C)$。令 $\lambda=1/(10^5 m)$，把 $m$ 也添入表中。用对称记号
$$
        (t_p,u_p)=(x_p,y_p),\qquad(t_i,u_i)=(s_i,-b_i),\qquad
                 u_p+u_i=t_pt_i+O(\tau).
$$
实际横坐标和斜率的模均至多 $2$，若只取了常数界也可先作固定有理缩放并相应重标 $m$。

若 $|C|\ge\lambda$，由 [2193](2193_an_algebraic_sheet_with_bounded_slope_extended_to_the_whole_plane.md#s1) 得一份斜率界 $2/\lambda$ 的二元短式，代入 $X_0,Y_0$ 恰得 $S_0$。代入 $x_p,y_p$ 便读得 $s_i$，误差 $O(mr)$。若 $|A+S_0 B|\ge\lambda$，把方程改成
$$
                          Q(X,SX-U,S)=0 .
$$
对 $(S,U)$ 读 $X$。在 $(S_0,S_0 X_0-Y_0)$ 处，所需偏导比至多 $4/\lambda$，故由真实 $(s_i,-b_i)$ 读得 $x_p$，误差 $O(m(r+\tau))$。两种读取都被 [2194 第三节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s3) 排除在满幂之外，每个中心只需一份表，误差用稍大的 $\theta'<1$。

<a id="s3"></a>

## 3　两个方向都接近相切

余下的旗有
$$
                 |C|,\ |A+S_0 B|<\lambda,\qquad |B|\ge1/5 .
$$
第二个结论由单位长度及 $|S_0|\le 3$ 得到。写 $\delta=1/(100m)$，逐顶点取有理数 $c_v$，使 $|c_v-t_v|\le\delta/20$，分母至多 $4000m$。

以 $(X,S)$ 为自变量，沿 $Q=0$ 的简单分支在该点有
$$
           Y_X=-A/B=S_0-(A+S_0 B)/B,\qquad Y_S=-C/B .
$$
这里第一项误差的模至多 $5\lambda$。故 $Y-c_iX$ 的两偏导模均小于 $\delta/2$。交换顺序以 $(S,X)$ 为自变量，令 $U=SX-Y$。此时
$$
                         U_S=X_0+C/B,\qquad U_X=S_0+A/B ,
$$
故 $U-c_pS$ 也满足同一界。在两个改写后的多项式上分别用 [2193](2193_an_algebraic_sheet_with_bounded_slope_extended_to_the_whole_plane.md)，再加回减掉的线性项，得到全平面函数 $g_{pi},g_{ip}$。两者满足 [2192 式 (1)](2192_recovering_the_root_by_bracketing_two_crossings.md#s1)，可用共同的 $\epsilon=100(r+\tau)$。将 $\epsilon,m$ 添入表中。这里的两条全平面延伸互不约束。

如果这类旗有 $m^{4-o(1)}$ 面，剥去低度后两侧各有 $m^{3+o(1)}$ 个顶点，逐顶点度数 $m^{1+o(1)}$。同一对点共用至多一行，由横距、斜率间隔和旗误差可知。按 [1916 式 (2)](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) 六步闭游走数至多 $m^{6+o(1)}$。用 [2192](2192_recovering_the_root_by_bracketing_two_crossings.md) 得 $m^{3+o(1)}$ 个原点的两坐标都能从至多八个原点和公共表读至误差 $32m\epsilon$。这与 [2194 第二节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s2) 矛盾。

<a id="s4"></a>

## 4　从小值到邻近的实曲面

也可逐旗检验归一化小值。存在绝对常数 $C_0>1$，即使只要求
$$
              |P(z)|\le (r/C_0)^D \|P\|_\infty,                    \tag{1}
$$
成功旗仍不能有 $m^{4-o(1)}$ 面。这里 $\|\cdot\|_\infty$ 是代参后最大系数模。结论也有第 1 节的固定次数版本。

确实，在 $z+[0,r]^3$ 上有 $\max |P|\ge (r/C)^D\|P\|_\infty$。先将此盒仿射换成单位立方体。在每轴的 $0,1/D,\ldots,1$ 上作插值，一维第 $j$ 个基多项式的系数和至多 $2^D D^D/(j!(D-j)!)$，故三维合计至多 $C_1^D$。再把自变量换回，因总次数至多 $D$ 且 $z$ 有界，至多多付 $(C_2/r)^D$。

取 $C_0=4C$。设 $a$ 为达到最大模的一个系数，加入单个公共实数 $\mu=2(r/C_0)^D$。沿盒中从 $z$ 到最大模点的线段，$P-\mu a$ 或 $P+\mu a$ 必有实根。满足 (1) 的 $P$ 不可能为常数，故新多项式非零，预算仍满足 [2194 式 (1)](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1)。这避免了把非实根误当成附近的实零点。

用四个坐标作检验时，可以先作形式代入 $b=Y-SX$，再对所得非零的三元式用定理。直接拿实际第四坐标作小值检验须另计代入误差和系数范数的变化。
