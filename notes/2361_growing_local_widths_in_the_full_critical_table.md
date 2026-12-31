# 2361　临界深度表上每端的未知量可以增长，极小奇异值仍只有亚幂多个

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2018](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md) · [2020](2020_unscaled_projective_tangent_stiffness_on_bent_drawings_and_banana_depth_overlap.md) · [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md) · [2360](2360_balancing_many_columns_using_one_row_exchanges.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　含增长参数的估计

用 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1) 的矩形界 (2)，限于两端所有度数均为 $m^{1+o(1)}$ 的非空子表。取 $0<\beta<\rho$，$0\le h<\min(1,\rho)$ 固定。每个顶点有 $1\le d_p\le k=m^{h+o(1)}$ 个实未知量。旗方程为
$$
                         (Dw)_e=a_{pe}w_p-a_{qe}w_q,\qquad e=pq .
$$
系数行范数至多 $e^{m^\beta}$，每处任意 $d_p$ 个行组成的方阵逆范数也至多 $e^{m^\beta}$。记 $r$ 为不超过 $\exp(-m^\rho)$ 的右奇异值个数，含右核。对任意固定整数 $t\ge0$，有
$$
        \boxed{\quad r\le
             m^{\,a(1-1/a)^t+(2a+t)h+o(1)} .\quad}                \tag{1}
$$
[2018](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) 在修剪后的单侧一次插值表上已经得到亚幂维数和逐点分散，[2020](2020_unscaled_projective_tangent_stiffness_on_bent_drawings_and_banana_depth_overlap.md#main) 控制了临界平面图的双侧一次残差。这两篇在各自的归一后可以使用固定负幂阈值。此处按原始未加权矩阵计数，保留整张表，并允许两端的列数增长。

特别地 $k=m^{o(1)}$ 时 $r\le m^{o(1)}$。$h>0$ 充分小时，指数还可写为 $O_a(h\ln(2/h))$。此处 $t$ 不需要随 $m$ 增长。

<a id="s2"></a>

## 2　补成相同的列宽

取 $\max(h,\beta)<\beta'<\beta''<\rho$。在每个端点的所有行后补 $k-d_p$ 个独立标准正态分量。可以同时使每个 $k$ 阶子式给出的方阵逆范数及行范数都不超过 $B=\exp(m^{\beta'})$。

看任一 $k$ 行，原列部分的最小奇异值至少为 $e^{-m^\beta}$，取其中任意 $d_p$ 行即可。新列投到旧列空间的正交补，在正交坐标下形成标准正态方阵。若某个 $j$ 阶标准正态方阵最小奇异值小于 $\epsilon$，取单位输入中模最大的坐标，至少有一列离其余列的张成距离小于 $\sqrt{j}\epsilon$，故概率至多 $O(j^{3/2}\epsilon)$。若没有新列则无需此步。取 $\epsilon=\exp(-m^{\beta_*})$，其中 $\max(h,\beta)<\beta_*<\beta'$。所有选择合计至多 $\exp(O(k\ln m))$，可以同时成功并使新增条目不超过 $m^{O(1)}$。先解正交补上的新分量，再解旧列分量，得到所需逆界。原未知量在追加列上取零，原来的小奇异子空间仍可用。下文统一使用 $k$ 列。

<a id="s3"></a>

## 3　先看一张有扩张的子表

