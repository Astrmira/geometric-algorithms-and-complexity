# 2462　低于四次的点数规模下，同一组小奇异值也须反复跨越分开的区间

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2378](2378_a_nontrivial_derivative_test_on_every_late_row.md) · [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md) · [2459](2459_triangular_spectral_count_below_fourth_power_size.md) · [2460](2460_reserving_external_points_for_two_rank_tests_on_late_rows.md) · [2461](2461_separating_chord_heights_in_order_and_counting_narrow_pencils.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　可以只从行表和横坐标读出的结论

设一般平面弱网的上极限主幂为 $q>4/3$，$a=q/(q-1)$。任取 $0<\eta<4-a$ 和 $0<\rho<\eta$。在 [2460](2460_reserving_external_points_for_two_rank_tests_on_late_rows.md#s1) 选出的核心和外接点 $P\cup P_+$ 上，对加回外接点的早行作 [2459](2459_triangular_spectral_count_below_fourth_power_size.md#s1) 的正交残差矩阵，记作 $A_d^+$。取 $1\le d=m^{o(1)}$，置
$$
 n=\binom{d+2}2,\qquad
 t=\begin{cases}
 \eta & d=1,\\
 \min\{\eta,\max(4-a-\eta,(1-\eta)/(a-1))\} & d\ge2 .
 \end{cases}
$$
取 [2461](2461_separating_chord_heights_in_order_and_counting_narrow_pencils.md) 的后段行，每条只用 $T_i$。可选按原顺序前后分开的 $J\ge m^{t-o(1)}$ 批。在 $A_d^+$ 后依次接上前 $j$ 批同样定义的残差矩阵，得 $D_j$。存在 $B=\exp(Wm^{o(1)})$，使
$$
 \boxed{\quad
    r_j/B\le \sigma_{n-d+1}(D_j)\le\sigma_n(D_j)\le B R_j^*,
       \qquad r_{j+1}/B\ge2B R_j^* .\quad}                         \tag{1}
$$
$\sigma_{n+1}(D_j)\ge 1/B$，而 $B R_j^*\le B H$，$H\le e^{-Wm^\rho}$。同样的估计可把每批单独接在早矩阵后。下标按右奇异值从小到大数，包括零。

例如 $a=7/2$ 对应 $q=7/5$。对一次矩阵可让批数的幂任意接近 $1/2$。对所有 $d\ge2$ 的上述次数，取 $\eta=2/7$，至少有 $m^{2/7-o(1)}$ 次同时抬高 $d$ 个小值。$a=3$ 时 [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md) 对次数和批数有更强的结论。

<a id="s2"></a>

## 2　外接点没有增加小值数目

令 $U$ 是在 $P\cup P_+$ 上的总次数至多 $d$ 的二元多项式求值空间。仍用 $B$ 表示可放大的 $\exp(Wm^{o(1)})$ 上界。对任意列 $v$，
$$
    \operatorname{dist}_2(v,U)
           \le B(\|A_d^+v\|_2+\tau\|v\|_2),\qquad
                    \|A_d^+|_U\|\le B\tau .                        \tag{2}
$$
给各条加长早行取最佳平方拟合。限制到核心，所有拟合仍在逐项误差 $\|A_d^+v\|_2$ 以内。用 [2452](2452_stable_row_interpolation_below_fourth_power_size.md#s2) 得同一个二元多项式，并用核心每行的 $d+1$ 个分开点控制拟合系数与该多项式在近似行上限制的差。每个外接点至少有一条这样的行可用，代入即可。第二式用核心逆界和全体旗上的关联误差。$U$ 的维数为 $n$，故 (2) 给出第 $n+1$ 个值的下限。对 $U$ 的全部列，在后段改用实际端弦替换纵坐标，费用至多 $BR_j^*$，给出 (1) 的上限。

<a id="s3"></a>

## 3　每批在 $U$ 内找 $d$ 个可检出的方向

对一条后段行，把 $T_i$ 上的弦差记作 $u_p=y_p-L_i(x_p)$，最大模为 $R_i$。记 $Q_i$ 为行内投影到次数至多 $d$ 的横坐标多项式列的正交补，则
$$
           \max(\|Q_i u\|_2,\|Q_i(x^{d-1}u)\|_2)\ge R_i/B .
$$
同 [2378](2378_a_nontrivial_derivative_test_on_every_late_row.md#s1)，若左端为 $e$，取两份最佳拟合 $f,g$。$X^{d-1}f-g$ 在全部位置上模至多 $2e$。取 $2d$ 个间距不小于 $w$ 的横坐标插值，得 $f$ 的二次以上系数都至多 $Be$。由两个端点的 $u$ 为零，端点间距至少 $w$，$f$ 的其余系数也至多 $Be$，所以 $R_i\le Be$。

取该较大投影的单位方向 $v_i$，在次数至多 $d-1$ 的一元多项式上定义
$$
        M_i\lambda_i(g)=\langle v_i,Q_i(u\,g(x))\rangle,\qquad
                        \max_{0\le j<d}|\lambda_i(X^j)|=1 .
$$
则 $R_i/B\le M_i\le BR_i$。对二元总次数至多 $d-1$ 的 $G$，置 $F_G(X,Y)=\int_0^Y G(X,t)\,dt$。按 $u$ 展开到一次，有
$$
 \frac{\langle v_i,Q_i F_G|_{T_i}\rangle}{M_i}
          =\lambda_i(G(X,L_i(X)))+O(B H)\|G\|_{\rm coeff}.           \tag{3}
$$
零阶项被投影消去，高阶项至多 $BR_i^2$ 乘系数范数。

在一批中选 $d$ 条行，使 (3) 右侧的主项合成的线性映射有 $d$ 个奇异值至少为 $1/B$。$d=1$ 直接由归一化。其余按 [2377 第 2、3 节](2377_selecting_independent_functionals_on_arbitrary_lines.md#s2) 的选法及 [2461 式 (2)](2461_separating_chord_heights_in_order_and_counting_narrow_pencils.md#s2)，每乘一个已选行的方程，待选泛函在剩余次数上的最大读数损失至多 $e^{10W}$，每步只删 $N+1$ 条。于是三角测试行列式至少为 $e^{-10Wd^2}$。测试列和行泛函范数各至多 $\exp(O(dW))$，故全部 $d$ 个奇异值都有所需下界。所有次数因子都在 $B$ 内。

因为 $BH$ 在任意这样的放大后仍可忽略，(3) 给出 $U$ 中一个 $d$ 维空间 $S$，对本批残差矩阵 $M$ 有 $\|Mu\|_2\ge (r_j/B)\|u\|_2$，$u\in S$。用到了 $G\mapsto F_G|_{P\cup P_+}$ 单射且算子范数至多 $B$。对 $z=u+v,\ u\in S,\ v\perp U$，由 (2) 和 $\|M\|\le m^{O(1)}$ 得
$$
        \|v\|_2\le B(\|D_j z\|_2+\tau\|z\|_2),\qquad
        (r_j/B)\|u\|_2\le\|D_j z\|_2+B\|v\|_2 .
$$
由 $r_j\ge h/16$ 和 $\tau/h\le e^{-Wm^\rho}$ 可吸收 $\tau$ 项，故 $\|D_j z\|_2\ge (r_j/B')\|z\|_2$，其中 $B'$ 仍为同一量级。该空间余维 $n-d$，极小极大原理给所需下限。所有放大先于选批固定，再用 [2461 式 (1)](2461_separating_chord_heights_in_order_and_counting_narrow_pencils.md#s1) 取倍率 $2B^2$。

这里约束了一列逐步追加行的矩阵。不同矩阵的小值方向可以改变。即使同一下标反复增加，仍没有一般实横坐标下足以排除这列矩阵的估计。
