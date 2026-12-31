# 2458　在任意超线性临界主幂下，同一张早图可以按秩选精度与两侧重数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [953](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md) · [954](954_simultaneous_power_spread_in_rows_and_pencils.md) · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md) · [2452](2452_stable_row_interpolation_below_fourth_power_size.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

设一般平面弱网的上极限主幂为 $q>1$，$a=q/(q-1)\ge3$，$\kappa=a/(2a-1)$。任取固定
$$
  0<\rho<\eta<1,\qquad 1/2<p_0<p_1<\kappa,\qquad
              1-\frac{(2p_1-1)(1-\eta)}{1-p_1}<\beta<1.             \tag{1}
$$
可在 [1818 第 4 项](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 的表中取先后两个行段，作同一个保持横坐标的仿射变换 $Y=c y+d x+e,\ c>0$，所有高度同乘 $c$。新纵坐标仍记作 $y$。存在 $W\ge\ln(2m)$ 使下列结论成立。

1. 早图有 $m^{a+o(1)}$ 个点和行，各度 $m^{1+o(1)}$，有 [2452 第 2 节](2452_stable_row_interpolation_below_fourth_power_size.md#s2) 的两个矩形界。其点与近似行参数模至多 $m^{O(1)}\le e^W$。长 $e^{-W}$ 的横窗和斜率窗分别满足该处的 $m^{\eta+o(1)},m^{\beta+o(1)}$ 重数界。其实同行在长 $w/2$ 的横窗中就至多有 $m^{\eta+o(1)}$ 项，其中 $W=\log^2(2m)\log(2m/w)$。
2. 每个早图点在后段仍有 $m^{1+o(1)}$ 次指定出现，也有上述横窗重数界。令 $\tau$ 为早段最大高度，$h,H$ 为后段最小、最大高度。则
$$
                         \tau/h,\ H\le \exp(-Wm^\rho).              \tag{2}
$$
3. 任取早图中的 $m^{a+1-o(1)}$ 面旗，可以再切一张满足同样量级、精度和窗口条件的图，纯矩形指数可改成任意预定的 $p_2\in(1/2,p_0)$。不必再变坐标。

特别是 $a<4$ 时可以取 $\eta<4-a$，这就给 [2452](2452_stable_row_interpolation_below_fourth_power_size.md) 所需的输入。结论没有要求 $W$ 本身为次幂以下的量。

<a id="s2"></a>

## 2　按秩分成五段

以下从 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 的第 4 项开始。各行截齐到最短行长，仍记作 $m$，所有次幂误差允许重记。[2359 式 (2)](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1) 的界在以 $m^a,m^{a+1}$ 归一时仍成立，因最大度、深度和全部原子集的弱网上界保持。遗传关联界来自 [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md)，共点行的割线方向区间不交。两侧最大度已有 $m^{1+o(1)}$ 上界。

使用 [953 引理 1](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md) 中的单一秩 $l=\lfloor m^\eta\rfloor$。各行至少一半的位置被标记，各标号只留自己最常用的候选长度。每个标号的候选数至多 $O(\log m)$，故仍有 $m^{a+1+o(1)}$ 次出现。取一个趋于无穷的 $K=m^{o(1)}$ 同时控制规模与矩形界的次幂因子。按行号尽量等分为 $L=\lceil K^C\rceil$ 段，每点分配给自己度数最大的段。记分到各段的点及各段的行数除以 $m^a$ 为 $t_j,v_j$。用 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1)，这些矩形中的旗数除以 $m^{a+1}$ 至多
$$
 K\sum_j(t_jv_j)^\kappa
 \le K (\max v_j)^{2\kappa-1}(\sum t_j)^\kappa(\sum v_j)^{1-\kappa}
                              =o(1/K).
$$
最后取足够大的固定 $C$，用 $\max v_j\le2K/L$。于是按 [749 引理 2](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md) 的计数，可以选五段 $E,B_1,D,B_2,F$ 和 $m^{a+o(1)}$ 个标号，各标号在每段至少有 $m^{1-o(1)}$ 次指定出现。确实，略去次数不足 $m/(4K^2)$ 的点和最大段占比超过 $1/10$ 的点，剩余各点都至少有五段的次数达到自身总度除以 $2L$，五段选择只有 $L^5$ 种以内。

取这些标号候选长度的中位数 $s$，用候选不小于 $s$ 的一半作为 $U$，用不大于 $s$ 的一半计算高度分档。令 $w=s/8$，$Q=8/w$。前一半按 [953](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md) 在跨度小于 $w$ 的横窗至多有 $4l$ 项。后一半在每个中间段各有 $m^{a+1+o(1)}$ 次出现，每行至多 $m/l$ 组，同一组这些点的横跨度至多 $s$。以 $P=\max(2,1/(160s))\ge Q^{1/15}$ 为相邻高度档的倍率。每组在半宽 $H_i\min(10s,1/100)$ 的带内，其十六倍不超过档下端。按 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md)，在同档已有至少 $t$ 次历史的这些点，每组至多 $m^{o(1)}(m/t+1)$ 个。取 $t=m^{1-\eta+o(1)}$，次幂因子充分大，乘总组数 $m^{a+1-\eta+o(1)}$ 后损失小于一半。其余每标号每档至多付 $t$ 次，故两段各有至少 $m^{\eta-o(1)}$ 个非空档。于是
$$
    \frac{\min_D H_i}{\max_E H_i},\quad
    \frac{\min_F H_i}{\max_D H_i}\ge Q^{m^{\eta-o(1)}} .             \tag{3}