先加上 [2360](2360_balancing_many_columns_using_one_row_exchanges.md#s1) 式 (1) 的体积割边条件，$c$ 固定为正常数。设 $F$ 为任一实子空间，其向量满足
$$
                     \|Dw\|_2\le \exp(-m^{\beta''})\|w\|_2 .       \tag{2}
$$
对其应用 [2360](2360_balancing_many_columns_using_one_row_exchanges.md#s1) 的权重。因为 $g_+/g_-=m^{o(1)}$，权重对数及变换和逆变换的范数对数都至多 $m^{\beta'+o(1)}$。取 $z_p=G_p^{1/2}w_p$。在像子空间的每个单位向量上，逐旗有
$$
            |Q_{pe}z_p-Q_{qe}z_q|\le \exp(-m^{\beta''}/2),\qquad
            \|Q_{pe}\|^2\le 2k/g_- .
$$
同时 $\sum_{e\ni p}|Q_{pe}z_p|^2=\|z_p\|^2$。设 $H=\max_p\|z_p\|^2$，至少为 $m^{-a-o(1)}$。若 $\|z_p\|^2\ge L$，且 $L$ 至少是一个固定负幂，则不少于 $g_-/(4k)$ 条相接旗满足
$$
                 |Q_{pe}z_p|^2\ge\|z_p\|^2/(2g_+).
$$
否则低项不足一半，高项也不足一半。每条这样的旗在另一端给
$$
                       \|z_q\|^2\ge L/(16k\,g_+/g_-) .
$$

从达到 $H$ 的一端开始，若本轮合格端点个数为 $m^{a-x+o(1)}$，下轮为 $m^{a-y+o(1)}$，用 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1) 式 (2) 即得
$$
    a+1-x-h\le a+1-\kappa(x+y),\qquad
                     y\le(1-1/a)x+(2-1/a)h .
$$
固定 $t$ 轮后，人数指数的缺口至多 $a(1-1/a)^t+(2a-1)h$，每个合格端点有 $\|z_p\|^2\ge H m^{-th-o(1)}$。因此
$$
                H\le m^{-a+a(1-1/a)^t+(2a-1+t)h+o(1)} .
$$
这个估计对每个单位向量一致。把像子空间限制到一个顶点，算子范数平方至多为该界，秩至多 $k$。将各限制算子的 Hilbert–Schmidt 范数平方相加，正好给出子空间维数。故 $\dim F$ 至多为 (1) 的右边。

<a id="s4"></a>

## 4　每次只用一张有扩张的子表

在原图上取不超过 $e^{-m^\rho}$ 的右奇异子空间。先不处理任何顶点。在未处理顶点中，若至少半数已有至少其原度数一半的已处理邻居，就把所有这样的顶点同时加入。否则，设未处理数为 $v$，其诱导图至少有 $v m^{1-o(1)}/8$ 条边。固定 $0<\zeta<\kappa-1/2$，在其中取使
$$
                             e/w^{1+\zeta}
$$
最大的非空子图，$e,w$ 是该子图的边数和顶点数。若 $w=m^{a-x+o(1)}$，则由 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1) 的矩形界
$$
               e\le m^{a+1-2\kappa x+o(1)},\qquad
               e\ge w\,m^{1-\zeta x-o(1)} .
$$
后一式用 $v\le m^{a+o(1)}$。因 $2\kappa>1+\zeta$，必有 $x=0$。故 $w=m^{a+o(1)}$，平均度 $m^{1+o(1)}$。删除单点的比较使最小度也在这个量级。

对占顶点比例 $s\le1/2$ 的集合，内部边数至多 $e s^{1+\zeta}$，补集内部至多 $e(1-s)^{1+\zeta}$，跨边数至少 $e(s-s^{1+\zeta})$。故集合体积至多跨边数乘只依赖 $\zeta$ 的常数。这就给出 [2360](2360_balancing_many_columns_using_one_row_exchanges.md#s1) 的条件。将所选子图全部顶点标为已处理。

扩张子图互不交，每张都有 $m^{a-o(1)}$ 个顶点，故一共 $m^{o(1)}$ 张。每次用第一种操作则未处理数至少减半。这也说明全过程只需 $m^{o(1)}$ 轮，所有规模结论对中间选择一致，否则取违例子列即可。

<a id="s5"></a>

## 5　怎样合并数值方向

对每张扩张子图，记录当前向量在该图上的限制投到该图阈值 $\exp(-m^{\beta''})$ 的右奇异子空间的结果。这是一组线性记录，总代价满足 (1)，因为第 3 节的结论可以累加 $m^{o(1)}$ 次。

若原子空间中有单位向量让所有记录为零，则在各张扩张子图上其限制的范数至多
$$
                          \exp(-m^\rho+m^{\beta''}).
$$
这是由限制后的旗方程误差及大奇异值下界得到。第一种操作的每个新顶点则可用已处理邻居中任意 $k$ 个解出，误差及旧坐标大小至多放大 $\exp(m^{\beta'+o(1)})$。合计只有 $m^{o(1)}$ 轮，故全部坐标均小于 $\exp(-m^\rho/2)$，矛盾。记录在原子空间上单射，(1) 得证。
