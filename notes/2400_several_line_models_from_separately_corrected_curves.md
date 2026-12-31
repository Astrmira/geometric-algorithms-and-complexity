# 2400　同一点有多份读数时，把几乎所有行一起送进有限个直线族

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2388](2388_recovering_lifted_columns_from_one_surface.md) · [2390](2390_a_simple_root_recovers_a_covering_family.md) · [2391](2391_restricting_sections_on_the_moving_rational_curves.md) · [2399](2399_independence_after_separate_corrections_at_each_flag.md) · [有限核验](../experiments/handbook_20261223/simultaneous_line_models_and_a_robust_spectral_floor.py)

<a id="main"></a>

<a id="s1"></a>

## 1　曲面与逐行恒等式

沿用 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s1)。本篇的目标是在同一不可约曲面 $S$ 的函数域上找到若干个仿射平面坐标系 $(X,Y_l)$，满足

1. $r$ 个线性无关函数 $f_j$ 在每个坐标系中都是总次数至多 $d$ 的多项式，记为 $P_{jl}$。其中包含 $1,X,\ldots,X^d$。
2. 各 $Y_l$ 可写成 $X,U,Z$ 的有理式，分子分母总次数均小于 $B/2$。$U,Z$ 是 $f_j$ 的线性组合。
3. 除 $m^{2+o(1)}$ 条行外，每条行可选一个 $l$ 与两个复常数 $a_i,c_i$，使
$$
       \widetilde q_{ij}(T)=P_{jl}(T,a_i T+c_i)\qquad(1\le j\le r). \tag{1}
$$
同一行代入 $Y_l$ 的分母不恒零，所得有理函数为 $a_iT+c_i$。坐标系数目暂为 $(d+1)^{O(1)}$。

每面旗自己的新读数为 $W_{pi}$。取 $U$ 为其中 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s2) 的非平凡坐标，$Z$ 为各坐标的一般线性组合。写
$$
        P_{pi}=(x_p,u_i(x_p),z_i(x_p)),\qquad
        C_i(T)=(T,u_i(T),z_i(T)),\qquad v_{pi}=u_i'(x_p).
$$
这里 $P_{pi}$ 与多项式 $P_{jl}$ 用下标区分。现把 [2388](2388_recovering_lifted_columns_from_one_surface.md#s2) 的投影用在所有曲线的限制上。投影系数 $\mu$ 先为独立不定元。令 $t=10(d+1)^2$，由
$$
           \binom{t+3}{3}>n_{td}\ge k_t
$$
有非零的 $H_0(\mu;X,U,Z)$ 在所有整条曲线上恒零，总次数只对 $X,U,Z$ 计，至多 $t$。取 $Z$ 次数最小的式子，清掉参数分母。$Z$ 次数为正，由 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s2) 可知。$H_{0,Z}$ 不在全部曲线上恒零。对 $\mu_j$ 求导，得 $H_{0,\mu_j}+H_{0,Z}\widetilde q_{ij}=0$。特化时保留导数的非零性。

取 $H_0$ 一个在至少 $|E|/t$ 面旗上为零的不可约因子 $H$。由 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s1)，$H$ 在全部曲线上恒零。令 $S=Z(H)$，$D=H_{0,Z}$，$N_j=-H_{0,\mu_j}$。则 $H_ZD$ 除 $m^{3+o(1)}$ 面旗外均非零，$f_j=N_j/D$ 在有好旗的整条曲线上还原 $\widetilde q_{ij}$。这些函数线性无关，否则相应的一次组合在几乎全部旗上为零，与 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s1) 矛盾。$X,U$ 代数独立。用 [2388](2388_recovering_lifted_columns_from_one_surface.md#s3) 的结式论证，$S$ 上非恒零的低次式的旗零点至多 $m^{3+o(1)}$ 面。$S\times\mathbb A^1$ 上的低次式在 $(P_{pi},v_{pi})$ 处也有此界，直接将 $Z$ 消去再用 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s2)。故指定的纯幂及 $U,Z$ 在函数域内确有相应身份。

<a id="s2"></a>

## 2　保留每个大分支

用 [2389](2389_weighted_directional_jets_force_full_curve_equations.md#s1) 的展开，$X-X_0$ 记一次，$U-U_0-V(X-X_0)$ 记两次。因 $r>b_d$，可使一份非零函数的这些加权次数至多 $d$ 的系数同时消失。该篇的证明每次只用一面旗、一条曲线及公共函数，照用即可。得一份非零低次式
$$
        L_0(P,V;X,U),\qquad L_0(P_{pi},v_{pi};T,u_i(T))\equiv0
$$
只除 $m^{3+o(1)}$ 面旗，并可要求特化后仍为非零二元式。

按 [2390](2390_a_simple_root_recovers_a_covering_family.md#s1) 取最小的正微分阶数 $l'$，使沿曲线的 $\partial_U^{l'}L_0$ 不恒零。此次保留每个阶数，以共同 $A$ 避开所用非零一元式的根。将旗置于五个变量 $(P,V,c)$ 上，$c=u_i(A)$，要求
$$
   H(P)=0,\qquad (\partial_U^{l'-1}L_0)(P,V;A,c)=0 .
$$
每个指定位置有两个独立导数。按阶数与所处的三维不可约分支分别分组。阶数和分支总数均为低次量级。此处与 [2390](2390_a_simple_root_recovers_a_covering_family.md#s2) 同样只在五个变量上作次数估计。

在每个分支上试作该篇的三轮恢复。先在 $A$ 处恢复 $u_i$，再在 $X_0$ 处恢复 $z_i$，最后代入 $f_j$。每次需要的分母都在该组指定位置非零。若某一步所需的系数恒等式在分支上失败，该组全部旗都落在一个至多二维、低次的代数集上。投到 $(X_0,U_0,V)$，用 [2390](2390_a_simple_root_recovers_a_covering_family.md#s1) 的投影次数界与 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s2)，该组只有 $m^{3+o(1)}$ 面旗。舍弃所有这样的组。其余分支上全部恒等式成立，按 [2390](2390_a_simple_root_recovers_a_covering_family.md#s3) 得 $S$ 上至少二维的覆盖曲线族，各个 $f_j$ 在一般成员上为次数至多 $d$ 的多项式。此处总共舍弃至多 $m^{3+o(1)}$ 面旗。

<a id="s3"></a>

## 3　各分支都回到同一函数域

对每个保留分支独立用 [2391](2391_restricting_sections_on_the_moving_rational_curves.md#s1) 的曲面论证。一般成员自交数若至少为二，逐次限制给出 $r\le b_d$。故自交数为一，得到 $(X,Y_l)$ 的直线模型。每个 $f_j$ 在该平面上都是总次数至多 $d$ 的多项式，由 [2391](2391_restricting_sections_on_the_moving_rational_curves.md#s3) 末段的一般直线检验即可。用 [2392](2392_returning_the_plane_model_to_actual_flags.md#s1) 对 $U,Z$ 的两个正向多项式作一元 Bézout 消元。至多 $2d+2$ 个待定系数，每个矩阵元次数至多 $d$，逆式分子分母次数至多 $(2d+3)(d+1)<B/2$。

按 [2392](2392_returning_the_plane_model_to_actual_flags.md#s2) 在分支的函数域上计算 $Y_l(C(T))$ 的一次式，逐项特化。去掉各自分母在指定位置为零的旗，总共至多 $m^{3+o(1)}$ 面。只要一行有一面余旗，整条曲线就满足 (1)。没有余旗的行数由最小度至多为 $m^{2+o(1)}$。若同一行有多个选择，任取一个即可。得到第 1 节的三项。
