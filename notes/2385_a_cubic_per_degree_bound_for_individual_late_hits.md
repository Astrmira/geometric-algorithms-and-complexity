# 2385　后段只数成功的单面旗，参数不集中时总量至多是 d 乘三次幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2384](2384_freely_reassigned_late_complex_slopes_must_approach_common_roots.md) · [有限核验](../experiments/handbook_20261223/dual_differences_homogeneous_slopes_and_common_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先选好检验位置

一般平面达到 $3/2$ 时，用 [2384](2384_freely_reassigned_late_complex_slopes_must_approach_common_roots.md#s1) 的早图、$M,\epsilon,B_*,d$，保留其假设
$$
                       M>0,\qquad\epsilon\le h e^{-d B_*}M.
$$
以下只把后段的候选位置略作调整。可在给出任何多项式以前，保留 $m^{3+o(1)}$ 条后段行，每行 $m^{1+o(1)}$ 个点，合计 $m^{4+o(1)}$ 面旗，满足下述结论。

每条后段行 $j$ 任选一个复射影参数 $z_j$，给它一个单位代表，另选一个复值 $w_j$。逐面计数
$$
             |q_p^h(z_j)-w_j|\le h e^{-d B_*}M/4 .                \tag{1}
$$
可以先看过全部早、后段数据和全部 $q_p$。记 $J_0$ 为这些行中，在复射影直线任一个半径 $h^{1/(2d)}$ 的闭球里最多有多少个 $z_j$，按行计重。则
$$
   \boxed{\quad \#\{\text{满足 (1) 的旗}\}
                    \le d\,m^{3+o(1)}+(d-1)J_0 m^{1+o(1)} .
         \quad}                                                   \tag{2}
$$
所有指数误差对选择一致。更准确地，可只把至多 $d-1$ 个指定球中的行计入第二项，球由 $q$ 决定。

因此取实际斜率或任意另选的 $J_0\le m^{2+o(1)}$ 的参数，总量至多 $d\,m^{3+o(1)}$。例如 $d=m^{\alpha+o(1)}$，$0\le\alpha<1$，只余 $m^{3+\alpha+o(1)}$。若在每个原点，含它的行所给 $z_j$ 在如此小的球里至多有 $m^{o(1)}$ 个，也可先按点数第二项，得到同样结论。后一种约定对实际斜率成立，因共点斜率间距至少 $1/m$ 且斜率有界。

<a id="s2"></a>

## 2　给任意事后删点的集合留下历史

按 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s2) 取后段，这一次每点最初略去的次数取为 $t=m^{1-o(1)}$。具体记限于早图点集的后段原旗数为 $E_0$，取 $t=\lfloor E_0/(8|P|)\rfloor$。略去时不抹掉历史，损失至多 $E_0/8$。仍剥去度数不足初始各侧平均度八分之一的顶点，保留的度数和规模主幂不变。因 $m/t=m^{o(1)}$，原先 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s2) 所需的下界仍成立。每面旗的点在本行之前已有至少 $t$ 次宽度不小于 $h$ 的出现。

由 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的历史条件，有 $D_0=m^{o(1)}$ 使每条行及每个实仿射式 $f$ 都满足
$$
           \#\{p\text{ 在该行保留}:\ |y_p-f(x_p)|\le h/16\}
                                  \le D_0 .                       \tag{3}
$$
此处半宽用一个统一的 $h/16$。不需指定哪些点以后会命中。由于 $x,y$ 为实，对复仿射式只要取实部，(3) 对复误差的模也成立。

<a id="s3"></a>

## 3　单行超过门槛才可能迫使参数靠近公共根

以 $M=1$ 计。用 [2384](2384_freely_reassigned_late_complex_slopes_must_approach_common_roots.md#s2) 的同一份 $F,G$ 及正常行，例外行至多 $d m^{2+o(1)}$ 条。取一条正常行 $j$，设其满足 (1) 的点超过 $\max(d,D_0)$ 个。任意两个成功位置的齐次值之差至多 $h e^{-d B_*}/2$。

若 $|b-a s_j|<m^{-C'}$，记 $z_j=(a,b)$，$t'=b/a$。若所有成功位置的 $\ell_p(t')$ 互相距离不超过 $h/16$，任选其中一个值作截距就违反 (3)。故有两个成功位置的差大于 $h/16$。按 [2384](2384_freely_reassigned_late_complex_slopes_must_approach_common_roots.md#s3) 在同一个复盘内积分，齐次值之差至少 $h m^{-O(d)}$，矛盾。这里两位置是否含原端点不重要。

若 $|b-a s_j|\ge m^{-C'}$，只用成功位置已有 $d+1$ 个两两分离的输入，故 [2384](2384_freely_reassigned_late_complex_slopes_must_approach_common_roots.md#s4) 的一元插值仍成立。于是 $z_j$ 在同一份根集的给定小球内。把例外行乘最大行长，再加每条普通行的 $\max(d,D_0)$ 和这些球所占的行，即得 (2)。

<a id="s4"></a>

## 4　允许一条行有一份参数清单

若每行至多给 $k$ 个参数及各自一个值，按行内任一份命中就计，令 $J_1$ 为任一上述闭球中含有至少一个所给参数的行数上界。则总数至多
$$
                  kd\,m^{3+o(1)}+(d-1)J_1 m^{1+o(1)} .
$$
因为公共根集与例外行均在给出清单以前确定，每个其余参数单独只负担 $\max(d,D_0)$ 个位置。此处不必假定清单中各参数不同。
