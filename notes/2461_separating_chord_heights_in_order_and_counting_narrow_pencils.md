# 2461　用后段原顺序隔开实际弦高，同时排除集中的直线束

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2377](2377_selecting_independent_functionals_on_arbitrary_lines.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2460](2460_reserving_external_points_for_two_rank_tests_on_late_rows.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一批的弦高下限

沿用 [2460](2460_reserving_external_points_for_two_rank_tests_on_late_rows.md) 的后段行及 $T_i$。用 $T_i$ 横坐标两端的弦 $L_i(X)=s_i X+b_i$，置
$$
       R_i=\max_{p\in T_i}|y_p-L_i(x_p)|,\qquad
       \gamma=\max\{4-a-\eta,(1-\eta)/(a-1)\}>0 .
$$
有 $R_i\le H_i/50$，因弦在两端之间插值。两端横距至少 $w$，故 $|s_i|,|b_i|\le\exp(O(W))$。下面证明，给任何 $B=\exp(Wm^{o(1)})\ge2$，可取按原行号前后分开的若干批次 $\mathcal B_j$。各批 $r_j=\min R_i,\ R_j^*=\max R_i$ 满足
$$
       r_1\ge h/16,\qquad r_{j+1}\ge B R_j^*,\qquad
                              R_j^*\le H/50.                       \tag{1}
$$
若每批只要求一条行，批次数至少 $m^{\eta-o(1)}$。若每批要容纳 [2377](2377_selecting_independent_functionals_on_arbitrary_lines.md#s1) 的 $d=m^{o(1)}$ 行选择，还能保留至少 $m^{\min(\eta,\gamma)-o(1)}$ 批。

对任意一段所选行，若各行原高度至少为 $h_0$，则其中 $R_i\le h_0/16$ 的行至多 $m^{a-1+o(1)}$ 条。确实在这些行里按原序数 $T_i$。用 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 于端弦及半宽 $h_0/16$，选 $t=m^{o(1)}$ 充分大，每条至少一半点此前在这批中用过不足 $t$ 次。除以最短的 $|T_i|/2$ 即得。这个上界一致，可对事后选择的连续块使用。

<a id="s2"></a>

## 2　一条对偶窄带里有多少行

对系数最大模为一的每个仿射式 $l(S,B')=c_0+c_1 S+c_2 B'$，都有
$$
              \#\{i: |l(s_i,b_i)|\le e^{-10W}\}
                          \le m^{a-\gamma+o(1)}.                   \tag{2}
$$
先证明下面的点数界。$P_+$ 中一批点若在同一条非竖直直线的竖向误差 $e^{-2W}$ 以内，则至多有 $m^{a-1+\eta+o(1)}$ 个。否则在子列上至少有 $m^{a-1+\eta+\epsilon}$ 个。这批点各接着 $m^{1-o(1)}$ 条核心行。各行只接到至多 $4\lfloor m^\eta\rfloor$ 个这批点的旗合计可忽略。余行都可用横距至少 $w$ 的两点求值。它们至少有 $m^{a-1+\eta+\epsilon-o(1)}$ 条，因最大度为 $m^{1+o(1)}$。于是同量级下界的核心点也在这条线竖向误差 $O((e^{-2W}+\tau)/w)$ 内。沿 [2458 第 4 节](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s4) 的插值传播到整个核心，只要 $O(1+\log\log m)$ 轮，误差最终仍为 $o(e^{-W})$。可直接在核心一点取两条斜率相隔至少 $e^{-W}$ 的行，各取两个横距至少 $w$ 的点。若全表的误差为 $o(we^{-W})$，这两条斜率必相差 $o(e^{-W})$，矛盾。上述传播的实际误差为 $e^{-2W+o(W)}$。

现只看 (2) 左侧各行。因为端点纵坐标模至多 $m^{O(1)}$ 且 $w^{-1}=\exp(o(W))$，其实 $s_i,b_i$ 也只有 $\exp(o(W))$ 大。有这样的行就必有 $\max(|c_1|,|c_2|)>e^{-W/2}$。在各 $T_i$ 略去
$$
                              |c_1-c_2 x_p|\le e^{-2W}
$$
的点。若 $|c_2|\le e^{-W/2}/2$，此处为空。否则这些横坐标在一个长 $4e^{-3W/2}<w$ 的窗口里，故代价至多 $m^{\eta+o(1)}$，各行仍有 $m^{1+o(1)}$ 个点。对任一余旗，
$$
           |c_0+c_2 y_p+(c_1-c_2 x_p)s_i|\le e^{-10W}+H .
$$
凡共点的两条行，斜率之差至多 $2e^{2W}(e^{-10W}+H)$，截距差同量级。连通分量内用至多多项式步，所有点都在同一条线的竖向误差 $e^{-2W}$ 内。各分量有 $n_j$ 个点、$l_j$ 条行，故
$$
       \max n_j\le m^{a-1+\eta+o(1)},\qquad \sum n_j\le m^{a+o(1)} .
$$
分量内用原割线表的 [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md) 和最低行长，
$$
                  l_j\le m^{o(1)}(n_j^2/m^3+n_j/m).
$$
求和得 $m^{2a-4+\eta+o(1)}$ 的上界。另用 [2359 式 (2)](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1) 及最低行长，
$$
        l_j/m^a \le m^{o(1)} (n_j/m^a)^{a/(a-1)} .
$$
再求和得 $m^{a-(1-\eta)/(a-1)+o(1)}$。取小即得 (2)。这个论证没有假设后段共点行已经有斜率间距。

<a id="s3"></a>

## 3　按行号分批

把第 1 节的小弦高行数界记为 $M_0=m^{a-1+o(1)}$，[2460 式 (1)](2460_reserving_external_points_for_two_rank_tests_on_late_rows.md#s1) 对倍率 $B$ 的上界记为 $M_1=m^{a-\eta+o(1)}$，(2) 的上界记为 $N=m^{a-\gamma+o(1)}$。在只需一条行时置 $L=1$，否则取 $L=\lceil4d(N+1)\rceil$。按原序每 $\lceil 2(M_0+M_1+L+1)\rceil$ 条分一块，舍尾块，只取奇数块。

在每块取 $h_0$ 为块首原高度，删去 $R_i\le h_0/16$ 的行，仍有至少 $L$ 条。若前一所取块的末高度为 $H_0$，中间有一个完整块，故 $h_0>BH_0$，否则违反 $M_1$ 上界。由 $R_i\le H_i/50$ 得 (1)。总批数由块长给出。同时需要 $d$ 条行时，(2) 和每批人数保证可使用 [2377 第 2、3 节](2377_selecting_independent_functionals_on_arbitrary_lines.md#s2) 的逐次选择，把那里的坏带宽度换为 $e^{-10W}$。