$$

<a id="s3"></a>

## 3　用最后一段固定纵向单位

在 $E$ 内取 $U$ 的指定出现，最大化 $|E'|/(|P'||I'|)^{p_1}$，限于非空诱导子图。由 [2359 式 (2)](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1) 和 $p_1<\kappa$，两侧和旗数都只损失次幂因子。确实，若两侧比例为 $u,v$，比较整图得 $(uv)^{p_1}\le m^{o(1)}(uv)^\kappa$。新图有纯矩形界 $(uv)^{p_1}$，删单点比较给出各度下界，且图连通，见 [2457 第 3 节](2457_gluing_child_components_by_counting_shared_rows.md#s3) 的分量求和。

用这批点在 $F$ 中的全部指定出现，每点略去最早一半，仍有一行长 $m^{1-o(1)}$。该行每点已有 $m^{1-o(1)}$ 次高度至少为 $h_F=\min_F H_i$ 的历史，所以任何半宽 $h_F/16$ 的带都只容纳 $m^{o(1)}$ 项。令 $S$ 为连通早图的原中心斜率极差，先减去最小斜率乘 $x$。沿早图一条行移动，纵向变化至多 $S+2\max_E H_i$。记图的总顶点数为 $n$，由连通性全体纵向振幅至多 $n(S+2\max_E H_i)$。刚才的后继行禁止振幅小于 $h_F/16$，由 (3) 得 $S\ge h_F/(32n)$。

选一点纵坐标移到零再除以 $S$，行斜率最小零、最大一，各点和截距模至多 $O(n)$。以 $D$ 为后段，(3) 与 $W=\log^2(2m)\log(2m/w)$ 给出 (2)。任意仿射函数到当前纵坐标列的一致距离至少为 $w/8$，因为斜率为零和一的两行各有一对横距至少 $w$ 的点，误差 $\tau$ 远小于 $w$。

<a id="s4"></a>

## 4　把横窗限制转给斜率窗

按长 $e^{-W}$ 的半开区间分行斜率，每个区间内再按共点分成连通分量。每条行只在一份。固定分量，若其中点占全侧比例 $u$，则
$$
                             u\le m^{-(1-\eta)+o(1)}.              \tag{4}
$$
由连通路径，分量内纵坐标到同一个仿射函数的距离至多 $n(e^{-W}+2\tau)$。若 (4) 不成立，沿子列有 $u\ge m^{-(1-\eta)+\epsilon}$，固定 $\epsilon>0$。从这批点开始，每轮加入至少有两个横距不小于 $w$ 的已知点的行，再加入它们的全部邻点。已知点占比 $x$ 时，由纯矩形界在补集上使用，已知点度数和至少为 $p_1x|E'|$。不合要求的行至多各付 $4l$ 次，合计 $o(x|E'|)$。新已知行占比 $y$ 因此满足 $p_1x/2\le(xy)^{p_1}$，其邻点占比至少为 $p_1y$。经过 $O(1+\log\log m)$ 轮可到固定正比例。

当点占比在 $(0,1)$ 的紧子区间中，每轮可增加固定正比例的点。确实，已知行、点占比 $y,x$，有
$$
             1\le(xy)^{p_1}+((1-x)(1-y))^{p_1}
                     +o(1)+\text{从已知行到未知点的旗比例}.
$$
这里行在本轮选完，点还未更新。前两项和至多 $v^{2p_1}+(1-v)^{2p_1}$，$v=(x+y)/2$，与一有固定差距。新增点占比有固定下界，由纯矩形界即可。未知点占比 $t$ 足够小时，未选行比例 $z$ 满足 $p_1 z/2\le(tz)^{p_1}$，因这些行只各有 $4l$ 个以内已知邻点。更新后的未知点比例至多 $z/p_1$，故再用 $O(1+\log\log m)$ 轮已足。各轮插值把误差加 $2\tau$ 后乘至多 $8/w$，最终误差为 $o(w)$，与第 3 节矛盾。

若该分量所用行占比为 $v$，由 $p_1 v\le(uv)^{p_1}$ 得
$$
                     v\le m^{-(1-\eta)p_1/(1-p_1)+o(1)}.
$$
在每个分量内标出度数超过 $m^\beta$ 的点及其旗。各分量的此种点占全侧比例为 $t_j$，行占比为 $v_j$，故 $\sum t_j\le m^{1-\beta+o(1)}$，$\sum v_j=1$。标出旗比例至多
$$
       (\max v_j)^{2p_1-1}(\sum t_j)^{p_1}(\sum v_j)^{1-p_1}
                                    =o(1)
$$
由 (1) 成立。删去标出旗，任意长 $e^{-W}$ 的闭斜率窗只遇两格，同一点在一格内的行原来全属同一分量。最后以 $p_0$ 再最大化，得到第 1 节所列早图。若预先指定其中 $m^{a+1-o(1)}$ 旗，用 $p_2$ 同样最大化，按 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1) 规模保持，后段的逐点出现及各重数上界也保持。
