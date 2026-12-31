# 2310　短横坐标的临界匹配中，坏方向必须在哪一段出现

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2309](2309_sampled_matching_cost_only_for_intersected_directions.md) · [2299](2299_power_precision_and_rank_defect_after_short_lifts.md) · [2267](2267_one_tree_for_each_random_letter.md) · [有限核验](../experiments/handbook_20261223/triangular_translations_first_order_rank_and_sampled_loss.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把两位置读法接入平移公式

假定短横坐标上界 $5/4$ 达到。取 $0<\rho<1$，再取 $0<v<1-\rho$ 和充分小的固定 $\delta>0$，令 $k=\lfloor m^v\rfloor$。用 [2267](2267_one_tree_for_each_random_letter.md#s1) 的位置和两侧匹配，取真实读法。每个原点 $i$ 都有许多边 $e=pq$ 读同一个目标，
$$
                |a_e Y_p-b_e Y_q-\lambda_e y_i|\le e^M\tau,
                \qquad \lambda_e=c_e\cdot\theta,\quad
                                1\le|\lambda_e|\le e^M ,
$$
$M=m^{o(1)}$。位置表长和 $\theta$ 的长度都是亚幂，各行一范数至多 $e^M$。读法来自 [2267](2267_one_tree_for_each_random_letter.md#s2) 的实数表，尚未舍入。对位置只保留两个名单侧，重复的数可当成不同坐标存放。

从同时通过匹配筛选和 [2299 第 1 节](2299_power_precision_and_rank_defect_after_short_lifts.md#s1) 删点的原点中抽 $k$ 个。可以得到一次成功抽样，因为删去少一固定幂以后剩余原点数仍是 $m^{5+o(1)}$，给定其他位置的单点概率至多 $m^{-5+o(1)}$，故逐位置证明不变。给每个原点一组边，匹配端点数至少 $Nm^{-\delta}$，$N=m^{O_\delta(1)}$ 是两侧位置总数，必要时在先前的匹配中取更小的损失指数。

令 $B=m^\rho$。按 [2301 第 2 节](2301_rational_rank_with_all_surviving_target_directions.md#s2)，有一个公共实向量 $\theta'$，改动至多 $e^{-50B}$，能消去 [2301](2301_rational_rank_with_all_surviving_target_directions.md#s1) 的 $L_B$。故给第 $i$ 组取
$$
                    x_e=(c_e\cdot\theta')\mathbf1_{\{e\in I_i\}} .
$$
该向量在本组处处非零，且由 [2301 式 (2)](2301_rational_rank_with_all_surviving_target_directions.md#s1) 消去一切长度至多 $e^{B/2}$ 的整数左核向量。若将重复位置和重复存数视为独立变量，左核只会缩小。这给出 [2308](2308_the_derivative_from_lower_endpoints_to_higher_row_differences.md#s3) 的假设，$L=B/2$。各匹配的先后次序可在这些步骤完成后任取。

<a id="s2"></a>

## 2　必须有稀抽样下的整批损失

固定 $\delta<\min(v,\rho)/4$，取固定 $d$ 充分大，使 $q=N^{1/d}\le m^{v/2}$。若 $N$ 或 $k$ 需要取子列，在同一子列固定 $d$。对于 $j\le d$，$b_j=m^{o(1)}$，$s$ 至多是矩阵的列数 $N m^{o(1)}$，故 [2307 式 (3)](2307_triangular_translation_of_endpoint_differences.md#s3) 的误差上界为 $N m^{-\rho+o(1)}$。用 [2309 式 (1)](2309_sampled_matching_cost_only_for_intersected_directions.md#s2)，第一项总计至多 $Nm^{v/2+o(1)}$，而左边至少是 $(1-e^{-1})N m^{v-\delta+o(1)}$。

因此存在常数 $c_d>0$ 和一个次数 $1\le j\le d$，使一批匹配的端点数之和至少占全部端点数之和的 $c_d$ 比例，且这一批上逐个有
$$
              p=t_{j-1}<m^{-\rho+2\delta},\qquad
                     C_{i,j}\ge c_d\,p m_i .                       \tag{1}
$$
确实，较大的 $p$ 用 [2309](2309_sampled_matching_cost_only_for_intersected_directions.md#s3) 即可去掉。其余按次数取一档，再用 $C_{i,j}\le p m_i$ 取超过阈值的匹配。

<a id="s3"></a>

## 3　一个可单独核对的证据

对每个满足 (1) 的匹配，有至少 $c_d m_i/2$ 个端点，其在 $\mathcal V_{i,j-1}$ 的像非零，并且同时落在
$$
       \mathcal B_{i,j}
       +\langle u_{w,j-1}\bmod\operatorname{row}D_{j-1}(E_i):
                                                            w\in S\rangle
                                                                     \tag{2}
$$
中，其中 $|S|\le 4p m_i/c_d$。在 (2) 中可以要求这些端点本身还没有落在第二个加项内。

为证，给各端点独立取 $[0,1]$ 上的到达时刻。到时刻 $p$ 为止，抽到的向量中逐个增加原秩、但不增加模 $\mathcal B_{i,j}$ 后的秩的次数，恰是交维数。于是对 $0\le t\le p$，将每个端点去掉自己后，以概率 $t$ 抽取其余端点，积分它满足 (2) 且不在第二项内的概率，再对端点求和，正好是 $C_{i,j}$。若改为用一份全端点样本，不排除自己，所得期望数多乘 $1-t$。因 $p=o(1)$，某个 $t$ 的全样本期望数至少 $3c_d m_i/4$。样本大小超过 $4p m_i/c_d$ 的概率至多 $c_d/4$。从其余样本中取一份即得。特别地，若样本大小上限小于一，取空集也须能捕获这些端点。

所以必须处理的是能同时捕获许多原本还独立于样本的端点的低维方向。这里只说明它们的存在，尚未排除这种集中。
