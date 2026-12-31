# 2373　先合并有共同好行的中心，再用原图把误差带到全部标号

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2370](2370_weighted_partitioning_for_growing_line_degrees.md) · [2372](2372_a_common_taylor_polynomial_on_all_good_directions.md) · [有限核验](../experiments/handbook_20261223/growing_degree_partition_roots_and_triangular_dimensions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　留下一个大分量

用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的假设，$L=dK^{400}$，$M\le1$，$\epsilon,\tau\le e^{-L}$。各行选取达到误差的 $q_i$。此文证明 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s3) 的式 (3)，实际得到一个总次数至多 $d$ 的 $F$ 满足
$$
                     \max_p|w_p-F(x_p,y_p)|\le e^{-dK^{290}}.        \tag{1}
$$

用 [2370](2370_weighted_partitioning_for_growing_line_degrees.md#s1) 选好行。凡不是好行的行上的旗合计 $o(|E|)$。再用 [2372](2372_a_common_taylor_polynomial_on_all_good_directions.md#s1) 选好点。该处三个多项式的例外点数至多 $O(K^2 d K^{70}m^2)$，乘最大度仍是 $o(|E|)$。好邻行不足 $T+1$ 条的点向好行只给出至多 $(T+1)|P|=o(|E|)$ 面旗。故好点、好行之间的旗数至少 $(1-o(1))|E|$。

记此图的非空连通分量在两侧所占原顶点比例为 $a_j,b_j$，$t_j=(a_j+b_j)/2$，$\kappa=11/20$。由矩形界，
$$
              1-o(1)\le\sum_j(a_j b_j)^\kappa
                \le\sum_j t_j^{2\kappa}
                \le(\max_j t_j)^{2\kappa-1}.
$$
所以有一个分量占两侧各 $1-o(1)$ 的顶点。取其中任意一点 $p$，令 $F=F_p$。在此分量内沿简单路径累加 [2372](2372_a_common_taylor_polynomial_on_all_good_directions.md#s4) 式 (5)，只需多项式步。由该篇式 (2)，分量中每个点的点值与 $F$ 的误差、每条行的 $q_i(X)$ 与 $F(X,s_i X+b_i)$ 的系数误差均至多 $\exp(-dK^{299})$。

<a id="s2"></a>

## 2　把其余标号也加入

现在回到原图。已知点指已有上述点值误差界的点，已知行指已有行系数误差界的行。每轮同步加入至少有 $d+1$ 个已知邻居的顶点。点其实只需一条已知邻行，这里用同一门槛。若上一轮误差至多 $R$，下一轮至多
$$
                          m^{O_C(d)}(R+e^{-L}).                     \tag{2}
$$
对行用一元插值，对点只需代入。每次将 $F$ 从实际点移到其行上的代价至多 $\tau m^{O_C(d)}$，因 $\|F\|_{\rm coeff}\le m^{O_C(d)}$。

若未知点、未知行分别占 $a,b$，令 $t=a+b$，自始就有 $t=o(1)$。未知点、未知行的度数和分别至少为 $(1-(1-a)^\kappa)|E|$ 和 $(1-(1-b)^\kappa)|E|$，只需在补集上用矩形界。故从未知顶点到已知顶点的旗数至少
$$
                   (\kappa t-2(t/2)^{2\kappa})|E|
                                \ge(\kappa/2)t|E|.
$$
没有达到门槛的未知顶点至多给出 $dKm^3 t=o(t|E|)$ 面这样的旗。其余顶点度数至多 $Km$。因此一轮加入的顶点数至少为 $c t m^3/K^2$，于是 $t$ 至少缩小自身的 $c/K^3$。经过 $O(K^3\ln m)$ 轮即无未知顶点。

在 (2) 中，累计倍数及误差求和至多花 $\exp(O_C(dK^3(\ln m)^2))$，得 (1)。这完成 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s3) 的重新归一所需的证明。

<a id="s3"></a>

## 3　没有矩形比例假设时仍能读出一大块

若只删去 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 中的 $(ab)^{11/20}$ 条件，可先选一个非空诱导子图使
$$
                             |E'|/(|P'||I'|)^{11/20}
$$
最大。由原图与关联界比较，该子图的三项规模仍为 $m^{3+o(1)},m^{3+o(1)},m^{4+o(1)}$。具体用关联界及最大度，设两侧所占原顶点比例 $a\le b$，
$$
 \frac{|E'|}{m^4}\le K^{O(1)}\big((ab)^{2/3}+\min(a,b/m)\big)
                         \le K^{O(1)}(ab)^{3/5}.
$$
末步用 $\min(a,b/m)\le a^{2/5}(b/m)^{3/5}$ 及 $a\ge1/(Km^3)$。比较给出 $ab\ge K^{-O(1)}$。删去一个顶点作比较，最小度至少为本侧平均度的 $11/20$。因而可在子图上把 $K$ 换成 $K^{O(1)}$ 使用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2)。特别对固定 $\delta>0$、$d\le m^{1-\delta}$、$\ln(1/\tau)\ge m^{1-o(1)}$ 的范围不变。

这张子图可先于点列与次数选取。在原图上，要传播到全部顶点则需要额外连通条件，若有两个完全不相接的同级分量，分别给不同的常数就会破坏全图结论。
