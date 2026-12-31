# 2381　把行看成点以后，一批后段行可以测出全部非平凡方向

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2378](2378_a_nontrivial_derivative_test_on_every_late_row.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [有限核验](../experiments/handbook_20261223/dual_differences_homogeneous_slopes_and_common_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　现在固定斜率

沿用 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的一般平面临界早图 $P,I,E$ 和 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 选出的后段行。对偶平面以 $S,B$ 为坐标。早行标号 $i$ 成为点 $(s_i,b_i)$，原点 $p$ 成为直线
$$
                            B=\ell_p(S)=y_p-x_p S .
$$
后段行 $j$ 是新点 $(s_j,b_j)$，仍取两端割线，记
$$
                 r_{pj}=\ell_p(s_j)-b_j,\qquad
                       R_j=\max_{p\sim j}|r_{pj}|.
$$
各行选一个左端点 $u_j$ 及一个达到 $R_j$ 的点 $v_j$，前者的 $r$ 为零，后者不为零。这里各行的 $R_j$ 沿用 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 的单行记号。

给 $1\le d\le m^{1-\delta}$，$\delta>0$ 固定。对二元总次数至多 $d$ 的多项式 $F(S,B)$ 记
$$
       \Delta_j F =
          F(s_j,\ell_{v_j}(s_j))-F(s_j,\ell_{u_j}(s_j)).
$$
这是要让新点上的一个数同时符合两条旧直线时必须支付的差。

**整组读数。** 可把 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 中 $N=m^{2+o(1)}$ 统一放大，使每一批至少 $d N$ 条不同的后段行 $\mathcal B$ 都满足
$$
   \boxed{\quad m^{-O(d)}\|\partial_B F\|_{\rm coeff}
       \le\max_{j\in\mathcal B}\frac{|\Delta_j F|}{R_j}
       \le m^{O(d)}\|\partial_B F\|_{\rm coeff} .\quad}            \tag{1}
$$
系数取最大模。每条行只用**一对**旧点。批次不需要是一段连续的行。比 [2378](2378_a_nontrivial_derivative_test_on_every_late_row.md#s3) 多得到的方向来自新点的值在整条原行上必须相同，原来允许的自由度是一整份一元多项式。

<a id="s2"></a>

## 2　用后段行检验一个二元式的系数

取 $N$ 至少为 $4|P|$ 除以后段最短行长，再向上取整并与原有界取最大值。设 $|\mathcal B|\ge d N$。这些行至少给出 $4d|P|$ 面旗。去掉与该批相接不足 $d$ 次的原点，损失少于总数的四分之一。故有一条行 $j_0$ 保留至少 $d$ 个这样的点，因后段最短行长为 $m^{1-o(1)}$。

在对偶面，取 $j_0$ 作中心，它有 $d$ 条邻线，每线有 $d$ 个批内点。同行横距与同点斜率差在对偶面仍至少 $1/m$。误差至多 $H_*\le e^{-m^{1-o(1)}}$。由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 的两次插值，任意次数至多 $d-1$ 的多项式 $G$ 都有
$$
        \|G\|_{\rm coeff}
                   \le m^{O(d)}\max_{j\in\mathcal B}|G(s_j,b_j)| . \tag{2}
$$
$d=1$ 时直接代常数。这里也可由 (2) 知道，任一非零归一 $G$ 在后段的小值集不足 $dN$ 行，阈值可取 $m^{-Cd}$，其中 $C$ 固定充分大。

<a id="s3"></a>

## 3　除以各自的弦高再比较

令 $G=\partial_B F$。在第 $j$ 条行上，
$$
        \left|\frac{\Delta_j F}{r_{v_j,j}}-G(s_j,b_j)\right|
                       \le m^{O(d)} R_j\|G\|_{\rm coeff}.
$$
对第二变量积分即得。上界已明。下界用 (2) 后只须吸收 $m^{O(d)}H_*$，故 (1) 成立。还可从任一上述批次先取 $d(d+1)/2$ 条行，使 (1) 的双向估计仍成立。取归一后实际线性检验在 $G$ 的系数上的最大绝对行列式方阵，非零由 (1)。每个检验均为所选检验的线性组合，系数模至多一，故只增加 $d(d+1)/2$ 倍。选择与 $F$ 无关。

若将每条行的两点都换成其他保留点，只须两者的竖直偏差之差至少 $cR_j$，其中 $c>0$ 为统一常数，则同样成立。
