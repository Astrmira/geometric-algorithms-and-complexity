# 2456　分很多次切三维点，每次只用低次曲面

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md) · [2446](2446_one_long_variable_in_elimination_and_sign_crossings.md) · [2453](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md) · [2455](2455_transport_of_taylor_polynomials_across_possible_poles.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　严格符号类按层变小

仍用 [2452 式 (2)](2452_stable_row_interpolation_below_fourth_power_size.md#s3) 的表和列。取固定 $b,c$，使
$$
    a-3<b<1-\eta,\qquad b=kc\quad(k\text{ 是正整数}),\qquad
    2c<\sigma,\qquad a-5+\eta+\beta+3c<0 .                         \tag{1}
$$
可以先定 $b$，然后取 $k$ 充分大。取 [2453](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md#s1) 的 $c<\lambda,\ c+\lambda<\sigma'<\sigma$。下面各层深度写成 $h=0,c,\ldots,b$。

根节点是所有 $Z_p=(x_p,y_p,z_p)$，点按标号计。在深度 $h<b$ 的每个非空内部节点上用 [2446 式 (3)](2446_one_long_variable_in_elimination_and_sign_crossings.md#s3)，三个方向取相同的参数 $\lceil m^c\rceil$。把乘积 $F$ 归一到最大系数模一，次数至多 $m^{c+o(1)}$。把
$$
                            |F(Z_p)|\le\exp(-Wm^{\sigma'})
$$
的全部点交给一个终止子节点，称为一批，附带这份 $F$。其他点按严格符号向量分给各个普通子节点，深度都加 $c$。各点只走一支。在深度 $h$ 的普通节点内有至多 $m^{a-3h+o(1)}$ 个点。

在每个节点中，一条行至多进入 $m^{c+o(1)}$ 个子节点。确实，各个因子在 $Z_p$ 和 $C_i(x_p)$ 间的线段上只要有一个过零，乘积就过零。归一后的乘积在这条线段上改变至多
$$
                         \exp(-Wm^\sigma+Wm^{c+o(1)}),
$$
所以普通子节点上的严格符号也在相应的曲线参数上出现。乘积限制于 $C_i$ 后次数至多 $m^{c+o(1)}$，若恒零就没有这样的普通子节点。另计一个终止子节点即可。因此每条行在深度 $h$ 的节点副本总数至多 $m^{h+o(1)}$，若只数深度 $h$ 的内部节点所直接给出的各批，副本数也至多 $m^{h+o(1)}$。

<a id="s2"></a>

## 2　还未落入小值集的旗

深度 $b$ 的普通节点各有 $n_j$ 个点、$l_j$ 条邻行。由上一节，
$$
 \max n_j\le m^{a-3b+o(1)},\qquad
             \sum n_j\le m^{a+o(1)},\qquad \sum l_j\le m^{a+b+o(1)} .
$$
使用 [2452](2452_stable_row_interpolation_below_fourth_power_size.md#s2) 的遗传关联界，混合项的和去掉次幂因子后至多
$$
         \left(\sum n_j^2\right)^{1/3}\left(\sum l_j\right)^{2/3}
                         \le m^{(4a-b)/3+o(1)} .
$$
由 $b>a-3$ 和 $b<1$，包括线性项在内都是 $o(|E|)$，全部删去。这里使用的是原平面表的关联界。切分发生在加了读数的三维空间，数旗时仍是原来的子图。

在每一批内按 [2453 第 2 节](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md#s2) 删旗。由一批只在父节点记一次，费用总和至多
$$
                   \sum_{h=0,c,\ldots,b-c} m^{a+h+c+\eta+o(1)}
                            \le m^{a+b+\eta+o(1)}=o(|E|).
$$
不够选 $d+2$ 条方向分开的余邻行的点，其余度至多 $m^{\beta+o(1)}$，删去也只费 $o(|E|)$。在每批上按 [2453 第 3 节](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md#s3) 固定 $f$，构造 [2454](2454_vertical_motion_of_the_level_and_transport_of_transverse_jets.md) 的 $R_p$，再按 [2455](2455_transport_of_taylor_polynomials_across_possible_poles.md#s2) 删除，仍付上式的费用。

这样，除 $o(|E|)$ 面旗外，各点均有总次数至多 $d$ 的 $R_p$，满足
$$
 \begin{gathered}
 R_p(x_p,y_p)=z_p,\qquad \|R_p\|_{\rm coeff}\le B,\qquad
          \|R_p(X,s_iX+b_i)-q_i\|_{\rm coeff}\le rB\quad(pi\text{ 保留}),\\
 \|R_p-R_q\|_{\rm coeff}\le e^{-Wm^{\lambda'}}
       \quad(pi,qi\text{ 保留且两点同批}),\qquad c<\lambda'<\lambda .
 \end{gathered}                                                     \tag{2}
$$
同一批中各连通分量可各取一个 $R_p$ 作代表，分量内沿路径累加损失至多多项式倍。不同批之间目前只在共享行上有一元限制接近。
