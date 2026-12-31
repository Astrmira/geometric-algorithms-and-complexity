# 2411　同一方程可以读每条行自己的方向和截距，再给该行任意仿射加项

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2405](2405_history_for_a_common_quadratic_or_a_finite_pole.md) · [2408](2408_affine_translates_of_a_common_algebraic_curve_need_large_degree.md) · [2409](2409_sparse_powers_and_private_polynomials_on_late_stars.md) · [2410](2410_quantitative_four_coordinate_independence_at_chord_height.md) · [有限核验](../experiments/handbook_20261223/sparse_power_envelopes_and_tensor_elimination_on_three_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　哪两个变量可以随行变化

固定 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s2) 两侧度数均为 $m^{1+o(1)}$ 的后段，$s_i,b_i$ 为其首尾弦的斜率与截距。任取实数 $\rho>0$，只计 $H_i\ge\rho$ 的行。在这些行上各指定 $S_i$，大小至少 $l=m^{1-o(1)}$。记 $r_i$ 为 [2408](2408_affine_translates_of_a_common_algebraic_curve_need_large_degree.md#s1) 的去掉至多一半位置后的最小带宽。

给所有行同一个非零复方程
$$
        P(S,B,X,Z)=0,\qquad \deg P=D,\qquad \deg_Z P=e\ge1 .
$$
每个位置可自由选根。每行另选任意复仿射式。若
$$
    P(s_i,b_i,x_p,z_{pi})=0,\qquad
    |y_p-a_ix_p-c_i-z_{pi}|\le\max(\rho/128,r_i/16)
                                         \qquad(p\in S_i),         \tag{1}
$$
则符合的行数至多
$$
                         \boxed{m^{2+o(1)}\,D e^6 .}                \tag{2}
$$
超过总行数时用总数。特别地，若有 $m^{3-o(1)}$ 条符合，则 $De^6\ge m^{1-o(1)}$。关于 $Z$ 的次数固定时，总次数至少为 $m^{1-o(1)}$。这里 $s_i,b_i$ 用实际值，$a_i,c_i$ 另选，不要求两对数之间有任何关系。

<a id="s2"></a>

## 2　三项消去仿射部分

引入三个独立横坐标 $X_1,X_2,X_3$，记 $P_j(Z)=P(S,B,X_j,Z)$，首项系数为 $p_j$。要检验
$$
            T=(X_2-X_1)Z_3-(X_2-X_3)Z_1-(X_3-X_1)Z_2.             \tag{3}
$$
对仿射式这项恒为零。在有理函数域上取 $P_j/p_j$ 的伴随矩阵 $M_j$，作用在三重张量积的第 $j$ 个因子上，其余为恒等。令 $M$ 为 (3) 的同一线性组合，$p=p_1p_2p_3$。取
$$
             W(S,B,X_1,X_2,X_3,T)=\det(pTI-pM)
                        =\sum_{j=0}^{n} A_j(S,B,X_1,X_2,X_3) T^j .
$$
这里 $n=e^3$，各 $A_j$ 总次数至多 $b=n(3D+1)$，且 $A_n=p^n\ne0$。当三个首项系数均非零，任意三个实际复根给出的 (3) 都是此式的根。逐个取对应特征向量再作张量积即可，不需要三个矩阵都有特征向量基。

<a id="s3"></a>

## 3　一条行只定两个锚点

若 $1000(n+1)b>l$，直接由总行数得 (2)。另取 $K=m^{o(1)}$ 包住 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 的度数预算及误差预算。若 $b>m/K^{600}$，同样由总行数得 (2)。其余情形对每个非零 $A_j$，视为三个横坐标的多项式，选含最大系数的二元系数。按 [2410](2410_quantitative_four_coordinate_independence_at_chord_height.md#s1) 所用的对偶星上插值，各自只去掉 $m^{2+o(1)}b$ 条行，使
$$
 \|A_j(s_i,b_i,\cdot)\|_{\rm coeff}
                      \ge m^{-C b}\|A_j\|_{\rm coeff}.              \tag{4}
$$
逐式取并的行数在 (2) 以内。

在每条余行上，先任选一个靠左的锚点，再任选一个靠右的锚点，均避开以下例外。对第一个变量 $X_1$，取余下变量中带最大系数的一项，作为 $X_1$ 的多项式。同行间距使之仅在至多 $b$ 个位置小于特化前系数范数的 $m^{-C b}$ 倍。对各 $A_j$ 同时避开，在前八分之一位置中选第一个锚点。对 $X_2$ 同样在最后八分之一选第二个。最后，$X_3$ 在两锚点之间变化，删至多 $(n+1)b$ 个同类例外，留下两端和超过全行一半的项。对于每个留下的内点，所有非零系数在三项代入后同时满足
$$
         m^{-C'b}\|A_j\|_{\rm coeff}\le |A_j(s_i,b_i,x_1,x_2,x_3)|
                              \le m^{C'b}\|A_j\|_{\rm coeff}.       \tag{5}
$$
$A_n$ 给出三个首项系数都非零。上面的全行一半按 $S_i$ 计。

<a id="s4"></a>

## 4　统一计算可能的宽度

对每个这样的内点按 (3) 取 $T$。若 $T\ne0$，用 (5) 对
$$
                  \ln\|A_j\|_{\rm coeff}+j\ln |T|
$$
作 [2409](2409_sparse_powers_and_private_polynomials_on_late_stars.md#s2) 的上包络。若最大项距其占优区间的全部有限端点超过 $C''b\ln m$，则它的真实模大于其他项模之和。故所有行全部非零 $|T|$ 合计只落在 $O((n+1)b\ln m)$ 个公共二进档中。只有一项时根全为零。

记保留点实际 $y$ 的最窄仿射带半宽为 $\Gamma_i$。若 $\Gamma_i\le\rho/16$，[2405](2405_history_for_a_common_quadratic_or_a_finite_pole.md#s1) 已一次计过。其余行 (1) 的误差至多 $\Gamma_i/8$。把真实纵坐标与两锚点之弦比较，最大偏差在 $\Gamma_i$ 与 $2\Gamma_i$ 之间。因为在两锚点之间，内插端点的误差不放大，改用根值列只改变最多两倍的逐点误差。故 (3) 的最大模至多 $3\Gamma_i$，至少 $3\Gamma_i/(4m)$，下界用锚点横距。于是所有这样的 $\Gamma_i$ 也只用 $O((n+1)b\ln m)$ 个二进档。这里先把各占优区间端点的对数邻域加宽 $O(\ln m)$，再计档数即可。

每档按 [2405](2405_history_for_a_common_quadratic_or_a_finite_pole.md#s1) 至多 $m^{2+o(1)}$ 条行，因 $(n+1)b=O(De^6)$ 得 (2)。
